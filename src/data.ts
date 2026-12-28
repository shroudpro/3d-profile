export const profile = {
  name: 'Shroud',
  title: 'Shroud — AI 应用开发者',
  headline: "Hi, I'm Shroud",
  tagline: '专注于 AI 应用开发，把想法变成可运行、可迭代、可展示的产品原型。',
  email: 'shroudmail233@Gmail.com',
  github: 'https://github.com/shroudpro',
} as const;

export const aboutText = '我是一名关注 AI 智能应用开发的开发者，喜欢把抽象想法拆解为清晰的用户流程和可运行原型。从 Agent 工作流、前端交互到本地工具，我重视需求、实现、验证与展示的完整过程，让每一个想法都能逐步落地。';

export const services = [
  { name: 'AI 应用与 Agent 工作流', description: '把 LLM、图像生成与视觉识别接入具体的产品流程，组织输入、生成、审核与状态反馈。' },
  { name: '前端工程与交互', description: '使用 Vue、React 构建清晰、稳定的交互页面，围绕用户任务组织信息、页面流程与反馈。' },
  { name: '本地工具与工程自动化', description: '将命令行工具和模型服务封装为可调用流程，连接 MCP、工程文件、任务状态与结果。' },
  { name: '产品拆解与 MVP 交付', description: '从场景与关键路径拆分需求，以可运行原型、验证记录和技术文档完成项目表达。' },
] as const;

export interface Project {
  id: string;
  featured: boolean;
  number: string;
  name: string;
  category: string;
  status?: string;
  summary: string;
  technologies: string[];
  features: string[];
  images: [string, string, string];
  imageDescriptions: [string, string, string];
  repository?: string;
}

