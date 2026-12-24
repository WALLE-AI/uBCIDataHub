export const researchSources={
  neuralbench:{title:'NeuralBench · 统一评测',url:'https://facebookresearch.github.io/neuroai/neuralbench/index.html',note:'覆盖认知、临床和脑机交互；外部基准成绩须固定任务与配置后再收录。'},
  falcon:{title:'FALCON · 跨日稳定性',url:'https://github.com/snel-repo/falcon-challenge',note:'区分人类与动物分项、held-in / held-out 和目标日校准预算。'},
  visual:{title:'清华 BCI · 视觉基准',url:'https://bci.med.tsinghua.edu.cn/download.html',note:'SSVEP、RSVP 与不同目标集分别评估，固定窗长及校准条件。'},
  cvep:{title:'Thielen2021 · c-VEP',url:'https://moabb.neurotechx.com/docs/generated/moabb.datasets.Thielen2021.html',note:'二元编码标签不等于20个选择目标；分别记录标签和选择层级。'},
  auditory:{title:'AV-GC-AAD · 凝视控制',url:'https://zenodo.org/records/11058711',note:'按试次、故事或被试隔离；检查凝视偏差与窗口泄漏。'},
  speech:{title:'Speech BCI · 原始数据',url:'https://datadryad.org/dataset/doi:10.5061/dryad.x69p8czpq',note:'固定词表、语言模型、校准预算及训练测试版本。'},
  handwriting:{title:'Handwriting BCI · 原始研究',url:'https://www.nature.com/articles/s41586-021-03506-2',note:'尝试手写序列解码，报告字符错误与速度；不等同于头皮EEG。'},
  sleep:{title:'HMC · 睡眠数据',url:'https://physionet.org/content/hmc-sleep-staging/1.1/',note:'整夜记录与患者分组；保留睡眠阶段映射和逐类召回。'},
  emotion:{title:'SEED · 情绪与警觉',url:'https://bcmi.sjtu.edu.cn/home/seed/',note:'需申请使用；跨被试、会话和刺激材料条件单独报告。'},
  quality:{title:'EEGdenoiseNet · 去噪基准',url:'https://doi.org/10.1088/1741-2552/ac2bf8',note:'半合成污染与真实伪迹分开，补充去噪后的下游解码影响。'}
};
export function extendBenchmarks(base,{local,metric,ba,auc,wf1,mf1,kappa,protocol,subject,paperRows}){
  const get=id=>base.find(b=>b.id===id);
  const row=(id,model,adaptation,scores,table)=>({...paperRows(id,[[model,adaptation,'未核定',scores]])[0],table,statistic:'原论文报告均值 ± 标准差；具体实验与复用关系见原文。',provenance:'当前转录来源为 EEGPT；未计作新的独立实验。',comparisonKey:`${id}-paper-${adaptation}`,code:'https://github.com/BINE022/EEGPT'});
  for(const id of ['tuab','tuev']){get(id).local=id;get(id).url='https://isip.piconepress.com/projects/nedc/html/tuh_eeg/index.shtml';for(const r of get(id).rows)r.table=get(id).table;}
  get('dementia').local='dementia';get('bcic-2a').local='bcic-2a';
  get('tuab').rows.push(row('tuab','LaBraM','unverified',{auc:[.9022,.0009]},'附录表9 · PDF第16页'));
  get('tuev').rows.push(row('tuev','LaBraM','unverified',{wf1:[.8312,.0052]},'附录表10 · PDF第17页'));
  for(const id of ['tuab','tuev'])get(id).table+='及附录；逐条出处见详情';
  const paper=protocol('paper','EEGPT 论文协议','按 EEGPT §3.2、表4与任务附录；跨被试设置或睡眠专用划分须按原文复核，不与其他框架结果合并。','published');
  const a=get('bcic-2a');a.protocols.unshift(paper);a.table='表4 · PDF第8页';a.rows=[row(a.id,'EEGPT','linear',{ba:[.5846,.0070]},a.table)];a.sources.push('eegpt');
  const accuracy=metric('accuracy','Accuracy'),itr=metric('itr','ITR','bits'),cer=metric('cer','CER','percent','asc'),wer=metric('wer','WER','percent','asc');
  const crossSession=protocol('session','跨会话 · 建议协议','训练与测试使用独立会话；固定目标日校准预算，禁止使用测试标签调参。');
  const make=(id,group,task,unit,metrics,sources,notes,protocols=[subject])=>({...local(id),group,task,unit,metrics,sources,notes,protocols,rows:[]});
  const extra=[
    make('bcic-2b','bci','左右手运动想象','试次 → 被试',[accuracy,ba,auc,kappa],['moabb','eegpt'],'不同会话、跨被试与不同校准预算分别比较。',[paper,crossSession,subject]),
    make('ssvep-benchmark','bci','SSVEP 目标识别','选择目标',[accuracy,itr],['visual'],'固定目标数、识别窗长、视觉延迟与选择总时长；不从单独准确率推算 ITR。'),
    make('beta','bci','SSVEP 目标识别','选择目标',[accuracy,itr],['visual'],'与 Benchmark 独立建组，记录窗长、通道数和校准量。'),
    make('cvep','bci','c-VEP 编码目标选择','20 个选择目标；编码标签另计',[accuracy,itr],['cvep'],'二元编码标签与20个目标不是同一类别层级；固定码序列和选择时间。'),
    make('bigp3bci','bci','通用 P300 刺激与字符判别','刺激试次 / 字符',[auc,ba,metric('characc','字符准确率'),itr],['p300'],'各研究、人群及拼写网格单独分组；不将所有研究人数直接累加为独立队列。'),
    make('sleep-edf','clinical','睡眠阶段分类','30 秒 epoch → 整夜 / 被试',[ba,wf1,mf1,kappa],['sleep','eegpt'],'固定所用子集、标签映射和整夜划分。论文的 Weighted F1 不是 Macro F1。',[paper,subject]),
    make('hmc','clinical','睡眠阶段分类','30 秒 epoch → 患者',[mf1,kappa],['sleep'],'151整夜记录不是可直接推断的独立患者数；按文件与患者关系划分。'),
    make('seed-iv','research','四类情绪识别','试次 → 被试',[ba,mf1],['emotion'],'区分跨会话与跨被试；同一视频相邻窗口不跨集合。',[subject,crossSession]),
    make('seed-vig','research','连续警觉程度估计','时间段 → 被试',[metric('mae','MAE','decimal','asc'),metric('r','Pearson r','decimal')],['emotion'],'固定标签定义、时间窗与归一化；研究状态评分不代表疾病诊断。'),
    make('handwriting','invasive','尝试手写序列解码','字符 / 句子',[cer,metric('cpm','字符 / 分钟','number')],['handwriting'],'固定字符集、语言模型与跨日校准量；不与 EEG 想象言语分类混排。',[crossSession]),
    make('speech-willett','invasive','尝试言语转文本','音素 / 词序列',[wer,metric('per','PER','percent','asc'),metric('wpm','词 / 分钟','number')],['speech'],'记录语言模型、词表、处理后特征及隐藏标签；离线与在线成绩分开。',[crossSession]),
    make('falcon','invasive','跨日神经解码稳定性','官方任务分项',[metric('r2','R²','decimal'),cer],['falcon'],'人类、猴与鸣禽分项独立；R²和CER适用不同任务，不形成集合总分。',[protocol('heldout','Held-out · 框架待实施','沿用官方各分项的时间隔离与少样本校准规则，先选定子任务、物种和指标。')]),
    make('av-gc-aad','research','凝视控制听觉注意解码','试次 / 故事 → 被试',[accuracy,metric('r','包络相关','decimal')],['auditory'],'固定窗长、试次隔离和输入音频条件；凝视控制与非控制数据分开。'),
    make('things-eeg','research','视觉概念识别与检索','图像 / 概念 → 被试',[metric('top1','Top-1'),metric('top5','Top-5')],['neuralbench'],'先选择系列子库，隔离未见图像/概念；固定候选集合大小。'),
    make('eegdenoisenet','research','半合成 EEG 去噪','独立原始片段',[metric('rrmse','RRMSE','decimal','asc'),metric('snr','ΔSNR (dB)','decimal')],['quality'],'先隔离基础干净与伪迹片段，再生成混合；不以重建分数代替下游效果。'),
    make('shin2017','bci','EEG-fNIRS 混合解码','试次 → 被试',[ba,auc],['moabb'],'MI和心算任务分组；固定同步、模态延迟及单模态对照。')
  ];
  const b=extra.find(b=>b.id==='bcic-2b');b.table='表4 · PDF第8页';b.rows=[row(b.id,'EEGPT','linear',{auc:[.8059,.0032]},b.table)];
  const s=extra.find(b=>b.id==='sleep-edf');s.table='表4 · PDF第8页';s.rows=[row(s.id,'EEGPT','frozen',{wf1:[.7654,.0023]},s.table)];
  return [...base,...extra];
}
