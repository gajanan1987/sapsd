import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { advancedLectureGroups, advancedModule, isAdvancedLecturePath } from "./advancedLectureGroups";
import "./qa/LectureQA.scss";

// Load existing lecture source as text, never execute the lecture components.
// Works with the direct advanced topic folders as well as the old freegoods folder.
const files = import.meta.glob([
  "./demo/**/*.jsx", "./enterprise/**/*.jsx", "./customer/**/*.jsx",
  "./material/**/*.jsx", "./business/**/*.jsx", "./salesdoc/**/*.jsx",
  "./pricing/**/*.jsx", "./hana/**/*.jsx", "./extra/**/*.jsx",
  "./extraclass/**/*.jsx", "./**/Freegoods*.jsx",
], {
  eager: true, query: "?raw", import: "default",
});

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

// Supplemental SAP SD study checklist. These are general reference controls,
// not claims that a particular lecture contains them or that they match your release.
const reference = [
  ["Configuration","Enterprise Structure","Define company code","OX02","Create the accounting organizational unit."],
  ["Configuration","Enterprise Structure","Define sales organization","OVX5","Maintain the sales organization and assign it to a company code."],
  ["Configuration","Enterprise Structure","Define distribution channel and division","OVXB (division)","Maintain channels and divisions; assign them to sales organizations and define sales areas."],
  ["Configuration","Enterprise Structure","Sales office and sales group","OVX1 / OVX4","Define sales offices and groups; maintain their assignments."],
  ["Configuration","Enterprise Structure","Plant and storage location","OX10 / OX09","Maintain plant and storage location; assign plant to company code and sales organization/distribution channel."],
  ["Configuration","Enterprise Structure","Shipping point organization","SPRO","Define shipping points and assign them to plants."],
  ["Configuration","Customer Master","Customer account group and field status","OBD2","Maintain account groups, number ranges and field selection; check BP/CVI in S/4HANA."],
  ["Configuration","S/4HANA","Business partner grouping and customer integration","SPRO","Maintain BP roles, groupings, number ranges and customer integration mappings."],
  ["Configuration","Customer Master","Terms of payment","OBB8","Define payment terms, baseline date rules and cash discount periods."],
  ["Configuration","Material Master","Material type and field control","OMS2","Maintain material type attributes, allowed views and quantity/value updates."],
  ["Configuration","Material Master","Material number range","MMNR","Maintain material number ranges and assignments."],
  ["Configuration","Sales Document","Sales document types","VOV8","Document number range, delivery/billing proposals, blocks, reference and document controls."],
  ["Configuration","Sales Document","Sales item categories","VOV7","Pricing, billing relevance, schedule lines, completion and business item controls."],
  ["Configuration","Sales Document","Schedule line categories","VOV6","Availability check, requirements transfer, movement type and procurement controls."],
  ["Configuration","Sales Document","Sales document number ranges","VN01","Maintain number intervals and assign the relevant range in document type."],
  ["Configuration","Sales Document","Partner procedures","VOPA","Define partner functions, procedures and assignments."],
  ["Configuration","Sales Document","Text procedures","VOTXN","Maintain text types, access sequences and procedures."],
  ["Configuration","Sales Document","Incompletion procedures","OVA2","Define mandatory data checks and status groups; maintain procedure assignments."],
  ["Configuration","Pricing","Condition tables","V/03","Create key combinations for condition records."],
  ["Configuration","Pricing","Access sequences","V/07","Define condition-table search order and access requirements."],
  ["Configuration","Pricing","Condition types","V/06","Maintain calculation type, condition class, access sequence and condition controls."],
  ["Configuration","Pricing","Pricing procedures","V/08","Maintain steps, counters, requirements, formulas, subtotals and account keys."],
  ["Configuration","Pricing","Condition records","VK11 / VK12","Master-data maintenance, not IMG customizing; maintain valid prices, discounts and scales."],
  ["Configuration","Pricing","Tax classifications and condition setup","SPRO / FTXP","Maintain tax determination prerequisites and valid FI tax codes for the relevant procedure."],
  ["Configuration","Business Process","Delivery types","OVLK","Define delivery document header controls."],
  ["Configuration","Business Process","Delivery item categories","OVLP","Define picking, packing, quantity, storage-location and goods movement controls."],
  ["Configuration","Business Process","Billing types","VOFA","Define billing document category, cancellation type, posting block and related controls."],
  ["Configuration","Copy Control","Sales-to-sales copying control","VTAA","Control copying from reference sales documents."],
  ["Configuration","Copy Control","Sales-to-delivery copying control","VTLA","Control requirements and data transfer into deliveries."],
  ["Configuration","Copy Control","Delivery-to-billing copying control","VTFL","Set billing requirements, pricing type, quantity references and data transfer."],
  ["Configuration","Copy Control","Sales-to-billing copying control","VTFA","Set order-related billing requirements and billing quantity rules."],
  ["Configuration","Copy Control","Billing-to-billing copying control","VTFF","Control copying between billing document types where supported."],
  ["Configuration","Free Goods","Free goods condition records","VBN1","Maintain qualifying quantities and inclusive/exclusive free goods in classic SD."],
  ["Configuration","Material Determination","Material substitution records","VB11","Maintain substitution records in classic SD."],
  ["Configuration","Availability Check (ATP)","Scope of availability check","OVZ9","Maintain checking group/rule scope for classic ATP; aATP uses additional settings."],
  ["Configuration","Transfer of Requirements","Requirements transfer controls","VOV6 / SPRO","Check requirements class and schedule line transfer settings."],
  ["Configuration","Credit Management","Credit checks","OVA8 / SPRO","Classic credit control uses OVA8; SAP Credit Management and S/4HANA may use different setup."],
  ["Configuration","Output Determination","Output processing","NACE / OPD","Use the applicable classic condition technique or supported S/4HANA output management framework."],
  ["Configuration","Third-Party Sales","Third-party order controls","VOV7 / VOV6 / VTFA","Check TAS/CS defaults, procurement account assignment and billing quantity variant."],
  ["Configuration","Individual Purchase Order (IPO)","Individual procurement controls","VOV7 / VOV6","Check sales item and schedule line procurement settings and delivery relevance."],
  ["Configuration","MTO, STO & Intercompany Sales","Special process configuration","SPRO","Check requirements, procurement, delivery, billing and FI/MM integration for the process variant."],
  ["Configuration","Consignment & STO Revision","Consignment processes","VOV8 / VOV7 / VOV6","Configure order, item and schedule controls for fill-up, issue, return and pickup."],
  ["Configuration","ALE, IDoc & EDI","Integration setup","BD64 / WE20 / WE21","Maintain distribution model, partner profiles and ports where applicable."],

  ["Determination","Sales Document","Sales item category determination","VOV4","Sales document type + item category group + usage + higher-level item category → sales item category."],
  ["Determination","Sales Document","Schedule line category determination","VOV5","Item category + MRP type → schedule line category; fallback may use item category without MRP type."],
  ["Determination","Pricing","Pricing procedure determination","OVKK","Sales area + document pricing procedure + customer pricing procedure → pricing procedure."],
  ["Determination","Pricing","Condition record determination","V/06 / V/07 / VK11","Condition type and access sequence search condition tables for matching valid records; requirements and exclusions can affect results."],
  ["Determination","Pricing","Tax determination","SPRO / VK11 / FTXP","Relevant departure/destination locations, customer/material tax classifications, tax condition records and tax procedure → tax condition and code, depending on country."],
  ["Determination","Customer Master","Incoterms and payment terms proposal","BP / VOV8","Relevant partner master data, reference documents and document controls → proposed terms."],
  ["Determination","Sales Document","Partner determination","VOPA","Partner procedure + partner functions + master-data relationships or source rules → sold-to, ship-to, bill-to, payer and other partners."],
  ["Determination","Sales Document","Text determination","VOTXN","Assigned text procedure + access sequence/source → header or item text."],
  ["Determination","Business Process","Delivering plant determination","VD51 / BP / MM02","Classic automatic proposal searches customer-material information record, ship-to customer and material sales data in that priority; process variants may differ."],
  ["Determination","Business Process","Shipping condition proposal","VOV8 / BP","Sales document type override or configured partner master data → shipping condition."],
  ["Determination","Business Process","Shipping point determination","OVL2","Delivering plant + shipping condition + material loading group → shipping point."],
  ["Determination","Business Process","Route determination","SPRO","Shipping point departure country/zone + destination country/zone + shipping condition + transportation group → proposed order route; delivery redetermination can add weight group."],
  ["Determination","Business Process","Picking storage location determination","SPRO","Configured picking-location rule, commonly plant + shipping point + storage condition → storage location."],
  ["Determination","Business Process","Delivery item category determination","SPRO / OVLP","Delivery type, material item category group, usage and higher-level item category where relevant → category for new items; reference items may copy the order category."],
  ["Determination","Business Process","Billing type proposal","VOV8 / VOFA","Sales document type and process/copy-control setup → proposed billing type."],
  ["Determination","Revenue Account Determination","Revenue G/L account determination","VKOA","Chart of accounts + sales organization + customer/material account assignment groups + account key, as configured → revenue or deduction G/L."],
  ["Determination","Revenue Account Determination","Inventory and COGS account determination","OBYC","MM valuation grouping, transaction/event key, valuation class and applicable account modifiers → inventory/COGS G/L at goods movement."],
  ["Determination","Free Goods","Free goods determination","VBN1 / SPRO","Configured free-goods procedure and valid condition record + ordered quantity → qualifying free quantity."],
  ["Determination","Material Determination","Material determination","VB11 / SPRO","Entered material + configured substitution procedure and condition records → replacement material where valid."],
  ["Determination","Transfer of Requirements","Requirements type / class determination","SPRO","Planning strategy or item category/MRP type fallback → requirements type, which is assigned to a requirements class."],
  ["Determination","Availability Check (ATP)","Availability check scope and confirmation","OVZ9","Checking group + checking rule → scope; supply/demand and scheduling determine confirmed quantity/date."],
  ["Determination","Delivery Scheduling","Delivery and transportation scheduling","SPRO","Requested delivery date, route, calendars, transit, loading and pick/pack times → schedule dates."],
  ["Determination","Output Determination","Classic output determination","NACE","Output procedure, condition types, valid records and requirements → output proposal and transmission settings."],
  ["Determination","Output Determination","S/4HANA output parameter determination","OPD","Applicable application and decision rules → output type, channel, receiver and form settings."],
  ["Determination","Credit Management","Credit check rule determination","SPRO","Classic: credit control area, risk category and credit group select automatic check; SAP Credit Management uses credit segment/risk class/check rule setup."],
  ["Determination","Credit Management","Credit control area / segment assignment","SPRO","Organizational assignments and credit management variant → applicable credit control area or segment."],
  ["Determination","Business Process","Batch determination","SPRO","Applicable batch search strategy, selection and sorting criteria and batch availability → selected batch(es)."],
  ["Determination","Third-Party Sales","Third-party procurement determination","VOV4 / VOV5 / VOV6","Item category and schedule line controls (commonly TAS/CS) → purchase requisition and procurement data."],
  ["Determination","MTO, STO & Intercompany Sales","Intercompany billing and delivering plant selection","SPRO","Cross-company sales and delivery organizational setup, supplying plant and billing controls → applicable intercompany process."],
];

