import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { sapSdReferenceData } from "../../../data/sapSdReferenceData";
import { extractReference } from "./extractReference";
import "../qa/LectureQA.scss";
import "./LectureReference.scss";

const sources = import.meta.glob([
  "../demo/*.jsx", "../enterprise/*.jsx", "../customer/*.jsx",
  "../material/*.jsx", "../business/*.jsx", "../salesdoc/*.jsx",
  "../pricing/*.jsx", "../*/Freegoods*.jsx", "../hana/*.jsx",
  "../extra/*.jsx", "../extraclass/*.jsx",
], { eager: true, query: "?raw", import: "default" });

const PAGE_SIZE = 20;
const number = n => n.toLocaleString();
const kindOf = item => item.type === "code" ? (item.value === "/h" ? "GUI command" : "T-code") :
  item.value.startsWith("SPRO →") ? "IMG configuration path" :
    item.value.startsWith("SAP Easy Access") || item.value.startsWith("SAP Menu") ? "SAP menu path" : "Relative / other path";

const legacy = new Set(["XD01", "XD02", "XD03", "XD04", "XD05", "XD06", "XD07", "FD01", "FD02", "FD03", "VD01", "VD02", "VD03", "XK01", "XK02", "MB1C", "FD32", "FD33", "VBO1", "VBO2", "VBOF", "LSMW", "LTMC", "NACE"]);
const verify = new Set(["VOF8", "OVLK", "0VLK", "0VLP"]);
function legacyNote(value) {
  return legacy.has(value) ? "Classic ECC / release-dependent: check the supported S/4HANA alternative." :
    verify.has(value) ? "Identifier is shown as written in the lessons; confirm the exact transaction in SE93." : null;
}

function ReferenceCard({ item, onCopy, copied }) {
  const isCode = item.type === "code";
  const sourceLabel = item.purposeSource === "Lecture section" || item.purposeSource === "Mentioned in lecture" ? "Lecture context" :
    item.purposeSource === "Reference description" ? "Reference description" : "Purpose from notes";
  return (
    <article className="ref-card">
      <div className="ref-card-main">
        <div className="ref-card-info">
          <div className="ref-meta">
            <span className={isCode ? "ref-badge code" : "ref-badge path"}>{kindOf(item)}</span>
            <span>{number(item.uses.length)} lecture{item.uses.length === 1 ? "" : "s"}</span>
          </div>
          <h2 className={isCode ? "ref-code" : "ref-path"}>{item.value}</h2>
          <div className="ref-purpose">
            <strong>{sourceLabel}</strong>
            <p>{item.purpose}</p>
          </div>
          {!isCode && !item.value.startsWith("SPRO →") && !item.value.startsWith("SAP Easy Access") && !item.value.startsWith("SAP Menu") && (
            <p className="ref-warning">Partial path as documented; refer to the lesson for the starting node.</p>
          )}
          {isCode && legacyNote(item.value) && <p className="ref-warning">{legacyNote(item.value)}</p>}
          <div className="ref-categories">
            {item.categories.map(c => <span key={c}>{c}</span>)}
          </div>
        </div>
        <button className="ref-copy" onClick={() => onCopy(item.id, item.value)}>
          {copied === item.id ? "Copied ✓" : isCode ? "Copy code" : "Copy path"}
        </button>
      </div>
      {isCode && item.relatedPaths.length > 0 && (
        <details className="ref-details">
          <summary>Related configuration / menu paths ({item.relatedPaths.length})</summary>
          <p className="ref-small">Paths linked in the same source passage or through a matching configuration activity. Confirm the exact navigation in your release.</p>
          {item.relatedPaths.map(path => <div className="ref-path-line" key={path}>
            <span>{path}</span>
            <button onClick={() => onCopy(item.id + path, path)}>{copied === item.id + path ? "Copied ✓" : "Copy"}</button>
          </div>)}
        </details>
      )}
      {isCode && !item.relatedPaths.length && <p className="ref-small">No direct path documented for this code. Use the SAP command field if the transaction is supported.</p>}
      {!isCode && item.relatedCodes.length > 0 && <div className="ref-related">
        <strong>Related T-codes:</strong> {item.relatedCodes.map(c => <code key={c}>{c}</code>)}
      </div>}
      <details className="ref-details">
        <summary>Used in lectures ({item.uses.length})</summary>
        <div className="ref-uses">
          {item.uses.map(lesson => <div key={lesson.id} className="ref-use">
            <div><Link to={"/lectures/" + lesson.id}>{lesson.label}</Link><span className="ref-small"> · {lesson.category}</span></div>
            <strong>{lesson.title}</strong>
            {lesson.details.slice(0, 5).map(detail => <p key={detail.key}>
              <span className="ref-small">{detail.kind}: </span>{detail.purpose}
            </p>)}
            {lesson.details.length > 5 && <p className="ref-small">See the original lecture for more occurrences.</p>}
          </div>)}
        </div>
      </details>
      {item.officialLink && <a className="ref-source" href={item.officialLink} target="_blank" rel="noreferrer">SAP Help ↗</a>}
    </article>
  );
}

