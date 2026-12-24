import {chromium} from '@playwright/test';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';
import {architectureSize} from './architecture.mjs';
const svg=new URL('../assets/神经信号基础模型-五层技术架构.svg',import.meta.url);
const png=new URL('../assets/神经信号基础模型-五层技术架构.png',import.meta.url);
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
  const page=await browser.newPage({viewport:architectureSize,deviceScaleFactor:2});
  await page.goto(svg.href);await page.evaluate(()=>document.fonts.ready);
  assert.equal(await page.locator('[data-layer]').count(),5);
  const overflow=await page.locator('svg').evaluate(svg=>{
    const rects=[...svg.querySelectorAll('rect')].map(el=>el.getBBox());
    return [...svg.querySelectorAll('text')].flatMap(el=>{
      const b=el.getBBox(),containers=rects.filter(r=>b.x>=r.x&&b.y>=r.y&&b.x<r.x+r.width&&b.y<r.y+r.height).sort((a,b)=>a.width*a.height-b.width*b.height),r=containers[0];
      return r&&(b.x+b.width>r.x+r.width-5||b.y+b.height>r.y+r.height)?[el.textContent]:[];
    });
  });assert.deepEqual(overflow,[],'Text must fit architecture panels');
  await page.locator('svg').screenshot({path:fileURLToPath(png)});
  console.log('PASS: five layers, text boundaries; exported PNG 3200 × 2760.');
}finally{await browser.close();}
