import assert from 'node:assert/strict';
import {datasets,scenes,filterDatasets} from '../assets/datasets.js';
import {researchCatalog} from '../assets/research-catalog.js';
import {benchmarks,sources} from '../assets/benchmark-data.js';
const query=s=>filterDatasets(datasets,new URLSearchParams(s));
assert.equal(datasets.length,64);
assert.equal(new Set(datasets.map(d=>d.id)).size,64);
assert.equal(new Set(datasets.map(d=>d.reportId)).size,64);
assert.equal(datasets.filter(d=>d.hasSample).length,6);
assert.equal(scenes.length,6);
assert.deepEqual(query('q=stroke-mi').map(d=>d.id),['stroke-mi']);
assert.deepEqual(query('q=D01').map(d=>d.id),['bcic-2a']);
assert.deepEqual(query('modality=EEG&modality=LFP&disease=帕金森病').map(d=>d.id),['parkinson-lfp']);
assert.deepEqual(query('q=不存在的资源'),[]);
assert.deepEqual(query('follow=1&modality=fNIRS'),[]);
assert(query('minSubjects=40').every(d=>d.subjects!==null&&d.subjects>=40));
assert(!query('minSubjects=1').some(d=>d.id==='parkinson-lfp'));
assert(query('minRate=200').every(d=>d.rate!==null&&d.rate>=200));
assert(query('modality=MEG').length>=2);
assert(query('domain=clinical&disease=癫痫').length>=4);
assert(query('resourceKind=系列 / 集合').length>=5);
assert.equal(datasets.find(d=>d.id==='dreamer').access,'受限访问');
assert.equal(datasets.find(d=>d.id==='deap').verification,'待补核');
assert.equal(datasets.find(d=>d.id==='bcic-2a').verification,'原始来源');
for(const d of datasets){
  assert(d.version&&d.license&&d.verificationNote,d.id);
  assert.equal(new URL(d.url).protocol,'https:');
  assert(researchCatalog.some(r=>r.id===d.id&&r.reportId===d.reportId));
  if(d.parentId)assert(datasets.some(r=>r.id===d.parentId));
  if(d.benchmarkId)assert(benchmarks.some(b=>b.id===d.benchmarkId&&b.local===d.id),d.id);
}
for(const b of benchmarks){
  assert(datasets.some(d=>d.id===b.local),b.id);
  assert(b.metrics.length&&b.protocols.length&&b.notes,b.id);
  assert(b.sources.every(s=>sources[s]),b.id);
  for(const r of b.rows){
    assert(b.protocols.some(p=>p.id===r.protocol));
    assert.equal(r.evidence,'literature');assert.equal(r.latency,null);
    for(const [k,v] of Object.entries(r.scores)){assert(b.metrics.some(m=>m.key===k));assert(v.every(Number.isFinite));}
  }
}
assert.equal(benchmarks.find(b=>b.id==='sleep-edf').rows[0].adaptation,'frozen');
assert.equal(benchmarks.find(b=>b.id==='communication-p300').rows.length,0);
console.log('PASS: 64 source entries, six sample fixtures, evidence/access distinctions, unknown metadata exclusion, filters and bidirectional benchmark links.');
