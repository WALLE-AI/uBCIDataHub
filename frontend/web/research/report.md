# 脑机接口应用场景、评测任务与公开数据集详细调研报告

检索日期：2026-11-17  
版本：V1.0，文献与公开资源调研版  
用途：为 uBCIDataHub 应用场景、数据资源目录和评测榜建设提供依据。  
范围：核心脑机交互、相关神经信号分析、模型基础设施；区分人类与动物、非侵入与植入、离线与在线。

配套表格：[公开数据资源调研目录 CSV](脑机接口公开数据资源调研目录.csv)，可用 Excel 打开筛选。CSV 与第 5 节的 64 个编号条目对应。

## 1. 主要结论

**平台宜采用“应用场景 → 评测任务 → 数据集/版本 → 协议 → 结果”的组织方式。** 同一数据集可以支持多种任务，同一任务也可以有不同评测协议；不能仅按模型名称和一个准确率组织全领域总榜。这是本报告结合下述资源提出的平台设计建议。

本轮检索得到六项主要发现：

1. **应用覆盖应同时包含头皮与植入式脑机接口。** 运动想象、视觉诱发和 P300 适合构建非侵入式基准；手写、尝试言语及长期稳定解码已经有可追溯的研究与公开资源，应纳入独立分区。[BCI Competition IV][s03]、[手写 BCI 研究][s31]、[言语数据][s33]、[FALCON][s35]。
2. **临床脑电分析应保留，但需要与直接脑机交互分区。** 异常脑电、发作检测、睡眠和疾病识别具有数据与评测价值，不能把其分类表现表述为交流、控制或康复能力。[TUH 数据目录][s21]、[HMC][s25]、[AD/FTD 原始论文][s26]。
3. **公开数据资源远超当前平台的六项数据入口，但不存在一个可直接认定为“所有 BCI 数据集”的总目录。** MOABB 数据汇总页本轮显示 206 个条目，搜索返回的主页摘要仍显示 158 个；NeuralBench 的 EEG-Full v1.0 声明覆盖 94 个数据集、36 个任务。它们是不同项目和版本的统计，不能相加为独立数据集数量。[MOABB 数据汇总][s01]、[MOABB 主页][s02]、[NeuralBench 官方说明][s43]。
4. **开放状态差异是接入工作的关键。** TUH 需要申请；SEED 需要提交申请材料；DREAMER 的 Zenodo 页面标为 Restricted；部分数据具有 ND/NC 等条件。公开介绍页不代表原始数据可直接下载、商业使用或再分发。[TUH][s21]、[SEED 申请页][s17]、[DREAMER][s18]、[BNCI][s04]。
5. **可比性问题已经有原始发布方明确提示。** KUL 听觉注意数据发布方提示同一试次切片泄漏和凝视偏差；FALCON 专门设置跨日评测；SzCORE 区分窗口级和事件级评分。这些应成为榜单字段和准入条件。[KUL 作者说明][s28]、[FALCON][s35]、[SzCORE][s23]。
6. **现有评测榜可扩充，但不能直接宣称全领域最新排名。** 已找到更多模型、统一评测项目和数值证据；当前仍缺平台运行日志、数据快照和全部实验划分的独立审计。本报告给出可展示结果样例和接入建议，不把文献转录视为平台实测。

## 2. 本轮调研方法与证据边界

### 2.1 实际完成的工作

- 阅读项目现有 `frontend/web/assets/datasets.js`、`benchmark-data.js` 及《评测模块交互设计》。本地目录有 6 项数据资源，评测榜有 10 个任务、6 条来自 EEGPT 的文献结果，平台实测为零。
- 检索并阅读原始论文页面、部分论文全文与附录、官方数据仓库、研究组资源页及基准工具文档。
- 对基础模型与基准覆盖 2023—2026 年资源，并回溯经典数据与方法；对数据集不设置早期年份排除条件。
- 对同源数据、模态、人群、计数单位、开放状态与评测协议进行交叉检查。
- 形成下文 64 个编号资源条目。条目包含独立数据集、子集和集合，**不是 64 个已完全去重的独立队列**。

本轮属于有来源支撑的范围调研与重点证据核验，不是完成了逐库导出、全文双人筛选的系统综述。未执行大规模原始数据下载、文件内容审计或模型复现；未统计未经完整记录的“筛选论文总数”。未对检索发现的全部模型成绩逐行录入。

### 2.2 核验等级

| 标记 | 含义 | 能支持的结论 |
| --- | --- | --- |
| A | 已读取原始发布页、原始论文或作者官方项目说明 | 资源存在、研究任务及页面明确报告的信息；不等同于下载实测 |
| B | 已核对官方加载器或维护方目录 | 可列为接入候选；原始文件、版本和授权仍需补核 |
| C | 发现原始线索，但访问失败或关键开放信息未取得 | 保留候选，不宣称已验证可用 |

“公开”与“授权”分别记录：表中的“公开文件入口”只说明网页提供文件或下载说明，不代表本轮下载成功；“许可待核”不推断可商用或可再分发。论文开放获取、代码开源、模型权重开放、数据开放是四个独立属性。

### 2.3 检索路径

本轮主要覆盖 MOABB、BNCI/BCI Competition、PhysioNet、TUH、清华 BCI、上海交通大学 SEED、OpenNeuro 关联论文、DANDI 关联基准、Dryad、Zenodo、Mendeley Data、NeurIPS/PMLR、GitHub 官方项目、arXiv 和 PubMed/PMC 原始研究。

实际使用的检索组合包括：

```text
MOABB dataset summary motor imagery SSVEP P300 datasets
EEG-FM-Bench / NeuralBench / EEGPT / LaBraM / CBraMod / REVE
EEG motor movement imagery dataset / OpenBMI / stroke motor imagery
speech BCI competition dataset Dryad / FALCON / Neural Latents Benchmark
EEG NIRS open access / LibriBrain / c-VEP dataset
TUH EEG corpus TUAB TUEV TUSZ / seizure event evaluation
SEED / DEAP / DREAMER / AMIGOS / auditory attention dataset
```

国内综合科研数据平台、所有 OSF/Figshare 条目、所有 OpenNeuro/DANDI 项目尚未逐一导出与审核，不能将本报告称为社区全量清单。

## 3. 应用场景全景及其边界

以下分类是面向平台的综合归纳，不宣称为行业唯一分类或临床成熟度分级。

