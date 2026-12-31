export async function requestAccountDeletion(client,{enabled=false,email,password,confirmation}={}){
 if(!enabled||!client)throw Error('Account deletion is not enabled in this preview. No account data was deleted.');
 if(confirmation!=='DELETE')throw Error('Type DELETE to confirm permanent account deletion.');
 if(!email||!password)throw Error('Enter your current password to verify your identity.');
 const {data:before,error:beforeError}=await client.auth.getUser();
 if(beforeError||!before.user||before.user.email?.toLowerCase()!==email.toLowerCase())throw Error('Log in to the account you want to delete.');
 const owner=before.user.id;
 const {data:authenticated,error:authError}=await client.auth.signInWithPassword({email,password});
 if(authError||authenticated.user?.id!==owner)throw Error('Your identity could not be verified. No account data was deleted.');
 const {data,error}=await client.functions.invoke('delete-account',{body:{confirmation:'DELETE'}});
 if(error||data?.deleted!==true||data?.userId!==owner)throw Error('Deletion could not be confirmed. Your account may still exist. Please retry or contact support.');
 // Deletion is already confirmed. A local sign-out failure must not suggest that
 // the server account still exists; callers must clear their own account UI/data.
 let localSessionCleared=false;
 try{const result=await client.auth.signOut({scope:'local'});localSessionCleared=!result?.error;}catch{}
 return {userId:owner,localSessionCleared};
}
export function createAccountSafety(React){
 const e=React.createElement;
 return function AccountSafety({user,client,deletionEnabled=false,onDeleted,onAuth,onLegal,onClose}){
  const[open,setOpen]=React.useState(false),[password,setPassword]=React.useState(''),[confirmation,setConfirmation]=React.useState(''),[busy,setBusy]=React.useState(false),[error,setError]=React.useState('');
  async function submit(event){event.preventDefault();if(busy)return;setBusy(true);setError('');try{await requestAccountDeletion(client,{enabled:deletionEnabled,email:user?.email,password,confirmation});setPassword('');setConfirmation('');await onDeleted?.();}catch(err){setError(err.message);}finally{setBusy(false);}}
  return e('section',{className:'account-safety'},e('p',{className:'eyebrow'},'Your account & privacy'),e('h2',null,'Your journey. Your choices.'),e('p',null,'Saving is optional. You choose when to save an assessment or share a mentor report.'),e('div',{className:'account-safety-links'},...['privacy','terms','disclaimer'].map(page=>e('button',{type:'button',key:page,onClick:()=>onLegal(page)},page==='privacy'?'Privacy policy':page==='terms'?'Terms of use':'Assessment disclaimer')),e('a',{href:'mailto:support@etytomic.com'},'Contact support')),!user?e('button',{type:'button',className:'button secondary',onClick:onAuth},'Log in to manage your account'):e('div',null,e('p',null,user.email),e('h3',null,'Delete your account'),e('p',null,'Account deletion permanently removes your account and associated data covered by the deletion policy. Clearing this device only removes its local assessment. Subscriptions must be managed separately; deleting an account does not automatically cancel billing.'),deletionEnabled?(!open?e('button',{type:'button',className:'button secondary',onClick:()=>setOpen(true)},'Review account deletion'):e('form',{onSubmit:submit},e('label',null,'Current password',e('input',{type:'password',autoComplete:'current-password',required:true,value:password,onChange:event=>setPassword(event.target.value)})),e('label',null,'Type DELETE to confirm',e('input',{autoComplete:'off',required:true,value:confirmation,onChange:event=>setConfirmation(event.target.value)})),e('button',{type:'submit',className:'button secondary',disabled:busy||confirmation!=='DELETE'||!password},busy?'Deleting…':'Permanently delete my account'),e('button',{type:'button',disabled:busy,onClick:()=>{setOpen(false);setPassword('');setConfirmation('');setError('');}},'Keep my account'))):e('p',{className:'fine'},'Self-service account deletion is not enabled in this preview. No deletion request is sent. This must be enabled and verified before App Store release.')),error&&e('p',{role:'alert'},error),onClose&&e('button',{type:'button',className:'text-button',disabled:busy,onClick:onClose},'Back'));
 };
}
