const express=require('express');
const helmet=require('helmet');
const cors=require('cors');
const rateLimit=require('express-rate-limit');
const bcrypt=require('bcryptjs');
const crypto=require('crypto');
const {Pool}=require('pg');
const app=express();
const PORT=process.env.PORT||10000;
const ORIGIN=process.env.FRONTEND_ORIGIN||'https://madda-platform.onrender.com';
const SESSION_SECRET=process.env.SESSION_SECRET;
if(!process.env.DATABASE_URL||!SESSION_SECRET){throw new Error('DATABASE_URL and SESSION_SECRET are required');}
const pool=new Pool({connectionString:process.env.DATABASE_URL,ssl:{rejectUnauthorized:false},max:5});
app.set('trust proxy',1);
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}}));
app.use(cors({origin:ORIGIN,credentials:true,methods:['GET','POST','OPTIONS'],allowedHeaders:['Content-Type']}));
app.use(express.json({limit:'20kb'}));
app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:'draft-8',legacyHeaders:false}));
const cookieName='madda_session';
const cookieOptions={httpOnly:true,secure:true,sameSite:'none',path:'/',maxAge:1000*60*60*24*7};
const hashToken=t=>crypto.createHash('sha256').update(t).digest('hex');
const cleanUser=u=>({id:u.id,name:u.name,email:u.email,role:u.role,emailVerified:Boolean(u.email_verified_at),createdAt:u.created_at});
async function init(){
 await pool.query(`CREATE TABLE IF NOT EXISTS users(id UUID PRIMARY KEY DEFAULT gen_random_uuid(),name VARCHAR(80) NOT NULL,email VARCHAR(254) NOT NULL UNIQUE,password_hash TEXT NOT NULL,role VARCHAR(20) NOT NULL DEFAULT 'learner' CHECK(role IN ('learner','educator','admin')),email_verified_at TIMESTAMPTZ,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`);
 await pool.query(`CREATE TABLE IF NOT EXISTS sessions(id UUID PRIMARY KEY DEFAULT gen_random_uuid(),user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,token_hash CHAR(64) NOT NULL UNIQUE,expires_at TIMESTAMPTZ NOT NULL,created_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`);
 await pool.query('CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions(user_id)');
 const demoEmail='learner@madda.demo';
 const demoPassword=process.env.DEMO_PASSWORD;
 if(demoPassword){
  const exists=await pool.query('SELECT id FROM users WHERE email=$1',[demoEmail]);
  if(!exists.rowCount){const passwordHash=await bcrypt.hash(demoPassword,12);await pool.query("INSERT INTO users(name,email,password_hash,role,email_verified_at) VALUES($1,$2,$3,'learner',NOW())",['MADDA Demo Learner',demoEmail,passwordHash]);}
 }
}
async function issueSession(user,res){
 const token=crypto.randomBytes(32).toString('base64url');
 const expires=new Date(Date.now()+7*24*60*60*1000);
 await pool.query('INSERT INTO sessions(user_id,token_hash,expires_at) VALUES($1,$2,$3)',[user.id,hashToken(token),expires]);
 res.cookie(cookieName,token,cookieOptions);
 return cleanUser(user);
}
async function currentUser(req){
 const token=req.cookies?.[cookieName];
 if(!token)return null;
 const result=await pool.query('SELECT u.*,s.id AS session_id FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>NOW()',[hashToken(token)]);
 return result.rows[0]||null;
}
app.use((req,res,next)=>{const cookie=req.headers.cookie||'';req.cookies=Object.fromEntries(cookie.split(';').map(v=>v.trim()).filter(Boolean).map(v=>{const i=v.indexOf('=');return [v.slice(0,i),decodeURIComponent(v.slice(i+1))]}));next();});
app.get('/healthz',(req,res)=>res.json({ok:true,service:'madda-auth-api'}));
app.post('/api/auth/register',async(req,res)=>{
 try{
  const name=String(req.body.name||'').trim(),email=String(req.body.email||'').trim().toLowerCase(),password=String(req.body.password||'');
  if(name.length<2||name.length>80)return res.status(400).json({error:'Enter a name between 2 and 80 characters.'});
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)||email.length>254)return res.status(400).json({error:'Enter a valid email address.'});
  if(password.length<10||password.length>128)return res.status(400).json({error:'Use a password between 10 and 128 characters.'});
  const passwordHash=await bcrypt.hash(password,12);
  const result=await pool.query("INSERT INTO users(name,email,password_hash) VALUES($1,$2,$3) RETURNING *",[name,email,passwordHash]);
  const user=await issueSession(result.rows[0],res);
  return res.status(201).json({user,notice:'Your account is created. Email verification will be enabled when MADDA connects its email delivery provider.'});
 }catch(e){if(e.code==='23505')return res.status(409).json({error:'An account with this email already exists. Sign in instead.'});console.error('register failed',e);return res.status(500).json({error:'We could not create your account. Please try again.'});}
});
app.post('/api/auth/login',async(req,res)=>{
 try{
  const email=String(req.body.email||'').trim().toLowerCase(),password=String(req.body.password||'');
  const result=await pool.query('SELECT * FROM users WHERE email=$1',[email]);
  const user=result.rows[0];
  const valid=user&&await bcrypt.compare(password,user.password_hash);
  if(!valid)return res.status(401).json({error:'Email or password is incorrect.'});
  const safe=await issueSession(user,res);
  return res.json({user:safe});
 }catch(e){console.error('login failed',e);return res.status(500).json({error:'Sign-in is temporarily unavailable.'});}
});
app.get('/api/auth/me',async(req,res)=>{
 try{const user=await currentUser(req);if(!user)return res.status(401).json({error:'Not signed in'});res.json({user:cleanUser(user)});}
 catch(e){console.error('session lookup failed',e);res.status(500).json({error:'Could not verify session'});}
});
app.post('/api/auth/logout',async(req,res)=>{
 try{const token=req.cookies?.[cookieName];if(token)await pool.query('DELETE FROM sessions WHERE token_hash=$1',[hashToken(token)]);res.clearCookie(cookieName,{httpOnly:true,secure:true,sameSite:'none',path:'/'});res.status(204).end();}
 catch(e){console.error('logout failed',e);res.status(500).json({error:'Could not sign out'});}
});
app.use((req,res)=>res.status(404).json({error:'Not found'}));
init().then(()=>app.listen(PORT,()=>console.log('MADDA auth API listening on '+PORT))).catch(e=>{console.error('startup failed',e);process.exit(1)});
