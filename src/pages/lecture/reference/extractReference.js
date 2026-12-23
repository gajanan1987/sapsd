import { advancedLectureGroups } from "../advancedLectureGroups";
// SAP SD reference index — reads JSX as raw text, never executes lecture code.
const categoryMap = {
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
  ...Object.fromEntries(
    advancedLectureGroups.map(({ folder, label }) => [
      folder,
      [label, "freegoods", "Lecture", 1],
    ])
  ),
};
const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rarr: "→", ndash: "–", mdash: "—" };
const clean = (s = "") => s
  .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
  .replace(/<[^>]*>/g, " ")
  .replace(/\{"\s*"\}|\{'\s*'\}/g, " ")
  .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, key) => {
    if (key[0] === "#") {
      const num = key[1].toLowerCase() === "x" ? parseInt(key.slice(2), 16) : Number(key.slice(1));
      return num >= 0 && num <= 0x10ffff ? String.fromCodePoint(num) : all;
    }
    return entities[key.toLowerCase()] ?? all;
  }).replace(/\s+/g, " ").trim();
const uniq = arr => [...new Set(arr)];
const stripBadge = s => clean(s).replace(/^[\p{Extended_Pictographic}\uFE0F\d.#\s]+/u, "").trim();
const clip = (s, n = 220) => s.length > n ? s.slice(0, n - 1).trim() + "…" : s;
const simpleCode = s => {
  const trimmed = s.trim();
  if (/^\/h$/i.test(trimmed)) return "/h";
  if (/^\/n\/UI2\/FLP$/i.test(trimmed)) return "/UI2/FLP";
  if (/^\/[A-Z0-9_]+\/[A-Z0-9_\/]+$/i.test(trimmed)) return trimmed.toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9_\/.-]{1,24}$/.test(trimmed)) return null;
  // Digits, business acronyms and SAP-native identifiers are only considered
  // in explicit T-code contexts. Reject pure numerals and obvious placeholders.
  if (!/[A-Z]/.test(trimmed) || /^(N\/A|NA|TBD|NONE|FILL|YES|NO|ECC|HANA|SAP|IMG|SD|FI|MM|PP|WM|EWM|CRM|API|IDOC|GUI|CSV|PDF|HTTP|HTTPS|SQL|ABAP|BAPI|F4|ENTER|SAVE|RO|ADT)$/.test(trimmed)) return null;
  return trimmed;
};
const codesIn = s => {
  const partsNoSpace = s.split(/\/(?=[A-Z]{2,}\d)/);
  if (partsNoSpace.length > 1 && partsNoSpace.every(p => simpleCode(p))) return uniq(partsNoSpace.map(simpleCode));
  const exact = simpleCode(s);
  if (exact) return [exact];
  if (s.length > 150) return [];
  const parts = s.split(/\s+\/\s+|\s*,\s*|\s*;\s*|\s+or\s+|\s+and\s+/i);
  if (parts.length > 1) {
    const codes = parts.map(simpleCode);
    if (codes.every(Boolean)) return uniq(codes);
  }
  // VA01 (Create order) or malformed markup beginning with a code.
  const first = s.match(/^([A-Z0-9][A-Z0-9_\/.-]{1,24})\s*\(/);
  return first && simpleCode(first[1]) ? [simpleCode(first[1])] : [];
};
const rootPattern = /^(Enterprise Structure|Sales and Distribution|Logistics\s*[-–]?\s*General|Logistics Execution|Financial Accounting(?: \(New\))?|Materials Management|Cross-Application Components|Production|Controlling|General Settings|SAP NetWeaver|ABAP Platform|SAP Customizing Implementation Guide|SAP Reference IMG|IMG)(?:\s|$)/i;
const normalizePath = (raw, explicit = false) => {
  let s = clean(raw).replace(/\s*(?:→|➜|⇒|>)\s*/g, " → ");
  // Prefer verbatim hierarchical paths, not a whole workflow or paragraph.
  const anchor = s.match(/\b(?:SPRO|SAP Reference IMG|SAP Easy Access|SAP Menu)\s*→/i);
  if (anchor) s = s.slice(anchor.index);
  else { const marker = s.match(/(?:SPRO\s+path|IMG\s+path|Configuration path|Path)\s*:\s*/i); if (marker) s = s.slice(marker.index + marker[0].length); }
  if (!s.includes(" → ") || s.length > 320) return null;
  if (!anchor && !rootPattern.test(s) && !explicit) return null;
  const parts = s.split(" → ").map(p => p.trim()).filter(Boolean);
  if (parts.length < 2 || parts.length > 12) return null;
  if (parts.some((p) => p.length > 100 || /[{}]/.test(p))) return null;
  if (parts.every(p => /^[A-Z]+\d+$/.test(p))) return null;
  if (!anchor && !rootPattern.test(s)) {
    // Unanchored paths must come from a genuinely designated path cell.
    if (!explicit || parts.length < 3 || !/[a-z]{3}/.test(parts[0])) return null;
  }
  // Remove explanatory sentences after the final node; commas are valid in IMG labels.
  parts[parts.length - 1] = parts.at(-1).split(/\.(?:\s+|$)|\s*[;]\s+|\s+\|\s+/)[0].trim();
  if (!parts.at(-1)) return null;
  if (/^SPRO$/i.test(parts[0])) {
    parts[0] = "SPRO";
    if (/^SAP Reference IMG$/i.test(parts[1] || "")) parts[1] = "SAP Reference IMG";
    else parts.splice(1, 0, "SAP Reference IMG");
  } else if (/^SAP Reference IMG$|^IMG$/i.test(parts[0])) {
    parts[0] = "SAP Reference IMG"; parts.unshift("SPRO");
  } else if (rootPattern.test(parts[0])) {
    parts.unshift("SPRO", "SAP Reference IMG");
  }
  return parts.join(" → ");
};
const pathKey = p => p.toLowerCase().replace(/[–—]/g, "-").replace(/\s+/g, " ").trim();
const blockRx = /<(p|li|td|div)\b[^>]*>((?:(?!<(?:div|p|li|td|table|ul|ol|h[1-6])\b)[\s\S])*?)<\/\1>/gi;
const cellRx = /<(td|th)\b[^>]*>([\s\S]*?)<\/\1>/gi;
const markedRx = /<(?:span|code)\b[^>]*className\s*=\s*["'][^"']*\btcode\b[^"']*["'][^>]*>([\s\S]*?)<\/(?:span|code)>/gi;
const marked = html => [...html.matchAll(markedRx)].flatMap(m => codesIn(clean(m[1])));
const headingRx = /<h[23]\b[^>]*>([\s\S]*?)<\/h[23]>/gi;
const rowsRx = /<tr\b[^>]*>([\s\S]*?)<\/tr>/gi;
const getCells = row => [...row.matchAll(cellRx)].map(m => ({ kind: m[1].toLowerCase(), raw: m[2], text: clean(m[2]) }));
const isCodeHead = s => /^(?:t[ -]?codes?|transaction(?:\s+code)?)(?:\b|\s|[/(])/i.test(s) && !/transaction group|transaction key|transaction in which/i.test(s);
const isPathHead = s => /\bpath\b|\bimg\b/i.test(s);
const isMixed = s => /\b(table|program|app|tool|report)\b/i.test(s);
const purposeIndex = headers => headers.findIndex(h => /purpose|description|what to do|what was maintained|what is maintained|^action$|^activity$|^setting$|^step$|^object$|^document$|^master$|^key detail$|^use here$/i.test(h));
const cleanPurpose = s => clip(s.replace(/^[\s:–—-]+/, "").trim(), 300);
const useful = s => s && s.length >= 4 && !/^[-—–\d\s]+$/.test(s);
const pathUse = path => path.split(" → ").at(-1);

// Known-code detection uses explicit spans and dedicated table columns first;
// only then do we look for the same exact identifiers elsewhere in lecture text.
export function extractReference(files, referenceData = {}) {
  const referenceCodes = new Map();
  for (const group of Object.values(referenceData)) {
    if (!Array.isArray(group)) continue; for (const row of group) {
      for (const [key, desc] of [["tcode", row.configuration || row.definition], ["tcodeAssign", row.assign], ["transaction", row.endUser], ["endUserTcode", row.endUser]]) {
        for (const c of codesIn(String(row[key] || ""))) if (desc && !referenceCodes.has(c)) referenceCodes.set(c, desc);
      }
    }
  }
  const lectureList = [];
  for (const [file, raw] of Object.entries(files)) {
    const m = file.match(/\/([^/]+)\/[^/]*?(\d+)\.jsx$/);
    if (!m || !categoryMap[m[1]]) continue;
    const [category, slug, label, order] = categoryMap[m[1]];
    const number = Number(m[2]);
    const source = raw.replace(/\{\/\*[\s\S]*?\*\/\}/g, "");
    const h = source.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    if (!h) continue;
    lectureList.push({ id: slug + "/lect-" + number, label: label + " " + number, title: clean(h[1]), category, order, number, source });
  }
  lectureList.sort((a, b) => a.order - b.order || a.number - b.number);
  const codeMap = new Map(), pathsMap = new Map();
  for (const lecture of lectureList) {
    const { source, ...meta } = lecture;
    const headings = [...source.matchAll(headingRx)].map(m => ({ pos: m.index, title: stripBadge(m[1]) }));
    function sectionAt(pos) {
      let result = meta.title;
      for (const h of headings) { if (h.pos > pos) break; result = h.title; }
      return result || meta.title;
    }
    // Occurrences are deduplicated at lecture + section level.
    function addCode(code, purpose, section, kind, linkedPaths = []) {
      if (!code) return;
      let item = codeMap.get(code);
      if (!item) { item = { id: "code:" + code, type: "code", value: code, uses: new Map(), paths: new Map() }; codeMap.set(code, item); }
      addUse(item, meta, purpose, section, kind);
      for (const path of linkedPaths) if (code !== "SPRO") item.paths.set(pathKey(path), path);
    }
    function addPath(path, purpose, section, kind, codes = []) {
      if (!path) return;
      const key = pathKey(path);
      let item = pathsMap.get(key);
      if (!item) { item = { id: "path:" + key, type: "path", value: path, uses: new Map(), codes: new Set() }; pathsMap.set(key, item); }
      addUse(item, meta, purpose || pathUse(path), section, kind);
      for (const code of codes) if (code !== "SPRO") item.codes.add(code);
    }
    // Structured T-code / Purpose and configuration path tables.
    for (const table of source.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/gi)) {
      const rows = [...table[1].matchAll(rowsRx)];
      const headerRow = rows.find(r => getCells(r[1]).some(c => c.kind === "th"));
      if (!headerRow) continue;
      const headers = getCells(headerRow[1]).map(c => c.text);
      const cols = headers.map((h, i) => ({ h, i, code: isCodeHead(h), path: isPathHead(h), mixed: isMixed(h) })).filter(c => c.code || c.path);
      if (!cols.length) continue;
      const pIndex = purposeIndex(headers);
      for (const row of rows) {
        const cells = getCells(row[1]);
        if (!cells.length || cells.some(c => c.kind === "th")) continue;
        const section = sectionAt(table.index + row.index);
        const desc = pIndex >= 0 ? cells[pIndex]?.text : cells.find((c, i) => !cols.some(col => col.i === i) && useful(c.text))?.text;
        const rowCodes = [], rowPaths = [];
        for (const col of cols) {
          const cell = cells[col.i];
          if (!cell) continue;
          const markedCodes = marked(cell.raw);
          if (col.code) {
            // Mixed T-code/table/program columns only admit explicitly marked codes.
            const found = col.mixed ? markedCodes : uniq([...markedCodes, ...codesIn(cell.text)]);
            rowCodes.push(...found);
          }
          if (col.path || col.code) {
            const path = normalizePath(cell.raw, col.path);
            if (path) rowPaths.push(path);
          }
        }
        const purpose = useful(desc) ? cleanPurpose(desc) : section;
        const uniqueCodes = uniq(rowCodes), uniquePaths = uniq(rowPaths);
        uniqueCodes.forEach(code => addCode(code, purpose, section, "Purpose table", uniquePaths));
        uniquePaths.forEach(path => addPath(path, purpose, section, "Path table", uniqueCodes));
      }
    }
    // Dedicated configuration path block.
    for (const match of source.matchAll(/<div\b[^>]*className\s*=\s*["'][^"']*\bpath\b[^"']*["'][^>]*>([\s\S]*?)<\/div>/gi)) {
      const path = normalizePath(match[1], true);
      if (path) addPath(path, pathUse(path), sectionAt(match.index), "Path block", []);
    }
    // Explicitly marked T-code; malformed spans are not interpreted as a whole code.
    for (const m of source.matchAll(markedRx)) {
      const section = sectionAt(m.index);
      for (const code of codesIn(clean(m[1]))) addCode(code, section, section, "Lecture section");
    }
    // In-line SPRO paths. Restrict extraction to compact text blocks with real path roots.
    for (const m of source.matchAll(blockRx)) {
      const txt = clean(m[2]);
      if (!/\b(?:SPRO|SAP Reference IMG|IMG path|SPRO path|SAP Easy Access)\b/i.test(txt) || !/(?:→|>)/.test(txt)) continue;
      if (/<[ph][123]?\b|<div\b|<table\b|<ul\b/i.test(m[2])) continue;
      const path = normalizePath(m[2]);
      if (!path || !rootPattern.test(path.split(" → ")[2] || "") && !/^SAP (?:Easy Access|Menu)/i.test(path)) continue;
      const section = sectionAt(m.index);
      const codes = marked(m[2]).filter(c => c !== "SPRO");
      addPath(path, pathUse(path), section, "Inline path", codes);
      codes.forEach(c => addCode(c, section, section, "Lecture section", [path]));
    }
  }
  // Add occurrences without claiming a purpose when an identifier is repeated
  // outside a dedicated T-code table/marker. Short ambiguous acronyms are excluded.
  const tokens = uniq([...codeMap.keys(), ...referenceCodes.keys()]).filter(c => /\d|\/|_/.test(c) || c.length >= 5);
  const tokenSet = new Set(tokens);
  for (const lecture of lectureList) {
    const { source, ...meta } = lecture;
    const found = new Set();
    const text = clean(source);
    for (const m of text.matchAll(/(?<![A-Za-z0-9_/.-])(?:\/[A-Z0-9_]+\/[A-Z0-9_/]+|[A-Z0-9][A-Z0-9_/.-]{1,24})(?![A-Za-z0-9_/.-])/g)) {
      const value = m[0].replace(/[.,;]$/, ""); if (tokenSet.has(value)) found.add(value);
    }
    for (const code of found) {
      let item = codeMap.get(code);
      if (!item) { item = { id: "code:" + code, type: "code", value: code, uses: new Map(), paths: new Map() }; codeMap.set(code, item); }
      if (!item.uses.has(meta.id)) addUse(item, meta, referenceCodes.get(code) || meta.title, meta.title, referenceCodes.has(code) ? "Existing T-code reference" : "Mentioned in lecture");
    }
  }
  // Only exact target-node matches; these are known configuration shortcuts
  // for the conventional SAP GUI, not inferred from unrelated lecture paths.
  const exactTargets = {
    "maintain pricing procedures": "V/08",
    "define sales document types": "VOV8",
    "assign item categories": "VOV4",
    "define item categories": "VOV7",
    "define schedule line categories": "VOV6",
    "assign schedule line categories": "VOV5",
    "define billing types": "VOFA",
  };
  for (const path of pathsMap.values()) {
    const code = exactTargets[pathUse(path.value).toLowerCase()];
    if (code && codeMap.has(code)) {
      path.codes.add(code); codeMap.get(code).paths.set(pathKey(path.value), path.value);
    }
  }
  const compare = (a, b) => a.value.localeCompare(b.value, undefined, { numeric: true, sensitivity: "base" });
  return {
    lectures: lectureList.length,
    categories: uniq(lectureList.map(x => x.category)),
    codes: [...codeMap.values()].map(item => finalize(item, referenceCodes.get(item.value))).sort(compare),
    paths: [...pathsMap.values()].map(finalize).sort(compare),
  };
}
function addUse(item, lecture, purpose, section, kind) {
  let entry = item.uses.get(lecture.id);
  if (!entry) { entry = { ...lecture, details: [] }; item.uses.set(lecture.id, entry); }
  const key = section + "|" + purpose;
  if (!entry.details.some(d => d.key === key)) {
    entry.details.push({ key, purpose, section, kind });
  }
}
const codeDescriptions = {
  VA01: "Create a sales order, with or without reference to an earlier sales document.",
  VA02: "Change an existing sales order.", VA03: "Display a sales order.",
  VL01N: "Create an outbound delivery with reference to a sales or stock transfer order.",
  VL02N: "Change an outbound delivery; manage picking, packing and goods issue.",
  VF01: "Create a billing document with reference to an eligible sales or delivery document.",
  VOV4: "Assign sales document item categories for item-category determination.",
  SPRO: "Open SAP Customizing (IMG) to navigate configuration activities.",
  "V/03": "Create a pricing condition table.", "V/06": "Define pricing condition types.",
  "V/07": "Define pricing access sequences.", "V/08": "Maintain pricing procedures.",
};
const officialLinks = { VA01: "https://help.sap.com/docs/SAP_S4HANA_CLOUD/a376cd9ea00d476b96f18dea1247e6a5/f564b65334e6b54ce10000000a174cb4.html", VL01N: "https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/c7894a248ca14f74aca67f97528e5ad7/70f7e785318a4adcb5d7307d08c0ba11.html", VF01: "https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/88a6b953495bb44ce10000000a174cb4.html", VOV4: "https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/7b24a64d9d0941bda1afa753263d9e39/dc89c95360267214e10000000a174cb4.html" };
function finalize(item, referencePurpose) {
  const uses = [...item.uses.values()];
  const details = uses.flatMap(u => u.details);
  const strong = details.filter(d => d.kind === "Purpose table" || d.kind === "Path table");
  const best = strong.find(d => !/^(standard sd t-codes|examples|t-codes|important transaction)/i.test(d.purpose)) || strong[0] || details[0];
  const override = item.type === "code" ? codeDescriptions[item.value] : null;
  return {
    id: item.id, type: item.type, value: item.value,
    purpose: override || referencePurpose || best?.purpose || item.value,
    purposeSource: override ? "Reference description" : referencePurpose ? "Existing T-code reference" : best?.kind || "Lecture section",
    officialLink: officialLinks[item.value] || null,
    uses, categories: uniq(uses.map(u => u.category)),
    relatedPaths: item.paths ? [...item.paths.values()] : [],
    relatedCodes: item.codes ? [...item.codes] : [],
  };
}
