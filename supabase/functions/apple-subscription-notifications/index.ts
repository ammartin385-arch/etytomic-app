import {createClient} from 'npm:@supabase/supabase-js@2.49.4';
import {verifyReleaseSignedData} from '../_shared/appleNodeVerifier.mjs';
import {verifiedEntitlement} from '../_shared/applePurchaseHandler.mjs';
const url=Deno.env.get('SUPABASE_URL')||'';
const staging=url==='https://vuzrrcrlvudomhvktfcu.supabase.co';
const environment=staging?'Sandbox':'Production';
const enabled=staging||url==='https://trmvlobqxgjathjmkdin.supabase.co';
const admin=createClient(url,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false,autoRefreshToken:false}});
Deno.serve(async request=>{
 const response=(body:unknown,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
 if(request.method!=='POST')return response({error:'Method not allowed'},405);
 if(!enabled)return response({error:'Not enabled'},503);
 try{
  if(Number(request.headers.get('Content-Length'))>60000)return response({error:'Request too large'},413);
  const body=await request.json();
  if(typeof body?.signedPayload!=='string'||body.signedPayload.length>50000)return response({error:'Signed notification required'},400);
  // Authentication is Apple's verified JWS, never a decoded-but-unverified claim.
  const notification=await verifyReleaseSignedData('notification',body.signedPayload,staging);
  if(notification.notificationType==='TEST')return response({received:true});
  if(!notification.data?.signedTransactionInfo)return response({received:true});
  const transaction=await verifyReleaseSignedData('transaction',notification.data.signedTransactionInfo,staging);
  const account=transaction.appAccountToken?.toLowerCase();
  if(!account||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(account))return response({received:true});
  const payload=verifiedEntitlement(transaction,{userId:account,environment:!staging&&transaction.environment==='Sandbox'?'Sandbox':environment});
  const user=await admin.auth.admin.getUserById(account);
  // A deleted account must stay deleted, including on a later renewal webhook.
  if(user.error||!user.data.user)return response({received:true});
  const {error}=await admin.rpc('record_apple_entitlement',{payload});
  if(error)return response({error:'Unable to record notification'},500);
  return response({received:true});
 }catch{return response({error:'Invalid signed notification'},400);}
});
