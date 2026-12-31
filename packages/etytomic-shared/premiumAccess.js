// Both clients use the same server-derived entitlement. Legacy website billing
// remains unchanged until the additive Apple billing backend is deployed.
export async function premiumAccess(client,{enabled=false,profileStatus}={}){
 if(!enabled)return {premium:profileStatus==='active',website_subscription:profileStatus==='active',apple_subscription:false};
 const {data,error}=await client.rpc('premium_access');
 if(error||typeof data?.premium!=='boolean')throw Error('Your Premium access could not be verified. Please retry.');
 return data;
}
