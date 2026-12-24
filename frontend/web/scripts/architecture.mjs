// Editable vector master; the PNG is exported from this same SVG.
export const architectureSize={width:1600,height:1380};
export function renderArchitecture(){
  const text=(x,y,value,size=16,color='#b4c5d9',weight=400)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}">${value.replaceAll('&','&amp;').replaceAll('<','&lt;')}</text>`;
  const rect=(x,y,w,h,fill,stroke='none',r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const layers=[
    {level:'05',name:'模型服务层',en:'MODEL SERVING',color:'#baa8ff',purpose:'将模型转化为可用服务',modules:[['在线与批量推理','任务路由 · 鉴权限流'],['模型注册与授权','版本发布 · 使用许可'],['端侧与边缘部署','模型压缩 · 设备适配'],['应用验证与反馈','运行监测 · 问题回流']],api:'推理请求 / 结果结构',trace:'model_id · version · scope',flow:'已验证模型包 + 模型卡 + 评测报告'},
    {level:'04',name:'评估基准层',en:'EVALUATION & BENCHMARK',color:'#91afff',purpose:'建立可比较的验证依据',modules:[['任务与指标体系','解码 · 检测 · 表征评估'],['跨被试与跨中心验证','独立划分 · 泛化检验'],['数据与标签审计','泄漏检查 · 一致性核验'],['评测榜与实验追踪','协议固定 · 结果复现']],api:'评测任务 / 指标报告',trace:'protocol_id · split_id · run_id',flow:'候选模型 + 训练配置 + 检查点'},
    {level:'03',name:'预训练与微调层',en:'PRETRAIN & FINETUNE',color:'#78c8ff',purpose:'学习可迁移的神经表征',modules:[['神经信号预训练','自监督学习 · 特征编码'],['任务适配与微调','少样本迁移 · PEFT'],['多模态融合','时间对齐 · 联合表征'],['分布式训练管理','任务编排 · 检查点恢复']],api:'训练任务 / 模型制品',trace:'job_id · config · checkpoint',flow:'版本化数据视图 + 标签 + 训练 / 验证 / 测试划分'},
    {level:'02',name:'数据供给层',en:'DATA SUPPLY',color:'#67d9e4',purpose:'把原始信号组织为数据资产',modules:[['多源数据接入','采集记录 · 事件与元数据'],['清洗质控与标注','伪迹处理 · 标签复核'],['标准组织与版本','格式映射 · 数据谱系'],['授权供给与加载','访问策略 · 训练加载器']],api:'数据清单 / 授权数据视图',trace:'dataset_id · version · grant_id',flow:'资源配额 + 存储挂载 + 隔离运行环境'},
    {level:'01',name:'算力调度层',en:'COMPUTE FOUNDATION',color:'#75dfb2',purpose:'为各层提供统一执行环境',modules:[['异构算力池','GPU / CPU · 资源队列'],['端边云协同','就近处理 · 云端训练'],['存储与数据通道','对象存储 · 缓存加速'],['容器与租户隔离','运行镜像 · 配额管理']],api:'资源申请 / 任务状态',trace:'resource_id · image · quota',flow:''}
  ];
  let svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1380" viewBox="0 0 1600 1380" role="img" aria-labelledby="architecture-title architecture-desc"><title id="architecture-title">神经信号基础模型五层技术架构设计图</title><desc id="architecture-desc">由下向上：算力调度、数据供给、预训练与微调、评估基准、模型服务。层间交付资源环境、数据视图、候选模型及评测制品。多源神经信号接入数据供给层，权限、标准、谱系、监控与隐私贯穿各层，服务反馈驱动数据与模型迭代。本图为技术设计。</desc><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#112236"/><stop offset="1" stop-color="#0a1321"/></linearGradient><linearGradient id="rail" x2="0" y2="1"><stop stop-color="#1b3041"/><stop offset="1" stop-color="#112635"/></linearGradient><marker id="up-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M1 1L6 4L1 7" fill="none" stroke="#70d8cc" stroke-width="1.5"/></marker><marker id="feedback-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M1 1L6 4L1 7" fill="none" stroke="#baa8ff" stroke-width="1.5"/></marker></defs><style>text{font-family:'Microsoft YaHei','PingFang SC',Arial,sans-serif} .rule{stroke:#30455d;stroke-width:1} .flow{fill:none;stroke:#70d8cc;stroke-width:1.5;marker-end:url(#up-arrow)}</style>`;
  svg+=rect(0,0,1600,1380,'url(#bg)','none',24);
  svg+=text(64,52,'BCI DATAHUB   /   SYSTEM ARCHITECTURE',14,'#70dfd3',600)+text(64,104,'神经信号基础模型 · 五层技术架构',38,'#f0f6ff',700)+text(64,139,'数据驱动模型，评测连接应用，反馈形成持续迭代。',18);
  svg+=rect(1352,63,184,40,'#203249','#3b526e',20)+text(1376,89,'技术设计 · 五层能力',16,'#d6e5f4',600);
  svg+=rect(64,170,1472,64,'#1a263f','#3a4666');
  svg+=text(88,210,'应用与服务输出',19,'#c8baff',600);
  [['科研解码与分析',316],['模型推理 API',594],['授权模型与部署包',872],['评测与验证报告',1150]].forEach(([label,x])=>{svg+=`<circle cx="${x}" cy="202" r="4" fill="#b5a1f8"/>`+text(x+16,209,label,18,'#e0e6fa',500);});
  svg+=text(88,263,'能力层级',13,'#8ca7c1',600)+text(316,263,'核心模块与职责',13,'#8ca7c1',600)+text(1320,263,'全周期治理',13,'#8ca7c1',600);
  layers.forEach((l,i)=>{
    const y=280+i*174;
    svg+=`<g data-layer="${l.level}">`+rect(64,y,1220,150,'#122338','#30465e');
    svg+=rect(64,y+18,4,114,l.color,'none',2);
    svg+=text(88,y+34,`L${l.level}`,16,l.color,700)+text(88,y+72,l.name,25,'#eef5ff',600)+text(88,y+95,l.en,10,'#8eaac4',600)+text(88,y+126,l.purpose,14,'#a8bfd5');
    svg+=`<line class="rule" x1="290" y1="${y+20}" x2="290" y2="${y+130}"/>`;
    l.modules.forEach(([title,desc],j)=>{const x=316+j*236;svg+=rect(x,y+18,218,76,'#192e44')+text(x+16,y+48,title,18,l.color,600)+text(x+16,y+76,desc,14,'#adc3d7');});
    svg+=text(316,y+127,'接口',13,l.color,600)+text(358,y+127,l.api,15,'#d1e1f0')+text(726,y+127,l.trace,14,'#89a8c3');
    svg+='</g>';
    if(i<4)svg+=`<path class="flow" d="M303 ${y+173}V${y+153}"/>`+text(324,y+167,l.flow,12,'#a4bfce');
  });
  svg+=`<path class="flow" d="M40 1082V308"/>`;
  svg+=rect(1320,280,216,846,'url(#rail)','#365361');
  svg+=text(1344,320,'统一策略与控制',20,'#d4f2ed',600)+text(1344,348,'贯穿 L01 — L05',14,'#8db3be');
  const policies=[['01','身份与访问','统一身份 · 分级授权','用途约束 · 权限回收'],['02','标准与质量','元数据规则 · 格式校验','质量门禁 · 标签规范'],['03','版本与谱系','数据版本 · 模型版本','实验关联 · 制品追溯'],['04','监控与审计','资源监控 · 服务告警','访问留痕 · 操作审计'],['05','隐私与协同','隔离计算 · 隐私策略','受控共享 · 联邦协同']];
  policies.forEach(([n,title,a,b],i)=>{const y=384+i*142;svg+=`<line class="rule" x1="1344" x2="1512" y1="${y-16}" y2="${y-16}"/>`+text(1344,y+14,n,12,'#6ce0ca',600)+text(1374,y+14,title,18,'#d3e7ed',600)+text(1344,y+47,a,14,'#a8c4d3')+text(1344,y+72,b,14,'#a8c4d3');});
  svg+=rect(64,1164,1472,78,'#10313a','#35636b');
  svg+=text(88,1195,'多源神经信号接入',19,'#83e6dc',600)+text(88,1221,'进入 L02 数据供给层',14,'#a3c8d2');
  svg+=text(360,1196,'临床采集  /  公共研究资源  /  纵向随访',19,'#e2f1f3',500)+text(360,1223,'EEG · fNIRS · ECoG · LFP · EMG · 眼动   +   任务事件与采集元数据',16,'#a8ced8');
  svg+=`<path class="flow" d="M64 1203H18V877H62"/>`;
  svg+=rect(64,1264,1472,58,'#201f36','#484160');
  svg+=text(88,1301,'持续反馈闭环',18,'#c5b2fb',600)+text(316,1301,'服务监测',17,'#d8d2ed')+text(568,1301,'数据修订与再标注',17,'#d8d2ed')+text(882,1301,'再训练与重新评估',17,'#d8d2ed')+text(1238,1301,'版本发布',17,'#d8d2ed');
  [[444,536],[758,850],[1076,1206]].forEach(([a,b])=>{svg+=`<path d="M${a} 1295H${b}" stroke="#baa8ff" stroke-width="1.3" marker-end="url(#feedback-arrow)"/>`;});
  svg+=text(64,1355,'设计说明：层间以版本化制品和接口协作；算力层服务所有能力层。具体标准映射、任务协议与部署方式按项目验证。',13,'#7f9ab4');
  svg+='</svg>';return svg;
}