| 应用场景 | 目标人群/用途 | 典型信号与范式 | 主要评测任务 | 公开证据与平台定位 |
| --- | --- | --- | --- | --- |
| 辅助沟通与拼写 | 严重运动障碍者及通用交互研究 | EEG，P300、SSVEP、c-VEP | 刺激识别、目标选择、字符输出 | BNCI、bigP3BCI、清华视觉 BCI；核心场景 |
| 言语与手写恢复 | 失语音输出能力、瘫痪相关研究 | 皮层内神经信号、ECoG；尝试言语/手写 | 字符、音素、词序列和语音输出 | Willett、Card 等；植入式独立分区 |
| 光标、机械臂、假肢控制 | 数字交互、辅助运动 | EEG、ECoG、皮层内记录 | 离散指令、连续轨迹、点击、抓取 | BCI Competition、FALCON；离线与闭环分开 |
| 神经康复 | 卒中、脊髓损伤 | EEG 运动意图、反馈、FES/外骨骼/脊髓刺激 | 解码、闭环触发、功能与随访指标 | 卒中 MI 数据和脑脊髓接口研究；建立研究证据页 |
| 双向感觉运动接口 | 需要感觉反馈的辅助控制 | 神经记录＋刺激 | 触觉反馈、物体操作、控制改善 | 有原始人体研究，不能简化为分类任务 |
| 认知与情绪自适应 | 人因研究、交互适配 | EEG/fNIRS，任务负荷、情绪、警觉 | 状态分类、连续评分回归 | EEGMAT、SEED、DREAMER 等；研究用途 |
| 听觉辅助 | 选择性注意与助听研究 | EEG/耳 EEG/MEG＋语音刺激 | 注意对象判断、语音包络重建 | KUL、AV-GC-AAD、耳 EEG；必须检查眼动偏差 |
| 视觉/语言表征解码 | 神经表征、多模态模型研究 | EEG、MEG 与图像/语音 | 检索、类别识别、编码与重建 | THINGS、LibriBrain；与自由意图交流区分 |
| 神经监测与疾病相关分析 | 临床脑电和疾病队列研究 | EEG、PSG、LFP | 异常、发作、睡眠、疾病状态 | TUH、CHB-MIT、AD/FTD、Oxford；相邻应用分区 |
| 通用模型与系统工程 | 方法研发与平台基础设施 | 多模态、多设备、多队列 | 迁移、稳定性、去噪、效率 | MOABB、EEG-FM-Bench、NeuralBench、NLB |

依据：上述场景由 [BCI Competition][s03]、[bigP3BCI][s12]、[手写研究][s31]、[言语数据][s33]、[触觉反馈研究][s51]、[脑脊髓接口研究][s52]、[SEED][s16]、[听觉注意数据][s28]、[THINGS][s38]、[LibriBrain][s37] 和 [TUH][s21] 支撑。表中平台定位为本报告建议。

### 3.1 必须区分的四个层级

1. **信号层**：信噪比、伪迹、重建误差、缺失通道恢复。
2. **解码层**：分类、回归、字符或音素预测。
3. **交互层**：真实在线目标完成率、输入速度、延迟、误触发、校准时间。
4. **应用效果层**：日常沟通可用性、操作独立性、功能量表变化和长期使用效果。

离线层级的改进不能自动提升到应用效果层。BCI Competition IV 主办方也明确指出，竞赛无法验证整个 BCI 系统。[竞赛目标][s03]。触觉反馈和脑脊髓接口原始研究说明，闭环系统的评价涉及真实操作与功能表现。[触觉反馈][s51]、[脑脊髓接口][s52]。

### 3.2 两项需要补充的范围决策

- **纳入 MEG，但作为研究型模态标识。** LibriBrain 支持非侵入式语言感知解码研究，其任务不是直接读取任意内心语言。[LibriBrain][s37]。
- **动物神经记录单独标记。** FALCON 包含人、猴和鸣禽，NLB 主要用于神经群体建模；其成绩不能作为人体临床 BCI 效果。[FALCON][s35]、[NLB 数据页][s36]。

## 4. 主要评测任务、指标与推荐协议

本节为平台建议，不把所有建议指标称为数据发布者的官方标准。

| 编号 | 任务 | 推荐主指标 | 必须固定的条件 | 适用数据/依据 |
| --- | --- | --- | --- | --- |
| T01 | 运动想象分类 | Accuracy、Balanced accuracy、κ | 左右手/四类、时间窗、跨会话或跨被试、校准量 | BCI IV 2a/2b、OpenBMI |
| T02 | 运动执行分类 | Accuracy、Macro F1 | 明确真实动作及 EMG/运动伪迹控制 | PhysioNet、High-Gamma |
| T03 | 连续运动学解码 | R²、相关系数、RMSE | 预测量、时间滞后、因果输入、跨日 | BCI IV 4、FALCON、NLB |
| T04 | 异步意图/空闲检测 | 检出率、误触发/小时、延迟 | 连续空闲时间、阈值、事件匹配 | BCI IV 1 |
| T05 | P300/ERP 目标判别 | AUROC、Balanced accuracy | 目标比例、试次/序列划分、刺激时间 | BNCI、bigP3BCI |
| T06 | 字符拼写与目标选择 | 字符准确率、有效字符/分钟、ITR | 目标数、重复次数、停顿、纠错时间 | P300/SSVEP/c-VEP |
| T07 | SSVEP 识别 | 目标准确率、ITR | 窗长、频率、通道、校准、视觉延迟 | Benchmark、BETA |
| T08 | c-VEP 解码 | 目标准确率、选择时间、ITR | 码序列、编码标签与目标层级 | Thielen2021 |
| T09 | 错误相关电位检测 | AUROC、Balanced accuracy | 错误定义、反馈时刻、被试划分 | KaggleERN 文献线索、bigP3BCI |
| T10 | 尝试手写解码 | CER、字符/分钟 | 字符集、跨日、语言模型、校准预算 | Handwriting BCI |
| T11 | 尝试言语转文本 | WER、PER、词/分钟、延迟 | 词表、语言模型、测试句、在线/离线 | Speech BCI、Card 数据 |
| T12 | 语音感知/音素识别 | Macro F1、Balanced accuracy | 听觉输入、词/音素切分、说话者与故事隔离 | LibriBrain |
| T13 | 想象言语分类 | Balanced accuracy、Macro F1 | 少量提示词与开放词汇区别、肌电控制 | Inner Speech |
| T14 | 听觉注意解码 | 准确率—窗长曲线、包络相关 | 按试次/故事划分，凝视控制 | KUL、AV-GC-AAD、耳 EEG |
| T15 | 情绪识别 | Macro F1、Balanced accuracy | 自评/刺激标签、跨被试/会话/刺激材料 | SEED、DREAMER、AMIGOS |
| T16 | 负荷、警觉与疲劳 | 分类指标或 MAE/相关系数 | 连续标签或离散等级、任务与人群混杂 | EEGMAT、SEED-VIG、EEG-fNIRS |
| T17 | 异常脑电识别 | Balanced accuracy、AUROC | 记录级汇总、患者隔离、版本 | TUAB |
| T18 | 脑电事件分类 | Macro/Weighted F1、κ、Balanced accuracy | 类别体系、类别权重、事件切片 | TUEV |
| T19 | 连续发作检测 | Event F1、敏感度、误报/24h、检测延迟 | 容忍窗、合并/拆分、完整非发作时长 | CHB-MIT、TUSZ、Siena、SzCORE |
| T20 | 睡眠分期 | Macro F1、κ、逐期召回 | 标签体系、30 秒 epoch、整夜/被试划分 | Sleep-EDF、HMC |
| T21 | 疾病/意识状态识别 | 患者级 Balanced accuracy、Macro F1 | 患者隔离、重复记录、中心与年龄混杂 | AD/FTD、意识障碍数据 |
| T22 | LFP 状态/刺激响应 | AUROC、Balanced accuracy 或回归误差 | 用药、刺激状态、患者/半球层级 | Oxford STN-LFP |
| T23 | 视觉表征与检索 | Top-k、检索召回、编码相关 | 未见图像/概念、被试、候选集合 | THINGS-EEG 系列 |
| T24 | 伪迹检测/信号去噪 | Macro F1 或 RRMSE、ΔSNR、相关 | 真实/合成污染、基础片段隔离、下游影响 | TUAR、EEGdenoiseNet、PhysioMotion |
| T25 | 跨域迁移与少样本适配 | 下游指标＋校准样本/时间曲线 | 预训练重叠、标签预算、适配方式 | EEG-FM-Bench、NeuralBench |
| T26 | 长期稳定与实时部署 | 跨日性能、恢复时间、端到端延迟 | 因果访问、硬件、批量、窗口长度 | FALCON；平台补充工程评测 |

