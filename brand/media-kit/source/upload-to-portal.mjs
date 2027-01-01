#!/usr/bin/env node
// Uploads the Clayton media kit into the client portal's media kit, through the Growth Hub agent API
// (POST /agents/call as the Owner: mediaKit.generateUploadUrl -> upload -> mediaKit.register -> mediaKit.add).
//
//   AGENT_API_KEY=... node upload-to-portal.mjs [folder] [--dry-run]
//
// folder: the unzipped "Clayton-Portal-Media-Kit" folder (default: the folder this script is in).
// Safe to run again: anything already in the kit with the same title is skipped.
// Needs Node 18 or newer. The key is read from the environment only; it is never printed or saved.
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = (process.env.CONVEX_SITE_URL || "https://animated-lynx-247.convex.site").replace(/\/+$/, "");
const KEY = process.env.AGENT_API_KEY;
const DRY = process.argv.includes("--dry-run");
const ROOT = path.resolve(process.argv.slice(2).find((a) => !a.startsWith("--")) || path.dirname(fileURLToPath(import.meta.url)));
if (!KEY && !DRY) { console.error("Set AGENT_API_KEY first (the Growth Hub's agent key)."); process.exit(1); }

const SECTIONS = { "1 Logo and brand guide": "brand", "2 Before and after": "before-after", "3 Ads": "ads", "4 Job photos": "photos", "5 Other": "other" };
const META = {
  "Clayton-Plastering-Media-Kit.pdf": { title: "Media kit and brand guide (2027)", note: "Story, services, photos, logo rules, colors, type and voice. Send pages 10-12 to any printer or sign shop." },
  "Clayton-Plastering-Logos.zip": { title: "Logo files (seal and lockup, every format)", note: "PDF and EPS for printers and sign shops, SVG for the web, PNG for Canva, Facebook and Word. See the README inside." },
  "clayton-profile-picture-1080.png": { title: "Profile picture (Facebook, Instagram, Google)" },
  "clayton-facebook-cover-1640x624.png": { title: "Facebook cover photo" },
  "clayton-post-fireplace-before-after-1080.png": { title: "Fireplace surround, base coat to finished", caption: "From base coat to finished. This fireplace surround went on in coats, a base that builds it out true, then a smooth finish coat. Plaster work, done the way it was first built. Free estimates: call or text (314) 726-6359." },
  "clayton-post-free-estimate-1080.png": { title: "Text us a photo, free estimate", caption: "Cracked plaster, tired stucco or crumbling mortar? Text us a photo of the wall and we'll take it from there. The estimate is free. (314) 726-6359" },
  "clayton-post-family-history-1080.png": { title: "Family history post", caption: "Six generations of St. Louis plasterers. It started with Moe Dalton, and today Jesse and his son Michael carry on the family trade. Our family's crew, white clothes and all." },
  "Clayton-Plastering-Media-Kit-everything.zip": { title: "The whole media kit in one download", note: "PDF, logos, all 39 photos, social graphics, copy and colors." },
};
const TYPES = { ".pdf": "application/pdf", ".zip": "application/zip", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };
const titleFromFile = (f) => { const b = f.replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[_\-.()]+/g, " ").replace(/\s+/g, " ").trim(); return (b[0].toUpperCase() + b.slice(1)).slice(0, 120); };

async function call(fn, args) {
  const r = await fetch(`${SITE}/agents/call`, { method: "POST", headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json", "X-Agent": "media-kit-upload" }, body: JSON.stringify({ fn, args }) });
  const j = await r.json().catch(() => ({ ok: false, error: `HTTP ${r.status}` }));
  if (!j.ok) throw new Error(`${fn}: ${j.error}`);
  return j.result;
}

async function findProject() {
  if (process.env.PROJECT_ID) return process.env.PROJECT_ID;
  const clients = await call("clients:names", {});
  const c = clients.find((x) => /clayton plastering/i.test(x.name));
  if (!c) throw new Error("No client named Clayton Plastering in the Growth Hub. Set PROJECT_ID to the website's project id.");
  const got = await call("clients:get", { id: c._id });
  const sites = got.projects.filter((p) => p.kind === "website" && p.status === "active");
  const site = sites.find((p) => /claytonplastering/i.test(p.url || "")) || (sites.length === 1 ? sites[0] : null);
  if (!site) throw new Error(`Found ${sites.length} websites for ${c.name}; set PROJECT_ID to the right one.`);
  console.log(`Client: ${c.name} · website: ${site.name} (${site.url || "no url"})`);
  return site._id;
}

const files = [];
for (const [folder, section] of Object.entries(SECTIONS)) {
  const dir = path.join(ROOT, folder);
  let names; try { names = (await readdir(dir)).filter((n) => !n.startsWith(".")).sort(); } catch { console.warn(`Skipping missing folder: ${folder}`); continue; }
  for (const n of names) {
    const type = TYPES[path.extname(n).toLowerCase()];
    if (!type) continue;
    files.push({ file: path.join(dir, n), name: n, section, type, ...(META[n] || { title: titleFromFile(n) }) });
  }
}
console.log(`${files.length} files in ${ROOT}`);
if (DRY) { for (const f of files) console.log(`  [${f.section}] ${f.title}  <- ${f.name}`); process.exit(0); }

const projectId = await findProject();
const existing = new Set((await call("mediaKit:list", { projectId })).items?.map((i) => `${i.section}|${i.title}`) ?? []);
let added = 0, skipped = 0;
for (const f of files) {
  if (existing.has(`${f.section}|${f.title}`)) { skipped++; console.log(`  skip (already there): ${f.title}`); continue; }
  const uploadUrl = await call("mediaKit:generateUploadUrl", { projectId });
  const body = await readFile(f.file);
  const up = await fetch(uploadUrl, { method: "POST", headers: { "Content-Type": f.type }, body });
  if (!up.ok) throw new Error(`upload failed for ${f.name}: HTTP ${up.status}`);
  const { storageId } = await up.json();
  const reg = await call("mediaKit:register", { projectId, storageId, contentType: f.type });
  if (reg?.error) { console.warn(`  refused ${f.name}: ${reg.error}`); continue; }
  await call("mediaKit:add", { projectId, storageId, section: f.section, title: f.title, fileName: f.name, contentType: f.type, ...(f.caption ? { caption: f.caption } : {}), ...(f.note ? { note: f.note } : {}) });
  added++; console.log(`  added [${f.section}] ${f.title} (${Math.round((await stat(f.file)).size / 1024)} KB)`);
}
console.log(`Done: ${added} added, ${skipped} already there.`);
