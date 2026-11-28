(function () {
  const translations = {
    "Homepage": "首页", "Publications": "论文", "Education": "教育经历", "Internship": "实习经历", "Reviewing": "审稿", "Honors": "荣誉", "Projects": "项目", "Contact": "联系",
    "RESEARCH · SYSTEMS · VISION": "研究 · 系统 · 视觉", "Embodied AI · VLA systems · Image enhancement": "具身智能 · VLA 系统 · 图像增强", "Advancing task transfer and cross-scenario generalization in embodied AI.": "提升具身智能模型的任务迁移与跨场景泛化能力。", "The University of Sydney": "悉尼大学", "Ph.D. student in Computer Science and Technology": "计算机科学与技术哲学硕士研究生", "Sydney, Australia": "悉尼，澳大利亚", "Email": "邮箱", "Google Scholar": "谷歌学术", "Explore publications ↗": "查看论文 ↗", "News": "新闻", "01 · UPDATES": "01 · 动态", "02 · SERVICE": "02 · 学术服务", "Academic Reviewing": "学术审稿", "03 · TRAINING": "03 · 教育经历", "04 · EXPERIENCE": "04 · 实习经历", "05 · RECOGNITION": "05 · 荣誉奖励", "Honors and Awards": "荣誉与奖励", "Last updated 2026": "最后更新：2026", "May 2026": "2026年5月", "June 2025": "2025年6月", "March 2025": "2025年3月", "June 2024": "2024年6月", "I am a Ph.D. student at ": "我目前是", ", advised by ": "，导师为", "Prof. Chang Xu": "Chang Xu 教授", "My research focuses on embodied AI, especially the architecture, reasoning, and acceleration of Vision-Language-Action (VLA) and World Action Model (WAM) systems. I also work on low-light image enhancement and machine learning.": "我的研究聚焦具身智能，尤其关注 VLA/WAM 模型的架构、推理与加速，同时研究弱光图像增强算法和机器学习。", "See What Matters is accepted by ICML 2026.": "See What Matters 被 ICML 2026 接收。", "FusionNet wins 1st place in the NTIRE 2025 Low-Light Enhancement challenge.": "FusionNet 获得 NTIRE 2025 低光图像增强赛道冠军。", "HVI is accepted by CVPR 2025 and released as an open-source implementation.": "HVI 被 CVPR 2025 接收，并发布开源实现。", "Flow-Guided HDR Restoration wins 2nd place in the NTIRE 2025 Burst HDR Restoration challenge.": "流引导 HDR 恢复工作获得 NTIRE 2025 连拍 HDR 恢复赛道第二名。", "NWPU Computer School featured my CVPR research journey and low-light enhancement work. ↗": "西北工业大学计算机学院报道了我的 CVPR 研究经历与弱光图像增强工作。↗", "DiffLight receives an oral presentation and 4th place in the NTIRE 2024 Low-Light Enhancement challenge.": "DiffLight 入选 NTIRE 2024 口头报告，并获得低光图像增强赛道第四名。",
    "See What Matters: Differentiable Grid Sample Pruning for Generalizable Vision-Language-Action Model": "See What Matters：面向可泛化 Vision-Language-Action Model 的 Differentiable Grid Sample Pruning", "HVI: A New Color Space for Low-light Image Enhancement": "HVI：一种用于弱光图像增强的新色彩空间", "FusionNet: Multi-model Linear Fusion Framework for Low-light Image Enhancement": "FusionNet：用于弱光图像增强的多模型线性融合框架", "DiffLight: Integrating Content and Detail for Low-light Image Enhancement": "DiffLight：聚合内容与细节以实现低光环境下的图像增强", "Flow-Guided Deformable Alignment with Channel-wise Self-Attention Reconstruct for Efficient Burst HDR Restoration": "Flow-Guided：可变形对齐与通道自注意力重建的高效 Burst HDR 恢复", "HVI-CIDNet+: Beyond Extreme Darkness for Low-Light Image Enhancement": "HVI-CIDNet+：面向极暗场景的弱光图像增强", "You Only Need One Color Space: An Efficient Network for Low-light Image Enhancement": "You Only Need One Color Space：用于弱光图像增强的高效网络", "RESEARCH OUTPUT": "研究成果", "records": "篇记录", "main-track papers": "篇主会论文", "workshop honors": "项 Workshop 荣誉", "Read paper ↗": "阅读论文 ↗", "Back to homepage": "返回主页", "First author · Accepted": "第一作者 · 已接收", "Co-first author · Student first author": "共同第一作者 · 学生第一作者", "Co-first author · NTIRE 2025 champion": "共同第一作者 · NTIRE 2025 低光增强赛道冠军", "First author · NTIRE 2024 · Oral · 4th place": "第一作者 · NTIRE 2024 · 口头汇报 · 第四名", "NTIRE 2025 · 2nd place · Burst HDR restoration": "NTIRE 2025 · 第二名 · 连拍 HDR 恢复", "Co-author · Journal paper": "合作作者 · 期刊论文", "First author · 2024": "第一作者 · 2024", "A plug-and-play differentiable grid sampler for VLA models. With only 16 visual tokens it reduces VLA FLOPs by about 76%, while improving LIBERO success and real-robot performance.": "提出一种即插即用的可微网格采样器，用于高效压缩 VLA 视觉 Token。在仅保留 16 个视觉 Token 的情况下，VLA FLOPs 降低约 76%，同时提升 LIBERO 成功率与真机表现。", "Introduces the HVI color space and CIDNet, a lightweight color-intensity decoupling network for robust low-light enhancement.": "提出全新的 HVI 色彩空间与 CIDNet 轻量级色彩-强度解耦网络，用于稳定、准确的弱光图像增强。", "A training-free linear fusion framework combining complementary enhancement models; ranked first in the CVPR 2025 NTIRE low-light enhancement track.": "提出无需额外训练的多模型线性融合框架，实现不同增强模型的优势互补，并在 CVPR 2025 NTIRE 低光增强赛道获得第一名。", "A dual-branch enhancement pipeline with progressive patch fusion for preserving details and reducing block artifacts in UHD images.": "提出双分支低光增强管道与渐进式块融合策略，在保留细节的同时减少超高清图像分块处理带来的伪影。", "An alignment-centric burst HDR restoration model that improves motion alignment while keeping feature fusion lightweight and efficient.": "面向连拍 HDR 恢复的对齐模型，在提升运动对齐能力的同时保持特征融合轻量高效。", "Extends HVI-CIDNet with a stronger enhancement pipeline for severely underexposed scenes.": "在 HVI-CIDNet 基础上增强整体处理管道，面向严重欠曝光场景提供更强的图像增强能力。", "Introduces a trainable HVI color space and CIDNet to stabilize low-light enhancement under noisy illumination conditions.": "提出可训练的 HVI 色彩空间与 CIDNet，在复杂噪声光照条件下提升弱光增强的稳定性。",
    "OPEN SOURCE · ROBOTICS · VISION": "开源 · 机器人 · 视觉", "A focused collection of open-source work in embodied AI, robot teleoperation, VLA efficiency, operating systems, and low-light image enhancement.": "具身智能、机器人遥操作、VLA 效率、操作系统和弱光图像增强方向的开源项目。", "Efficient visual token resampling for VLA systems.": "面向 VLA 系统的高效视觉 Token 重采样。", "HVI color space and low-light enhancement code.": "HVI 色彩空间与弱光图像增强代码。", "HVI color space and low-light image enhancement code.": "HVI 色彩空间与弱光图像增强代码。", "NPUcore Operating System Kernel Building": "NPUcore 操作系统内核构建", "Team Leader and Teaching Assistant · Sep 2023 – Aug 2024. Built an operating-system kernel and supported featured courses in the Jichang Kang Intelligent System Advanced Class.": "队长兼助教 · 2023年9月 – 2024年8月。参与 NPUcore 操作系统内核实现，并担任康继昌智能系统拔尖班特色课程助教。", "1st Place · National Finals": "一等奖 · 全国总决赛", "Robot teleoperation framework for low-cost, intuitive control of robot manipulators.": "面向低成本、直观控制机械臂的机器人遥操作框架。", "Robot teleoperation": "机器人遥操作", "AgileX Piper adaptation for leader–follower teleoperation, data collection, replay, and policy evaluation.": "面向 AgileX Piper 的主从遥操作适配，支持数据采集、回放与策略评估。", "Embodied AI systems": "具身智能系统", "Paper Page ↗": "论文主页 ↗", "Project ↗": "项目 ↗", "Demo ↗": "演示 ↗", "PROJECT 01": "项目 01", "PROJECT 02": "项目 02", "PROJECT 03": "项目 03", "PROJECT 04": "项目 04", "PROJECT 05": "项目 05", "Image: AgileX Robotics ↗": "图片：AgileX Robotics ↗"
  };
  translations["Paper page ↗"] = "论文主页 ↗";
  translations["September 2026"] = "2026年9月";
  translations["Started an embodied AI algorithm engineering internship at JD Joy Future Academy, building an automated task-evaluation benchmark for embodied AI."] = "开始在 JD Joy Future Academy（京东探索研究院）实习，建设具身智能自动化任务评测 Benchmark。";
  translations["Code ↗"] = "代码 ↗";
  translations["MPhil student in Computer Science"] = "计算机科学方向哲学硕士研究生";
  translations["MPhil in Computer Science"] = "哲学硕士（计算机科学方向）";
  translations["Team Leader and Teaching Assistant · Sep 2023 – Aug 2024. Built an operating-system kernel and supported featured courses in the Jichang Kang Intelligent Systems Elite Class."] = "队长兼助教 · 2023年9月 – 2024年8月。参与 NPUcore 操作系统内核实现，并担任康继昌智能系统拔尖班特色课程助教。";
  translations["Developing an automated task-evaluation benchmark for embodied AI to improve overall model evaluation efficiency and support faster, more effective model iteration."] = "负责构建具身智能自动化任务评测 Benchmark，提升模型整体评测效率，并支持更快速、有效的模型迭代。";
  translations["Copper-Policy: Focus on the Representation for Robust Robot Manipulation"] = "Copper-Policy：聚焦表征学习，实现鲁棒机器人操作";
  translations["arXiv submission · 2026"] = "已提交 arXiv · 2026";
  translations["· Second author · Submitted"] = "· 第二作者 · 已投稿";
  translations["Jointly learns a compact world representation and robot policy through temporal joint-embedding prediction, improving robust manipulation without pixel-level future generation."] = "通过时序联合嵌入预测，共同学习紧凑的世界表征与机器人策略；无需生成像素级未来画面，也能提升机器人操作的鲁棒性。";
  const replacements = {
    "See What Matters: Differentiable Grid Sample Pruning for Generalizable Vision-Language-Action Model": "See What Matters：面向可泛化 Vision-Language-Action Model 的 Differentiable Grid Sample Pruning",
    "DiffLight: Integrating Content and Detail for Low-light Image Enhancement": "DiffLight：融合内容与细节，实现低光环境下的图像增强",
    "Flow-Guided Deformable Alignment with Channel-wise Self-Attention Reconstruct for Efficient Burst HDR Restoration": "Flow-Guided：基于可变形对齐与通道自注意力重建的高效 Burst HDR 恢复",
    "A plug-and-play differentiable grid sampler for VLA models. With only 16 visual tokens it reduces VLA FLOPs by about 76%, while improving LIBERO success and real-robot performance.": "提出一种即插即用的可微网格采样器，实现 VLA 视觉 Token 的高效压缩。在仅保留 16 个视觉 Token 的情况下，VLA FLOPs 降低约 76%，同时提升 LIBERO 成功率与真机表现。",
    "A dual-branch enhancement pipeline with progressive patch fusion for preserving details and reducing block artifacts in UHD images.": "提出双分支增强流程与渐进式块融合策略，在保留细节的同时减少超高清图像分块处理带来的伪影。",
    "An alignment-centric burst HDR restoration model that improves motion alignment while keeping feature fusion lightweight and efficient.": "一种以对齐为核心的 Burst HDR 恢复模型，在提升运动对齐能力的同时保持特征融合轻量高效。",
    "Extends HVI-CIDNet with a stronger enhancement pipeline for severely underexposed scenes.": "在 HVI-CIDNet 基础上扩展更强的增强流程，面向严重欠曝光场景提供更强的图像增强能力。",
    "2025.10 – Present": "2025.10 – 至今",
    "Ph.D. in Computer Science and Technology": "计算机科学与技术哲学硕士",
    "MPhil student in Computer Science and Technology": "计算机科学与技术哲学硕士研究生",
    "MPhil in Computer Science and Technology": "计算机科学与技术哲学硕士",
    "I am an MPhil student at": "我目前是",
    "2026.09 – Present": "2026.09 – 至今",
    "Embodied AI Algorithm Engineer · JD Joy Future Academy": "具身智能算法工程师 · JD Joy Future Academy（京东探索研究院）",
    "The University of Sydney · Advisor:": "悉尼大学 · 导师：",
    "Research: Embodied AI, VLA/WAM architecture, reasoning and acceleration.": "研究方向：具身智能，VLA/WAM 模型的架构、推理与加速。",
    "B.Eng. in Computer Science and Technology": "计算机科学与技术工学学士",
    "Northwestern Polytechnical University · Jichang Kang Intelligent Systems Elite Class": "西北工业大学 · 康继昌智能系统拔尖班",
    "Research Intern · Stellar Edge AI": "科研实习生 · Stellar Edge AI（星衍智能）",
    "Hangzhou, China": "杭州，中国",
    "Built an end-to-end VLA pipeline for humanoid robots and Franka/SO100 arms, from data collection and fine-tuning to real-robot deployment; worked on visual compression to improve task transfer and cross-scenario generalization.": "围绕人形机器人及 Franka/SO100 机械臂，搭建 VLA 模型从数据采集、微调到真机部署的完整流水线；研究视觉压缩方法，以提升模型的任务迁移与跨场景泛化能力。",
    "Graphics Algorithm Intern · Zhongjin Huian Technology Co., Ltd.": "图形算法实习生 · 中金汇安科技有限公司",
    "Developed low-light enhancement and real-time video analysis modules for bank-counter surveillance, improving violation detection accuracy by more than 15%.": "负责银行柜台监控视频的实时流分析与低光增强，在边缘设备上实现 30fps 处理，使低光条件下违规检测准确率提升超过 15%。",
    "Scheduling Algorithm Architect Assistant · Hangzhen Technology Co., Ltd.": "调度算法架构师助理 · 航臻科技有限公司",
    "Beijing, China": "北京，中国",
    "Assisted the intelligent production-line scheduling algorithm architect in introducing AI large models for architecture design and algorithm optimization.": "协助智能生产线调度算法架构师从架构设计与算法优化角度引入 AI 大模型。",
    "2024 National Collegiate Computer System Capability Contest – OS Kernel Implementation Track, First Prize (Team Leader)": "2024 年全国大学生计算机系统能力大赛——操作系统设计赛（全国）OS 内核实现赛道一等奖（队长）",
    "The 2nd CrowdOS Open-Source Challenge, First Prize (Team Leader)": "第二届 CrowdOS 开源挑战赛一等奖（队长）",
    "The 7th National Collegiate Computer System Capability Contest – “Loongson Cup”, Third Prize (Team Leader)": "第七届全国大学生计算机系统能力大赛“龙芯杯”三等奖（队长）",
    "The 15th “Challenge Cup” Shaanxi Provincial Academic & Technology Competition, Grand Prize (Team Member)": "第十五届“挑战杯”陕西省大学生课外学术科技作品竞赛特等奖（队员）"
  };
  translations["Algorithm Development | Big–Small Brain Models and Data Design"] = "算法开发 | 大小脑模型与数据设计";
  translations["JD Joy Future Academy · Embodied AI Algorithms"] = "京东探索研究院 · 具身智能算法";
  translations["Designing a big–small brain VLM–VA model (primary responsibility)"] = "设计大小脑 VLM-VA 模型（主要职责）";
  translations["Problem and approach:"] = "问题与方法：";
  translations["To address the significant drop in VLA out-of-distribution (OOD) performance under changes in multi-camera environments, proposed a new big–small brain paradigm based on end-effector (EEF) data that decouples wrist-camera and third-person-camera inputs."] = "针对 VLA 模型在多相机环境变化下 OOD 性能显著下降的问题，提出基于末端执行器（EEF）数据、解耦腕部相机与第三方相机的全新大小脑范式。";
  translations["Method details:"] = "细节：";
  translations["Using the physical consistency of synchronized camera frames, feed third-person-camera inputs, discrete actions (including past, present, and future ground truth), prompts, and optional image/video information into a frozen VLM backbone as context. Wrist-camera inputs form the queries, while context provides keys and values for layer-wise cross-attention; the resulting features are passed to an action head to predict actions. (Not yet publicly disclosed.)"] = "利用同帧相机的物理一致性，将第三方摄像机输入、离散动作（包含过去、现在和将来的 GT）、prompt 及可选的图像、视频等额外信息作为 context，传入冻结的 VLM 主干；以腕部相机输入作为 Query、context 作为 K/V，逐层进行交叉注意力，最后通过动作头输出 Action。（暂未公开）";
  translations["Real-robot results:"] = "真机结果：";
  translations["Pretrained on AgiBot World and, with fewer than 50 reference demonstrations, achieved the best results on compositional tasks in internal logistics and household benchmarks."] = "在 AgiBot World 上进行预训练，利用少于 50 条参考数据，在内部物流与家庭 Benchmark 的组合性任务上取得最佳结果。";
  translations["Building an automated evaluation platform: real-robot benchmarks for logistics and household scenarios (core contribution; not yet open-source)"] = "建设自动化评测平台：设计物流与家庭场景真机 Benchmark（核心贡献、暂未开源）";
  translations["Objective:"] = "目标：";
  translations["Evaluate embodied models' tabletop manipulation capabilities in logistics and household scenarios. Break down both domains into reproducible tabletop tasks to assess the basic manipulation skills needed for standardized logistics and everyday services."] = "评估具身模型在物流和家庭两个垂域场景中的桌面操作能力，将两个场景拆分为若干可复现的桌面项目，测试模型是否具备进入标准化物流与生活服务所需的基础操作能力。";
  translations["Responsibilities and outcomes:"] = "我的职责与成果：";
  translations["Designed 10 tasks per scenario across different difficulty levels, including illustration, spreading sauce on bread, charging a phone, and scanning parcels into inventory. Created diverse evaluation prompts around manipulation primitives such as pick, place, rotate, pour, and wipe, then trained, deployed, and tested multiple models on Stellar M7, AgiBot G2, and Ark X5 robots to validate the benchmark design."] = "针对每个场景，按照不同难度各设计 10 个任务（例如插画、面包涂抹酱、手机充电、包裹扫码入库等）；围绕 pick、place、rotate、pour、wipe 等操作基本单元设计多样化 prompt 评测指令，并在星动纪元 M7、智元 G2、方舟 X5 上进行多种模型的训练、部署与测试，检验 Benchmark 设计的合理性。";
  translations["Contributing to the Suqian data factory: analysis and evaluation of the Nuwa dataset"] = "参与宿迁数据工厂项目：分析与评测女娲数据集";
  translations["Objective:"] = "目标：";
  translations["Deliver high-value data to improve training outcomes with less data and reduce training-resource costs."] = "交付高价值数据，以更少的数据提升训练效果并节约训练资源。";
  translations["Responsibilities:"] = "我的职责：";
  translations["Analyzed diversity in 390,000 accumulated hours of egocentric data, primarily from housekeeping scenarios, against OpenAI data procurement standards. Iterated diversity criteria, identified unsuitable data (such as abnormal hand appearance, stationary head poses, and blurred camera footage), and applied cleaning and deduplication operators. Used open-loop MSE as the acceptance metric on sampled data."] = "在累计生产的 39 万小时 Ego 数据（主要为家政场景）中，根据 OpenAI 采购数据标准分析数据多样性、迭代多样性标准，识别手部形态异常、头部静止、摄像头模糊等不合格数据类型，并通过清洗与去重算子进行筛选；最终在抽样数据中采用 Open-loop MSE 作为合格评测标准。";
  translations["Interim results:"] = "阶段性结果：";
  translations["In an internal ranking, the latest 5,000-hour sample from Nuwa v3.1.3 ranked first against public egocentric datasets worldwide for data diversity, video quality, and annotation quality. (Internal leaderboard.)"] = "在内部榜单中，女娲 v3.1.3 最新抽样的 5,000 小时数据，在数据多样性、视频质量和标注质量上均排名全球公开 Ego 数据集第一。（内部榜单）";
  const entries = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!node.parentElement || ["SCRIPT", "STYLE", "BUTTON"].includes(node.parentElement.tagName)) continue;
    const original = node.nodeValue || "";
    const key = original.trim();
    const translated = replacements[key] || translations[key];
    if (translated && translated !== key) entries.push({ node, original, translated });
  }
  const nav = document.querySelector(".nav-inner");
  if (!nav) return;
  const button = document.createElement("button");
  button.className = "language-toggle";
  button.type = "button";
  nav.appendChild(button);
  function setLanguage(language) {
    entries.forEach(({ node, original, translated }) => {
      if (language === "zh") {
        const leading = (original.match(/^\s*/) || [""])[0];
        const trailing = (original.match(/\s*$/) || [""])[0];
        node.nodeValue = leading + translated + trailing;
      } else {
        node.nodeValue = original;
      }
    });
    button.textContent = language === "zh" ? "EN" : "中文";
    button.setAttribute("aria-label", language === "zh" ? "Switch to English" : "切换到中文");
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }
  let currentLanguage = "en";
  setLanguage(currentLanguage);
  button.addEventListener("click", function () {
    currentLanguage = currentLanguage === "zh" ? "en" : "zh";
    setLanguage(currentLanguage);
  });
})();