协议参考：[MOABB][s01]、[BCI IV][s03]、[bigP3BCI][s12]、[SzCORE][s23]、[FALCON][s35]、[NeuralBench][s43]。表中跨任务汇总指标是本报告建议。

### 4.1 排名与统计的具体规则

- 会话内、跨会话、跨被试、跨中心、跨数据集分别成组；“跨被试”还应区分零校准与使用目标被试标注数据的少样本适配。
- 分类首先固定类别集合；二分类和四分类的准确率不能直接排名。
- AUROC、Macro F1、Weighted F1 分别保留，不进行名称替换；多分类 AUROC 还需注明 OvR/OvO 和平均方式。
- 指标先说明汇总单位：先按患者计算再平均，与把全部切片混在一起计算可能不同。
- 标准差、标准误和置信区间必须分字段；不能把三次训练的标准差解释为临床总体不确定性。
- 模型训练时间、校准时间和推理时间分别报告。实时延迟包括采集窗口与后处理，不能只报一次 GPU 前向耗时。
- 连续事件检测中的真负事件通常不易定义；不能用大量非发作片段带来的高准确率替代事件检出与误报评估。[SzCORE][s23]。
- 自适应方法需注明是否看到整段测试信号、是否使用未来时点及标签，避免把离线转导方法当作实时系统。

## 5. 公开数据资源目录

目录以“原始来源优先、同源关系可追踪”为原则。规模只填写本轮来源明确支持的口径；未给人数的条目不表示无人或零样本。后续实际接入仍需固定数据版本、文件清单和授权条款。

### 5.1 运动想象、执行、康复与混合 BCI

| ID | 数据资源 | 模态/任务 | 已核对的规模或关键特征 | 访问与核验 | 原始/维护方入口 |
| --- | --- | --- | --- | --- | --- |
| D01 | BCI IV 2a / BNCI 001-2014 | EEG，四类 MI | 9 人；22 EEG；250 Hz | A；BNCI 标注 CC BY-ND 4.0 | [BCI IV][s03]、[BNCI][s04] |
| D02 | BCI IV 2b / BNCI 004-2014 | EEG，左右手 MI | 9 人；3 双极 EEG；250 Hz | A；BNCI 标注 CC BY-ND 4.0 | [BCI IV][s03]、[BNCI][s04] |
| D03 | BCI IV 1 | EEG，连续 MI/空闲 | 7 个受试者标识；具体真实/人工数据组成需读说明 | A；公开竞赛入口，许可待核 | [BCI IV][s03] |
| D04 | BNCI 002-2014 | EEG，二类 MI | 14 人；15 EEG | A；CC BY-ND 4.0 | [BNCI][s04] |
| D05 | PhysioNet EEGMMIDB | EEG，MI 与运动执行 | 109 志愿者；64 EEG；不能把两类任务混为 MI | A；公开文件入口 | [PhysioNet][s05] |
| D06 | Cho2017 | EEG，左右手 MI | 52 人；64 EEG | B；官方加载器标注 CC BY 4.0 | [MOABB Cho2017][s06] |
| D07 | OpenBMI / Lee2019 | EEG，MI/ERP/SSVEP | 54 人、跨日会话；三范式来自同一项目 | A/B；原始论文与加载器，许可按源版本 | [论文][s07]、[加载器][s08] |
| D08 | High-Gamma / Schirrmeister2017 | EEG，运动执行 | 14 人；原始 128 电极、常用 44 运动区传感器；真实执行四类动作 | B；官方加载器标注 CC BY 4.0；不能据自动生成的 Imagine 标签改写范式 | [加载器][s09] |
| D09 | Acute Stroke MI | EEG，卒中手部 MI | 50 急性卒中患者；患者群体与健康 MI 不同 | A；Figshare 关联论文，版本授权待固化 | [原始论文][s10] |
| D10 | BNCI 006-2014 | EEG，卒中 SCP 训练 | 2 人；小样本神经反馈 | A；CC BY-NC-ND 4.0 | [BNCI][s04] |
| D11 | Shin2017 EEG+NIRS | EEG＋fNIRS，MI/心算 | 下载编号覆盖 29 人；发布文件 EEG 200 Hz、NIRS 10 Hz | A；公开下载说明，许可待核 | [原始下载页][s11] |
| D12 | Shin2018 cognitive EEG-NIRS | EEG＋fNIRS，认知任务 | 与 Shin2017 区分，不能按模态相同合并 | A；数据描述论文，文件与许可待核 | [原始论文][s13] |

### 5.2 视觉诱发、ERP 与辅助沟通

| ID | 数据资源 | 模态/任务 | 已核对的特征 | 访问与核验 | 入口 |
| --- | --- | --- | --- | --- | --- |
| D13 | BNCI 008-2014 | EEG，ALS P300 拼写 | 8 人、8 EEG；与健康人 ERP 分开 | A；CC BY-NC-ND 4.0 | [BNCI][s04] |
| D14 | bigP3BCI v1.0.0 | EEG，P300 拼写/ERP | 多研究、多会话，包含目标终端使用者；不同研究人数不能直接当去重总人数 | A；PhysioNet 公开文件入口 | [数据与字典][s12] |
| D15 | Tsinghua Benchmark | EEG，SSVEP | 经典目标识别基准；以官方说明文件固定目标与窗长 | A；研究组直接下载，许可待核 | [清华下载页][s14] |
| D16 | BETA | EEG，SSVEP | 70 人；应用导向数据库 | A；数据页与原始论文；与 D15 独立区分 | [下载][s14]、[原始论文][s15] |
| D17 | eldBETA | EEG，SSVEP | 老年相关扩展，下载页列独立资源 | A；人口学、目标数及许可待读说明 | [清华下载页][s14] |
| D18 | Wearable SSVEP BCI | EEG，便携视觉 BCI | 官方下载页列资源；硬件条件需单独记录 | A；参数与许可待核 | [清华下载页][s14] |
| D19 | 160 Targets SSVEP BCI | EEG，大目标集选择 | 与传统目标数基准不可直接混排 | A；参数与许可待核 | [清华下载页][s14] |
| D20 | RSVP BCI Benchmark | EEG，快速视觉目标检测 | 属于视觉事件/目标检测，不默认等于 SSVEP | A；官方资源项，数据细节待核 | [清华下载页][s14] |
| D21 | Thielen2021 c-VEP | EEG，编码视觉选择 | 30 人；8 通道；512 Hz；实验 20 目标 | B；加载器标注 CC0；标签层级需核 | [官方加载器][s20] |

