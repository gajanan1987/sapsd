import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./qa/LectureQA.scss";
import { advancedLectureGroups, advancedModule, matchesLectureCategory, isAdvancedLecturePath } from "./advancedLectureGroups";

const categories = {
  demo: ["Demo", "demo", "Demo", 0],
  enterprise: ["Enterprise Structure", "enterprise", "Lecture", 1],
  customer: ["Customer Master", "customer-master", "Lecture", 1],
  material: ["Material Master", "material-master", "Lecture", 1],
  business: ["Business Process", "business-process", "Lecture", 1],
  salesdoc: ["Sales Document", "sales-document", "Lecture", 1],
  pricing: ["Pricing", "pricing", "Lecture", 1],
  freegoods: ["Advanced SAP SD", "freegoods", "Lecture", 1],
  hana: ["S/4HANA", "hana", "HANA", 2],
  extra: ["Extra Topics", "extra", "Extra", 3],
  extraclass: ["Extra Classes", "extraclass", "Extra Class", 4],
};

const files = import.meta.glob(
  ["./*/*.jsx", "./freegoods/**/*.jsx"],
  { eager: true, query: "?raw", import: "default" },
);

// Recognize all existing question-bank files automatically.
// An extra Q&A file is optional; missing records never produce broken links.
const questionBanks = import.meta.glob("./qa/*Questions.json", {
  eager: true,
  import: "default",
});

const qaIds = new Set(
  Object.values(questionBanks)
    .flatMap((bank) => Array.isArray(bank) ? bank : [])
    .filter((lesson) => lesson.available && lesson.questions?.length)
    .map((lesson) => lesson.id),
);

const cleanText = (value = "") =>
  new DOMParser()
    .parseFromString(value, "text/html")
    .body.textContent.replace(/\s+/g, " ")
    .trim();

const unique = (values) => [...new Set(values)];

const lectureData = Object.entries(files)
  .flatMap(([path, source]) => {
    const match = path.match(/^\.\/([^/]+)\/(?:[^/]+\/)*[^/]*?(\d+)\.jsx$/);
    if (!match) return [];

    const [, folder, rawNumber] = match;
    const config = isAdvancedLecturePath(path) ? categories.freegoods : categories[folder];
    if (!config) return [];

    const [baseCategory, slug, prefix, order] = config;
    const number = Number(rawNumber);
    const category = slug === "freegoods" ? advancedModule(number) : baseCategory;
    const heading = source.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const title = heading ? cleanText(heading[1]) : "";
    const topics = unique(
      [...source.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/gi)]
        .map((item) => cleanText(item[1]))
        .filter((topic) =>
          topic &&
          !/summary|quick recap|where we left off|key takeaways|important interview questions/i.test(topic),
        ),
    );
    const tcodes = unique(
      [...source.matchAll(/<span\b[^>]*className=["']tcode["'][^>]*>([^<]*)<\/span>/gi)]
        .map((item) => cleanText(item[1]).toUpperCase())
        .filter((code) => /^[A-Z0-9/_-]{2,25}$/.test(code)),
    );
    const id = `${slug}/lect-${number}`;

    return [{
      id,
      label: `${prefix} ${number}`,
      number, category, slug, order, topics, tcodes,
      title: title || "Coming Soon",
      available: Boolean(title),
      url: `/lectures/${id}`,
      qaUrl: `/lecture-qa/${id}`,
      hasQA: qaIds.has(id),
    }];
  })
  .sort((a, b) => a.order - b.order || a.number - b.number);

const totalTopics = lectureData.reduce((sum, item) => sum + item.topics.length, 0);
const availableCount = lectureData.filter((item) => item.available).length;
const PAGE_SIZE = 24;

export default function LectureIndex() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showPending, setShowPending] = useState(true);
  const [page, setPage] = useState(1);

  const results = useMemo(() => {
    const query = search.trim().toLowerCase();
    return lectureData.filter((item) =>
      (showPending || item.available) &&
      matchesLectureCategory(category, item) &&
      [item.label, item.category, item.slug === "freegoods" ? "Advanced SAP SD" : "", item.title, ...item.topics, ...item.tcodes]
        .join(" ").toLowerCase().includes(query),
    );
  }, [search, category, showPending]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  const visible = results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const goToPage = (number) => {
    setPage(number);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="lecture-qa lecture-index-cards">
      <style>{styles}</style>
      <header className="qa-hero">
        <div className="li-heading">
          <h1>SAP SD Lecture Index</h1>
          <Link className="qa-btn li-index-qa" to="/lecture-qa">
            Questions &amp; Answers →
          </Link>
        </div>
        <p>Browse lectures, SAP configuration topics and transaction codes.</p>
      </header>

      <div className="qa-stats">
        <div><strong>{lectureData.length}</strong><span>Total lectures</span></div>
        <div><strong>{availableCount}</strong><span>Available lectures</span></div>
        <div><strong>{totalTopics.toLocaleString()}</strong><span>Total topics</span></div>
      </div>

      <div className="qa-filters">
        <input
          type="search"
          aria-label="Search lectures"
          placeholder="Search lecture, topic or T-code..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <select
          aria-label="Filter category"
          value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}
        >
          <option value="All">All Categories</option>
          {Object.entries(categories).map(([folder, [name]]) =>
            folder === "freegoods" ? (
              <optgroup key={folder} label={name}>
                <option value={name}>All Advanced SAP SD</option>
                {advancedLectureGroups.map(({ label }) =>
                  <option key={label} value={label}>{label}</option>)}
              </optgroup>
            ) : <option key={name} value={name}>{name}</option>
          )}
        </select>
        <label className="qa-checkbox">
          <input type="checkbox" checked={showPending}
            onChange={(e) => { setShowPending(e.target.checked); setPage(1); }} />
          Include pending
        </label>
        <button onClick={() => {
          setSearch(""); setCategory("All"); setShowPending(true); setPage(1);
        }}>Reset</button>
      </div>

      <p className="qa-count">{results.length} lectures found</p>

      <div className="qa-list">
        {visible.map((lesson) => (
          <article className="qa-lesson-card li-card" key={lesson.id}>
            <strong className="qa-number">{lesson.label}</strong>
            <div className="qa-lesson-info">
              <span className="qa-category">{lesson.category}</span>
              <h2>{lesson.title}</h2>
              <div className="qa-badges">
                <span>{lesson.topics.length} topics</span>
                <span>{lesson.tcodes.length} T-codes</span>
              </div>
              {lesson.tcodes.length > 0 && (
                <div className="li-tcodes" aria-label="Transaction codes">
                  {lesson.tcodes.map((code) => <code key={code}>{code}</code>)}
                </div>
              )}
            </div>
            <div className="li-actions">
              {lesson.available ? (
                <>
                  <Link className="qa-btn" to={lesson.url}>View Lecture →</Link>
                  {lesson.hasQA ? (
                    <Link className="li-secondary" to={lesson.qaUrl}>Q&amp;A →</Link>
                  ) : (
                    <span className="qa-pending">Q&amp;A pending</span>
                  )}
                </>
              ) : <span className="qa-pending">Coming soon</span>}
            </div>
            {lesson.topics.length > 0 && (
              <details className="li-topics">
                <summary>Topics Covered ({lesson.topics.length})</summary>
                <div className="li-topic-list">
                  {lesson.topics.map((topic) => <span key={topic}>{topic}</span>)}
                </div>
              </details>
            )}
          </article>
        ))}
      </div>

      {!results.length && <p className="qa-empty">No matching lectures. Try another search.</p>}

      {pages > 1 && (
        <nav className="qa-pagination" aria-label="Lecture index pages">
          <button disabled={currentPage === 1} onClick={() => goToPage(currentPage - 1)}>← Previous</button>
          <span>Page {currentPage} of {pages}</span>
          <button disabled={currentPage === pages} onClick={() => goToPage(currentPage + 1)}>Next →</button>
        </nav>
      )}
    </main>
  );
}

