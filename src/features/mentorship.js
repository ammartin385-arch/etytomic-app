import {createMentorReporting} from '../../packages/etytomic-shared/mentorship.js';
let reporting=createMentorReporting();
export function configureMentorGuidance(provider){reporting=createMentorReporting(provider);}
export function mentorReport(row){return reporting.mentorReport(row);}
export function mentorEmail(options){return reporting.mentorEmail(options);}