**c-VEP 字段核验实例：** Thielen2021 加载器摘要显示两个编码类别，而实验说明是 4×5 网格的 20 个目标。因此目录应分别设置 `encoding_label_count` 和 `selection_target_count`，不能机械复制“2 classes”作为拼写目标数。[维护方说明][s20]。

### 5.3 情绪、负荷、警觉与多模态状态

| ID | 数据资源 | 模态/任务 | 已核对的特征 | 访问与核验 | 入口 |
| --- | --- | --- | --- | --- | --- |
| D22 | SEED | EEG/部分眼动，情绪 | 基础三类版本；后续版本独立标识 | A；需申请 | [SEED][s16]、[申请][s17] |
| D23 | SEED-IV | EEG＋眼动，四类情绪 | 15 人、每人 3 会话；可研究跨会话 | A；需申请 | [版本页][s19] |
| D24 | SEED-V | EEG＋眼动，五类情绪 | 与 IV、VII 的类别体系不同 | A；需申请 | [系列页][s16] |
| D25 | SEED-VII | EEG＋眼动，七类情绪 | 包含中性及六种情绪 | A；需申请 | [系列页][s16] |
| D26 | SEED-VIG | EEG/眼动，警觉 | 标签与驾驶警觉相关；不是疾病诊断 | A；需申请 | [系列页][s16] |
| D27 | SEED-FRA / SEED-GER | EEG＋眼动，跨文化情绪 | 两个子库作为一条系列入口，不计成单队列 | A；分别申请与核验 | [系列页][s16] |
| D28 | SEED-VLA / SEED-VRW | EEG，驾驶疲劳 | 实验室与真实驾驶条件需分开 | A；系列入口，许可按申请 | [系列页][s16] |
| D29 | SEED-DV / SD / OLF / MYA | 多用途系列扩展 | 已发现命名；本轮不推断每个子库完整参数 | B；逐版本详情待核 | [系列页][s16] |
| D30 | DREAMER | EEG＋ECG，情绪 | 无线设备相关多模态情绪资源 | A；Zenodo 当前标 Restricted | [原始记录][s18] |
| D31 | AMIGOS | EEG＋外周生理，情绪/群体 | 原论文包含 40 人短视频实验 | A/C；原论文确认；主页本轮 502，当前下载待核 | [作者论文][s47]、[主页][s48] |
| D32 | DEAP | EEG＋外周生理，情绪 | 常用资源线索；本轮未补录人数、许可等未核字段 | C；官方页抓取超时，不能视为已验证可下载 | [官方入口][s49] |
| D33 | EEGMAT v1.0.0 | EEG，静息/心算 | 健康人认知任务；与认知疾病数据区分 | A；PhysioNet 公开文件入口 | [原始数据][s27] |
| D34 | Cognitive-Motor Multimodal 2026 | EEG＋fNIRS 等，认知/运动组合 | 包括 N-back、心算、运动与组合任务 | A；数据描述论文；文件与授权待核 | [原始论文][s50] |

SEED 系列不能按版本名称直接认定受试者互不重叠，后续跨数据集划分须核对队列关系。情绪刺激标签、自评评分与临床情绪障碍标签也应区分。

### 5.4 临床 EEG、睡眠、疾病与 LFP

| ID | 数据资源 | 模态/任务 | 已核对的特征 | 访问与核验 | 入口 |
| --- | --- | --- | --- | --- | --- |
| D35 | TUEG | EEG，临床记录/预训练 | 多个下游子库的母集合 | A；需申请后访问 | [TUH 官方目录][s21] |
| D36 | TUAB | EEG，正常/异常 | 记录级任务；版本独立固定 | A；需申请 | [TUH][s21] |
| D37 | TUEV | EEG，六类事件 | 不是连续癫痫发作检测 | A；需申请 | [TUH][s21] |
| D38 | TUSZ | EEG，发作时段标注 | 支持连续检测；版本更新影响可比性 | A；需申请 | [TUH][s21] |
| D39 | TUAR | EEG，伪迹 | 属于 TUEG 派生任务 | A；需申请 | [TUH][s21] |
| D40 | TUEP | EEG，癫痫相关队列 | 不直接等同于发作事件任务 | A；需申请 | [TUH][s21] |
| D41 | TUSL | EEG，慢波相关事件 | 类别按发布版本与代码核对 | A；需申请 | [TUH][s21] |
| D42 | CHB-MIT v1.0.0 | 头皮 EEG，发作检测 | 病例编号与独立患者不等价 | A；公开文件入口 | [PhysioNet][s22] |
| D43 | Siena Scalp EEG v1.0.0 | EEG，成人发作检测 | 14 患者；原始数据与 BIDS 派生版区分 | A；公开文件入口 | [PhysioNet][s24] |
| D44 | SeizeIT1 | EEG，发作检测 | SzCORE 列为基准资源 | B；原始获取条件与版本待核 | [SzCORE 目录][s23] |
| D45 | Sleep-EDF Expanded | PSG，睡眠分期 | 页面说明含 197 整夜记录；不能写成 197 人 | A；公开文件入口，版本说明需保留 | [PhysioNet][s46] |
| D46 | HMC v1.1 | PSG，睡眠分期 | 151 整夜 PSG；临床异质人群 | A；公开文件入口 | [PhysioNet][s25] |
| D47 | SHHS | PSG，睡眠研究 | 需核对访问协议及子队列 | C；本轮主入口超时，不核定当前下载状态 | [NSRR][s53] |
| D48 | OpenNeuro ds004504 | EEG，AD/FTD/对照 | 88 人：36 AD、23 FTD、29 对照；19 EEG、500 Hz | A；原始论文确认；接入固定快照 | [原始论文][s26] |
| D49 | Disorders of Consciousness PSG v1 | EEG/EOG/EMG，意识/睡眠研究 | 页面两段分别写 43 与 42 条，每条约 6h | A；公开页面，数量冲突未解 | [Mendeley Data][s30] |
| D50 | Oxford STN-LFP ON/OFF & DBS | LFP/配套信号，状态与刺激响应 | 30 半球用药记录、26 半球 DBS 记录；不是人数 | A；需按来源访问条件获取 | [Oxford][s29] |

