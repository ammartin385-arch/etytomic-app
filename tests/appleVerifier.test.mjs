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

import {verifySandboxSignedData} from '../supabase/functions/_shared/appleNodeVerifier.mjs';
test('edge delegation uses only fixed first-party TLS endpoint and rejects failed or mismatched responses',async()=>{
 const fetcher=async(url,options)=>{assert.equal(url,'https://etytomic.com/api/apple-verify-sandbox');assert.equal(options.redirect,'error');assert.deepEqual(JSON.parse(options.body),{kind:'transaction',signedData:'test'});return Response.json({verified:true,environment:'Sandbox',kind:'transaction',payload:{transactionId:'123'}});};
 assert.deepEqual(await verifySandboxSignedData('transaction','test',{fetcher}),{transactionId:'123'});
 for(const body of [{verified:false},{verified:true,environment:'Production',kind:'transaction',payload:{}},{verified:true,environment:'Sandbox',kind:'notification',payload:{}}])await assert.rejects(()=>verifySandboxSignedData('transaction','test',{fetcher:async()=>Response.json(body)}));
 await assert.rejects(()=>verifySandboxSignedData('transaction','test',{fetcher:async()=>new Response('',{status:400})}));
});

import {createSignedDataVerifier} from '../server/appleVerifier.mjs';
import {createVerificationRoute} from '../server/appleVerificationRoute.mjs';
test('production verification environment is fixed by the server and cannot be chosen in request data',async()=>{
 const payload={environment:'Production',transactionId:'123'};const verify=createSignedDataVerifier({verifyAndDecodeTransaction:async()=>payload},'Production');
 assert.equal((await verify({kind:'transaction',signedData:'test'})).environment,'Production');
 await assert.rejects(()=>verify({kind:'transaction',signedData:'test',environment:'Sandbox'}));
});
test('HTTP verification route enforces method and size without invoking the verifier',async()=>{
 let calls=0;const handler=createVerificationRoute(async()=>{calls++;return {verified:true};});
 const res=()=>({headers:{},setHeader(name,value){this.headers[name]=value;},status(value){this.code=value;return this;},json(value){this.body=value;return this;}});
 const get=res();await handler({method:'GET',headers:{}},get);assert.equal(get.code,405);
 const large=res();await handler({method:'POST',headers:{'content-length':'90000'}},large);assert.equal(large.code,413);assert.equal(calls,0);
 const post=res();await handler({method:'POST',headers:{},body:{kind:'transaction',signedData:'test'}},post);assert.equal(post.code,200);assert.equal(post.headers['Cache-Control'],'no-store');
});
