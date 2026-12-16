const fs=require('node:fs'), path=require('node:path');
const sharp=require(require.resolve('sharp',{paths:[path.dirname(require.resolve('next/package.json'))]}));
(async()=>{
 const data=JSON.parse(fs.readFileSync('docs/research/inspirations/index.json'));
 for(let start=0;start<data.length;start+=6){
  const items=data.slice(start,start+6);
  const blocks=await Promise.all(items.map(async(d,i)=>{
   const src='docs/research/inspirations/'+d.name+(fs.existsSync('docs/research/inspirations/'+d.name+'-preview.png')?'-preview':'')+'.png';
   const pic=await sharp(src).resize(480,333,{fit:'contain',background:'#e8e8e8'}).png().toBuffer();
   return{input:pic,left:(i%2)*480,top:Math.floor(i/2)*363+30};
  }));
  const title=Buffer.from('<svg width="960" height="1089">'+items.map((d,i)=>'<text x="'+((i%2)*480+12)+'" y="'+(Math.floor(i/2)*363+22)+'" font-size="16" font-family="Arial">'+d.name+'</text>').join('')+'</svg>');
  await sharp({create:{width:960,height:1089,channels:4,background:'#f4f4f4'}}).composite([{input:title,left:0,top:0},...blocks]).png().toFile('docs/research/inspirations/board-'+start+'.png');
 }
})();