**TUH 接入修正：** 旧路径 `/projects/tuh_eeg/html/downloads.shtml` 本轮返回 404；应采用当前 NEDC 目录。该页说明目前通过申请、SSH key 与 rsync 分发。平台应记录官方入口而非历史用户名密码教程。[当前目录][s21]。

### 5.5 言语、手写、听觉、视觉与神经群体数据

| ID | 数据资源 | 模态/任务 | 已核对的特征 | 访问与核验 | 入口 |
| --- | --- | --- | --- | --- | --- |
| D51 | Handwriting BCI | 皮层内记录，尝试手写 | 人体脑到文本研究；代码与数据入口关联 | A；官方项目，具体归档许可待核 | [论文][s31]、[代码][s32] |
| D52 | Willett speech BCI | 皮层内记录，尝试言语 | Dryad 有训练/测试和竞赛分区；推荐版本需固定 | A；公开文件记录 | [Dryad][s33] |
| D53 | Card speech / Brain-to-Text 2025 | 皮层内记录，尝试言语 | 2025 更新增加处理后神经数据及基线；测试标签非全部开放 | A；原始归档，含不同内容层级 | [Dryad][s34] |
| D54 | FALCON H1/H2/M1/M2/B1 | 人/猴/鸣禽神经数据 | 五个分项；跨日 held-in/held-out；NWB | A；DANDI 入口与评测代码 | [官方项目][s35] |
| D55 | NLB MC_Maze/MC_RTT/Area2_Bump/DMFC_RSG | 动物神经群体记录 | 四个核心任务资源，含行为关联；尺度变体不视为新队列 | A；官方 DANDI 导航 | [NLB][s36] |
| D56 | Inner Speech / ds003626 | EEG，内言语/对照条件 | 有 BIDS 数据、作者代码；不同于植入式自由文本解码 | A；原始数据论文 | [Scientific Data][s39] |
| D57 | LibriBrain | MEG，语音感知 | 单被试超过 50h；听故事、语音/音素/词任务 | A；原始预印本与竞赛入口 | [论文][s37]、[竞赛][s54] |
| D58 | LibriBrain100 / PNPL 2026 | MEG，词分类与跨被试 | 2026 竞赛预印本线索；完整数据版本待核 | A/C；研究声明已读，下载与许可证待核 | [原始预印本][s55] |
| D59 | KUL AAD | EEG＋语音，听觉注意 | 作者明确提示试次指纹与凝视偏差 | A；Zenodo 公开文件记录 | [原始说明][s28] |
| D60 | AV-GC-AAD | EEG/视听材料，凝视控制注意 | 用于控制 KUL 类任务的混杂因素 | A；Zenodo Open | [原始记录][s40] |
| D61 | Imperial Ear-EEG AAD | 耳 EEG＋语音 | 耳 EEG 注意解码资源 | A；Zenodo 数据页 | [原始记录][s41] |
| D62 | THINGS-EEG 系列 | EEG＋图像，视觉表征 | Hebart 团队相关 RSVP 数据与 Gifford 数据需分别建档 | A；两篇原始研究，不能按简称合并 | [50 人 RSVP 数据][s38]、[Gifford 数据][s42] |
| D63 | EEGdenoiseNet | EEG/EOG/EMG 片段，半合成去噪 | 干净片段和伪迹用于构造污染输入 | A；原始研究，下载及许可另核 | [原始论文][s44] |
| D64 | Motion Artifact / PhysioMotion Artifact | EEG/fNIRS 或 EEG，运动伪迹 | 两项不同资源：PhysioNet 传统数据与 2026 逐点标注数据 | A；分别建子条目，不能合计人数 | [PhysioNet][s45]、[2026 原始论文][s56] |

### 5.6 尚未逐项展开的社区资源

为保留覆盖广度，建议把下列项目作为增量发现入口，而非直接导入成“已核验全部数据”：

- MOABB 当前数据目录全部条目：逐项对齐原始 DOI、不同范式包装和同源队列。[数据目录][s01]。
- NeuralBench Full 的数据注册项：按真实任务与原始研究去重；其任务包含认知和临床等范围，不全部属于主动 BCI。[官方框架][s43]。
- fNIRS 的 67 项公共数据整理工作：2026 年预印本提供扩展线索，但本轮未逐项审核组成、许可证和与当前目录重叠。[作者预印本][s57]。
- OpenNeuro/NEMAR、DANDI、OSF、Figshare、Zenodo 与国内平台的其余神经信号条目；数据存在不等于具备可用标签和评测划分。
- BCI Competition 早期届次、更多 ErrP、RSVP、DTU 听觉注意、MASS/其他 PSG、SeizeIT2、更多 ECoG/iEEG 数据。此处仅列下一轮补齐方向，不计入已核验目录。

### 5.7 去重与规模统计规则

建议以“原始采集研究＋受试者/会话标识”为主线建关系图：

```text
原始研究/队列
  ├─ 原始数据集与发布版本
  ├─ 任务子集（例如 TUEG → TUAB/TUEV/TUSZ）
  ├─ 格式转换（原始 → BIDS/NWB/预处理版）
  └─ 镜像/加载器入口（原网站、OpenNeuro、NEMAR、MOABB 等）
```

D01 与 BNCI 001-2014 是同一资源别名；OpenBMI 的 MI/ERP/SSVEP 包装不等于三批独立人群。用于预训练规模与测试覆盖统计时，应同时报告独立研究数、独立被试数、会话数、时长以及去重方法，而非简单累加网页数量。

## 6. 关键文献与基准的调研结论

### 6.1 基准框架比单篇最高分更适合作为平台骨架

| 来源 | 本轮核实到的内容 | 对平台的实际价值 | 还不能直接推出的结论 |
| --- | --- | --- | --- |
| MOABB | 多范式数据目录和标准化读取/评测生态 | BCI 数据发现、可复用加载器、协议组织 | 目录总数不等于独立队列；加载成功不等于平台完成评测 |
| SzCORE | 连续发作检测的数据格式与评分框架 | 建立事件级榜单 | 不同评分器、容忍窗和合并规则的分数不能混排 |
| EEG-FM-Bench，ICML 2026 | 官方论文摘要说明 14 数据集、10 范式，比较适配策略等设置 | 为多任务及冻结/微调分组提供参照 | 本轮未取得正式版 PDF 的可解析内容，不转录其表格分数 |
| NeuralBench，2026 | 官方说明 36 EEG 任务、94 数据集、14 深度架构 | 扩展到认知、临床、诱发响应与模型对照 | 官方网页成绩也需冻结配置版本；不是本平台实测 |
| FALCON | 不同物种、不同任务，跨日保持与适配 | 长期稳定性和少量校准评测 | 不能用动物任务结果代表人体控制效果 |
| NLB | 神经群体建模和行为关联数据 | 植入式基础表征、神经动力学 | 潜变量建模成绩不等于在线交互表现 |

