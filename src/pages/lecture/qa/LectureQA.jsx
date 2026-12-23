import { useMemo, useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import mainLectureData from "./lectureQuestions.json";
import extraClassData from "./extraClassQuestions.json";
import "./LectureQA.scss";
import { ADVANCED_CATEGORY, advancedLectureGroups, advancedModule, matchesLectureCategory } from "../advancedLectureGroups";

const types = [
  ["technical", "Technical / configuration"],
  ["client", "Client requirements"],
  ["scenario", "Scenario / troubleshooting"]
];
const lectureData = [
  ...mainLectureData,
  ...extraClassData
].map(lesson => lesson.slug === "freegoods"
  ? { ...lesson, category: advancedModule(lesson.number) }
  : lesson);
const categories = [...new Set(lectureData.map(x => x.slug === "freegoods"
  ? ADVANCED_CATEGORY : x.category))];
const total = lectureData.reduce((sum, x) => sum + x.questions.length, 0);
const available = lectureData.filter(x => x.available).length;
const qaUrl = (lesson) => "/lecture-qa/" + lesson.id;
const label = (lesson) => {
  const labels = {
    hana: "HANA",
    extra: "Extra",
    extraclass: "Extra Class",
    demo: "Demo",
  };

  return `${labels[lesson.slug] || "Lecture"} ${lesson.number}`;
};

function QuestionIndex() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showPending, setShowPending] = useState(false);
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 24;
  const results = useMemo(() => {
    const query = search.trim().toLowerCase();
    return lectureData.filter(lesson =>
      (showPending || lesson.available) &&
      matchesLectureCategory(category, lesson) &&
      [label(lesson), lesson.title, lesson.category, lesson.slug === "freegoods" ? ADVANCED_CATEGORY : "", ...lesson.tcodes,
      ...lesson.questions.map(q => q.question + " " + q.answer)]
        .join(" ").toLowerCase().includes(query)
    );
  }, [search, category, showPending]);
  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const currentPage = Math.min(page, pages);
  return (
    <>
      <div className="qa-top"><Link to="/lectures">← Lecture index</Link></div>
      <header className="qa-hero">
        <h1>SAP SD Interview Questions &amp; Answers</h1>
        <p>Practice technical concepts, client requirements and real-world troubleshooting by lecture.</p>
      </header>
      <div className="qa-stats">
        <div><strong>{available}</strong><span>Available lectures</span></div>
        <div><strong>{total.toLocaleString()}</strong><span>Questions &amp; answers</span></div>
        <div><strong>{lectureData.length - available}</strong><span>Pending lectures</span></div>
      </div>
      <div className="qa-filters">
        <input type="search" aria-label="Search questions" placeholder="Search lecture, topic, question or T-code" value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Filter category" value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}>
          <option>All</option>{categories.map(c => c === ADVANCED_CATEGORY ? (
            <optgroup key={c} label={c}>
              <option value={c}>All Advanced SAP SD</option>
              {advancedLectureGroups.map(({ label }) =>
                <option key={label} value={label}>{label}</option>)}
            </optgroup>
          ) : <option key={c}>{c}</option>)}
        </select>
        <label className="qa-checkbox"><input type="checkbox" checked={showPending} onChange={e => { setShowPending(e.target.checked); setPage(1); }} /> Include pending</label>
        <button onClick={() => { setSearch(""); setCategory("All"); setShowPending(false); setPage(1); }}>Reset</button>
      </div>
      <p className="qa-count">{results.length} matching lectures</p>
      <div className="qa-list">
        {results.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE).map(lesson => (
          <article className="qa-lesson-card" key={lesson.id}>
            <strong className="qa-number">{label(lesson)}</strong>
            <div className="qa-lesson-info"><span className="qa-category">{lesson.category}</span>
              <h2>{lesson.title}</h2>
              <div className="qa-badges">
                {types.map(([type, label]) => <span key={type}>{lesson.questions.filter(q => q.type === type).length} {label}</span>)}
              </div>
            </div>
            {lesson.available ? <Link className="qa-btn" to={qaUrl(lesson)}>View Q&amp;A →</Link> : <span className="qa-pending">Coming soon</span>}
          </article>
        ))}
      </div>
      {!results.length && <p className="qa-empty">No matching lectures. Try another search.</p>}
      {pages > 1 && <nav className="qa-pagination" aria-label="Question index pages">
        <button disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>← Previous</button>
        <span>Page {currentPage} of {pages}</span>
        <button disabled={currentPage === pages} onClick={() => setPage(currentPage + 1)}>Next →</button>
      </nav>}
      <p className="qa-note">Technical answers are excerpts from the existing lecture notes. Client and scenario answers are newly authored practice guidance. Confirm release-specific controls before using them in a live SAP system.</p>
    </>
  );
}

