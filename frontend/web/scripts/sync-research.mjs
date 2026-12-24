import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';

// The reviewed CSV is the source of truth. Explicit metadata below only adds
// navigation and verified numeric fields; unknown values remain null.
const csvName='脑机接口公开数据资源调研目录.csv';
const reportName='脑机接口应用场景、评测任务与公开数据集详细调研报告.md';
const root=new URL('../../../',import.meta.url);
function parseCsv(text){
  const rows=[];let row=[],value='',quoted=false;
  for(let i=0;i<text.length;i++){
    const c=text[i];
    if(c==='"'){if(quoted&&text[i+1]==='"'){value+='"';i++;}else quoted=!quoted;}
    else if(c===','&&!quoted){row.push(value);value='';}
    else if(c==='\n'&&!quoted){row.push(value.replace(/\r$/,''));if(row.some(Boolean))rows.push(row);row=[];value='';}
    else value+=c;
  }
  if(quoted)throw Error('Unclosed CSV quote');
  if(value||row.length){row.push(value);rows.push(row);}
  const headers=rows.shift();return rows.map(r=>Object.fromEntries(headers.map((h,i)=>[h,r[i]])));
}
const ids=['bcic-2a','bcic-2b','bcic-continuous','bnci-2014-002','physionet-mi','cho2017','openbmi','high-gamma','stroke-mi','stroke-scp','shin2017','shin2018','communication-p300','bigp3bci','ssvep-benchmark','beta','eldbeta','wearable-ssvep','ssvep-160','rsvp','cvep','seed','seed-iv','seed-v','seed-vii','seed-vig','seed-cultural','seed-driving','seed-extensions','dreamer','amigos','deap','cognitive-eegmat','cognitive-motor','tueg','tuab','tuev','tusz','tuar','tuep','tusl','epilepsy-ieeg','siena','seizeit1','sleep-edf','hmc','shhs','dementia','consciousness-multimodal','parkinson-lfp','handwriting','speech-willett','speech-card','falcon','nlb','inner-speech','libribrain','libribrain100','kul-aad','av-gc-aad','ear-eeg','things-eeg','eegdenoisenet','motion-artifact'];
const scenes=['运动解码','运动康复','多模态交互','沟通替代','视觉交互','情绪与警觉','认知研究','临床脑电','发作检测','睡眠研究','认知疾病','意识评估','闭环调控','言语与手写','长期稳定性','神经表征','听觉辅助','信号质量'];
const sceneIndex=[0,0,0,0,0,0,0,0,1,1,2,2,3,3,4,4,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,6,2,7,7,7,8,17,7,7,8,8,8,9,9,9,10,11,12,13,13,13,14,15,13,16,16,16,16,16,15,17,17];
const numeric={D01:[9,22,250],D02:[9,3,250],D04:[14,15,null],D05:[109,64,null],D06:[52,64,null],D07:[54,null,null],D08:[14,128,null],D09:[50,null,null],D10:[2,1,null],D11:[29,null,200],D13:[8,8,null],D16:[70,null,null],D21:[30,8,512],D23:[15,62,null],D31:[40,null,null],D43:[14,null,null],D48:[88,19,500]};
const families=new Set(['openbmi','seed-cultural','seed-driving','seed-extensions','falcon','nlb','things-eeg','motion-artifact']);
const subsets=new Set(['tuab','tuev','tusz','tuar','tuep','tusl']);
const benchmarkIds=new Set(['bcic-2a','bcic-2b','stroke-mi','communication-p300','bigp3bci','ssvep-benchmark','beta','cvep','seed-iv','seed-vig','cognitive-eegmat','tuab','tuev','epilepsy-ieeg','sleep-edf','hmc','dementia','consciousness-multimodal','parkinson-lfp','handwriting','speech-willett','falcon','av-gc-aad','things-eeg','eegdenoisenet','shin2017']);
const rows=parseCsv((await readFile(new URL(csvName,root),'utf8')).replace(/^\uFEFF/,''));
if(rows.length!==ids.length)throw Error('Review CSV mapping before importing new rows');
const records=rows.map((r,i)=>{
  if(r['编号']!==`D${String(i+1).padStart(2,'0')}`)throw Error('Unexpected CSV order');
  const id=ids[i],scene=scenes[sceneIndex[i]],info=r['访问与核验'],grade=info.split('；')[0];
  const modalities=id.startsWith('libribrain')?['MEG']:['handwriting','speech-willett','speech-card','falcon','nlb'].includes(id)?['皮层内记录']:id==='parkinson-lfp'?['LFP','EEG','加速度']:[...new Set(['EEG',...(/fNIRS|NIRS/.test(r['模态与任务'])?['fNIRS']:[]),...(/眼动/.test(r['模态与任务'])?['眼动']:[]),...(/ECG/.test(r['模态与任务'])?['ECG']:[])])];
  const domain=['临床脑电','发作检测','睡眠研究','认知疾病','意识评估'].includes(scene)?'clinical':['情绪与警觉','认知研究','神经表征','信号质量'].includes(scene)?'research':'bci';
  const access=['deap','amigos','shhs','libribrain100'].includes(id)?'获取待核实':/Restricted/.test(info)?'受限访问':/申请/.test(info)?'申请访问':id==='parkinson-lfp'?'注册访问':grade==='B'?'来源说明入口':/公开|直接下载|CC BY|CC0/.test(info)?'公开下载入口':'来源说明入口';
  const urls=r['来源链接'].split(' ; '),population=id==='falcon'?'人类 / 动物':id==='nlb'?'动物':['stroke-mi','stroke-scp'].includes(id)?'脑卒中':id==='communication-p300'?'ALS':['epilepsy-ieeg','siena','tusz','tuep','seizeit1'].includes(id)?'癫痫':id==='dementia'?'AD / FTD / 健康对照':id==='parkinson-lfp'?'帕金森病':id==='consciousness-multimodal'?'意识障碍':domain==='clinical'?'临床研究人群':'研究人群（见原始来源）';
  return {id,reportId:r['编号'],name:r['数据资源'],scene,domain,disease:population,task:r['模态与任务'].split('，').slice(1).join('，')||scene,modalities,summary:r['模态与任务']+'。'+r['规模或关键特征'],scale:r['规模或关键特征'],subjects:numeric[r['编号']]?.[0]??null,channels:numeric[r['编号']]?.[1]??null,rate:numeric[r['编号']]?.[2]??null,url:urls[0],source:new URL(urls[0]).hostname.replace(/^www\./,''),provider:'见原始发布方',sourceUrls:urls,evidence:urls[1]||null,access,license:info.replace(/^[ABC/]+；/,''),verification:grade.includes('C')?'待补核':grade.includes('B')?'维护方目录':'原始来源',verificationNote:info,resourceKind:families.has(id)?'系列 / 集合':subsets.has(id)?'任务子集':'数据资源',parentId:subsets.has(id)?'tueg':null,benchmarkId:benchmarkIds.has(id)?id:null,labels:r['模态与任务'],limit:r['规模或关键特征']+'。'+r['统计说明'],version:'接入前固定原始发布版本',format:'见原始文件说明',checked:r['检索日期'],hasSample:false};
});
await writeFile(new URL('../assets/research-catalog.js',import.meta.url),'// Generated by scripts/sync-research.mjs from the reviewed research CSV.\nexport const researchCatalog = '+JSON.stringify(records,null,2)+';\n');
const publicDir=new URL('../research/',import.meta.url);await mkdir(publicDir,{recursive:true});
await copyFile(new URL(csvName,root),new URL('datasets.csv',publicDir));
await copyFile(new URL(reportName,root),new URL('report.md',publicDir));
console.log(`Synced ${records.length} reviewed resource entries and research downloads.`);
