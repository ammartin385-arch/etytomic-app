export const APPLE_PRODUCT='com.etytomic.alignment.premium.monthly';
// Call only AFTER Apple's official SignedDataVerifier verifies the JWS.
export function verifiedEntitlement(transaction,{userId,environment,now=Date.now()}={}){
 if(!transaction||transaction.bundleId!=='com.etytomic.alignment'||transaction.environment!==environment||transaction.productId!==APPLE_PRODUCT||transaction.type!=='Auto-Renewable Subscription')throw Error('Unexpected purchase.');
 const account=transaction.appAccountToken?.toLowerCase();
 if(!userId||account!==userId.toLowerCase())throw Error('This purchase belongs to a different Etytomic account.');
 for(const key of ['transactionId','originalTransactionId'])if(typeof transaction[key]!=='string'||!/^\d{1,40}$/.test(transaction[key]))throw Error('Invalid transaction.');
 for(const key of ['expiresDate','signedDate'])if(!Number.isSafeInteger(transaction[key])||transaction[key]<=0)throw Error('Invalid transaction date.');
 if(transaction.signedDate>now+300000)throw Error('Invalid transaction date.');
 if(transaction.revocationDate!=null&&(!Number.isSafeInteger(transaction.revocationDate)||transaction.revocationDate<=0))throw Error('Invalid revocation date.');
 return {user_id:userId,environment,product_id:APPLE_PRODUCT,transaction_id:transaction.transactionId,original_transaction_id:transaction.originalTransactionId,expires_at:new Date(transaction.expiresDate).toISOString(),revoked_at:transaction.revocationDate?new Date(transaction.revocationDate).toISOString():null,signed_at:new Date(transaction.signedDate).toISOString()};
}
export function createApplePurchaseHandler({enabled=false,environment,verifyUser,verifyTransaction,record,allowReviewSandbox=false,onFailure=()=>{},allowedOrigins=['https://etytomic.com','https://www.etytomic.com','capacitor://localhost']}={}){
 return async request=>{
  const origin=request.headers.get('Origin');const headers={'Content-Type':'application/json','Cache-Control':'no-store','Vary':'Origin'};
  if(origin&&allowedOrigins.includes(origin))Object.assign(headers,{'Access-Control-Allow-Origin':origin,'Access-Control-Allow-Headers':'authorization,apikey,content-type,x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS'});
  const respond=(body,status=200)=>new Response(JSON.stringify(body),{status,headers});
  if(origin&&!allowedOrigins.includes(origin))return respond({error:'Origin not allowed.'},403);
  if(request.method==='OPTIONS')return new Response(null,{status:204,headers});
  if(request.method!=='POST')return respond({error:'Method not allowed.'},405);
  if(!enabled)return respond({error:'Apple purchases are not available yet.'},503);
  const auth=request.headers.get('Authorization')||'';if(!auth.startsWith('Bearer '))return respond({error:'Log in first.'},401);
  let body;try{if(Number(request.headers.get('Content-Length'))>30000)return respond({error:'Request too large.'},413);body=await request.json();}catch{return respond({error:'Invalid request.'},400);}
  if(!body||Array.isArray(body)||Object.keys(body).some(key=>key!=='signedTransaction')||typeof body.signedTransaction!=='string'||body.signedTransaction.length>25000)return respond({error:'Signed transaction required.'},400);
  let phase='account';
  try{
   const user=await verifyUser(auth.slice(7));if(!user?.id)return respond({error:'Log in again.'},401);
   phase='apple-verification';
   const verified=await verifyTransaction(body.signedTransaction);
   phase='purchase-validation';
   const entitlement=verifiedEntitlement(verified,{userId:user.id,environment:allowReviewSandbox&&environment==='Production'&&verified.environment==='Sandbox'?'Sandbox':environment});
   phase='record';
   const result=await record(entitlement);
   if(result?.recorded!==true||result.userId!==user.id)return respond({error:'Purchase could not be saved. Use Restore Purchases to retry.'},500);
   return respond({verified:true,userId:user.id,transactionId:verified.transactionId});
  }catch(error){onFailure({phase,status:Number.isInteger(error?.status)?error.status:null,runtimeHints:['not implemented','not supported','X509Certificate','checkIssued','publicKey','createPublicKey','KeyObject','crypto','JsonWebTokenError','invalid signature'].filter(hint=>String(error?.cause?.message||'').includes(hint)),code:typeof error?.code==='string'&&/^[A-Z0-9_]{1,40}$/.test(error.code)?error.code:null});return respond({error:'Purchase could not be verified for this account. Use Restore Purchases or contact support.'},400);}
 };
}
