import {test,expect} from '@playwright/test';
test('website allows all 44 guest answers, results, reload and optional registration; mentorship stays private',async({page})=>{
 const errors=[],external=[];page.on('pageerror',error=>errors.push(error.message));page.on('request',request=>{if(!request.url().startsWith('http://127.0.0.1:5180/')&&!request.url().startsWith('data:'))external.push(request.url());});
 await page.goto('/');await expect(page.getByRole('heading',{name:'Begin your alignment check-in.',exact:true})).toBeVisible();await expect(page.getByText(/No registration required/)).toBeVisible();await page.getByRole('button',{name:'Start Assessment',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Before you begin',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Start Alignment Assessment',exact:true}).click();
 for(let section=0;section<11;section++){
  await expect(page.getByRole('button',{name:'7',exact:true})).toHaveCount(4);
  for(const button of await page.getByRole('button',{name:'7',exact:true}).all())await button.click();
  await page.getByRole('button',{name:section===10?/results/i:/continue/i}).last().click();
 }
 await expect(page.getByRole('heading',{name:'Your alignment reflection',exact:true})).toBeVisible();await expect(page.getByRole('heading',{name:'Keep your results. Continue your journey.',exact:true})).toBeVisible();await expect(page.getByText('Your results are connected to your account.',{exact:true})).toHaveCount(0);
 await page.reload();await expect(page.getByRole('heading',{name:'Your alignment reflection',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Create account or log in to save',exact:true}).click();await page.getByRole('button',{name:'Back to my results',exact:true}).click();await expect(page.getByRole('heading',{name:'Your alignment reflection',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Mentorship settings',exact:true}).click();await page.getByText('Send a one-time email report',{exact:true}).click();await expect(page.getByRole('heading',{name:'Grow with a mentor.',exact:true})).toBeVisible();await expect(page.getByText(/Alignment: [0-9]+\.[0-9] \/ 10/)).toBeVisible();await expect(page.locator('.mentor-report')).toContainText('CATEGORY BREAKDOWN');await expect(page.locator('.mentor-report')).toContainText('BEATITUDE & SCRIPTURE');await expect(page.locator('.mentor-report')).toContainText('ONE FAITHFUL NEXT STEP');await page.getByLabel('Mentor’s email').fill('mentor@example.com');await page.getByRole('checkbox').check();await expect(page.getByRole('button',{name:'Open email draft',exact:true})).toBeDisabled();expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);await page.screenshot({path:'docs/screenshots/website-mentorship.png',fullPage:true});
 await page.getByRole('button',{name:'Premium',exact:true}).click();await expect(page.getByRole('button',{name:'Mentorship settings',exact:true})).toBeVisible();
 expect(errors).toEqual([]);expect(external.filter(url=>!['fonts.googleapis.com','fonts.gstatic.com','cdn.tailwindcss.com'].includes(new URL(url).hostname))).toEqual([]);
});

test('guest can log in and explicitly save the same result; mocked backend receives scores only',async({page})=>{
 const user={id:'ed4bc04a-74a1-49bb-b5f4-d680f651c858',email:'test@example.com',email_confirmed_at:'2026-12-01T00:00:00Z',app_metadata:{},user_metadata:{},aud:'authenticated',role:'authenticated'};
 const jwt=[{alg:'HS256',typ:'JWT'},{sub:user.id,exp:Math.floor(Date.now()/1000)+3600,role:'authenticated'}].map(value=>Buffer.from(JSON.stringify(value)).toString('base64url')).join('.')+'.test';let inserted=null;
 await page.route('https://etytomic.com/**',async route=>{const url=new URL(route.request().url());const response=await page.request.get('http://127.0.0.1:5180'+url.pathname+url.search);await route.fulfill({response});});
 await page.route('https://trmvlobqxgjathjmkdin.supabase.co/**',async route=>{const request=route.request(),url=new URL(request.url());let body=[];
  if(url.pathname.endsWith('/token'))body={access_token:jwt,refresh_token:'test-refresh',expires_in:3600,token_type:'bearer',user};
  else if(url.pathname.endsWith('/user'))body=user;
  else if(url.pathname.includes('/profiles'))body={subscription_status:'active'};
  else if(url.pathname.includes('/assessment_results')&&request.method()==='POST'){inserted=request.postDataJSON();body=inserted;}
  else if(url.pathname.includes('/assessment_results'))body=inserted?[inserted]:[];
  await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(body)});
 });
 await page.addInitScript(()=>{const answers={};for(let section=0;section<11;section++)for(let question=0;question<4;question++)answers[`${section}-${question}`]=7;localStorage.setItem('etytomic-web-guest-v1',JSON.stringify({version:1,answers,completed:true,pending:{id:'c8052474-0f63-4e9b-98af-3f4c8bd5a984',created_at:'2026-12-29T12:00:00Z',ownerId:null},updatedAt:Date.now()}));});
 await page.goto('https://etytomic.com/');await expect(page.getByRole('heading',{name:'Your alignment reflection',exact:true})).toBeVisible();await page.getByRole('button',{name:'Create account or log in to save',exact:true}).click();
 const form=page.locator('form').filter({has:page.getByRole('heading',{name:'Log In',exact:true})});await form.getByLabel('Email',{exact:true}).fill('test@example.com');await form.getByLabel('Password',{exact:true}).fill('test-password');await form.getByRole('button',{name:'Log In',exact:true}).click();
 await expect(page.getByRole('button',{name:'Save results to my account',exact:true})).toBeVisible();expect(inserted).toBeNull();await page.getByRole('button',{name:'Save results to my account',exact:true}).click();await expect(page.getByRole('heading',{name:'Your results are saved.',exact:true})).toBeVisible();expect(Object.keys(inserted).sort()).toEqual(['created_at','id','score_snapshot','user_id']);expect(inserted.id).toBe('c8052474-0f63-4e9b-98af-3f4c8bd5a984');expect(inserted.user_id).toBe(user.id);expect(inserted.score_snapshot.subScores).toBeTruthy();
 await page.getByRole('button',{name:'Mentorship settings',exact:true}).click();await page.getByText('Send a one-time email report',{exact:true}).click();await expect(page.locator('.mentor-report')).toContainText('CATEGORY BREAKDOWN');await expect(page.locator('.mentor-report')).toContainText('BEATITUDE & SCRIPTURE');await expect(page.locator('.mentor-report')).toContainText('ONE FAITHFUL NEXT STEP');await page.getByLabel('Mentor’s email').fill('mentor@example.com');await expect(page.getByRole('button',{name:'Open email draft',exact:true})).toBeDisabled();await page.getByRole('checkbox').check();await expect(page.getByRole('button',{name:'Open email draft',exact:true})).toBeEnabled();
});
