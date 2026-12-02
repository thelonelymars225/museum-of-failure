// Builds the static site into docs/ (served by GitHub Pages).
// Usage: node build.mjs

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { wings, exhibits } from "./exhibits.mjs";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, "docs");
const IMAGES = path.join(ROOT, "images");
const REPO_PATH = "/museum-of-failure/"; // used by 404.html only
const IMAGE_EXTS = [".jpg", ".jpeg", ".png", ".webp", ".gif"];

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const pad = (n) => String(n).padStart(3, "0");

// ---------- prepare data ----------

const imageFiles = fs.existsSync(IMAGES) ? fs.readdirSync(IMAGES).filter((f) => !f.startsWith(".")) : [];
const usedFiles = new Set();

const items = exhibits.map((e, i) => {
  // Match photos case-insensitively (Foot-Lettuce.JPG works); publish them under a lowercase name.
  const source =
    imageFiles.find((f) => {
      const ext = path.extname(f).toLowerCase();
      return IMAGE_EXTS.includes(ext) && path.basename(f, path.extname(f)).toLowerCase() === e.slug;
    }) || null;
  if (source) usedFiles.add(source);
  const image = source ? e.slug + path.extname(source).toLowerCase() : null;
  const year = (e.date.match(/\d{4}/) || ["0000"])[0];
  return {
    ...e,
    num: pad(i + 1),
    accession: `MOF.${year}.${pad(i + 1)}`,
    source,
    image,
    href: `exhibits/${e.slug}.html`,
    wingName: wings.find((w) => w.key === e.wing).name,
  };
});

const total = items.length;

// ---------- shared layout ----------

function sidebar(root, currentWing) {
  const wingItems = wings
    .map((w) => {
      const inWing = items.filter((x) => x.wing === w.key);
      const isNew = inWing.some((x) => x.isNew) ? ' <span class="new">NEW!</span>' : "";
      const cls = w.key === currentWing ? ' class="current"' : "";
      return `        <li${cls}><a href="${root}collection.html#${w.key}">${esc(w.name)}</a> <span class="count">(${inWing.length})</span>${isNew}</li>`;
    })
    .join("\n");

  return `  <div id="sidebar">

    <div class="box">
      <h3>The Wings</h3>
      <ul>
${wingItems}
      </ul>
    </div>

    <div class="box">
      <h3>Visitor Info</h3>
      <p>
        <b>Hours:</b> Tuesday to Sunday, 10:00 to 17:00<br />
        <b>Admission:</b> Free<br />
        <b>Refunds:</b> Not available
      </p>
    </div>

    <div class="box">
      <h3>Statistics</h3>
      <div id="counter">
        You are visitor no.<br />
        <span>000427</span><br />
        since March 2003
      </div>
    </div>

  </div>`;
}