const configHeading = /configur|customi[sz]|\bspro\b|\bimg\b|\b(?:define|assign|maintain)\b|settings\b|copy control|billing relevance|item category.*(?:control|determination|billing|automatic)|schedule line.*(?:control|determination)|pricing procedure.*(?:determination|control)|account determination|number range|field selection/i;
const determination = /\bdetermin(?:ation|ations|ed|es?|ing)\b|\b(?:automatic(?:ally)?\s+(?:proposal|proposed|derived|selected))\b|\b(?:plant|shipping point|route|item category|schedule line|pricing procedure|partner|text|output|account|tax|batch|requirements type)\s+(?:proposal|selection|assignment|search strategy|derivation)\b/i;
const configAction = /\b(?:configur(?:e|ed|ation|ing)|customi[sz](?:e|ing|ation)|define|assign|set up|activate|number range|field selection|copy control|billing relevance|control settings)\b/i;
const pathText = /\bSPRO\b|SAP Reference IMG|Implementation Guide|(?:IMG|configuration|customi[sz]ing)\s+path/i;
const configHeader = /configur|customi[sz]|\bimg\b|\bspro\b|\bpath\b|setting|control|field|parameter/i;
const excludedHeading = /(?:interview|question\s*(?:and|&)\s*answer|\bq\s*&\s*a\b|summary|recap|quiz|glossary|takeaways|important sap tables)/i;
const normalize = (value = "") => value.replace(/\s+/g, " ").trim();
const cleanTitle = (text) => normalize(text).replace(/^[^\p{L}\p{N}]+/u, "");

