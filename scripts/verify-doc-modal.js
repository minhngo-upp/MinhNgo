const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const expectedDocs = [
  ["prd", "PRD_v3_2_3.docx"],
  ["srs", "SRS_v3_2_3.docx"],
  ["frs", "FRS_v3_2_3.docx"],
  ["erd", "ERD_v3_2_3.docx"],
];

assert(html.includes('id="doc-modal"'), "Document modal markup is missing");
assert(html.includes("const DOC_DATA ="), "DOC_DATA registry is missing");
assert(html.includes("function openDoc(docId)"), "openDoc modal function is missing");
assert(html.includes("function closeDoc()"), "closeDoc modal function is missing");
assert(html.includes("body.modal-open"), "Body scroll lock CSS is missing");
assert(html.includes(".modal-body table"), "Modal table styling is missing");

for (const [id, file] of expectedDocs) {
  assert(html.includes(`data-doc="${id}"`), `Missing card data-doc for ${id}`);
  assert(html.includes(`onclick="openDoc('${id}')"`) || html.includes(`onclick='openDoc("${id}")'`), `Missing Read Document action for ${id}`);
  assert(html.includes(`docs/${file}`), `Missing docs download path for ${file}`);
  assert(fs.existsSync(path.join(root, "docs", file)), `Missing docs/${file}`);
}

console.log("Document modal checks passed");
