/* Cloudflare Pages build for phasalao.pages.dev (and the old studylao.pages.dev), RYU 2026-12-16:
   PhasaLAO is retired; the site is only the move page to SpeakWorld (index.html) and the clean-up service worker (sw.js).
   Cloudflare settings stay as they were:  Build command  node tools/cf-build.js   ·  Build output directory  cf */
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = path.join(root, "cf");
fs.rmSync(out, {recursive: true, force: true}); fs.mkdirSync(out);
const files = ["index.html", "sw.js", "manifest.webmanifest", "favicon.ico", "icon-32.png", "icon-180.png", "icon-192.png", "icon-512.png"];
for (const f of files) fs.copyFileSync(path.join(root, f), path.join(out, f));
console.log("cf/:", files.length, "files");
