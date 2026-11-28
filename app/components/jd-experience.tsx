const tasks = [
  [
    "Design big–small brain VLM–VA models to improve generalization across multi-camera environments.",
    "设计大小脑 VLM-VA 模型，提升多相机环境变化下的泛化能力。"
  ],
  [
    "Build automated real-robot evaluation benchmarks for logistics and household scenarios.",
    "建设物流与家庭场景的真机 Benchmark 及自动化评测平台。"
  ],
  [
    "Analyze, curate, and evaluate the Nuwa egocentric dataset for the Suqian data factory.",
    "参与宿迁数据工厂项目，开展女娲 Ego 数据集的分析、清洗与质量评测。"
  ]
];

export function JDExperience({ zh }: { zh: boolean }) {
  return <div className="jd-experience"><p className="experience-subtitle">{zh ? "算法开发 | 大小脑模型与数据设计" : "Algorithm Development | Big–Small Brain Models and Data Design"}</p><ul className="experience-projects experience-summary">{tasks.map(([en, cn]) => <li key={en}>{zh ? cn : en}</li>)}</ul></div>;
}
