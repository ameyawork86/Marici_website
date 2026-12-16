const {chromium}=require('@playwright/test');
const fs=require('node:fs');
(async()=>{
 const b=await chromium.launch({channel:'chrome'});
 for(const [name,url,label] of [['mind','https://mind.io/','Product'],['zuehlke','https://www.zuehlke.com/en','Expertise']]){
  const p=await b.newPage({viewport:{width:1440,height:1000}});
  await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1600);
  const target=p.getByRole('button',{name:label,exact:true}).first();
  const fallback=p.locator('header a,nav a,header button,nav button').filter({hasText:new RegExp('^'+label+'$')}).first();
  try{const t=await target.count()?target:fallback;await t.hover({timeout:8000});await p.waitForTimeout(650);await p.screenshot({path:`docs/research/inspirations/${name}-menu.png`});fs.writeFileSync(`docs/research/inspirations/${name}-menu.txt`,await p.locator('body').innerText());console.log(name,'menu inspected')}catch(e){console.log(name,e.message.slice(0,90))}
  await p.close();
 }
 const p=await b.newPage({viewport:{width:1440,height:1000}});
 for(const [name,url] of [['simform-contact','https://www.simform.com/contact/'],['simform-blog','https://www.simform.com/blog/']]){
  try{const r=await p.goto(url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(1200);await p.screenshot({path:`docs/research/inspirations/${name}.png`});fs.writeFileSync(`docs/research/inspirations/${name}.txt`,await p.locator('body').innerText());console.log(name,r.status())}catch(e){console.log(name,e.message.slice(0,90))}
 }
 await b.close();
})();