// Only extra Lecture Index-specific styling; common colors, typography,
// controls, stats, card layout and pagination use LectureQA.scss.
const styles = `
.lecture-index-cards .li-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.lecture-index-cards .li-heading h1 { margin: 0; }
.lecture-index-cards .li-index-qa {
  background: #fff;
  color: #125e56;
  border: 1px solid #c5dcd6;
  white-space: nowrap;
}
.lecture-index-cards .li-card { align-items: start; }
.lecture-index-cards .qa-lesson-info { min-width: 0; }
.lecture-index-cards .li-actions {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 8px;
  text-align: center;
}
.lecture-index-cards .li-secondary {
  display: inline-block;
  padding: 9px 14px;
  color: #125e56;
  background: #f0faf7;
  border: 1px solid #b7dcd3;
  border-radius: 7px;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
}
.lecture-index-cards .li-secondary:hover { background: #e3f4ef; }
.lecture-index-cards .li-tcodes {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
}
.lecture-index-cards .li-tcodes code {
  font-size: 14px;
  padding: 4px 8px;
  background: #e6f6ed;
  color: #166534;
  border-radius: 4px;
  overflow-wrap: anywhere;
  font-weight: 600;
}
.lecture-index-cards .li-topics {
  grid-column: 1 / -1;
  width: 100%;
  border-top: 1px solid #e2e8ee;
  padding-top: 12px;
  margin-top: 2px;
}
.lecture-index-cards .li-topics summary {
  cursor: pointer;
  color: #125e56;
  font-size: 14px;
  font-weight: 700;
  padding: 5px 0;
}
.lecture-index-cards .li-topic-list {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 10px;
}
.lecture-index-cards .li-topic-list span {
  background: #f4f7fa;
  border: 1px solid #dce4e9;
  border-radius: 6px;
  color: #000000;
  font-size: 14px;
  padding: 5px 9px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}
@media (max-width: 700px) {
  .lecture-index-cards .li-actions {
    flex-direction: row;
    flex-wrap: wrap;
  }
  .lecture-index-cards .li-actions a { flex: 1; }
}
`;
