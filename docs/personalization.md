# Shroud 个性化记录

资料来源为用户提供的 `portfolio-materials.md`。2026-10-14，用户明确确认 Wardrobe 按自主开发项目展示；页面没有把素材中的第三方仓库作为 Wardrobe 的个人源码链接。

保留原页面的黑银背景、Kanit 巨型标题、3D 主视觉与装饰、渐变胶囊按钮、双排反向滚动、逐字显现、白色编号面板和项目卡片堆叠。

页面内容改为 Shroud 的 AI 应用开发定位、中文简介、四项技术专长；首页精选为 Evo-Fit、跨模态上下文语音识别研究（IEEE ICME 2027 双盲审稿期脱敏展示）和 Health Quest。所有作品页再展示 Quartus MCP、FactoryVerse、Gethere、Mrite · 数学建模 AI 工作流、Paper2PPT Agent、Wardrobe、Talk Kids、ContractAI、Coolearn、Study Monitor 和纹生万象，共十四项。跨模态上下文语音识别研究严格隐去论文标题、数据集、方法细节与实验数值。没有加入素材中未确认的院校、工作年限、项目周期、客户身份或量化成果。

四十二张项目配图由 `scripts/create-project-visuals.mjs` 绘制，是功能与工作流主题视觉。它们不作为产品真实截图、模型结果或 FPGA 验证输出；项目详情中注明“项目功能与工作流示意”。现有 3D 人物作为网站角色保留。

联系方式使用公开素材中的 `shroudmail233@Gmail.com` 与 `https://github.com/shroudpro`。联系弹窗提供邮件入口、GitHub 和可复制的咨询草稿。Evo-Fit、Health Quest、Quartus MCP、Gethere、Paper2PPT Agent、Coolearn 与 Study Monitor 的项目详情提供其 `shroudpro` 公开仓库入口。Wardrobe 与 Talk Kids 未加入材料中归属未确认的第三方仓库入口。

中文逐字显现使用 Intl.Segmenter 分词，避免把完整中文句子放在不可换行的 span 中。首屏长姓名重新调整字号，项目侧图和滚动预览使用 contain 防止文字裁切。

浏览器验证沿用现有脚本，覆盖 320、390、768、1024、1472、1920px 两页布局、中文换行、素材加载、双向位移、文字显现、磁吸、五组卡片堆叠、全部项目详情、双盲脱敏检查、实际邮件链接、剪贴板、导航与刷新及减少动态效果。结果和截图保存在 `artifacts/`。

所有作品页为 Vite 的独立 HTML 入口 `/works/`，保持静态托管而不增加路由依赖。发布包使用构建 manifest 采集两页及当前共享资源。

发布时仅打包当前页面使用的主视觉、装饰、字体、SVG 和构建入口；原模板素材仍保留在工作区。
