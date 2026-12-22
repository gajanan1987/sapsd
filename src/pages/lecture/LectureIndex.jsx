import { Fragment, useState, useMemo } from "react";
import { Link } from "react-router-dom";

// Load all existing lectures
const files = import.meta.glob(
  [
    "./demo/*.jsx",
    "./enterprise/*.jsx",
    "./customer/*.jsx",
    "./material/*.jsx",
    "./business/*.jsx",
    "./salesdoc/*.jsx",
    "./pricing/*.jsx",
    "./freegoods/*.jsx",
    "./hana/*.jsx",
    "./extra/*.jsx",
  ],
  {
    eager: true,
    query: "?raw",
    import: "default",
  }
);

// Category name and existing route
const categories = {
  demo: ["Demo", "demo"],
  enterprise: ["Enterprise Structure", "enterprise"],
  customer: ["Customer Master", "customer-master"],
  material: ["Material Master", "material-master"],
  business: ["Business Process", "business-process"],
  salesdoc: ["Sales Document", "sales-document"],
  pricing: ["Pricing", "pricing"],
  freegoods: ["Advanced SAP SD", "freegoods"],
  hana: ["S/4HANA", "hana"],
  extra: ["Extra Topics", "extra"],
};

// Remove HTML tags
const cleanText = (value = "") => {
  return new DOMParser()
    .parseFromString(value, "text/html")
    .body.textContent.replace(/\s+/g, " ")
    .trim();
};

