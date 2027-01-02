import{test,expect}from'@playwright/test';import{checkMentorDashboard}from'../shared/mentor-flow.mjs';
test('shared mentor dashboard preview, response consent, feedback, sharing and mobile layout',async({page})=>{await checkMentorDashboard(page,expect,{website:true});});
