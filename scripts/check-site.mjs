import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { runInNewContext } from "node:vm";

const site = fileURLToPath(new URL("../", import.meta.url));
const read = file => readFileSync(path.join(site, file), "utf8");
const catalog = runInNewContext(read("projects.js") + "\nprojects");
const { repositories } = runInNewContext(read("github-links.js") + "\nwindow.blogGitHub", { window: {} });
const projects = Object.keys(catalog);
assert.deepEqual(projects.toSorted(), Object.keys(repositories).filter(key => key !== "blog").toSorted(),
  "The catalog and public source links must cover the same projects");
const inventoryDemo = "demos/inventory";
function htmlFiles(directory) {
  return readdirSync(path.join(site, directory), { withFileTypes: true }).flatMap(entry => {
    const member = path.join(directory, entry.name);
    return entry.isDirectory() ? htmlFiles(member) : entry.isFile() && entry.name.endsWith(".html") ? [member] : [];
  });
}
const pages = ["index.html", ...["projects", "demos", "source", "tour", "ai"].flatMap(htmlFiles)];

function relativeFile(root, href) {
  const raw = decodeURIComponent(href.split(/[?#]/u, 1)[0]);
  const target = path.resolve(root, raw);
  const relative = path.relative(site, target);
  if (path.isAbsolute(relative) || relative.split(path.sep)[0] === "..") return false;
  return existsSync(target) && statSync(target).isFile();
}

for (const [id, project] of Object.entries(catalog)) {
  assert(/^https:\/\/github\.com\/fate788\/[\w-]+$/u.test(repositories[id]), `${id} has no project repository`);
  assert(relativeFile(site, `source/${id}/index.html`), `${id} has no online source page`);
  assert(project.run === `${id}-run.zip`, `${id} has a mismatched runtime package`);
  const runtime = /^http:\/\/127\.0\.0\.1:\d+\//u.test(project.mainURL);
  assert(runtime || relativeFile(site, project.mainURL), `${id} references a missing primary demo`);
  for (const alternative of [project.aiURL, project.evaluationURL].filter(Boolean)) {
    assert(relativeFile(site, alternative), `${id} references a missing alternate demo`);
  }
}
const dockPhoto = readFileSync(path.join(site, "demos/coldchain/media/cold-dock.webp"));
assert.equal(dockPhoto.subarray(8, 12).toString("ascii"), "WEBP", "Missing cold-chain loading dock photo");
const readingRoom = readFileSync(path.join(site, "demos/a11y/media/reading-room.webp"));
assert.equal(readingRoom.subarray(8, 12).toString("ascii"), "WEBP", "Missing reading-room photo");
const starport = readFileSync(path.join(site, "demos/beacon/media/starport.webp"));
assert.equal(starport.subarray(8, 12).toString("ascii"), "WEBP", "Missing the Starport Beacon backdrop");
const harbor = readFileSync(path.join(site, "demos/tideline/media/harbor.webp"));
assert.equal(harbor.subarray(8, 12).toString("ascii"), "WEBP", "Missing the Tideline harbor backdrop");
const inventoryManifest = JSON.parse(readFileSync(path.join(site, inventoryDemo, "manifest.webmanifest"), "utf8"));
assert(inventoryManifest.icons.some(icon => icon.sizes === "192x192"), "Missing inventory app icon");
assert(inventoryManifest.icons.some(icon => icon.sizes === "512x512"), "Missing inventory installation icon");
for (const {src} of inventoryManifest.icons) {
  assert(statSync(path.join(site, inventoryDemo, src)).isFile(), `Missing inventory icon ${src}`);
}
for (const image of ["hero.webp", "scan-station.webp"]) {
  const photo = readFileSync(path.join(site, inventoryDemo, image));
  assert.equal(photo.subarray(8, 12).toString("ascii"), "WEBP", `Invalid inventory photo ${image}`);
}
for (const image of ["hero-red", "department-desk", "department-input", "department-power", "department-lighting"]) {
  const photo = readFileSync(path.join(site, "demos/searchlab/media", `${image}.webp`));
  assert.equal(photo.subarray(8, 12).toString("ascii"), "WEBP", `Invalid shop photo ${image}`);
}
for (const page of pages) {
  const html = read(page).replace(/<(script|style)\b([^>]*)>[\s\S]*?<\/\1\s*>/giu, "<$1$2>");
  const baseTag = html.match(/<base href="([^"]+)">/);
  const pageDirectory = path.dirname(path.join(site, page));
  const root = baseTag ? path.dirname(path.resolve(pageDirectory, baseTag[1])) : pageDirectory;
  if (baseTag) assert(statSync(path.resolve(pageDirectory, baseTag[1])).isFile(), `${page} references a missing base file`);
  for (const [, url] of html.replace(baseTag?.[0] || "", "").matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (/^(?:[a-z]+:|#)/i.test(url)) continue;
    assert(relativeFile(root, url), `${page} references a missing file: ${url}`);
  }
}
for (const key of projects) {
  for (const kind of ["source", "run"]) {
    const archive = readFileSync(path.join(site, "downloads", `${key}-${kind}.zip`));
    assert.equal(archive.readUInt32LE(0), 0x04034b50, `Invalid ZIP for ${key}-${kind}`);
  }
  for (const image of ["main", "detail", "study"]) {
    assert(statSync(path.join(site, "images", `${key}-${image}.webp`)).size > 0);
  }
}
for (const key of ["inspection", "fresh", "meal"]) {
  const apk = readFileSync(path.join(site, "downloads", `${key}.apk`));
  assert.equal(apk.readUInt32LE(0), 0x04034b50, `Invalid Android APK archive for ${key}`);
  assert(apk.includes(Buffer.from("AndroidManifest.xml")) && apk.includes(Buffer.from("classes.dex")));
}
const scripts = readdirSync(site).filter(file => file.endsWith(".js")).concat("source/reader.js", inventoryDemo + "/sw.js", "tour/review.js", "demos/campus-quick/app.js");
for (const script of scripts) {
  execFileSync(process.execPath, ["--check", path.join(site, script)], { stdio: "inherit" });
}
console.log(`Checked ${projects.length} projects, ${pages.length} pages, ${scripts.length} scripts and all project downloads and images.`);