export const projects: Project[] = [
  {
    id: 'evo-fit', featured: true,
    number: '01', name: 'Evo-Fit · 3D 健康 AI Agent', category: '竞赛获奖 / AI Agent', status: '省一等奖 · 国赛筹备中',
    summary: '围绕可交互 3D 健身场馆构建本地优先的健康生活 AI Agent 闭环系统，获全国人工智能应用创新大赛省一等奖（队长 / 核心推进者，国赛筹备中）。',
    technologies: ['React', 'TypeScript', 'Vite', 'React Router', 'Dexie', 'Zod', 'Three.js'],
    features: ['覆盖健康画像、餐食估餐、运动记录与七日自适应训练计划。', '本地 IndexedDB 存储并隔离 real / demo 双空间，保护用户隐私。', '受控工具与人工审批闭环：AI 仅生成待审批提案，经确认与版本事务后更新计划。'],
    images: ['/visuals/evo-fit-flow.svg', '/visuals/evo-fit-scene.svg', '/visuals/evo-fit-cover.svg'],
    imageDescriptions: ['Evo-Fit 的健康数据、AI 提案与人工审批闭环示意', 'Evo-Fit 的 3D 场馆与双空间本地状态示意', '为 Evo-Fit 绘制的 3D 健康 Agent 主题视觉'],
    repository: 'https://github.com/shroudpro/EvoFit',
  },
  {
    id: 'cross-modal-contextual-asr', featured: true,
    number: '02', name: '跨模态上下文语音识别研究', category: '学术研究 / 语音与多模态', status: 'IEEE ICME 2027 投稿中',
    summary: '面向黑盒语音识别的跨模态上下文纠错与受控评测研究，探索额外候选信息在下游决策中的净收益边界（当前处于双盲评审阶段）。',
    technologies: ['Python', 'ASR', 'LLM', 'Eval Protocol'],
    features: ['构建受控评测协议，隔离候选暴露、上下文检索与下游决策影响。', '采用守恒分析口径统一追踪纠错收益与附带损伤。', '当前处于 IEEE ICME 2027 双盲审稿期，暂不公开论文标题、数据集与实验数值。'],
    images: ['/visuals/asr-research-flow.svg', '/visuals/asr-research-eval.svg', '/visuals/asr-research-cover.svg'],
    imageDescriptions: ['跨模态上下文语音识别的受控评测流程示意', '双盲审稿期的抽象评测框架示意，不含实验结果', '为跨模态语音识别研究绘制的声波与上下文主题视觉'],
  },
  {
    id: 'health-quest', featured: true,
    number: '03', name: 'Health Quest', category: '跨端离线应用 / Android', status: 'Windows + Android 0.2.1',
    summary: '完全离线运行的 30 天健康成长系统，从 Windows 本地 Web 应用迁移至 Android 单机离线 APK，两端共享同一套零第三方依赖业务核心。',
    technologies: ['Python', 'FastAPI', 'SQLite WAL', 'Kotlin', 'WebView', 'Chaquopy'],
    features: ['覆盖行动卡、指标录入、备份导出与周复盘，无账号与云端依赖。', '采用 Kotlin WebView + Chaquopy + 受控 JS Bridge，无 HTTP 与网络权限。', '通过 184 项宿主/APK 检查及一加 Ace 3（Android 16）28 组真机 SQLite 业务检查。'],
    images: ['/visuals/health-quest-flow.svg', '/visuals/health-quest-offline.svg', '/visuals/health-quest-cover.svg'],
    imageDescriptions: ['Health Quest 的双端共享核心与 JS Bridge 架构示意', 'Health Quest 的离线本地数据库与备份导出示意', '为 Health Quest 绘制的跨端离线健康系统主题视觉'],
    repository: 'https://github.com/shroudpro/Personal-health-check',
  },
  {
    id: 'quartus-mcp', featured: false,
    number: '04', name: 'Quartus MCP', category: 'MCP / 工程自动化', status: 'Alpha',
    summary: '把 Quartus 工程创建、VHDL 文件生成、VWF 仿真和报告汇总封装为 AI 可调用的本地工具，连接自然语言任务与 FPGA 实验流程。',
    technologies: ['Python', 'MCP', 'Quartus II', 'VHDL', 'Windows'],
    features: ['通过 stdio JSON-RPC 接入 Codex 与 Claude Code。', '生成示例工程、VHDL 文件与波形模板。', '调用 Quartus CLI 并汇总结果；开发板与真实编译验证仍待补充。'],
    images: ['/visuals/quartus-flow.svg', '/visuals/quartus-wave.svg', '/visuals/quartus-cover.svg'],
    imageDescriptions: ['Quartus MCP 的 AI 工具调用与工程文件流程示意', '为 VWF 仿真流程绘制的数字波形示意，非实际验证结果', '为 Quartus MCP 绘制的芯片与工程自动化主题视觉'],
    repository: 'https://github.com/shroudpro/Quartus-MCP',
  },
  {
    id: 'factoryverse', featured: false,
    number: '05', name: 'FactoryVerse', category: 'Web 仿真 / DES 调度', status: '阶段 5 回放原型',
    summary: '“先推演，再决策”的纯浏览器端工厂生产调度离散事件仿真（DES）Web 应用，不依赖后端、Docker 或常驻数据库。',
    technologies: ['Next.js', 'React', 'TypeScript', 'Zustand', 'Zod', 'Vitest', 'Playwright'],
    features: ['支持确定性 DES 仿真、FIFO / EDD / SPT 派工、有限缓冲区阻塞与故障恢复。', '提供多方案分支公平比较、JSON 可复算证据导出与 Web Worker 协议。', '已完成无模型 2D 黄金路径与回放视图；3D 与 Agent 代理仍在后续规划阶段。'],
    images: ['/visuals/factoryverse-flow.svg', '/visuals/factoryverse-replay.svg', '/visuals/factoryverse-cover.svg'],
    imageDescriptions: ['FactoryVerse 的派工规则、DES 引擎与回放流程示意', '多方案对比与确定性事件时间线概念示意', '为 FactoryVerse 绘制的等距流水线与调度主题视觉'],
  },
  {
    id: 'gethere', featured: false,
    number: '06', name: 'Gethere', category: 'AI Agent / 地图决策', status: '可用原型',
    summary: '面向“多人从不同地点出发，如何找更公平的聚会地点”的专用决策 Agent，将地理计算与通勤比较纳入结构化工具链。',
    technologies: ['Python', 'Streamlit', 'OpenAI SDK', 'Requests', '高德地图 API'],
    features: ['兼容 OpenAI 接口的模型服务（如 DeepSeek、Qwen、GLM）自主编排工具调用。', '串联地理编码、中心点计算、周边 POI 搜索与路径规划四个结构化步骤。', '可解释输出每位参与者到候选地点的通勤时间对比与推荐理由。'],
    images: ['/visuals/gethere-flow.svg', '/visuals/gethere-map.svg', '/visuals/gethere-cover.svg'],
    imageDescriptions: ['Gethere 的地理编码、中心点与路径规划工具链示意', '多出发点汇聚与通勤公平对比地图概念示意', '为 Gethere 绘制的多人聚会选址主题视觉'],
    repository: 'https://github.com/shroudpro/Gathere',
  },
  {
    id: 'mathematical-modeling-ai-template', featured: false,
    number: '07', name: 'Mrite · 数学建模 AI 工作流', category: 'AI Skill / 工作流模板', status: '亚太赛模板',
    summary: '面向数学建模竞赛的 Claude Code Skill 模板（MIT），将读题、求解计划、Python 建模绘图与 LaTeX 论文编译组织成可复用全流程。',
    technologies: ['Claude Code Skill', 'Python', 'Markdown', 'LaTeX', 'XeLaTeX'],
    features: ['按问题拆解求解计划、分析脚本、图表与模块化论文章节。', '内置跨平台中文字体绘图适配、longtable 与学术排版规范。', '支持异常预案、灵敏度分析与编译报错自动修正循环。'],
    images: ['/visuals/modeling-flow.svg', '/visuals/modeling-data.svg', '/visuals/modeling-cover.svg'],
    imageDescriptions: ['Mrite 的赛题、数据与求解计划流程示意', '为数据分析工作流绘制的概念视觉，非模型结果', '为 Mrite 绘制的从数据处理到论文交付的主题视觉'],
  },
  {
    id: 'ai-ppt-generator', featured: false,
    number: '08', name: 'Paper2PPT Agent', category: '多 Agent / 文档转 PPT', status: '本地工作台',
    summary: '面向学术论文与结构化文档的多 Agent 演示文稿生成工作台，支持从 PDF 或 LaTeX 源码包生成可编辑的 PowerPoint。',
    technologies: ['Python', 'FastAPI', 'PyMuPDF', 'python-pptx', 'OpenAI', 'DeepSeek', 'Anthropic', 'Gemini'],
    features: ['支持 PDF、单文件 .tex 与完整 LaTeX 源码压缩包解析，实时监控多 Agent 进度与日志。', '支持自然语言按页反馈优化、结构调整与基于 SVG 的可编辑 PPTX 重新导出。', '内置多提供商模型配置与 Token 消耗日志统计，便于观察成本与阶段耗时。'],
    images: ['/visuals/ai-ppt-flow.svg', '/visuals/ai-ppt-slides.svg', '/visuals/ai-ppt-cover.svg'],
    imageDescriptions: ['Paper2PPT Agent 的文档解析、多 Agent 规划与 PPTX 输出示意', '可编辑演示文稿页面的概念视觉', '为 Paper2PPT Agent 绘制的文档与幻灯片主题视觉'],
    repository: 'https://github.com/shroudpro/paper2ppt',
  },
  {
    id: 'wardrobe', featured: false,
    number: '09', name: 'Wardrobe · AI 衣橱', category: '自主开发 / AI 应用', status: '本地原型',
    summary: '将衣物照片识别、裁剪、图像生成与分阶段审核串成完整流程，保存为可编辑、可组合的本地 AI 衣橱。',
    technologies: ['React', 'Vite', 'Node.js', 'Sharp', 'OpenAI', 'DashScope'],
    features: ['三阶段导入审核：识别、衣物净图与上身效果图。', '编辑衣物信息，组合穿搭并生成搭配效果。', '本地保存图片与数据，支持任务恢复和 PWA 缓存。'],
    images: ['/visuals/wardrobe-flow.svg', '/visuals/wardrobe-library.svg', '/visuals/wardrobe-cover.svg'],
    imageDescriptions: ['Wardrobe 的照片导入与审核流程示意', 'Wardrobe 衣橱整理与自由搭配功能示意', '为 Wardrobe 绘制的衣物与 AI 工作流主题视觉'],
  },
  {
    id: 'talk-kids', featured: false,
    number: '10', name: 'Talk Kids', category: 'AI 语音 / 桌面应用', status: '本地 MVP',
    summary: '面向儿童的 Windows 本地英语口语陪练应用，把录音、英文语音识别、AI 对话与语音回复串成一条清晰的练习流程。',
    technologies: ['Electron', 'React', 'TypeScript', 'FastAPI', 'faster-whisper', 'Ollama', 'KittenTTS', 'ONNX Runtime'],
    features: ['连接录音、语音识别、AI 对话与语音合成。', '在 Electron 桌面应用中编排本地语音服务，处理 Windows 音频与配置。', '已有应用与安装包构建记录；真实麦克风、扬声器及完整语音链路仍需设备级验收。'],
    images: ['/visuals/talk-kids-flow.svg', '/visuals/talk-kids-dialogue.svg', '/visuals/talk-kids-cover.svg'],
    imageDescriptions: ['Talk Kids 的录音、识别、对话与语音回复流程示意', '儿童英语口语练习的对话与声音主题示意', '为 Talk Kids 绘制的麦克风与本地语音主题视觉'],
  },
  {
    id: 'contract-ai', featured: false,
    number: '11', name: 'ContractAI · 合同智审', category: 'AI 合同审核', status: '可演示 MVP',
    summary: '面向合同审核场景，将合同上传、AI 风险分级、证据高亮、人工复核与报告生成组织成可追踪的工作台流程。',
    technologies: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'LangGraph', 'DeepSeek Chat', 'SQLite', 'SSE'],
    features: ['从合同上传与解析开始，输出风险分级及对应证据。', '通过人工复核、高亮与报告流程整理审核结果。', '扫描件 OCR、生产级队列与数据库、企业认证及正式 PDF 排版仍待完成。'],
    images: ['/visuals/contract-ai-flow.svg', '/visuals/contract-ai-review.svg', '/visuals/contract-ai-cover.svg'],
    imageDescriptions: ['ContractAI 的合同解析、风险分级与复核流程示意', '合同风险证据与人工审核的概念视觉，非真实合同内容', '为 ContractAI 绘制的文档与审核主题视觉'],
  },
  {
    id: 'coolearn', featured: false,
    number: '12', name: 'Coolearn 智能学习平台', category: 'AI 学习 / 前端应用',
    summary: '面向中文 AI 应用开发学习，将知识图谱、课程、练习、薄弱点诊断与复习连接为浏览器端的学习体验。',
    technologies: ['React', 'React Router', 'Vite', 'Tailwind CSS', 'React Flow', 'Recharts', 'localStorage'],
    features: ['通过知识图谱和课程组织 AI 应用开发的学习路径。', '串联题库练习、学习进度、薄弱点分析与复习。', '使用浏览器本地存储；线上部署与实际学习效果尚无可验证记录。'],
    images: ['/visuals/coolearn-flow.svg', '/visuals/coolearn-map.svg', '/visuals/coolearn-cover.svg'],
    imageDescriptions: ['Coolearn 的课程、练习与复习路径示意', '为 AI 应用开发学习绘制的知识图谱概念视觉', '为 Coolearn 绘制的知识节点与学习主题视觉'],
    repository: 'https://github.com/shroudpro/Coolearn',
  },
  {
    id: 'study-monitor', featured: false,
    number: '13', name: 'Study Monitor', category: '视觉检测 / 本地 AI', status: '测试版 v1.0',
    summary: '本地优先、隐私安全的智能学习行为分析系统，结合 YOLO11n-pose 与本地 Ollama（Qwen）完成实时专注度检测、行为解释与规则管理。',
    technologies: ['YOLO11n-pose', 'Ollama', 'Qwen', 'FastAPI', 'WebSocket', 'Vue 3', 'SQLite'],
    features: ['所有视觉推断与语义解释均在本地完成，视频流不上传云端。', '通过 WebSocket 实时推送姿态检测结果与状态变化，支持学习会话统计面板。', '支持自然语言指令配置判定规则，并生成专注时长、分心时长与分布报告。'],
    images: ['/visuals/study-monitor-flow.svg', '/visuals/study-monitor-view.svg', '/visuals/study-monitor-cover.svg'],
    imageDescriptions: ['Study Monitor 的摄像头、视觉检测与解释流程示意', '学习状态观察的概念画面，非真实检测结果', '为 Study Monitor 绘制的摄像头与视觉分析主题视觉'],
    repository: 'https://github.com/shroudpro/study-monitor',
  },
  {
    id: 'cultural-ai-creation-platform', featured: false,
    number: '14', name: '纹生万象—传统文化设计平台', category: 'AI 创作 / 文化设计',
    summary: '结合汉字文化解析与文生图能力，生成海报和文创视觉方案，让文化概念成为设计表达的起点。',
    technologies: [],
    features: ['解析汉字中的文化意涵。', '结合文生图能力生成海报与文创视觉方案。'],
    images: ['/visuals/cultural-flow.svg', '/visuals/cultural-poster.svg', '/visuals/cultural-cover.svg'],
    imageDescriptions: ['纹生万象的汉字解析、文生图与设计输出流程示意', '传统文化与海报排版主题示意，非项目实际生成结果', '为纹生万象绘制的汉字与文创设计主题视觉'],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
const projectPreviews = featuredProjects.flatMap((project) => project.images.map((src, index) => ({ name: project.name, src, description: project.imageDescriptions[index] })));
// Keep the original gallery rhythm with this portfolio's project visuals.
export const previews = Array.from({ length: 21 }, (_, index) => projectPreviews[index % projectPreviews.length]);
