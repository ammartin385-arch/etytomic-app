export const GUEST_KEY='etytomic-web-guest-v1';
export function readGuest(storage,questions,now=Date.now()){
 try{const value=JSON.parse(storage.getItem(GUEST_KEY));if(value?.version!==1||!Number.isFinite(value.updatedAt)||now-value.updatedAt>30*86400000||value.updatedAt>now+300000)return null;
 const answers=Object.fromEntries(questions.filter(q=>Number.isInteger(value.answers?.[q.id])&&value.answers[q.id]>=1&&value.answers[q.id]<=10).map(q=>[q.id,value.answers[q.id]]));
 const pending=value.pending;const validPending=pending&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(pending.id)&&Number.isFinite(Date.parse(pending.created_at));
 return {answers,completed:value.completed===true&&questions.every(q=>answers[q.id]!==undefined),pending:validPending?{id:pending.id,created_at:pending.created_at,ownerId:typeof pending.ownerId==='string'?pending.ownerId:null}:null};
 }catch{return null;}
}
export function writeGuest(storage,value){storage.setItem(GUEST_KEY,JSON.stringify({...value,version:1,updatedAt:Date.now()}));}
export async function saveGuestSnapshot(client,userId,pending,snapshot){
 if(!userId||!pending||!snapshot)throw Error('Log in and complete an assessment first.');
 if(pending.ownerId&&pending.ownerId!==userId)throw Error('This assessment belongs to another account.');
 const row={id:pending.id,user_id:userId,created_at:pending.created_at,score_snapshot:snapshot};
 const {data,error}=await client.from('assessment_results').insert(row).select('id,user_id,score_snapshot,created_at').single();
 if(!error)return data;
 if(error.code!=='23505')throw error;
 const existing=await client.from('assessment_results').select('id,user_id,score_snapshot,created_at').eq('id',pending.id).eq('user_id',userId).single();
 if(existing.error||existing.data?.user_id!==userId)throw Error('Could not verify the saved assessment.');
 const canonical=value=>Array.isArray(value)?value.map(canonical):value&&typeof value==='object'?Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonical(value[key])])):value;
 if(JSON.stringify(canonical(existing.data.score_snapshot))!==JSON.stringify(canonical(snapshot)))throw Error('Saved scores do not match this assessment.');
 return existing.data;
}