// Extract all lecture information
const lectureData = Object.entries(files)
  .flatMap(([path, source]) => {
    const match = path.match(
      /^\.\/([^/]+)\/[^/]*?(\d+)\.jsx$/
    );

    if (!match) return [];

    const [, folder, number] = match;

    const titleMatch = source.match(
      /<h1\b[^>]*>([\s\S]*?)<\/h1>/i
    );

    const topics = [
      ...new Set(
        [...source.matchAll(
          /<h2\b[^>]*>([\s\S]*?)<\/h2>/gi
        )]
          .map((item) => cleanText(item[1]))
          .filter(
            (topic) =>
              topic &&
              !/summary|quick recap|where we left off|key takeaways|important interview questions/i.test(
                topic
              )
          )
      ),
    ];

    const tcodes = [
      ...new Set(
        [...source.matchAll(
          /<span[^>]*className=["']tcode["'][^>]*>([\s\S]*?)<\/span>/gi
        )].map((item) => cleanText(item[1]))
      ),
    ];

    return [{
      id: `${folder}-${number}`,
      folder,
      number: Number(number),
      category: categories[folder][0],
      title: titleMatch
        ? cleanText(titleMatch[1])
        : "Coming Soon",
      topics,
      tcodes,
      available: Boolean(titleMatch),
      url: `/lectures/${categories[folder][1]}/lect-${number}`,
    }];
  })
  .sort((a, b) => {
    const order = (item) =>
      item.folder === "demo" ? 0 :
        item.folder === "hana" ? 2 :
          item.folder === "extra" ? 3 : 1;

    return order(a) - order(b) ||
      a.number - b.number;
  });

const LectureIndex = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredLectures = useMemo(() => {
    const query = search.toLowerCase().trim();

    return lectureData.filter((lecture) => {
      const searchableText = [
        `Lecture ${lecture.number}`,
        lecture.title,
        lecture.category,
        ...lecture.topics,
        ...lecture.tcodes,
      ]
        .join(" ")
        .toLowerCase();

      return (
        (category === "All" ||
          lecture.category === category) &&
        searchableText.includes(query)
      );
    });
  }, [search, category]);

  return (
    <div className="lecture-index">
      <style>{styles}</style>

      <h1>SAP SD Lecture Index</h1>

      {/* Dashboard */}
      <div className="index-stats">
        <div className="stat-card">
          <span>Total Lectures</span>
          <h2>{lectureData.length}</h2>
        </div>

        <div className="stat-card">
          <span>Available Lectures</span>
          <h2>
            {lectureData.filter(
              (item) => item.available
            ).length}
          </h2>
        </div>

        <div className="stat-card">
          <span>Total Topics</span>
          <h2>
            {lectureData.reduce(
              (total, item) =>
                total + item.topics.length,
              0
            )}
          </h2>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="index-filters">
        <input
          type="search"
          placeholder="Search topic, lecture number or T-code..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>

          {Object.values(categories).map(([name]) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <button onClick={() => {
          setSearch("");
          setCategory("All");
        }}>
          Reset
        </button>
      </div>

      <p className="result-count">
        {filteredLectures.length} lectures found
      </p>

      {/* Lecture Table */}

      <table className="index-table">
        <thead>
          <tr>
            <th>Lecture No.</th>
            <th>Category</th>
            <th>Lecture Title</th>
            <th>T-Codes</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredLectures.map((lecture) => (
            <Fragment key={lecture.id}>

              {/* Row 1 - Lecture Information */}
              <tr className="lecture-main-row">

                <td className="lecture-number">
                  {lecture.folder === "hana"
                    ? "HANA "
                    : lecture.folder === "demo"
                      ? "Demo "
                      : lecture.folder === "extra"
                        ? "Extra "
                        : "Lecture "}

                  {lecture.number}
                </td>

                <td>
                  <span className="category-badge">
                    {lecture.category}
                  </span>
                </td>

                <td className="lecture-title">
                  {lecture.title}
                </td>

                <td>
                  <div className="tcode-list">
                    {lecture.tcodes.map((tcode) => (
                      <span
                        className="tcode-badge"
                        key={tcode}
                      >
                        {tcode}
                      </span>
                    ))}
                  </div>
                </td>

                <td>
                  {lecture.available ? (
                    <Link
                      to={lecture.url}
                      className="lecture-link"
                    >
                      View Lecture →
                    </Link>
                  ) : (
                    <span className="coming-soon">
                      Coming Soon
                    </span>
                  )}
                </td>

              </tr>

              {/* Row 2 - Topics Covered */}
              {lecture.topics.length > 0 && (
                <tr className="lecture-topics-row">
                  <td colSpan={5}>
                    <div className="topics-wrapper">

                      <strong className="topics-label">
                        Topics Covered:
                      </strong>

                      <div className="topics-list">
                        {lecture.topics.map((topic, index) => (
                          <span
                            className="topic-badge"
                            key={topic}
                          >
                            {index + 1}. {topic}
                          </span>
                        ))}
                      </div>

                    </div>
                  </td>
                </tr>
              )}

            </Fragment>
          ))}
        </tbody>
      </table>


    </div>
  );
};

export default LectureIndex;

// CSS
const styles = `

.lecture-index .lecture-main-row td {
  padding: 12px 16px;
  vertical-align: middle;
}

.lecture-index .lecture-topics-row td {
  padding: 10px 16px 14px;
  background: #f8fafc;
  border-bottom: 2px solid #dce4e9;
}

.lecture-index .topics-wrapper {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 10px;
}

.lecture-index .topics-label {
  color: #146c62;
  font-size: 13px;
  white-space: nowrap;
  padding-top: 5px;
}

.lecture-index .topics-list {
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  gap: 6px;
  min-width: 0;
}

.lecture-index .topic-badge {
  display: inline-block;
  background: #eef2f7;
  color: #334155;
  border: 1px solid #dce4e9;
  padding: 4px 9px;
  border-radius: 5px;
  font-size: 12px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.lecture-index {
  padding: 24px;
  background: #f4f7f9;
  color: #243344;
  min-height: 100vh;
}

.lecture-index * {
  box-sizing: border-box;
}

.lecture-index h1 {
  font-size: 36px;
  color: #146c62;
  margin-bottom: 24px;
}

.lecture-index .index-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.lecture-index .stat-card {
  background: #ffffff;
  padding: 22px;
  border: 1px solid #dce4e9;
  border-radius: 12px;
}

.lecture-index .stat-card span {
  font-size: 14px;
  color: #687782;
}

.lecture-index .stat-card h2 {
  font-size: 32px;
  color: #146c62;
  margin: 8px 0 0;
}

.lecture-index .index-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 18px;
}

.lecture-index .index-filters input,
.lecture-index .index-filters select {
  padding: 12px;
  border: 1px solid #ccd5dd;
  border-radius: 8px;
  background: white;
  color: #243344;
  font-size: 14px;
}

.lecture-index .index-filters input {
  flex: 1;
  min-width: 200px;
}

.lecture-index .index-filters button {
  background: #146c62;
  color: white;
  border: none;
  padding: 12px 22px;
  border-radius: 8px;
  cursor: pointer;
}

.lecture-index .result-count {
  color: #657582;
  margin-bottom: 12px;
}

.lecture-index .index-table-wrapper {
  overflow-x: auto;
  border: 1px solid #dce4e9;
  border-radius: 10px;
}

.lecture-index .index-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  font-size: 14px;
}

.lecture-index .index-table th {
  background: #146c62;
  color: white;
  padding: 16px;
  text-align: left;
  white-space: nowrap;
}

.lecture-index .index-table td {
  padding: 16px;
  border-bottom: 1px solid #e5e9ec;
  vertical-align: top;
}

.lecture-index .index-table tr:hover {
  background: #f4f9f7;
}

.lecture-index .lecture-number {
  color: #146c62;
  font-weight: 700;
  white-space: nowrap;
}

.lecture-index .lecture-title {
  font-size: 15px;
  font-weight: 600;
  min-width: 180px;
}

.lecture-index .category-badge {
  background: #e8f0fa;
  color: #315a91;
  padding: 5px 9px;
  border-radius: 5px;
  display: inline-block;
  font-size: 12px;
}

.lecture-index .index-table ul {
  padding-left: 18px;
  margin: 0;
  min-width: 220px;
  line-height: 1.8;
}

.lecture-index .tcode-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.lecture-index .tcode-badge {
  background: #e9f5ee;
  color: #23764a;
  padding: 4px 7px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
}

.lecture-index .lecture-link {
  display: inline-block;
  padding: 9px 12px;
  background: #146c62;
  color: white;
  border-radius: 6px;
  text-decoration: none;
  white-space: nowrap;
}

.lecture-index .coming-soon {
  color: #a56b13;
  white-space: nowrap;
}

.lecture-index .empty-message {
  padding: 40px;
  text-align: center;
}

@media (max-width: 768px) {
  .lecture-index {
    padding: 12px;
  }

  .lecture-index .index-stats {
    grid-template-columns: 1fr;
  }
}
`;