来源：[MOABB][s01]、[SzCORE][s23]、[EEG-FM-Bench 正式论文页][s58]、[NeuralBench][s43]、[FALCON][s35]、[NLB][s36]。

EEG-FM-Bench 官方仓库可解析，本轮确认存在数据与训练配置；正式 PDF 通过当前抓取工具返回不支持的内容类型，因此明确停留在论文摘要和代码说明层级。其仓库中的 Siena 二分类设置也不能自动视为 SzCORE 连续事件检测。[官方仓库][s59]。

### 6.2 模型覆盖建议

| 模型/方法族 | 本轮证据 | 建议如何进入评测 |
| --- | --- | --- |
| 传统信号与统计基线 | BCI 基准应保留任务对应的强基线 | MI 的 CSP/FBCSP＋LDA、黎曼方法；视觉诱发的 CCA/TRCA；ERP 的线性基线，按协议实际重跑 |
| 专用深度模型 | NeuralBench 同时比较专用模型与基础模型 | 将 EEGNet、卷积类与任务专用网络作为独立方法族；不只展示大模型 |
| BENDR | 官方代码与预训练研究项目 | 核对输入、检查点及微调方式，不沿用其他论文转录的参数量 |
| BIOT | 官方代码提供跨生理信号预训练框架 | 固定预训练集合和通道配置；不同权重作为不同模型版本 |
| LaBraM | ICLR 2024 官方代码项目 | 核对模型规模、预训练语料和目标数据交集 |
| EEGPT | NeurIPS 2024 全文与附录可核 | 已有成绩来源；适配差异需明示 |
| CBraMod | ICLR 2025 官方项目 | 作为新增模型候选；先固定权重与下游配置 |
| REVE | NeurIPS 2025 正式论文页 | 纳入后续模型候选，验证输入布局及统一适配 |
| LUNA 等后续模型 | NeuralBench/新基准列入比较 | 本轮未逐篇核验其原始结果，不宣布最新领先者 |

原始项目：[BENDR][s60]、[BIOT][s61]、[LaBraM][s62]、[EEGPT][s63]、[CBraMod][s64]、[REVE][s65]；统一对照依据：[NeuralBench 官方研究说明][s66]。传统基线组合为本报告提出的复现配置建议。

**综合判断：**平台应支持“任务专用模型是否已足够”的比较，而不能预设基础模型必然领先。NeuralBench 官方研究说明在其设置下基础模型相对专用模型的优势有限；这不是对所有任务和未来模型的普遍结论。[研究说明][s66]。

### 6.3 已核验的文献成绩样例

下表用于证明可补充的证据位置，不构成统一排名。数值保留原论文小数尺度；“±”为论文报告的标准差，非置信区间。

| 任务 | 模型 | 指标 | 文献值 | 原文位置 |
| --- | --- | --- | --- | --- |
| TUAB | EEGPT | Balanced accuracy | 0.7983 ± 0.0030 | EEGPT 表 2，PDF 第 7 页 |
| TUAB | BIOT | AUROC | 0.8815 ± 0.0043 | EEGPT 表 2，PDF 第 7 页 |
| TUAB | LaBraM | AUROC | 0.9022 ± 0.0009 | EEGPT 附录表 9，PDF 第 16 页 |
| TUEV | LaBraM | Weighted F1 | 0.8312 ± 0.0052 | EEGPT 附录表 10，PDF 第 17 页 |
| BCIC-2A | EEGPT | Balanced accuracy | 0.5846 ± 0.0070 | EEGPT 表 4，PDF 第 8 页 |
| BCIC-2B | EEGPT | AUROC | 0.8059 ± 0.0032 | EEGPT 表 4，PDF 第 8 页 |
| Sleep-EDFx | EEGPT | Weighted F1 | 0.7654 ± 0.0023 | EEGPT 表 4，PDF 第 8 页 |
| PhysioP300 | EEGPT | AUROC | 0.7168 ± 0.0051 | EEGPT 表 4，PDF 第 8 页 |

来源：[EEGPT 正式论文全文，§3.2、表 2—4、附录 A.6][s63]。LaBraM 行在这里是 EEGPT 文章中的报告，不计作独立原始实验。TUAB/TUEV 的 EEGPT 与基线适配方式不同；表 4 也不能一律标为全量微调。PhysioP300 不得映射为 ALS 的 BNCI 008-2014。复用前仍需核对各任务数据快照和原始配置。

新增独立来源的示例：NeuralBench 官方结果页的 c-VEP 任务列中，CBraMod 的 Balanced accuracy 为 87.1，LaBraM 为 87.6。页面的百分数尺度与上述小数尺度不同，且当前表格本身不足以确认完整数据变体与参数，因此**只作为结果发现证据，暂不加入可比较榜组**。[NeuralBench 结果页][s43]。

### 6.4 应用研究补充结论

- 手写研究为“脑到文本”提供独立于 P300 拼写的技术路线，应分别评价序列错误与使用速度。[Willett 2021][s31]。
- 言语数据已提供可用于离线方法比较的归档，但不同发布版可能仅包含解码输出、处理后神经特征或隐藏标签；不能统一写成“全部原始信号开放”。Card 数据的 2025 更新明确补充了神经特征与基线。[Card 数据说明][s34]。
- 双向触觉反馈研究关注对象操作表现；其意义不能通过静态运动分类准确率完整表达。[Flesher 等原始研究][s51]。
- 脑脊髓接口研究展示闭环运动恢复路径；应在应用研究页展示实验设计与人群，不与健康被试 MI 排名混排。[Lorach 等原始研究][s52]。

## 7. 对当前平台十个任务的逐项结论

| 当前入口 | 本轮结论 | 建议补充 | 暂缓或限制 |
| --- | --- | --- | --- |
| TUAB | 任务和资源明确，有更多模型/基准来源 | 官方数据入口、文献附录、模型版本及协议 | 跨论文分数须核对版本和划分，不能直接统一排名 |
| TUEV | 六类事件识别定位成立 | 与连续发作检测分开；保留 Weighted F1/κ 等字段 | 不将其描述为发作检出系统 |
| BCI IV 2a | 可以成为首批核心 BCI 基准 | 补跨会话、跨被试、少样本分组；引入传统基线 | 不混淆 Accuracy 与 Balanced accuracy |
| 卒中 MI | 患者数据原始来源成立 | 患者级协议、预处理与基础解码基线 | 本轮未核验可直接导入的独立成绩；不外推康复疗效 |
| ALS P300 | 患者沟通方向成立 | 保留 BNCI；增加 bigP3BCI 作为独立资源 | 其他 P300 集成绩不能移植到 ALS 条目 |
| CHB-MIT | 连续检测方向成立 | SzCORE 协议、事件级指标、误报分母 | 不把采样点分类 F1 当事件 F1；合并同一患者关联记录 |
| AD/FTD | 队列、标签和原始论文明确 | 患者级划分、混杂因素、外部验证说明 | 没有外部验证时不称临床诊断效能 |
| 帕金森 LFP | 用药/刺激记录可支持状态研究 | 正确计数半球，按患者分组 | 尚无本轮核验的统一榜单协议和可导入分数 |
| 意识障碍 | 原始记录存在，数量冲突再次确认 | 记录级清单、患者 ID、标签与诊断时点核验 | 核清 42/43 条及独立患者数前，保留资源入口、不生成排名 |
| EEGMAT | 可支持认知任务研究 | 负荷/任务状态分区，按被试划分 | 不表述为认知疾病诊断数据 |

