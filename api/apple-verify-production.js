import {verifyProduction} from '../server/appleProductionVerifier.mjs';
import {createVerificationRoute} from '../server/appleVerificationRoute.mjs';
export const config={maxDuration:60};
export default createVerificationRoute(verifyProduction);
