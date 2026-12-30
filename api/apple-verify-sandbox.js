import {verifySandbox} from '../server/appleVerifier.mjs';

export const config={maxDuration:60};
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed.'});}
 if(Number(req.headers['content-length'])>30000)return res.status(413).json({error:'Request too large.'});
 try{
  const body=typeof req.body==='string'?JSON.parse(req.body):req.body;
  return res.status(200).json(await verifySandbox(body));
 }catch{return res.status(400).json({error:'Apple verification failed.'});}
}
