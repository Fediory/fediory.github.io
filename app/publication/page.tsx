"use client";

import { useLanguage } from "../components/language";
import { SiteNav } from "../components/site-nav";
import { publications } from "../publications";

function AuthorLine({ authors }: { authors: string }) {
  return <>{authors.split(", ").map((author, index) => {
    const hasStar = author.endsWith("*");
    const name = hasStar ? author.slice(0, -1) : author;
    return <span key={author}>{index > 0 && ", "}{name === "Yixu Feng" ? <strong>{name}</strong> : name}{hasStar && "*"}</span>;
  })}</>;
}

export default function PublicationsPage() {
  const { language } = useLanguage();
  const zh = language === "zh";
  return (
    <main>
      <SiteNav active="publication" />
      <div className="site-wrap publication-page">
        <section className="publication-hero"><p className="eyebrow">{zh ? "研究成果" : "RESEARCH OUTPUT"}</p><h1>{zh ? "论文" : "Publications"}</h1><ul className="publication-stats" aria-label={zh ? "论文统计" : "Publication statistics"}><li><strong>{publications.length}</strong><span>{zh ? "成果总数" : "Total publications"}</span></li><li><strong>3</strong><span>{zh ? "主会" : "Main track"}</span></li><li><strong>1</strong><span>{zh ? "期刊" : "Journal"}</span></li><li><strong>3</strong><span>{zh ? "研讨会" : "Workshop"}</span></li><li><strong>1</strong><span>{zh ? "预印本" : "Preprint"}</span></li><li><strong>2</strong><span>Tech Report</span></li><li><strong>6</strong><span>{zh ? "一作或共同一作" : "First or co-first"}</span></li></ul></section>
        <section className="section publication-section"><div className="publication-list">{publications.map((paper, index) => [index === 0 || publications[index - 1].topic !== paper.topic ? <h2 key={paper.topic} style={{margin:"28px 0 12px",fontSize:"1.35rem"}}>{paper.topic === "multimodal" ? (zh ? "多模态" : "Multimodal") : (zh ? "传统 CV" : "Traditional Computer Vision")}</h2> : null, <article className="publication" key={paper.title}><div className="publication-number">{String(index + 1).padStart(2, "0")}</div><a className="publication-thumb" href={paper.link} target="_blank" rel="noopener noreferrer" aria-label={`${paper.title} paper`}><img src={paper.image} alt={paper.imageAlt} loading={index === 0 ? "eager" : "lazy"} decoding="async" /></a><div className="publication-content"><h2>{zh ? paper.titleZh ?? paper.title : paper.title}</h2>{paper.authors && <p className="paper-authors"><AuthorLine authors={paper.authors} /></p>}<p className="paper-venue"><strong>{zh ? paper.venueZh ?? paper.venue : paper.venue}</strong>{paper.venue === "Tech Report" && " · 2026"}{paper.rank && <> <span className="rank-badge">{paper.rank}</span></>}{paper.note && <> · {zh ? paper.noteZh ?? paper.note : paper.note}</>}</p><p>{zh ? paper.descriptionZh ?? paper.description : paper.description}</p><a className="paper-link" href={paper.link} target="_blank" rel="noopener noreferrer">{paper.venue === "Tech Report" ? (zh ? "阅读报告 ↗" : "Read report ↗") : zh ? "阅读论文 ↗" : "Read paper ↗"}</a>{paper.paperPageHref && <> · <a className="paper-link" href={paper.paperPageHref}>{paper.venue === "Tech Report" ? (zh ? "项目主页 ↗" : "Project page ↗") : zh ? "论文主页 ↗" : "Paper page ↗"}</a></>}{paper.codeHref && <> · <a className="paper-link" href={paper.codeHref} target="_blank" rel="noopener noreferrer">{zh ? "代码 ↗" : "Code ↗"}</a></>}{paper.demoHref && <> · <a className="paper-link" href={paper.demoHref} target="_blank" rel="noopener noreferrer">{zh ? "演示 ↗" : "Demo ↗"}</a></>}</div></article>])}</div></section>
      </div>
      <footer className="footer"><span>© {new Date().getFullYear()} Yixu Feng (冯宜湑)</span>{" "}<span><a href="/">{zh ? "返回主页" : "Back to homepage"}</a></span></footer>
    </main>
  );
}
