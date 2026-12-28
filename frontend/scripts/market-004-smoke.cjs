const { chromium }=require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const assert=require('node:assert/strict');
const BASE=process.env.M4_PREVIEW_URL || 'http://localhost:4224';
const screenshotDir=process.env.M4_SCREENSHOT_DIR;
const path=require('node:path');
const fs=require('node:fs');
if (screenshotDir) fs.mkdirSync(screenshotDir,{recursive:true});
(async()=>{
 const browser=await chromium.launch({headless:true, ...(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE} : {})});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[]; page.on('pageerror',e=>errors.push(e.message));
 const checks=[];
 const check=async(label,fn)=>{await fn();checks.push(label);console.log('PASS',label)};
 await check('Vietnamese direct route, headline, locale, canonical and hreflang',async()=>{
   await page.goto(BASE+'/ai-automation');
   await page.getByRole('heading',{name:'Tự động hóa công việc lặp lại, vận hành có kiểm soát.'}).waitFor();
   assert.equal(await page.locator('html').getAttribute('lang'),'vi');
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://solution4u.top/ai-automation');
   assert.equal(await page.locator('link[data-automation-hreflang]').count(),2);
 });
 await check('English switch and independent locale metadata',async()=>{
   await page.getByRole('link',{name:'EN',exact:true}).click();
   await page.getByRole('heading',{name:'Make repetitive business work flow reliably.'}).waitFor();
   assert.equal(await page.locator('html').getAttribute('lang'),'en');
   assert.equal(new URL(page.url()).pathname,'/en/ai-automation');
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://solution4u.top/en/ai-automation');
   assert.equal(await page.locator('link[data-automation-hreflang]').count(),2);
 });
 if (screenshotDir) await page.screenshot({path:path.join(screenshotDir,'market004-en-desktop.png'),fullPage:true});
 await check('Service-specific CTA preselects and focuses intake',async()=>{
   await page.getByRole('button',{name:'Discuss document automation',exact:true}).click();
   assert.equal(await page.locator('select[name=interest]').inputValue(),'document');
   assert.equal(await page.evaluate(()=>document.activeElement.id),'discovery');
   assert(await page.getByRole('button',{name:'Open email draft'}).isDisabled());
   await page.getByRole('button',{name:'Discuss CRM automation',exact:true}).click();
   assert.equal(await page.locator('select[name=interest]').inputValue(),'crm');
 });
 await check('Invalid email and missing acknowledgement block draft',async()=>{
   await page.locator('input[name=fullName]').fill('Test Example');
   await page.locator('input[name=email]').fill('invalid');
   await page.locator('input[name=company]').fill('Test Co');
   await page.locator('textarea[name=problem]').fill('Need CRM & routing? synthetic test');
   await page.locator('input[name=acknowledged]').check();
   assert(await page.getByRole('button',{name:'Open email draft'}).isDisabled());
   await page.locator('input[name=email]').fill('test@example.com');
   await page.locator('input[name=acknowledged]').uncheck();
   assert(await page.getByRole('button',{name:'Open email draft'}).isDisabled());
 });
 await check('Valid form produces encoded mailto (no sending)',async()=>{
   await page.locator('input[name=acknowledged]').check();
   const href=await page.getByRole('link',{name:'Open email draft'}).getAttribute('href');
   const u=new URL(href);
   assert.equal(u.pathname,'nhan.nguyen@solution4u.top');
   assert(u.searchParams.get('subject').includes('AI Sales & CRM Automation'));
   assert(u.searchParams.get('body').includes('Need CRM & routing? synthetic test'));
   assert(u.searchParams.get('body').includes('https://solution4u.top/en/ai-automation'));
   assert.equal(await page.locator('input[type=file]').count(),0);
 });
 await check('English FAQ expands and language reset on original homepage',async()=>{
   await page.getByText('Are the reference workflows completed customer projects?',{exact:true}).click();
   assert(await page.getByText('No. The portfolio shows proposed designs.',{exact:false}).isVisible());
   await page.getByRole('link',{name:'Main website (VI)'}).click();
   await page.getByRole('heading',{name:'Quản lý công việc và tài liệu theo cách doanh nghiệp của bạn vận hành'}).waitFor();
   assert.equal(await page.locator('html').getAttribute('lang'),'vi');
   assert.equal(await page.locator('link[data-automation-hreflang]').count(),0);
 });
 await check('Original LawFirm and Document Platform navigation intact',async()=>{
   await page.locator('nav').getByRole('link',{name:'LawFirm',exact:true}).click();
   await page.waitForURL('**/products/lawfirm');
   await page.locator('nav').getByRole('link',{name:'Document Platform',exact:true}).click();
   await page.waitForURL('**/products/document-platform');
   await page.locator('nav').getByRole('link',{name:'Đặt demo',exact:true}).click();
   await page.waitForURL('**/demo');
   await page.locator('app-demo-request-form').waitFor();
 });
 await check('Mobile Vietnamese 360px, no horizontal overflow, CTA works',async()=>{
   await page.setViewportSize({width:360,height:780});
   await page.goto(BASE+'/ai-automation');
   await page.getByRole('heading',{name:'Tự động hóa công việc lặp lại, vận hành có kiểm soát.'}).waitFor();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.getByRole('button',{name:'Trao đổi về tài liệu',exact:true}).click();
   assert.equal(await page.locator('select[name=interest]').inputValue(),'document');
   if (screenshotDir) await page.screenshot({path:path.join(screenshotDir,'market004-vi-mobile.png'),fullPage:true});
 });
 await check('Mobile English direct route, no horizontal overflow',async()=>{
   await page.goto(BASE+'/en/ai-automation');
   await page.getByRole('heading',{name:'Make repetitive business work flow reliably.'}).waitFor();
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 });
 await check('No page runtime errors',async()=>assert.deepEqual(errors,[]));
 console.log('RESULT',checks.length+' checks passed');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