上述结论依据第 5 节对应数据源与项目现有内容。这里的“未核验成绩”不代表学界不存在研究，而是本轮证据不足以安全转录。

### 7.1 建议新增的任务入口

| 接入顺序 | 任务 | 首批数据候选 | 理由 |
| --- | --- | --- | --- |
| 第一批 | SSVEP | Benchmark、BETA | 补齐主要视觉 BCI 范式，已有官方资源 |
| 第一批 | 通用 P300 | bigP3BCI、OpenBMI ERP | 将患者特定沟通和通用方法评测分开 |
| 第一批 | 睡眠分期 | Sleep-EDF、HMC | 数据与标签较明确，丰富临床 EEG 分区 |
| 第二批 | c-VEP | Thielen2021 | 扩展视觉编码，需处理目标/编码层级 |
| 第二批 | 情绪/警觉 | SEED-IV、SEED-VIG、DREAMER | 覆盖被动 BCI；依赖授权与跨被试协议 |
| 第二批 | 言语/手写 | Speech BCI、Card、Handwriting | 建立植入式独立任务体系 |
| 第二批 | 长期稳定性 | FALCON | 与长期使用和校准负担直接相关 |
| 第三批 | 听觉注意 | AV-GC-AAD、耳 EEG | 先建立混杂控制和时间窗规范 |
| 第三批 | 多模态/信号质量 | Shin EEG-NIRS、EEGdenoiseNet、PhysioMotion | 检验模态增益和去噪的下游效用 |

顺序是基于当前平台覆盖缺口、资源可追溯性和接入成本的判断，不是临床价值排名。

## 8. 需要显式处理的证据冲突与风险

| 问题 | 本轮观察 | 处理方式 |
| --- | --- | --- |
| MOABB 数量不一致 | 数据页显示 206；主页搜索摘要显示 158 | 固定导出日期与版本，不使用单一数字宣称全量 |
| 原始人数与加载器人数可能不同 | 排除、缺失、质量控制可能改变可用样本 | 分开记录 recruited/available/included subjects |
| c-VEP 类别层级 | 二元码标签与 20 目标选择并存 | 两个独立字段，并注明评分层级 |
| Sleep-EDF 版本与页内历史 | 版本路径与扩展历史需同时解读 | 固定文件列表，不把“20/78 子集”当全库通用定义 |
| 意识障碍数量冲突 | 同页 43/42 条 | 保留冲突，不推算独立人数或总时长 |
| LFP 计数 | 半球数而非人数 | 划分依患者，左右半球绑定 |
| KUL 验证偏差 | 发布方明确指出 trial fingerprint 与 gaze bias | 试次/故事隔离；空间注意解码优先凝视控制数据 |
| TUH 母库与子库重叠 | 子库来自同一母集合 | 预训练—测试交集按患者/会话/文件审计 |
| 开放条件 | DREAMER 受限；SEED/TUH 需申请；DEAP 页面超时 | 明示访问状态，不以第三方镜像替代原始授权 |
| 论文与代码年份 | DOI 路径可能含早一年编号；代码持续更新 | 发表时间按正式页面，数据/代码版本分别存储 |
| 基准 README 的标签简写 | 仓库任务描述可能过度简化临床语义 | 回到数据字典；“非发作”不自动等于“健康人” |

来源分别见 [MOABB][s01]、[Thielen2021][s20]、[Sleep-EDF][s46]、[意识障碍][s30]、[Oxford][s29]、[KUL][s28]、[TUH][s21]、[DREAMER][s18]、[EEG-FM-Bench 仓库][s59]。

另有评分文档自身术语问题：SzCORE 页面所列 F1 公式为 `2 × precision × recall / (precision + recall)`，这是调和平均。报告和实现应以公式与评分器为准，不照搬网页中的错误文字描述。[SzCORE][s23]。

## 9. 平台数据结构与展示建议

### 9.1 数据资源字段

建议新增或拆分：

```text
dataset_id, canonical_name, aliases, parent_dataset_id
publication_doi, source_url, archive_url, version, checked_at
species, population, diagnosis, modality, paradigm, task_ids
subjects_recruited, subjects_available, subjects_included
sessions, recordings, trials, duration_hours
channels_total, channels_eeg, sampling_rate_original, sampling_rate_released
labels, selection_target_count, encoding_label_count, label_level
access_status, license, commercial_use_status, redistribution_status
verification_level, file_manifest_status, known_issues
```

没有核实的字段留空并给原因，不能用 0 替代未知。模态与辅助通道分开；人群和疾病不共用一个含义模糊字段。

### 9.2 评测结果字段

```text
result_id, task_id, dataset_id, dataset_version, split_id
evaluation_unit, split_strategy, population_scope
model_id, checkpoint, pretraining_sources, overlap_audit_status
adaptation, labeled_calibration_budget, preprocessing_id
metric_name, metric_definition, metric_scale, aggregation
mean, dispersion_type, dispersion_value, repeats
source_type, source_paper, source_table, source_page
measured_by, borrowed_from, comparability_group, verification_status
hardware, latency_scope, code_commit, run_artifacts
```

需要保留三个不同身份：原始实验执行者、当前转录来源、平台录入者。同一个数值被后续论文引用，不能变成多个独立实验。

### 9.3 页面组织

- 应用场景页解释“要完成什么”，连接任务与数据，而不是只列疾病名称。
- 数据页显示开放状态、核验等级、独立队列关系和已知限制。
- 榜单先选任务/数据/协议，再显示结果；不同组可以阅读但不给统一名次。
- “文献报告”“外部统一基准”“平台复现”三种证据分别展示。外部基准也不算本平台实测。
- 对暂无可靠成绩的任务，显示资源和方法依据及缺口，不生成空泛排行榜。

## 10. 后续落地清单与本报告完成边界

### 10.1 可据本报告立即整理的内容

1. 应用场景全景及核心 BCI/相邻神经信号研究的分类。
2. 第 4 节 26 项任务的说明、指标与协议字段。
3. 第 5 节 64 个编号资源条目及其核验等级、入口和限制。
4. 原始来源入口修正、DREAMER 受限标记、意识障碍冲突提示、半球/人数修正。
5. 第 6.3 节的文献证据样例，保留适配和可比性说明。

