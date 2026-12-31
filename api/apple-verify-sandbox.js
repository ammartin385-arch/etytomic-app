import {verifySandbox} from '../server/appleVerifier.mjs';
import {createVerificationRoute} from '../server/appleVerificationRoute.mjs';
export const config={maxDuration:60};
export default createVerificationRoute(verifySandbox);