function QuestionDetail({ lesson }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState({});
  const group = lectureData.filter(x => x.slug === lesson.slug && x.available);
  const pos = group.findIndex(x => x.id === lesson.id);
  const previous = pos > 0 ? group[pos - 1] : undefined;
  const next = pos >= 0 ? group[pos + 1] : undefined;
  const visible = lesson.questions.map((q, i) => ({ ...q, no: i + 1 })).filter(q =>
    (filter === "all" || q.type === filter) &&
    (q.question + " " + q.answer).toLowerCase().includes(search.trim().toLowerCase())
  );
  return (
    <>
      <nav className="qa-top qa-navigation">
        <Link to="/lecture-qa">← Q&amp;A Index</Link>
        <div>{previous && <Link to={qaUrl(previous)}>← {label(previous)}</Link>}
          {next && <Link to={qaUrl(next)}>{label(next)} →</Link>}</div>
      </nav>
      <header className="qa-hero">
        <span>{lesson.category} · {label(lesson)}</span>
        <h1>{lesson.title}</h1>
        <p>{lesson.questions.length} questions and answers</p>
        <Link className="qa-outline" to={"/lectures/" + lesson.id}>Read original lecture →</Link>
      </header>
      {lesson.tcodes.length > 0 && <div className="qa-tcodes"><strong>Lecture T-codes:</strong>{lesson.tcodes.map(t => <code key={t}>{t}</code>)}</div>}
      {!lesson.available ? <p className="qa-empty">The lecture source is pending. Questions will be added when the lecture is available.</p> : <>
        <div className="qa-tabs" aria-label="Question type">
          {[["all", "All questions"], ...types].map(([key, name]) => <button key={key} className={filter === key ? "active" : ""}
            aria-pressed={filter === key} onClick={() => setFilter(key)}>{name} ({key === "all" ? lesson.questions.length : lesson.questions.filter(q => q.type === key).length})</button>)}
        </div>
        <div className="qa-filters">
          <input type="search" aria-label="Search this lecture" placeholder="Search this lecture's questions..." value={search} onChange={e => setSearch(e.target.value)} />
          <button onClick={() => setOpen(Object.fromEntries(visible.map(q => [q.no, true])))}>Expand all</button>
          <button onClick={() => setOpen({})}>Collapse all</button>
        </div>
        {types.map(([type, name]) => {
          const questions = visible.filter(q => q.type === type);
          return questions.length > 0 && <section className="qa-section" key={type}>
            <h2>{name}</h2>
            {questions.map(q => <article key={q.no} className={"qa-question " + type}>
              <button className="qa-question-title" aria-expanded={!!open[q.no]} aria-controls={"answer-" + q.no}
                onClick={() => setOpen(old => ({ ...old, [q.no]: !old[q.no] }))}>
                <span>Question {q.no}: {q.question}</span><span aria-hidden="true">{open[q.no] ? "−" : "+"}</span>
              </button>
              {open[q.no] && <div id={"answer-" + q.no} className="qa-answer">
                <strong>Answer</strong>
                {q.answer.split("\n").map((line, i) => <p key={i}>{line}</p>)}
                <small>{q.origin === "lecture-excerpt" ? "Extracted lecture notes — verify release-specific claims." : "Original practice answer — validate in the relevant SAP release."}</small>
              </div>}
            </article>)}
          </section>;
        })}
        {!visible.length && <p className="qa-empty">No matching questions.</p>}
      </>}
      <nav className="qa-top qa-navigation"><Link to="/lecture-qa">← Q&amp;A Index</Link><div>
        {previous && <Link to={qaUrl(previous)}>← {label(previous)}</Link>}
        {next && <Link to={qaUrl(next)}>{label(next)} →</Link>}</div></nav>
    </>
  );
}

export default function LectureQA() {
  const { category, lectureNo } = useParams();
  const lesson = lectureData.find(x => x.id === category + "/" + lectureNo);
  useEffect(() => { window.scrollTo(0, 0); }, [category, lectureNo]);
  return <main className="lecture-qa">
    {!category && !lectureNo ? <QuestionIndex /> :
      lesson ? <QuestionDetail key={lesson.id} lesson={lesson} /> :
        <><h1>Lecture Q&amp;A not found</h1><Link to="/lecture-qa">Return to Q&amp;A Index</Link></>}
  </main>;
}