export default function LectureReference() {
  const data = useMemo(() => extractReference(sources, sapSdReferenceData), []);
  const [tab, setTab] = useState("all");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("alpha");
  const [page, setPage] = useState(1);
  const [copyState, setCopyState] = useState("");
  const [notice, setNotice] = useState("");
  const results = useMemo(() => {
    const query = search.toLowerCase().trim();
    let list = tab === "code" ? data.codes : tab === "path" ? data.paths : [...data.codes, ...data.paths];
    list = list.filter(item => (category === "all" || item.categories.includes(category)) &&
      [item.value, item.purpose, kindOf(item), ...item.relatedPaths, ...item.relatedCodes, ...item.categories,
      ...item.uses.flatMap(u => [u.label, u.title, ...u.details.map(d => d.purpose + " " + d.section)])]
        .join(" ").toLowerCase().includes(query));
    const alphabetical = (a, b) => a.value.localeCompare(b.value, undefined, { numeric: true, sensitivity: "base" });
    return list.sort(sort === "popular" ? (a, b) => b.uses.length - a.uses.length || alphabetical(a, b) : alphabetical);
  }, [data, tab, search, category, sort]);
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const goToPage = n => { setPage(n); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const copy = async (id, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopyState(id); setNotice("Copied to clipboard.");
    } catch {
      setCopyState(""); setNotice("Clipboard unavailable. Select the text and copy manually.");
    }
  };
  return (
    <main className="lecture-qa lecture-reference">
      <nav className="qa-top"><Link to="/lectures">← Lecture Index</Link><Link to="/lecture-qa">Questions &amp; Answers →</Link></nav>
      <header className="qa-hero">
        <h1>SAP SD — T-Codes &amp; Configuration Paths</h1>
        <p>Find transaction codes, what they are used for, and configuration navigation from your lecture notes.</p>
      </header>
      <div className="qa-stats">
        <div><strong>{number(data.codes.length)}</strong><span>Transaction codes / commands</span></div>
        <div><strong>{number(data.paths.length)}</strong><span>Unique documented paths</span></div>
        <div><strong>{number(data.lectures)}</strong><span>Available lectures scanned</span></div>
      </div>
      <div className="qa-tabs" aria-label="Reference type">
        {[["all", "All", data.codes.length + data.paths.length], ["code", "T-Codes", data.codes.length], ["path", "Configuration & Menu Paths", data.paths.length]].map(([key, title, count]) =>
          <button key={key} aria-pressed={tab === key} className={tab === key ? "active" : ""} onClick={() => { setTab(key); setPage(1); }}>{title} ({number(count)})</button>
        )}
      </div>
      <div className="qa-filters">
        <input type="search" aria-label="Search reference" placeholder="Search T-code, purpose, path or lecture..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Filter by lecture category" value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}>
          <option value="all">All Categories</option>
          {data.categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select aria-label="Sort reference" value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}>
          <option value="alpha">A–Z</option><option value="popular">Most used</option>
        </select>
        <button onClick={() => { setSearch(""); setCategory("all"); setTab("all"); setSort("alpha"); setPage(1); }}>Reset</button>
      </div>
      <p className="qa-count">{number(results.length)} references found {notice && <span role="status" className="ref-copy-status"> · {notice}</span>}</p>
      <div className="qa-list">
        {results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map(item => <ReferenceCard item={item} onCopy={copy} copied={copyState} key={item.id} />)}
      </div>
      {!results.length && <p className="qa-empty">No matching references. Try another code, topic or category.</p>}
      {pages > 1 && <nav className="qa-pagination" aria-label="Reference pages">
        <button disabled={current === 1} onClick={() => goToPage(current - 1)}>← Previous</button>
        <span>Page {current} of {pages}</span>
        <button disabled={current === pages} onClick={() => goToPage(current + 1)}>Next →</button>
      </nav>}
      <p className="qa-note">Automatically extracted from the current source files at build time. Entries and partial paths may reflect ECC or S/4HANA lecture examples; verify against your SAP release before changing configuration. Unmarked codes or paths may not be recognized.</p>
    </main>
  );
}
