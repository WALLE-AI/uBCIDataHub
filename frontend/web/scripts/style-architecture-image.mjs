import {readFile,writeFile} from 'node:fs/promises';
import {chromium} from '@playwright/test';

// Recolor the supplied raster without regenerating any lettering or geometry.
const source=new URL('../微信图片_20261117101653_65_9.png',import.meta.url);
const target=new URL('../assets/数据中台技术架构-门户配色.png',import.meta.url);
const input=await readFile(source);
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
  const page=await browser.newPage();
  const output=await page.evaluate(async base64=>{
    const image=new Image();image.src='data:image/png;base64,'+base64;await image.decode();
    const canvas=document.createElement('canvas');canvas.width=image.naturalWidth;canvas.height=image.naturalHeight;
    const ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),data=pixels.data;
    // Original ink -> light text; white -> portal navy; blue accents -> mint/cyan.
    // Interpolation preserves antialiasing and the original gradient boundaries.
    const stops=[[0,[237,243,251]],[.13,[222,235,247]],[.29,[174,200,218]],[.46,[98,153,179]],[.65,[47,87,113]],[.82,[27,48,70]],[1,[13,23,39]]];
    const lerp=(a,b,t)=>a+(b-a)*t;
    for(let i=0;i<data.length;i+=4){
      const r=data[i]/255,g=data[i+1]/255,b=data[i+2]/255;
      const luminance=.2126*r+.7152*g+.0722*b;
      let k=0;while(k<stops.length-2&&luminance>stops[k+1][0])k++;
      const t=Math.max(0,Math.min(1,(luminance-stops[k][0])/(stops[k+1][0]-stops[k][0])));
      const neutral=stops[k][1].map((v,c)=>lerp(v,stops[k+1][1][c],t));
      const blue=Math.max(0,b-Math.max(r,g)*.8);
      const chroma=Math.max(0,Math.min(1,(blue-.07)/.48));
      const inkGuard=Math.max(0,Math.min(1,(luminance-.12)/.13));
      const paleGuard=Math.max(0,Math.min(1,(.89-luminance)/.2));
      const mix=chroma*inkGuard*paleGuard;
      const accent=[108,229,218];
      for(let c=0;c<3;c++)data[i+c]=Math.round(lerp(neutral[c],accent[c],mix));
    }
    ctx.putImageData(pixels,0,0);return canvas.toDataURL('image/png').split(',')[1];
  },input.toString('base64'));
  await writeFile(target,Buffer.from(output,'base64'));
  console.log('Saved portal-color PNG; original pixels, dimensions and source file preserved.');
}finally{await browser.close();}
