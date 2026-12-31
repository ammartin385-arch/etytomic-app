import {SignedDataVerifier,Environment} from '@apple/app-store-server-library';
import {appleRoots} from '../supabase/functions/_shared/appleRoots.mjs';
import {createSignedDataVerifier} from './appleVerifier.mjs';
const verifier=new SignedDataVerifier(appleRoots,true,Environment.PRODUCTION,'com.etytomic.alignment',6854262411);
export const verifyProduction=createSignedDataVerifier(verifier,'Production');
