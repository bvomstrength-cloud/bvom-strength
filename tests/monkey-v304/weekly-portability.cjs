'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const P=require('./platform.cjs');
const {profiles,checkpointTime}=require('./monkeys.cjs');

async function checkLayoff(p,source,now,e,details){
 // Use recorded times, independent of the application's last-workout calculation.
 const last=Math.max(...source.history.filter(h=>!h.gppOnly&&h.type!=='activity').map(h=>Date.parse(h.date)),
  ...(source.bb2?.events||[]).filter(x=>['WORKOUT_FINISHED','WORKOUT_INCOMPLETE'].includes(x.type)).map(x=>x.completedAt));
 assert.ok(Number.isFinite(last)&&last<=now,'invalid checkpoint timeline');
 const expected=source.programMode!=='free'&&now-last>=7*86400000;
 const coach=p.locator('#beeCoachOverlay');
 // Allow the scheduled 150 ms render and BB2's asynchronous History projection.
 if(source.bb2?.events?.length)await p.waitForFunction(()=>!!bvomBb2PreviewModule);
 if(expected)await coach.waitFor({state:'visible',timeout:5000});
 else await p.waitForTimeout(250);
 assert.equal(await p.evaluate(()=>Date.now()),now);
 assert.equal(await coach.isVisible(),expected,'layoff notice disagrees with checkpoint history');
 if(expected){
  const title=await p.evaluate(()=>bvomT('layoff.title'));
  assert.equal(await coach.locator('h2').textContent(),title);
  await coach.locator('button.beeCoachClose').click();
  await coach.waitFor({state:'detached'});
  assert.equal(await p.evaluate(()=>localStorage.getItem('bvom_bee_layoff_ack')),String(last));
  e.action('layoff-acknowledged',{...details,last,now});
  console.log('LAYOFF',details.name,details.week,details.phase);
 }
 return expected;
}

async function diagnose(p,base,details,error){
 const ui=await p.evaluate(()=>{
  const button=document.querySelector('button[onclick="exportBackup()"]'),r=button?.getBoundingClientRect();
  const hit=r&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);
  return {now:new Date().toISOString(),tab:document.querySelector('.tab.on')?.dataset.tab,
   target:button?.outerHTML,hit:hit?.outerHTML.slice(0,250),
   overlays:[...document.querySelectorAll('.bvomModalOverlay,.beeCoachOverlay,[role=dialog]')]
    .map(o=>({id:o.id,classes:o.className,text:o.innerText.slice(0,300)}))};
 }).catch(()=>null);
 console.error('CHECKPOINT FAILED',details,error.message,ui);
 fs.writeFileSync(base+'.json',JSON.stringify({...details,error:error.stack,ui},null,2));
 await p.screenshot({path:base+'.png',timeout:5000}).catch(()=>{});
}

async function main(){
 const platform=await P.start(),e=new P.Evidence('WeeklyPortability',{}),errors=[];
 let roundtrips=0,layoffs=0;
 async function one(profile,week){
  const name=profile.name,dir=name.toLowerCase(),key='week-'+String(week).padStart(2,'0');
  const source=JSON.parse(fs.readFileSync(path.join(P.out,dir,key+'.json'))).state;
  const folder=path.join(e.path,dir),backup=path.join(folder,key+'-backup.json');
  fs.mkdirSync(folder,{recursive:true});
  const now=checkpointTime(week),device={...profile,now},details={name,week,phase:'export'};
  let d;
  try{
   d=await platform.device(device,{data:source});
   const p=d.page;
   if(await checkLayoff(p,source,now,e,details))layoffs++;
   await p.locator('.tab[data-tab="settings"]').click();
   const [file]=await Promise.all([
    p.waitForEvent('download'),p.locator('button[onclick="exportBackup()"]').click({timeout:10000})
   ]);
   await file.saveAs(backup);
   const exported=JSON.parse(fs.readFileSync(backup));
   e.check('weekly exported History',exported.data.history,source.history,details);
   if(source.bb2)e.check('weekly exported BB2 events',exported.data.bb2.events,source.bb2.events,details);
   await d.context.close();

   details.phase='restore';
   d=await platform.device(device);
   const q=d.page;
   await q.locator('.tab[data-tab="settings"]').click();
   await q.locator('#settings input[type=file]').setInputFiles(backup);
   await Promise.all([q.waitForEvent('load'),q.locator('.bvomModalOverlay [data-r]').click()]);
   await P.ready(q);
   await checkLayoff(q,source,now,e,details);
   const after=await P.stored(q);
   for(const k of ['history','weights','core','attempts','hlm','bodybuilding','freeTraining','pbs','unit','programMode'])
    if(Object.hasOwn(source,k))e.check('weekly restored '+k,after[k],source[k],details);
   if(source.bb2)e.check('weekly restored BB2 ledger',after.bb2.events,source.bb2.events,details);
   details.phase='reload';
   await q.reload();await P.ready(q);
   const reloaded=await P.stored(q);
   e.check('weekly restored History survives reload',reloaded.history,source.history,details);
   if(source.bb2)e.check('weekly restored BB2 survives reload',reloaded.bb2.events,source.bb2.events,details);
   roundtrips++;e.action('completed-weekly-roundtrip',{name,week});console.log('ROUNDTRIP',name,week);e.write();
  }catch(error){
   errors.push({...details,error:error.stack});
   if(d)await diagnose(d.page,path.join(folder,key+'-failure'),details,error);
   else console.error(details,error);
  }finally{if(d)await d.context.close();}
 }
 try{
  const queue=[];
  for(let week=1;week<=12;week++)for(const profile of profiles)queue.push([profile,week]);
  await Promise.all([0,1].map(async()=>{while(queue.length)await one(...queue.shift())}));
  e.check('scheduled layoffs after fixed blocks',layoffs,4);
 }finally{
  e.write();
  fs.writeFileSync(path.join(e.path,'execution.json'),JSON.stringify({roundtrips,expected:72,layoffs,errors,stats:e.stats},null,2));
  console.log('Weekly portability',roundtrips,'roundtrips',layoffs,'layoffs',e.stats);
  if(roundtrips!==72||errors.length||e.stats.failedAssertions)process.exitCode=1;
  await platform.close();
 }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
