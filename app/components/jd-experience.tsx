const sections = [
  {
    "en": "Designing a big–small brain VLM–VA model (primary responsibility)",
    "zh": "设计大小脑 VLM-VA 模型（主要职责）",
    "paragraphs": [
      [
        "Problem and approach:",
        "问题与方法：",
        "To address the significant drop in VLA out-of-distribution (OOD) performance under changes in multi-camera environments, proposed a new big–small brain paradigm based on end-effector (EEF) data that decouples wrist-camera and third-person-camera inputs.",
        "针对 VLA 模型在多相机环境变化下 OOD 性能显著下降的问题，提出基于末端执行器（EEF）数据、解耦腕部相机与第三方相机的全新大小脑范式。"
      ],
      [
        "Method details:",
        "细节：",
        "Using the physical consistency of synchronized camera frames, feed third-person-camera inputs, discrete actions (including past, present, and future ground truth), prompts, and optional image/video information into a frozen VLM backbone as context. Wrist-camera inputs form the queries, while context provides keys and values for layer-wise cross-attention; the resulting features are passed to an action head to predict actions. (Not yet publicly disclosed.)",
        "利用同帧相机的物理一致性，将第三方摄像机输入、离散动作（包含过去、现在和将来的 GT）、prompt 及可选的图像、视频等额外信息作为 context，传入冻结的 VLM 主干；以腕部相机输入作为 Query、context 作为 K/V，逐层进行交叉注意力，最后通过动作头输出 Action。（暂未公开）"
      ],
      [
        "Real-robot results:",
        "真机结果：",
        "Pretrained on AgiBot World and, with fewer than 50 reference demonstrations, achieved the best results on compositional tasks in internal logistics and household benchmarks.",
        "在 AgiBot World 上进行预训练，利用少于 50 条参考数据，在内部物流与家庭 Benchmark 的组合性任务上取得最佳结果。"
      ]
    ]
  },
  {
    "en": "Building an automated evaluation platform: real-robot benchmarks for logistics and household scenarios (core contribution; not yet open-source)",
    "zh": "建设自动化评测平台：设计物流与家庭场景真机 Benchmark（核心贡献、暂未开源）",
    "paragraphs": [
      [
        "Objective:",
        "目标：",
        "Evaluate embodied models' tabletop manipulation capabilities in logistics and household scenarios. Break down both domains into reproducible tabletop tasks to assess the basic manipulation skills needed for standardized logistics and everyday services.",
        "评估具身模型在物流和家庭两个垂域场景中的桌面操作能力，将两个场景拆分为若干可复现的桌面项目，测试模型是否具备进入标准化物流与生活服务所需的基础操作能力。"
      ],
      [
        "Responsibilities and outcomes:",
        "我的职责与成果：",
        "Designed 10 tasks per scenario across different difficulty levels, including illustration, spreading sauce on bread, charging a phone, and scanning parcels into inventory. Created diverse evaluation prompts around manipulation primitives such as pick, place, rotate, pour, and wipe, then trained, deployed, and tested multiple models on Stellar M7, AgiBot G2, and Ark X5 robots to validate the benchmark design.",
        "针对每个场景，按照不同难度各设计 10 个任务（例如插画、面包涂抹酱、手机充电、包裹扫码入库等）；围绕 pick、place、rotate、pour、wipe 等操作基本单元设计多样化 prompt 评测指令，并在星动纪元 M7、智元 G2、方舟 X5 上进行多种模型的训练、部署与测试，检验 Benchmark 设计的合理性。"
      ]
    ]
  },
  {
    "en": "Contributing to the Suqian data factory: analysis and evaluation of the Nuwa dataset",
    "zh": "参与宿迁数据工厂项目：分析与评测女娲数据集",
    "paragraphs": [
      [
        "Objective:",
        "目标：",
        "Deliver high-value data to improve training outcomes with less data and reduce training-resource costs.",
        "交付高价值数据，以更少的数据提升训练效果并节约训练资源。"
      ],
      [
        "Responsibilities:",
        "我的职责：",
        "Analyzed diversity in 390,000 accumulated hours of egocentric data, primarily from housekeeping scenarios, against OpenAI data procurement standards. Iterated diversity criteria, identified unsuitable data (such as abnormal hand appearance, stationary head poses, and blurred camera footage), and applied cleaning and deduplication operators. Used open-loop MSE as the acceptance metric on sampled data.",
        "在累计生产的 39 万小时 Ego 数据（主要为家政场景）中，根据 OpenAI 采购数据标准分析数据多样性、迭代多样性标准，识别手部形态异常、头部静止、摄像头模糊等不合格数据类型，并通过清洗与去重算子进行筛选；最终在抽样数据中采用 Open-loop MSE 作为合格评测标准。"
      ],
      [
        "Interim results:",
        "阶段性结果：",
        "In an internal ranking, the latest 5,000-hour sample from Nuwa v3.1.3 ranked first against public egocentric datasets worldwide for data diversity, video quality, and annotation quality. (Internal leaderboard.)",
        "在内部榜单中，女娲 v3.1.3 最新抽样的 5,000 小时数据，在数据多样性、视频质量和标注质量上均排名全球公开 Ego 数据集第一。（内部榜单）"
      ]
    ]
  }
];

export function JDExperience({ zh }: { zh: boolean }) {
  return <div className="jd-experience"><p className="experience-subtitle">{zh ? "算法开发 | 大小脑模型与数据设计" : "Algorithm Development | Big–Small Brain Models and Data Design"}</p><ol className="experience-projects">{sections.map((section) => <li key={section.en}><h3>{zh ? section.zh : section.en}</h3>{section.paragraphs.map((p) => <p key={p[0]}><strong>{zh ? p[1] : p[0]}</strong>{" "}{zh ? p[3] : p[2]}</p>)}</li>)}</ol></div>;
}
