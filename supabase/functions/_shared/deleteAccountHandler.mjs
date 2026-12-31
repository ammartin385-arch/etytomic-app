export function createDeleteAccountHandler({enabled=false,verifyUser,revokeSessions=async()=>{},deleteAnalytics,deleteAuthUser,now=()=>Date.now(),allowedOrigins=['https://etytomic.com','https://www.etytomic.com','capacitor://localhost']}={}){
 return async request=>{
  const origin=request.headers.get('Origin');
  const headers={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin'};
  if(origin&&allowedOrigins.includes(origin)){headers['Access-Control-Allow-Origin']=origin;headers['Access-Control-Allow-Headers']='authorization,apikey,content-type,x-client-info';headers['Access-Control-Allow-Methods']='POST, OPTIONS';}
  const response=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
  if(origin&&!allowedOrigins.includes(origin))return response({error:'Origin not allowed.'},403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(request.method!=='POST')return response({error:'Method not allowed.'},405);
  if(!enabled)return response({error:'Account deletion is not enabled yet. No account data was deleted.'},503);
  const authorization=request.headers.get('Authorization')||'';
  if(!authorization.startsWith('Bearer '))return response({error:'Log in again before deleting your account.'},401);
  let body;try{body=await request.json();}catch{return response({error:'Invalid request.'},400);}
  if(!body||typeof body!=='object'||Array.isArray(body)||body.confirmation!=='DELETE'||Object.keys(body).some(key=>key!=='confirmation'))return response({error:'Confirm deletion of your own account.'},400);
  try{
   const identity=await verifyUser(authorization.slice(7));
   if(!identity?.id)return response({error:'Log in again before deleting your account.'},401);
   const age=now()/1000-identity.passwordAuthenticatedAt;
   if(!Number.isFinite(age)||age<0||age>300)return response({error:'Verify your current password again before deleting your account.'},403);
   await revokeSessions(identity);
   await deleteAnalytics(identity.id);
   await deleteAuthUser(identity.id);
   return response({deleted:true,userId:identity.id});
  }catch{return response({error:'Deletion could not be completed. Your account may still exist. Contact support or try again.'},500);}
 };
}
