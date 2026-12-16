const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');
const references = [
 ['mind','https://mind.io/'], ['thoughtbot','https://thoughtbot.com/case-studies'],
 ['simform','https://www.simform.com/'], ['zuehlke','https://www.zuehlke.com/en'],
 ['tieto','https://www.tieto.com/en/'], ['gladia','https://www.gladia.io/'],
 ['nodal','https://nodal.io/'], ['isatis','https://isatis.com/'],
 ['linear','https://linear.app/'], ['cuberto','https://cuberto.com/'],
 ['gateway','https://www.thegatewaycorp.com/newsroom'],
 ['services-stack','https://21st.dev/@ivarunchaudhary/components/services-stack'],
 ['animated-slideshow','https://21st.dev/@youcefbnm/components/animated-slideshow'],
 ['cta-marquee','https://21st.dev/@lyanchouss/components/cta-with-text-marquee'],
 ['meadow-footer','https://21st.dev/@kedhareswer/components/meadow-rise-footer'],
 ['process-stepper','https://21st.dev/@floodesign/components/process-stepper-line-art'],
 ['bg-gradient','https://21st.dev/@reuno-ui/components/bg-gredient'],
];
const out = path.resolve('docs/research/inspirations'); fs.mkdirSync(out,{recursive:true});
(async()=>{
 const browser = await chromium.launch({channel:'chrome',headless:true});
 const results=[];
 const queue=[...references];
 async function worker(){
  const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1});
  for(;;){
   const item=queue.shift(); if(!item)break; const [name,url]=item; const page=await context.newPage();
   try{
    const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:45000});
    await Promise.race([page.evaluate(()=>document.fonts.ready),new Promise(r=>setTimeout(r,5000))]);
    await page.waitForTimeout(1800);
    const data=await page.evaluate(()=>({
      title:document.title, text:document.body.innerText.slice(0,18000),
      headings:[...document.querySelectorAll('h1,h2')].slice(0,15).map(e=>({text:e.textContent.trim(),font:getComputedStyle(e).fontFamily,size:getComputedStyle(e).fontSize,weight:getComputedStyle(e).fontWeight,color:getComputedStyle(e).color})),
      body:{font:getComputedStyle(document.body).fontFamily,background:getComputedStyle(document.body).backgroundColor},
      links:[...document.querySelectorAll('a[href]')].map(e=>({text:e.textContent.trim().slice(0,70),href:e.href})).filter(e=>e.text).slice(0,100),
      animations:[...document.querySelectorAll('*')].map(e=>getComputedStyle(e)).filter(s=>s.animationName!=='none'||parseFloat(s.transitionDuration)>0).slice(0,25).map(s=>({animation:s.animationName,transition:s.transitionProperty,duration:s.transitionDuration})),
      media:[...document.querySelectorAll('video,img')].slice(0,20).map(e=>({tag:e.tagName,src:e.currentSrc||e.src,alt:e.alt})),
      embeds:[...document.querySelectorAll('iframe')].map(e=>e.src)
    }));
    const record={name,url,status:response?.status(),...data};results.push(record);
    fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify(record,null,2));
    await page.screenshot({path:path.join(out,name+'.png')});
    if(!url.includes('21st.dev')){
      await page.evaluate(()=>window.scrollTo({top:800,behavior:'instant'}));await page.waitForTimeout(650);
      await page.screenshot({path:path.join(out,name+'-scroll.png')});
    } else {
      const preview=page.locator('img').filter({visible:true});
      const previewUrl=await page.locator('img').evaluateAll(imgs=>imgs.find(img=>/preview/i.test(img.alt)&&img.src.includes('cdn.21st.dev'))?.src);
      if(previewUrl){try{const img=await page.request.get(previewUrl);fs.writeFileSync(path.join(out,name+'-preview.png'),await img.body());record.previewUrl=previewUrl;}catch{}}
    }
    console.log(name,response?.status(),data.title.slice(0,75));
   }catch(e){results.push({name,url,error:e.message});console.log(name,'UNAVAILABLE',e.message.slice(0,100));}
   await page.close();
  }
  await context.close();
 }
 await Promise.all([worker(),worker()]);
 fs.writeFileSync(path.join(out,'index.json'),JSON.stringify(results,null,2));
 await browser.close();
})();
