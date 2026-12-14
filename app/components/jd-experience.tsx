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
    "Design a physical-law evaluation benchmark for video generation models, comprising 375 simulated scene videos across 15 physical laws × 5 materials × 5 camera viewpoints.",
    "设计覆盖 15 种物理规律的视频生成模型评测 Benchmark：15 种物理规律 × 5 种材质 × 5 个机位，共计 375 条仿真场景视频。"
  ]
];

export function JDExperience({ zh }: { zh: boolean }) {
  return <div className="jd-experience"><p className="experience-subtitle">{zh ? "算法开发 | 大小脑模型与数据设计" : "Algorithm Development | Big–Small Brain Models and Data Design"}</p><ul className="experience-projects experience-summary">{tasks.map(([en, cn]) => <li key={en}>{zh ? cn : en}</li>)}</ul></div>;
}