function page({ title, active, root = "", breadcrumb, content, currentWing = null, head = "" }) {
  const tab = (name, file) =>
    `    <li${active === name ? ' class="active"' : ""}><a href="${root}${file}">${name}</a></li>`;

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
${head}  <title>${esc(title)} :: Museum of Failure</title>
  <link rel="stylesheet" type="text/css" href="${root}style.css" />
</head>
<body>

<div id="container">

  <div id="header">
    <h1 id="logo"><a href="${root}index.html">Museum of Failure</a><span id="beta">BETA</span></h1>
    <p id="tagline">The world's finest collection of things that did not work out.</p>
    <div id="est"><span>Est.</span><strong>1173</strong></div>
  </div>

  <ul id="tabs">
${tab("Home", "index.html")}
${tab("Collection", "collection.html")}
${tab("Visit", "visit.html")}
${tab("Guestbook", "guestbook.html")}
  </ul>

  <div id="breadcrumb">
    You are here: ${breadcrumb}
  </div>

${sidebar(root, currentWing)}

  <div id="content">

${content}

  </div>

  <div class="clear"></div>

  <div id="footer">
    <p><a href="${root}index.html">Home</a> | <a href="${root}collection.html">Collection</a> | <a href="${root}visit.html">Visit</a> | <a href="${root}guestbook.html">Guestbook</a></p>
    <p>&copy; 2003&ndash;2026 Museum of Failure. All rights reserved.</p>
    <p>Best viewed in Internet Explorer 6 or Mozilla Firefox at 1024x768.</p>
    <div class="badges">
      <span class="badge"><b class="l">W3C</b><b class="w3c">XHTML 1.0</b></span>
      <span class="badge"><b class="l">W3C</b><b class="css">CSS</b></span>
      <span class="badge"><b class="rss">RSS</b><b class="l">FEED</b></span>
      <span class="badge"><b class="l">GET</b><b class="ff">FIREFOX</b></span>
    </div>
  </div>

</div>

</body>
</html>
`;
}

const crumb = (root, ...parts) =>
  [`<a href="${root}index.html">Home</a>`, ...parts].join(" &raquo; ");

function thumb(x, root) {
  return x.image
    ? `<img class="thumb" src="${root}images/${x.image}" alt="${esc(x.title)}" />`
    : `<span class="thumb-ph">No<br />image</span>`;
}

// ---------- pages ----------

function homePage() {
  const featured = items[0];
  const recent = items.filter((x) => x.isNew);
  const recentList = (recent.length ? recent : items.slice(-3))
    .map((x) => `        <li><a href="${x.href}">${esc(x.title)}</a> <span class="count">(${esc(x.wingName)})</span>${x.isNew ? ' <span class="new">NEW!</span>' : ""}</li>`)
    .join("\n");

  const content = `    <p class="exhibit-no">Welcome</p>
    <h2>Welcome to the Museum of Failure</h2>

    <p class="intro">The Museum of Failure is dedicated to the collection, preservation and display of things that did not work out. The permanent collection holds ${total} objects across ${wings.length} wings, dating from 1173 to the present day.</p>

    <div class="box featured">
      <h3>Featured Exhibit</h3>
      <div class="featured-body">
        <a href="${featured.href}">${thumb(featured, "")}</a>
        <div>
          <p class="featured-title"><a href="${featured.href}">${esc(featured.title)}</a></p>
          <p class="featured-meta">${esc(featured.origin)}, ${esc(featured.date)}</p>
          <p><a href="${featured.href}">View exhibit &raquo;</a></p>
        </div>
      </div>
    </div>

    <div class="box">
      <h3>Recent Acquisitions</h3>
      <ul>
${recentList}
      </ul>
    </div>

    <p class="intro">Begin your visit in <a href="collection.html">the collection</a>, or read our <a href="visit.html">visitor information</a> before you arrive.</p>`;

  return page({ title: "Home", active: "Home", breadcrumb: "Home", content });
}

function collectionPage() {
  const tables = wings
    .map((w) => {
      const rows = items
        .filter((x) => x.wing === w.key)
        .map(
          (x) => `      <tr>
        <td class="c-thumb"><a href="${x.href}">${thumb(x, "")}</a></td>
        <td class="c-no">${x.num}</td>
        <td><a href="${x.href}">${esc(x.title)}</a>${x.isNew ? ' <span class="new">NEW!</span>' : ""}</td>
        <td class="c-date">${esc(x.date)}</td>
      </tr>`
        )
        .join("\n");
      return `    <table class="label collection" id="${w.key}">
      <caption>${esc(w.name)}</caption>
      <tr><th class="c-thumb">Photo</th><th class="c-no">No.</th><th>Title</th><th class="c-date">Date</th></tr>
${rows}
    </table>`;
    })
    .join("\n\n");

  const content = `    <p class="exhibit-no">Permanent collection</p>
    <h2>The Collection</h2>

    <p class="intro">${total} objects in ${wings.length} wings. Select an object to view its record.</p>

${tables}`;

  return page({
    title: "Collection",
    active: "Collection",
    breadcrumb: crumb("", "Collection"),
    content,
  });
}

function exhibitPage(x, i) {
  const root = "../";
  const prev = items[(i - 1 + total) % total];
  const next = items[(i + 1) % total];

  const photo = x.image
    ? `    <div class="photo">
      <a href="${root}images/${x.image}"><img src="${root}images/${x.image}" alt="${esc(x.photo)}" /></a>
      <span class="caption">Click to enlarge</span>
    </div>`
    : `    <div class="photo">
      <div class="placeholder">
        <span class="ph-title">Photograph pending acquisition</span>
        <span class="ph-sub">This object is currently on loan.</span>
      </div>
    </div>`;

  const creditText = x.creditUrl ? `<a href="${esc(x.creditUrl)}">${esc(x.credit)}</a>` : esc(x.credit || "");
  const creditRow = x.credit ? `\n      <tr><th>Photograph</th><td>${creditText}</td></tr>` : "";

  const content = `    <p class="exhibit-no">Exhibit ${x.num} of ${pad(total)}</p>
    <h2>${esc(x.title)}</h2>

${photo}

    <table class="label">
      <caption>Object Record</caption>
      <tr><th>Accession no.</th><td>${x.accession}</td></tr>
      <tr><th>Title</th><td><i>${esc(x.title)}</i></td></tr>
      <tr><th>Date</th><td>${esc(x.date)}</td></tr>
      <tr><th>Origin</th><td>${esc(x.origin)}</td></tr>
      <tr><th>Medium</th><td>${esc(x.medium)}</td></tr>
      <tr><th>Wing</th><td><a href="${root}collection.html#${x.wing}">${esc(x.wingName)}</a></td></tr>${creditRow}
    </table>

    <div class="note">
      <strong>Curator's note:</strong> ${esc(x.note)}
    </div>

    <div class="pager">
      <a class="btn prev" href="${prev.slug}.html">&laquo; Previous</a>
      <a class="btn next" href="${next.slug}.html">Next Exhibit &raquo;</a>
      <a class="back" href="${root}collection.html">Back to the collection</a>
    </div>`;

  return page({
    title: x.title,
    active: "Collection",
    root,
    currentWing: x.wing,
    breadcrumb: crumb(
      root,
      `<a href="${root}collection.html">Collection</a>`,
      `<a href="${root}collection.html#${x.wing}">${esc(x.wingName)}</a>`,
      `Exhibit ${x.num}`
    ),
    content,
  });
}

function visitPage() {
  const content = `    <p class="exhibit-no">Plan your visit</p>
    <h2>Visitor Information</h2>

    <table class="label">
      <caption>Before You Arrive</caption>
      <tr><th>Hours</th><td>Tuesday to Sunday, 10:00 to 17:00. Closed Mondays.</td></tr>
      <tr><th>Admission</th><td>Free</td></tr>
      <tr><th>Refunds</th><td>Not available</td></tr>
      <tr><th>Location</th><td>The internet</td></tr>
      <tr><th>Parking</th><td>Not available</td></tr>
      <tr><th>Gift shop</th><td>Closed</td></tr>
      <tr><th>Photography</th><td>Permitted</td></tr>
    </table>

    <div class="note">
      <strong>Please note:</strong> Do not touch the exhibits. Several of them are still warm.
    </div>`;

  return page({
    title: "Visit",
    active: "Visit",
    breadcrumb: crumb("", "Visit"),
    content,
  });
}

function guestbookPage() {
  const content = `    <p class="exhibit-no">Guestbook</p>
    <h2>Sign Our Guestbook</h2>

    <div class="construction">
      <div class="stripes"></div>
      <p class="construction-title">Under Construction</p>
      <p>Our guestbook is being upgraded. Please check back soon.</p>
      <p class="construction-meta">Last updated: March 2003</p>
      <div class="stripes"></div>
    </div>`;

  return page({
    title: "Guestbook",
    active: "Guestbook",
    breadcrumb: crumb("", "Guestbook"),
    content,
  });
}

function notFoundPage() {
  const content = `    <p class="exhibit-no">Error 404</p>
    <h2>Exhibit Not Found</h2>

    <div class="note">
      <strong>Curator's note:</strong> The page you requested could not be located. It has been added to the collection.
    </div>

    <p class="intro"><a href="index.html">Return to the entrance &raquo;</a></p>`;

  return page({
    title: "Not Found",
    active: null,
    breadcrumb: crumb("", "Error 404"),
    content,
    head: `  <base href="${REPO_PATH}" />\n`,
  });
}

// ---------- write ----------

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, "exhibits"), { recursive: true });
fs.mkdirSync(path.join(OUT, "images"), { recursive: true });

const write = (file, html) => fs.writeFileSync(path.join(OUT, file), html);

write("index.html", homePage());
write("collection.html", collectionPage());
write("visit.html", visitPage());
write("guestbook.html", guestbookPage());
write("404.html", notFoundPage());
items.forEach((x, i) => write(`exhibits/${x.slug}.html`, exhibitPage(x, i)));

fs.copyFileSync(path.join(ROOT, "style.css"), path.join(OUT, "style.css"));
for (const x of items) {
  if (x.image) fs.copyFileSync(path.join(IMAGES, x.source), path.join(OUT, "images", x.image));
}
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");

// ---------- README photo checklist ----------

const README = path.join(ROOT, "README.md");
const START = "<!-- checklist:start -->";
const END = "<!-- checklist:end -->";
if (fs.existsSync(README)) {
  const md = fs.readFileSync(README, "utf8");
  const a = md.indexOf(START);
  const b = md.indexOf(END);
  if (a !== -1 && b > a) {
    const tables = wings
      .map((w) => {
        const rows = items
          .filter((x) => x.wing === w.key)
          .map((x) => `| \`${x.slug}\` | ${x.photo} | ${x.image ? "added" : "missing"} |`)
          .join("\n");
        return `### ${w.name}\n\n| Name the file | Photo to find | Status |\n|---|---|---|\n${rows}`;
      })
      .join("\n\n");
    fs.writeFileSync(README, md.slice(0, a + START.length) + "\n\n" + tables + "\n\n" + md.slice(b));
  }
}

// ---------- report ----------

const missing = items.filter((x) => !x.image);
console.log(`Built ${total} exhibits into docs/ (${total - missing.length} with photos, ${missing.length} pending).`);

for (const f of imageFiles.filter((f) => !usedFiles.has(f))) {
  const ext = path.extname(f).toLowerCase();
  if (ext === ".heic" || ext === ".heif") {
    console.warn(`Warning: images/${f} is HEIC, which browsers can't show. Export it as JPG.`);
  } else {
    console.warn(`Warning: images/${f} doesn't match any exhibit. Name it after a slug, e.g. foot-lettuce.jpg.`);
  }
}