### 10.2 正式入榜前仍需完成

- 将集合条目拆成独立数据/版本，导出 MOABB 与 NeuralBench 注册清单，再以 DOI 和队列关系去重。
- 为每个优先接入数据固定许可证、实际获取方式、文件清单和校验值。
- 为每组成绩回溯论文正文、附录和代码，明确预处理、划分、适配和汇总。
- 对拟复现任务运行数据读取、划分泄漏检查和基线；保存可追溯日志。
- 建立更新频率和失效链接记录；预印本与正式版更新时保留历史版本。

本报告已完成范围调研、重点原始证据核验、任务与数据目录整理及平台建议；尚未完成社区全部数据逐项审计和全模型成绩系统抽取。因此交付物应称为“详细调研报告 V1.0”，不称“全量数据集审计完成”或“最新全领域排行榜”。

## 11. 来源索引与阅读定位

下列来源均在本轮检索中使用。正文及表格就近引用；C 类失败入口仅作为待核线索。期刊论文的出版状态与预印本区别已在正文注明。

- **基础目录与非侵入 BCI**：S01—S15、S20；优先查看数据定义、原始别名和许可。
- **情绪与认知**：S16—S19、S27、S47—S50；优先查看任务标签、访问条件和跨会话结构。
- **临床与疾病**：S21—S26、S29—S30、S46、S53；优先查看记录/患者计数和事件标注。
- **植入、感知与神经群体**：S28、S31—S42、S51—S52、S54—S55；优先区分信号来源、物种、在线与离线。
- **模型与统一评测**：S43、S58—S66；优先核对配置版本、模型适配方式和数值位置。
- **质量与扩展**：S44—S45、S56—S57；优先区分合成污染、真实伪迹与汇编资源。

[s01]: https://moabb.neurotechx.com/docs/dataset_summary.html
[s02]: https://moabb.neurotechx.com/
[s03]: https://www.bbci.de/competition/iv/
[s04]: https://bnci-horizon-2020.eu/database/data-sets
[s05]: https://physionet.org/content/eegmmidb/1.0.0/
[s06]: https://moabb.neurotechx.com/docs/generated/moabb.datasets.Cho2017.html
[s07]: https://academic.oup.com/gigascience/article-pdf/8/5/giz002/28563177/giz002.pdf
[s08]: https://moabb.neurotechx.com/docs/generated/moabb.datasets.Lee2019_MI.html
[s09]: https://moabb.neurotechx.com/docs/generated/moabb.datasets.Schirrmeister2017.html
[s10]: https://www.nature.com/articles/s41597-023-02787-8
[s11]: https://doc.ml.tu-berlin.de/hBCI/contactthanks.html
[s12]: https://physionet.org/content/bigp3bci/1.0.0/
[s13]: https://www.nature.com/articles/sdata20183
[s14]: https://bci.med.tsinghua.edu.cn/download.html
[s15]: https://pmc.ncbi.nlm.nih.gov/articles/PMC7324867/
[s16]: https://bcmi.sjtu.edu.cn/home/seed/
[s17]: https://bcmi.sjtu.edu.cn/ApplicationForm/apply_form/
[s18]: https://zenodo.org/records/546113
[s19]: https://bcmi.sjtu.edu.cn/home/seed/seed-iv.html
[s20]: https://moabb.neurotechx.com/docs/generated/moabb.datasets.Thielen2021.html
[s21]: https://isip.piconepress.com/projects/nedc/html/tuh_eeg/index.shtml
[s22]: https://physionet.org/content/chbmit/1.0.0/
[s23]: https://epilepsybenchmarks.com/framework/
[s24]: https://www.physionet.org/content/siena-scalp-eeg/1.0.0/
[s25]: https://physionet.org/content/hmc-sleep-staging/1.1/
[s26]: https://www.mdpi.com/2306-5729/8/6/95
[s27]: https://physionet.org/content/eegmat/1.0.0/
[s28]: https://zenodo.org/records/4004271
[s29]: https://data.mrc.ox.ac.uk/stn-lfp-on-off-and-dbs
[s30]: https://data.mendeley.com/datasets/6wx4n25h4v/1
[s31]: https://www.nature.com/articles/s41586-021-03506-2
[s32]: https://github.com/fwillett/handwritingBCI
[s33]: https://datadryad.org/dataset/doi:10.5061/dryad.x69p8czpq
[s34]: https://datadryad.org/dataset/doi:10.5061/dryad.dncjsxm85
[s35]: https://github.com/snel-repo/falcon-challenge
[s36]: https://neurallatents.github.io/datasets
[s37]: https://arxiv.org/abs/2506.02098
[s38]: https://www.nature.com/articles/s41597-021-01102-7
[s39]: https://www.nature.com/articles/s41597-022-01147-2
[s40]: https://zenodo.org/records/11058711
[s41]: https://zenodo.org/records/10260082
[s42]: https://pmc.ncbi.nlm.nih.gov/articles/PMC9771828/
[s43]: https://facebookresearch.github.io/neuroai/neuralbench/index.html
[s44]: https://doi.org/10.1088/1741-2552/ac2bf8
[s45]: https://physionet.org/content/motion-artifact/1.0.0/
[s46]: https://physionet.org/content/sleep-edfx/1.0.0/
[s47]: https://arxiv.org/abs/1702.02510
[s48]: https://www.eecs.qmul.ac.uk/mmv/datasets/amigos/
[s49]: https://www.eecs.qmul.ac.uk/mmv/datasets/deap/
[s50]: https://www.nature.com/articles/s41597-026-08125-y
[s51]: https://pmc.ncbi.nlm.nih.gov/articles/PMC8715714/
[s52]: https://www.nature.com/articles/s41586-023-06094-5
[s53]: https://sleepdata.org/datasets/shhs
[s54]: https://libribrain.com/editions/2025/publications/
[s55]: https://arxiv.org/abs/2609.03231
[s56]: https://www.nature.com/articles/s41597-026-07120-7
[s57]: https://arxiv.org/abs/2610.40277
[s58]: https://proceedings.mlr.press/v306/xiong26f.html
[s59]: https://github.com/xw1216/EEG-FM-Bench
[s60]: https://github.com/SPOClab-ca/BENDR
[s61]: https://github.com/ycq091044/BIOT
[s62]: https://github.com/935963004/LaBraM
[s63]: https://proceedings.neurips.cc/paper_files/paper/2024/file/4540d267eeec4e5dbd9dae9448f0b739-Paper-Conference.pdf
[s64]: https://github.com/wjq-learning/CBraMod
[s65]: https://proceedings.neurips.cc/paper_files/paper/2025/hash/20a917f77773ac0fa8bea2bdd6606b66-Abstract-Conference.html
[s66]: https://ai.meta.com/research/publications/neuralbench-a-unifying-framework-to-benchmark-neuroai-models/