function parseMarkup(fragment) {
  // Remove JSX comments and normalize common literal JSX expressions.
  return new DOMParser().parseFromString(
    fragment
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
      .replace(/\{\s*["']([^"']*)["']\s*\}/g, "$1")
      .replace(/\bclassName=/g, "class="),
    "text/html",
  );
}

const textOf = (node) => normalize(node?.textContent || "");

function readTable(table) {
  const rows = [...table.querySelectorAll("tr")]
    .filter((row) => row.closest("table") === table)
    .map((row) => ({
      header: [...row.cells].some((cell) => cell.tagName === "TH"),
      cells: [...row.cells].map(textOf),
    }))
    .filter((row) => row.cells.some(Boolean));
  if (!rows.length) return null;
  const headers = rows[0].header ? rows.shift().cells : [];
  if (!rows.length) return null;
  return { type: "table", headers, rows: rows.map((row) => row.cells) };
}

function blockText(block) {
  return block.type === "table"
    ? [block.headers.join(" "), ...block.rows.map((row) => row.join(" "))].join(" ")
    : block.text;
}

// Split on literal headings; keep subheadings beneath configuration headings.
// Tables retain their original columns, values and release-specific wording.
function extractSections(source) {
  const uncommented = source.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
  const headings = [...uncommented.matchAll(/<h([2-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi)];
  const sections = [];
  const active = [];

  // Also inspect blocks before the first heading, in case a lecture has only tables.
  const segments = [
    { title: "Configuration references", level: 2, start: 0, end: headings[0]?.index ?? uncommented.length, preamble: true },
    ...headings.map((match, i) => ({
      title: cleanTitle(textOf(parseMarkup(match[2]).body)),
      level: Number(match[1]),
      start: match.index + match[0].length,
      end: headings[i + 1]?.index ?? uncommented.length,
    })),
  ];

  for (const segment of segments) {
    while (active.length && active.at(-1).level >= segment.level) active.pop();
    const excluded = excludedHeading.test(segment.title) || active.some((h) => h.excluded);
    const configured = !segment.preamble && !excluded &&
      (configHeading.test(segment.title) || determination.test(segment.title) || active.some((h) => h.configured));
    if (!segment.preamble) active.push({ level: segment.level, configured, excluded });
    if (excluded) continue;

    const doc = parseMarkup(uncommented.slice(segment.start, segment.end));
    const blocks = [];
    const seen = new Set();

    for (const node of doc.body.querySelectorAll("table, p, li, pre, ol, ul, div.callout, div.note, div.note-text, div.path")) {
      if (node.tagName !== "TABLE" && node.closest("table")) continue;
      if (node.tagName === "TABLE") {
        const block = readTable(node);
        if (!block) continue;
        const explicit = configHeader.test(block.headers.join(" ")) || pathText.test(blockText(block)) || determination.test(blockText(block)) || configAction.test(blockText(block));
        if (!configured && !explicit) continue;
        // Exclude generic Field/Control tables unless they really contain settings or paths.
        if (!configured && !/configur|customi[sz]|\bimg\b|\bspro\b|\bpath\b|setting|parameter|determination/i.test(block.headers.join(" "))) {
          block.rows = block.rows.filter((row) => {
            const text = row.join(" ");
            return pathText.test(text) || determination.test(text) || configAction.test(text);
          });
          if (!block.rows.length) continue;
        }
        const key = JSON.stringify(block);
        if (!seen.has(key)) { seen.add(key); blocks.push(block); }
        continue;
      }

      // Avoid rendering both a list/callout container and its nested paragraphs.
      if (node.querySelector("p, li, pre, table")) continue;
      const value = textOf(node);
      if (!value || (!configured && !pathText.test(value) && !determination.test(value) && !configAction.test(value))) continue;
      if (!seen.has(value)) {
        seen.add(value);
        blocks.push({ type: "text", text: value });
      }
    }

    if (blocks.length) sections.push({ title: segment.title || "Configuration", blocks });
  }
  return sections;
}

function isDetermination(section) {
  return determination.test(section.title) || section.blocks.some((block) => determination.test(blockText(block)));
}

function filterDetermination(section) {
  if (determination.test(section.title)) return section;
  const blocks = section.blocks.flatMap((block) => {
    if (block.type === "text") return determination.test(block.text) ? [block] : [];
    if (determination.test(block.headers.join(" "))) return [block];
    const rows = block.rows.filter((row) => determination.test(row.join(" ")));
    return rows.length ? [{ ...block, rows }] : [];
  });
  return blocks.length ? { ...section, blocks } : null;
}

function filterConfiguration(section) {
  if (determination.test(section.title)) return null;
  const blocks = section.blocks.flatMap((block) => {
    if (block.type === "text") return determination.test(block.text) ? [] : [block];
    if (determination.test(block.headers.join(" "))) return [];
    const rows = block.rows.filter((row) => !determination.test(row.join(" ")));
    return rows.length ? [{ ...block, rows }] : [];
  });
  return blocks.length ? { ...section, blocks } : null;
}

const compact = (value) => normalize(value).toLowerCase();

function buildIndex() {
  const lectures = [];
  const seen = new Set();
  for (const [path, source] of Object.entries(files)) {
    const match = path.match(/^\.\/([^/]+)\/(?:[^/]+\/)*[^/]*?(\d+)\.jsx$/);
    if (!match) continue;
    const [, folder, rawNumber] = match;
    const setting = isAdvancedLecturePath(path) ? categories.freegoods : categories[folder];
    if (!setting) continue;
    const [baseCategory, slug, prefix, order] = setting;
    const number = Number(rawNumber);
    const id = slug + "/lect-" + number;
    const h1 = source.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    if (!h1 || seen.has(id)) continue;
    const title = cleanTitle(textOf(parseMarkup(h1[1]).body));
    if (!title) continue;
    seen.add(id);
    lectures.push({
      id, number, order, title, slug,
      label: prefix + " " + number,
      category: slug === "freegoods" ? advancedModule(number) : baseCategory,
      url: "/lectures/" + id,
      sections: extractSections(source),
    });
  }
  return lectures.sort((a, b) => a.order - b.order || a.number - b.number);
}

const PAGE_SIZE = 12;

export default function ConfigurationIndex() {
  const lectures = useMemo(buildIndex, []);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [mode, setMode] = useState("All");
  const matchesModule = (module) => category === "All" || category === module ||
    (category === "Advanced SAP SD" && advancedLectureGroups.some((g) => g.label === module));
  const references = reference.filter((row) => matchesModule(row[1]) &&
    (mode === "All" || row[0] === mode) && compact(row.join(" ")).includes(compact(search)));
  const [page, setPage] = useState(1);

  const stats = useMemo(() => {
    const withConfig = lectures.filter((lecture) => lecture.sections.length);
    return {
      lectures: lectures.length,
      determinations: withConfig.reduce((sum, lecture) => sum + lecture.sections.filter(isDetermination).length, 0),
      sections: withConfig.reduce((sum, lecture) => sum + lecture.sections.length, 0),
      tableRows: withConfig.reduce((sum, lecture) => sum + lecture.sections.reduce(
        (count, section) => count + section.blocks.reduce(
          (rows, block) => rows + (block.type === "table" ? block.rows.length : 0), 0), 0), 0),
    };
  }, [lectures]);

  const results = useMemo(() => {
    const query = compact(search);
    return lectures.flatMap((lecture) => {
      if (category !== "All" && category !== lecture.category &&
          !(category === "Advanced SAP SD" && lecture.slug === "freegoods")) return [];
      const metadata = compact([lecture.label, lecture.title, lecture.category].join(" "));
      const sections = lecture.sections.flatMap((original) => {
        // Split mixed tables by row so the two filters remain meaningful.
        const section = mode === "Determination" ? filterDetermination(original) : mode === "Configuration" ? filterConfiguration(original) : original;
        if (!section) return [];
        if (!query || metadata.includes(query) || compact(section.title).includes(query)) return [section];
        const blocks = section.blocks.flatMap((block) => {
          if (block.type === "text") return compact(block.text).includes(query) ? [block] : [];
          if (compact(block.headers.join(" ")).includes(query)) return [block];
          const rows = block.rows.filter((row) => compact(row.join(" ")).includes(query));
          return rows.length ? [{ ...block, rows }] : [];
        });
        return blocks.length ? [{ ...section, blocks }] : [];
      });
      return sections.length ? [{ ...lecture, sections }] : [];
    });
  }, [lectures, search, category, mode]);

  const pages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = results.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const go = (next) => { setPage(next); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <main className="lecture-qa config-index">
      <style>{styles}</style>
      <header className="qa-hero">
        <div className="ci-heading">
          <h1>SAP SD Configuration &amp; Determination Index</h1>
          <Link className="qa-btn" to="/lectures">Lecture Index →</Link>
        </div>
        <p>Search configuration settings, determination rules, T-codes and SPRO paths from your lecture notes and a supplementary study checklist.</p>
      </header>

      <div className="qa-stats ci-stats">
        <div><strong>{stats.lectures}</strong><span>Lectures scanned</span></div>
        <div><strong>{stats.determinations}</strong><span>Determination-related sections</span></div>
        <div><strong>{stats.sections}</strong><span>Configuration sections</span></div>
        <div><strong>{stats.tableRows}</strong><span>Reference table rows</span></div>
      </div>

      <div className="ci-mode" role="group" aria-label="Filter by type">
        {["All", "Configuration", "Determination"].map((type) => (
          <button type="button" key={type} aria-pressed={mode === type} className={mode === type ? "ci-active" : ""}
            onClick={() => { setMode(type); setPage(1); }}>{type === "All" ? "All topics" : type}</button>
        ))}
      </div>
      <div className="qa-filters ci-filters">
        <input type="search" aria-label="Search configuration"
          placeholder="Search VOV7, billing relevance, SPRO, item category..."
          value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select aria-label="Filter module" value={category}
          onChange={(e) => { setCategory(e.target.value); setPage(1); }}>
          <option value="All">All modules</option>
          {Object.entries(categories).map(([key, [name]]) => key === "freegoods" ? (
            <optgroup key={key} label="Advanced SAP SD">
              <option value={name}>All Advanced SAP SD</option>
              {advancedLectureGroups.map((group) => <option key={group.folder} value={group.label}>{group.label}</option>)}
            </optgroup>
          ) : <option key={key} value={name}>{name}</option>)}
        </select>
        <button type="button" onClick={() => { setSearch(""); setCategory("All"); setMode("All"); setPage(1); }}>Reset</button>
      </div>

      {references.length > 0 && (
        <details className="ci-reference ci-card" open={mode !== "All" || !!search.trim() ? true : undefined}>
          <summary>Standard SAP SD reference checklist <span>{references.length} topics</span></summary>
          <div className="ci-content">
            <p>Supplementary study reference, not extracted from lectures. Use IMG search and confirm your SAP release and process variant. Transaction codes may include master-data checks as well as IMG transactions.</p>
            <div className="ci-table-wrap">
              <table><thead><tr><th>Type</th><th>Module / topic</th><th>T-code / where to check</th><th>Purpose / determination logic</th></tr></thead>
                <tbody>{references.map(([type, module, title, code, logic]) => (
                  <tr key={type + title}>
                    <td><span className="ci-type">{type}</span></td>
                    <td><strong>{title}</strong><small>{module}</small></td>
                    <td><code>{code}</code></td><td>{logic}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <p>Official SAP reference: <a href="https://learning.sap.com/courses/fundamental-customizing-in-sap-s-4hana-sales" target="_blank" rel="noreferrer">Sales customizing</a> · <a href="https://learning.sap.com/courses/configuring-pricing-in-sap-s-4hana-sales" target="_blank" rel="noreferrer">Pricing</a> · <a href="https://learning.sap.com/courses/configuring-supply-chain-business-scenarios-in-sap-s4hana-cloud-public-edition/determining-shipping-data_e5cff2ff-9cb7-4fa5-84a7-9632877d83c5" target="_blank" rel="noreferrer">Shipping data</a></p>
          </div>
        </details>
      )}

      <p className="qa-count" aria-live="polite">
        {results.length} matching lectures · {results.reduce((n, l) => n + l.sections.length, 0)} sections
      </p>

      <div className="ci-list">
        {visible.map((lecture) => (
          <article className="ci-card" key={lecture.id}>
            <header className="ci-card-head">
              <div>
                <div className="ci-meta"><strong>{lecture.label}</strong><span className="qa-category">{lecture.category}</span></div>
                <h2>{lecture.title}</h2>
              </div>
              <Link className="qa-btn" to={lecture.url}>View Lecture →</Link>
            </header>
            <div className="ci-sections">
              {lecture.sections.map((section, i) => (
                <details className="ci-section" key={i} open={search.trim() ? true : undefined}>
                  <summary>{section.title}{isDetermination(section) && <b className="ci-det">Determination</b>}<span>{section.blocks.reduce((n, b) => n + (b.type === "table" ? b.rows.length : 1), 0)} entries</span></summary>
                  <div className="ci-content">
                    {section.blocks.map((block, j) => block.type === "text" ? (
                      <p key={j}>{block.text}</p>
                    ) : (
                      <div className="ci-table-wrap" key={j}>
                        <table>
                          {block.headers.length > 0 && <thead><tr>{block.headers.map((header, k) => <th scope="col" key={k}>{header}</th>)}</tr></thead>}
                          <tbody>{block.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>)}</tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </article>
        ))}
      </div>

      {!results.length && <p className="qa-empty">No matching lecture sections. Try a different keyword or module; the supplementary checklist may still have relevant entries.</p>}

      {pages > 1 && <nav className="qa-pagination" aria-label="Configuration index pages">
        <button disabled={current === 1} onClick={() => go(current - 1)}>← Previous</button>
        <span>Page {current} of {pages}</span>
        <button disabled={current === pages} onClick={() => go(current + 1)}>Next →</button>
      </nav>}

      <p className="ci-note">Lecture extracts are shown as written in the notes; the All topics view retains mixed configuration and determination sections. The separately labeled standard checklist is supplementary, not release-specific or an exhaustive SAP IMG inventory. Dynamic JSX content and unrecognized prose may require additional extraction rules.</p>
    </main>
  );
}

const styles = `
.config-index { color: #20333b; }
.config-index .ci-mode { display:flex; flex-wrap:wrap; gap:8px; margin:16px 0; }
.config-index .ci-mode button { background:#fff; border:1px solid #bdcfca; border-radius:8px; padding:9px 16px; color:#155d55; cursor:pointer; font-weight:650; }
.config-index .ci-mode button.ci-active { background:#16675e; color:#fff; border-color:#16675e; }
.config-index .ci-reference { margin:16px 0; }
.config-index .ci-reference > summary { padding:14px 16px; font-weight:700; color:#155d55; background:#eff8f6; cursor:pointer; }
.config-index .ci-reference > summary span { margin-left:12px; color:#64748b; font-size:12px; font-weight:400; }
.config-index .ci-reference small { display:block; color:#64748b; margin-top:4px; }
.config-index .ci-reference code { color:#166534; background:#e5f5eb; border-radius:4px; padding:3px 6px; overflow-wrap:anywhere; }
.config-index .ci-type, .config-index .ci-det { font-size:11px; color:#125f57; background:#ddf4ea; padding:3px 6px; border-radius:4px; font-weight:600; }
.config-index .ci-det { margin-left:8px; }
.config-index .ci-heading, .config-index .ci-card-head { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:16px; }
.config-index .ci-heading h1 { margin:0; }
.config-index .ci-filters { display:flex; flex-wrap:wrap; gap:12px; }
.config-index .ci-filters input { flex:1 1 300px; min-width:0; }
.config-index .ci-filters select { max-width:100%; }
.config-index .ci-stats { grid-template-columns: repeat(4,minmax(0,1fr)); }
.config-index .ci-list { display:grid; gap:16px; }
.config-index .ci-card { border:1px solid #dbe6e4; border-radius:12px; background:#fff; overflow:hidden; box-shadow:0 3px 12px #173c3510; }
.config-index .ci-card-head { padding:16px 20px; background:#eff8f6; border-bottom:1px solid #dbe6e4; border-left:5px solid #16675e; }
.config-index .ci-card-head > div { flex:1 1 300px; min-width:0; }
.config-index .ci-card-head h2 { font-size:17px; margin:8px 0 0; line-height:1.45; color:#173b35; }
.config-index .ci-card-head a { white-space:nowrap; }
.config-index .ci-meta { display:flex; align-items:center; flex-wrap:wrap; gap:9px; }
.config-index .ci-meta strong { background:#16675e; color:#fff; border-radius:6px; padding:5px 9px; font-size:13px; }
.config-index .ci-sections { padding:12px 16px; display:grid; gap:8px; }
.config-index .ci-section { border:1px solid #dce5e8; border-radius:8px; overflow:hidden; }
.config-index .ci-section summary { color:#155d55; background:#f7faf9; font-weight:650; cursor:pointer; padding:12px; line-height:1.5; }
.config-index .ci-section summary span { float:right; color:#64748b; font-size:12px; font-weight:400; margin-left:12px; }
.config-index .ci-section[open] summary { border-bottom:1px solid #dce5e8; }
.config-index .ci-content { padding:12px; display:grid; gap:12px; }
.config-index .ci-content p { margin:0; font-size:14px; line-height:1.65; overflow-wrap:anywhere; }
.config-index .ci-table-wrap { overflow:auto; border:1px solid #dce5e8; border-radius:6px; }
.config-index .ci-table-wrap table { width:100%; border-collapse:collapse; text-align:left; font-size:13px; min-width:400px; }
.config-index .ci-table-wrap th { background:#20333b; color:white; padding:10px 12px; }
.config-index .ci-table-wrap td { padding:10px 12px; line-height:1.55; vertical-align:top; border-bottom:1px solid #e6ecee; overflow-wrap:anywhere; }
.config-index .ci-table-wrap tr:nth-child(even) { background:#f7faf9; }
.config-index .ci-note { font-size:13px; line-height:1.6; color:#64748b; margin-top:20px; }
@media(max-width:780px) {
  .config-index .ci-stats { grid-template-columns:repeat(2,minmax(0,1fr)); }
  .config-index .ci-card-head { padding:12px; }
  .config-index .ci-sections { padding:8px; }
  .config-index .ci-section summary span { float:none; display:inline-block; }
}
`;
