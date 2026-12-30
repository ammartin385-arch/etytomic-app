import test from 'node:test';import assert from 'node:assert/strict';
import {X509Certificate} from 'node:crypto';
import {appleRoots} from '../supabase/functions/_shared/appleRoots.mjs';
import {createSandboxVerifier} from '../server/appleVerifier.mjs';
test('Node runtime supports the certificate operation unavailable in the edge runtime',()=>{for(const data of appleRoots){const root=new X509Certificate(data);assert.equal(root.verify(root.publicKey),true);}});
test('verifier rejects malformed requests and propagates official verification failures',async()=>{
 let calls=0;const verify=createSandboxVerifier({verifyAndDecodeTransaction:async()=>{calls++;throw Error('not verified');}});
 for(const body of [null,[],{kind:'transaction',signedData:'x',environment:'Production'},{kind:'other',signedData:'x'},{kind:'transaction',signedData:'x'.repeat(25001)}])await assert.rejects(()=>verify(body));
 assert.equal(calls,0);await assert.rejects(()=>verify({kind:'transaction',signedData:'invalid'}));assert.equal(calls,1);
});
test('verified response preserves only the official decoded result and fixed environment',async()=>{
 const payload={environment:'Sandbox',transactionId:'123'};
 const verify=createSandboxVerifier({verifyAndDecodeTransaction:async data=>{assert.equal(data,'test');return payload;}});
 assert.deepEqual(await verify({kind:'transaction',signedData:'test'}),{verified:true,environment:'Sandbox',kind:'transaction',payload});
});
