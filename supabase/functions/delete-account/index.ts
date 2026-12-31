import {createClient} from 'npm:@supabase/supabase-js@2.49.4';
import {createDeleteAccountHandler} from '../_shared/deleteAccountHandler.mjs';
const url=Deno.env.get('SUPABASE_URL')||'';
const anon=Deno.env.get('SUPABASE_ANON_KEY')||'';
const service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')||'';
const enabled=url==='https://vuzrrcrlvudomhvktfcu.supabase.co'||url==='https://trmvlobqxgjathjmkdin.supabase.co'||Deno.env.get('ACCOUNT_DELETION_ENABLED')==='true';
const admin=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
Deno.serve(createDeleteAccountHandler({enabled,
 async verifyUser(token:string){
  const client=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error}=await client.auth.getUser(token);if(error||!data.user)return null;
  const authenticated=createClient(url,anon,{auth:{persistSession:false,autoRefreshToken:false},global:{headers:{Authorization:`Bearer ${token}`}}});
  const {data:active,error:sessionError}=await authenticated.rpc('account_session_active');
  if(sessionError||active!==true)return null;
  // Parse claims only AFTER GoTrue validates this exact token; decoded claims alone never authorize deletion.
  const encoded=token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');
  const claims=JSON.parse(atob(encoded.padEnd(Math.ceil(encoded.length/4)*4,'=')));
  const passwordAuthenticatedAt=Math.max(0,...(Array.isArray(claims.amr)?claims.amr:[]).filter((item:{method:string})=>item.method==='password').map((item:{timestamp:number})=>Number(item.timestamp)));
  return {id:data.user.id,passwordAuthenticatedAt,token};
 },
 async revokeSessions(identity:{token:string}){
  const {error}=await admin.auth.admin.signOut(identity.token,'global');if(error)throw error;
 },
 async deleteAnalytics(userId:string){
  // Foreign keys anonymize these on auth deletion; remove the signed-in user's rows first instead.
  for(const table of ['page_views','analytics_events']){const {error}=await admin.from(table).delete().eq('user_id',userId);if(error)throw error;}
 },
 async deleteAuthUser(userId:string){
  // Audited live FKs cascade profiles, results/answers, journals, reminders and delivery logs.
  // GoTrue rejects deletion when owned Storage objects require cleanup. Never claim success on an error.
  const {error}=await admin.auth.admin.deleteUser(userId);if(error)throw error;
 }
}));
