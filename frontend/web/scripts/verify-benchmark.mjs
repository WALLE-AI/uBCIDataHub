import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {chromium} from '@playwright/test';
import {benchmarks,formatScore,getRows} from '../assets/benchmark-data.js';
const tuab=benchmarks.find(b=>b.id==='tuab'),tuev=benchmarks.find(b=>b.id==='tuev');
assert.equal(benchmarks.length,26);assert.equal(new Set(benchmarks.map(b=>b.id)).size,26);
assert.equal(benchmarks.flatMap(b=>b.rows).length,11);
assert.equal(formatScore(tuab.rows[0].scores.ba,tuab.metrics[0]),'79.83% ± 0.30 百分点');
assert.equal(formatScore(tuab.rows[0].scores.auc,tuab.metrics[1]),'0.8718 ± 0.0050');
assert.equal(formatScore(tuev.rows[0].scores.wf1,tuev.metrics[1]),'81.87% ± 0.63 百分点');
assert.equal(formatScore(null,tuab.metrics[0]),'未报告');
assert(benchmarks.flatMap(b=>b.rows).every(r=>r.evidence==='literature'&&r.latency===null&&r.source==='eegpt'));
assert.equal(getRows(tuab,{protocol:'paper',evidence:'platform',adaptation:'all',q:''}).length,0);
assert.equal(getRows(tuab,{protocol:'paper',evidence:'literature',adaptation:'linear',q:''}).length,2);
assert.equal(benchmarks.find(b=>b.id==='epilepsy-ieeg').metrics.find(m=>m.key==='faday').direction,'asc');
const base=process.env.PORTAL_URL||'http://127.0.0.1:4173',out=new URL('../../../.build/benchmark-review/',import.meta.url);await mkdir(out,{recursive:true});
const browser=await chromium.launch({channel:'msedge',headless:true});const context=await browser.newContext({viewport:{width:1440,height:1000}});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
  await page.goto(base);await page.locator('.nav-links a').filter({hasText:'评测榜'}).click();await page.locator('[data-compare]').first().waitFor();
  assert.equal(await page.locator('[data-view]').count(),2);assert.equal(await page.locator('.bench-table tbody tr').count(),4);
  assert((await page.locator('.bench-table').textContent()).includes('79.83%'));assert(await page.getByRole('checkbox',{name:'对比 LaBraM',exact:true}).isDisabled());
  await page.getByRole('checkbox',{name:'对比 EEGPT',exact:true}).check();
  assert(await page.getByRole('checkbox',{name:'对比 BIOT',exact:true}).isDisabled());assert(await page.locator('[data-open-compare]').isDisabled());
  await page.getByRole('checkbox',{name:'对比 EEGPT Tiny',exact:true}).check();await page.locator('[data-open-compare]').click();assert.equal(await page.locator('dialog[open] thead th').count(),3);await page.keyboard.press('Escape');
  assert(await page.locator('[data-open-compare]').evaluate(el=>el===document.activeElement));
  await page.locator('#bench-metric').selectOption('auc');assert((await page.locator('.bench-table tbody tr').first().textContent()).includes('LaBraM'));assert(await page.locator('#bench-compare').isHidden());
  await page.locator('[data-result]').first().click();assert((await page.locator('dialog[open]').textContent()).includes('预训练重叠审计'));assert(await page.locator('dialog[open] a[href*="proceedings.neurips.cc"]').isVisible());await page.keyboard.press('Escape');
  await page.locator('#bench-adaptation').selectOption('linear');assert.equal(await page.locator('.bench-table tbody tr').count(),2);
  await page.locator('#bench-evidence').selectOption('platform');assert(await page.getByRole('heading',{name:'暂无平台复现实测'}).isVisible());await page.locator('[data-reset-search]').click();
  await page.locator('#bench-search input').fill('missing');await page.locator('#bench-search button').click();assert.equal(await page.locator('.bench-table tbody tr').count(),0);await page.locator('[data-reset-search]').click();
  await page.locator('#bench-protocol').selectOption('subject');assert.equal(await page.locator('.bench-table tbody tr').count(),0);await page.locator('.bench-toolbar [data-protocol]').click();assert((await page.locator('dialog[open]').textContent()).includes('门户建议'));await page.keyboard.press('Escape');
  for(const b of benchmarks){await page.locator('#bench-dataset').selectOption(b.id);assert((await page.locator('#bench-context').textContent()).includes(b.task));await page.locator('.bench-toolbar [data-protocol]').click();assert((await page.locator('dialog[open]').textContent()).includes(b.metrics[0].label));await page.keyboard.press('Escape');}
  await page.locator('#bench-dataset').selectOption('epilepsy-ieeg');assert((await page.locator('#bench-metric').textContent()).includes('误报 / 24h ↓'));
  await page.locator('#bench-protocol').selectOption('sz-personal');await page.reload();await page.locator('#bench-metric').waitFor();assert.equal(await page.locator('#bench-protocol').inputValue(),'sz-personal');
  await page.locator('#bench-group').selectOption('bci');assert.equal(await page.locator('#bench-dataset option').count(),benchmarks.filter(b=>b.group==='bci').length);await page.locator('[data-view="datasets"]').click();assert.equal(await page.locator('.bench-card.is-selected').count(),1);assert.equal(await page.locator('#bench-content .bench-card').count(),benchmarks.filter(b=>b.group==='bci').length);
  await page.locator('[data-use-dataset="stroke-mi"]').click();assert.equal(await page.locator('#bench-dataset').inputValue(),'stroke-mi');await page.goBack();await page.locator('[data-use-dataset]').first().waitFor();
  await page.locator('[data-submit-eval]').click();await page.locator('#eval-form [name=model]').fill('Example checkpoint v1');await page.locator('#eval-form [name=source]').fill('https://example.org/report');await page.locator('#eval-form [name=split]').fill('split-v1');await page.locator('#eval-form textarea').fill('按患者分组，保留逐被试结果并核验预训练重叠。');await page.locator('#eval-form input[type=checkbox]').check();await page.locator('#eval-form button').click();assert((await page.locator('dialog[open]').textContent()).includes('没有发送信息'));await page.keyboard.press('Escape');
  await page.locator('#bench-group').selectOption('all');await page.locator('#bench-dataset').selectOption('tuab');
  for(const width of [375,768,1024,1440]){
    await page.setViewportSize({width,height:1000});
    for(const view of ['leaderboard','datasets']){await page.locator(`[data-view="${view}"]`).click();assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),view+' '+width);}
    await page.locator('[data-view="leaderboard"]').click();if(width===375||width===1440)await page.screenshot({path:fileURLToPath(new URL('benchmark-'+width+'.png',out)),fullPage:true});
  }
  await page.goto(base+'/评测榜.html?view=models&group=__proto__&dataset=missing&adaptation=__proto__&protocol=missing&metric=missing');await page.locator('[data-compare]').first().waitFor();assert.equal(await page.locator('#bench-dataset').inputValue(),'tuab');
  assert.deepEqual(errors,[]);console.log('PASS: source values and units, no fake scores, compatible comparison, evidence/protocol isolation, task-specific metrics, filters/history, submission demo, removed model view and responsive layouts.');
}finally{await browser.close();}
