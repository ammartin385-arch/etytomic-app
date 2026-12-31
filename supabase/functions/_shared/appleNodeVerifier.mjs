// Fixed first-party HTTPS endpoint, never a caller-supplied URL. The compatible
// Node runtime runs Apple's unchanged official verifier with online checks.
export async function verifySignedData(kind,signedData,environment,{fetcher=fetch}={}){
 if(!['Sandbox','Production'].includes(environment))throw Error('Invalid environment.');
 if(!['transaction','notification'].includes(kind)||typeof signedData!=='string'||signedData.length>25000)throw Error('Invalid verification request.');
 const response=await fetcher(environment==='Sandbox'?'https://etytomic.com/api/apple-verify-sandbox':'https://etytomic.com/api/apple-verify-production',{
  method:'POST',redirect:'error',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({kind,signedData}),signal:AbortSignal.timeout(65000)
 });
 if(!response.ok)throw Error('Apple verification unavailable.');
 const result=await response.json();
 if(result?.verified!==true||result.environment!==environment||result.kind!==kind||!result.payload||typeof result.payload!=='object'||Array.isArray(result.payload))throw Error('Apple verification failed.');
 return result.payload;
}

export function verifySandboxSignedData(kind,signedData,options){return verifySignedData(kind,signedData,'Sandbox',options);}
export async function verifyReleaseSignedData(kind,signedData,staging){
 if(staging)return verifySandboxSignedData(kind,signedData);
 try{return await verifySignedData(kind,signedData,'Production');}
 catch{return verifySandboxSignedData(kind,signedData);}
}
