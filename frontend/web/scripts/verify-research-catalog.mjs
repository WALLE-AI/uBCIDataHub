import assert from 'node:assert/strict';
import {chromium} from '@playwright/test';
import {mkdir,readFile} from 'node:fs/promises';
import {datasets,filterDatasets} from '../assets/datasets.js';
const base=process.env.PORTAL_URL||'http://127.0.0.1:4173';
await mkdir('.build/research-review',{recursive:true});
const browser=await chromium.launch({channel:'msedge',headless:true});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
  for(const [url,file] of [['datasets.csv','脑机接口公开数据资源调研目录.csv'],['report.md','脑机接口应用场景、评测任务与公开数据集详细调研报告.md']]){
    const response=await page.request.get(base+'/research/'+url);assert.equal(response.status(),200);assert.equal(await response.text(),await readFile(file,'utf8'));
  }
  await page.goto(base+'/数据资源.html?domain=research&verification=待补核');
  await page.locator('#results .data-card').first().waitFor();
  assert.equal(await page.locator('#results .data-card').count(),Math.min(8,filterDatasets(datasets,new URLSearchParams('domain=research&verification=待补核')).length));
  assert(await page.locator('input[name=verification][value=待补核]').isVisible());
  await page.goto(base+'/数据资源.html?q=bcic-2b');await page.locator('.resource-benchmark').click();
  await page.locator('.bench-table').waitFor();assert.equal(await page.locator('#bench-dataset').inputValue(),'bcic-2b');
  assert((await page.locator('.bench-table').textContent()).includes('0.8059'));
  await page.getByRole('link',{name:'数据详情与访问条件 →',exact:true}).click();await page.locator('[data-source]').waitFor();
  assert.equal(await page.locator('#sample-data').count(),0);
  for(const width of [375,1440]){
    await page.setViewportSize({width,height:1000});await page.goto(base+'/数据资源.html');await page.locator('#results .data-card').first().waitFor();
    assert.equal(await page.locator('#results .data-card').count(),8);
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
    await page.screenshot({path:'.build/research-review/catalog-'+width+'.png',fullPage:true});
  }
  await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/数据集详情.html?id=nlb');await page.locator('[data-source]').waitFor();await page.setViewportSize({width:375,height:900});
  const overflow=await page.locator('body *').evaluateAll(els=>els.filter(e=>e.getBoundingClientRect().right>innerWidth+1).map(e=>({tag:e.tagName,cls:e.className,text:e.textContent.slice(0,90),width:e.getBoundingClientRect().width})));
  assert.deepEqual(overflow,[]);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  assert.deepEqual(errors,[]);console.log('PASS: report/CSV download parity, evidence facets, catalog-to-benchmark navigation, sample gating and catalog responsive layout.');
}finally{await browser.close();}
