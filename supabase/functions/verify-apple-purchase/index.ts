import {createClient} from 'npm:@supabase/supabase-js@2.49.4';
import {verifyReleaseSignedData} from '../_shared/appleNodeVerifier.mjs';
import {createApplePurchaseHandler} from '../_shared/applePurchaseHandler.mjs';
const url=Deno.env.get('SUPABASE_URL')||'';
const staging=url==='https://vuzrrcrlvudomhvktfcu.supabase.co';
const environment=staging?'Sandbox':'Production';
const enabled=staging||url==='https://trmvlobqxgjathjmkdin.supabase.co';
const admin=createClient(url,Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,{auth:{persistSession:false,autoRefreshToken:false}});
Deno.serve(createApplePurchaseHandler({enabled,environment,allowReviewSandbox:!staging,
 // Log only diagnostic categories. Never log tokens, signed payloads or account identifiers.
 onFailure:(failure:unknown)=>console.error('apple-purchase-failure',JSON.stringify(failure)),
 async verifyUser(token:string){
  const client=createClient(url,Deno.env.get('SUPABASE_ANON_KEY')!,{auth:{persistSession:false,autoRefreshToken:false},global:{headers:{Authorization:`Bearer ${token}`}}});
  const {data,error}=await client.auth.getUser(token);if(error||!data.user)return null;
  const session=await client.rpc('account_session_active');if(session.error||session.data!==true)return null;
  return data.user;
 },
 verifyTransaction:(signed:string)=>verifyReleaseSignedData('transaction',signed,staging),
 async record(payload:unknown){const {data,error}=await admin.rpc('record_apple_entitlement',{payload});if(error)throw error;return data;}
}));
