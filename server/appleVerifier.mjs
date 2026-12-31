import {SignedDataVerifier,Environment} from '@apple/app-store-server-library';
import {appleRoots} from '../supabase/functions/_shared/appleRoots.mjs';

// No database credentials, account access or entitlement writes. This endpoint
// supplies Apple's official verifier on Node; Supabase still authorizes/saves.
const verifier=new SignedDataVerifier(appleRoots,true,Environment.SANDBOX,'com.etytomic.alignment');
export function createSignedDataVerifier(apple,environment){
 return async body=>{
  if(!body||Array.isArray(body)||Object.keys(body).some(key=>!['kind','signedData'].includes(key))||!['transaction','notification'].includes(body.kind)||typeof body.signedData!=='string'||body.signedData.length<1||body.signedData.length>25000)throw Error('Invalid verification request.');
  const payload=await apple[body.kind==='transaction'?'verifyAndDecodeTransaction':'verifyAndDecodeNotification'](body.signedData);
  return {verified:true,environment,kind:body.kind,payload};
 };
}
export function createSandboxVerifier(apple=verifier){return createSignedDataVerifier(apple,'Sandbox');}
export const verifySandbox=createSandboxVerifier();
