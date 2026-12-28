const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const server=http.createServer((request,response)=>{
 const name=request.url.split('?')[0].slice(1)||'index.html';
 const file=path.join(__dirname,'public',name);
 if(!/^[\w.-]+$/.test(name)||!fs.existsSync(file))return response.writeHead(404).end();
 const mime={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml',json:'application/json'};
 response.setHeader('Content-Type',mime[path.extname(name).slice(1)]+';charset=utf-8');
 response.end(fs.readFileSync(file));
});
(async()=>{
 const browser=await chromium.launch(process.env.BROWSER_CHANNEL?{channel:process.env.BROWSER_CHANNEL}:{});
 try{
  const page=await browser.newPage();
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const url=process.argv[2]||'http://127.0.0.1:'+server.address().port+'/';
  await page.goto(url+'#methods');
  await page.click('#allMethods',{timeout:10000});
  const result=await page.evaluate(async()=>{
   const next=()=>new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}));
   const fail=[];
   for(const [i,r] of handbook.entries()){
    const [join,open]=document.querySelectorAll('#lesson-'+i+' button');
    join.click();
    if(!document.querySelector('#inUse').textContent.includes(r.title))fail.push(r.title);
    join.click();
    const wait=next();
    open.click();
    await wait;
    if(location.hash!=='#'+r.page)fail.push(r.title);
    if(r.page!=='plan'&&($('pane-'+r.page).hidden||!$('context-'+r.page).textContent.includes(r.title)))fail.push(r.title);
    if(r.control&&(r.control==='treatment'?$('treatment').selectedIndex:+$(r.control).value)!==r.i)fail.push(r.title);
    const done=next();location.hash='methods';await done;
   }
   return {fail,counts:inspirations.map((_,i)=>handbook.filter(r=>r.source===i+1).length)};
  });
  assert.deepEqual(result.counts,[38,28,18,7,15,19]);
  assert.deepEqual(result.fail,[]);
  console.log('Verified all article actions',result.counts);
  const go=async name=>{await page.click('.practiceTabs a[href="#'+name+'"]');await page.waitForSelector('#pane-'+name)};
  await go('diagnose');
  for(const [id,n] of Object.entries({cpc:3,cpa:10,ectr:2,ecvr:10,inst:100,day7:25,paid:20,repay:10,spend:100,production:20,iaaRevenue:70,iapRevenue:110}))await page.fill('#'+id,String(n));
  const text=id=>page.innerText('#'+id);
  assert.match(await text('bidResult'),/60\.00[\s\S]*20\.00/);
  assert.match(await text('funnel'),/25\.00%[\s\S]*50\.00%[\s\S]*180\.00%[\s\S]*50\.00%/);
  await page.fill('#paid','101');
  assert.match(await text('funnel'),/请核对/);
  await page.fill('#paid','20');
  await page.fill('#starts','0');
  assert.doesNotMatch(await text('funnel'),/Infinity|NaN/);
  await go('audience');await page.click('#fillRadar');await page.click('#applyTop');
  await page.selectOption('#revenue','0');await page.fill('#adRatio','65');
  await go('design');await page.fill('#customLine','检查生成稿');await page.click('#applyShoot');
  await page.waitForSelector('#draft');
  const draft=await page.inputValue('#draft');
  for(const token of ['检查生成稿','里程碑','IAP 35%'])assert(draft.includes(token),token);
  assert.deepEqual(errors,[]);
  console.log('Metrics, radar and storyboard passed');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
