// Validates data.js structure and the safety rules for Pathforge. Run: node scripts/validate.mjs [--urls]
import fs from "node:fs";
import vm from "node:vm";
const src = fs.readFileSync(new URL("../data.js", import.meta.url), "utf8");
const ctx = { window: {} };
vm.runInNewContext(src, ctx);
const D = ctx.window.PATHFORGE;
const errs = [];
const need = (c, m) => { if (!c) errs.push(m); };
need(D.stages.length === 10, "must have exactly 10 stages");
const ids = new Set();
D.stages.forEach((s, i) => {
  need(s.n === i + 1, `stage ${s.id}: n out of order`);
  need(!ids.has(s.id), `duplicate id ${s.id}`); ids.add(s.id);
  ["name", "tagline", "outcome", "project", "projectEvidence"].forEach(k => need(typeof s[k] === "string" && s[k].length > 10, `${s.id}.${k} missing`));
  need(s.resources.length >= 3, `${s.id}: needs >=3 resources`);
  need(s.certs.length >= 1, `${s.id}: needs certs`);
  s.certs.forEach(c => need(c.cost && c.url, `${s.id}: cert needs cost and url`));
  s.resources.forEach(r => need(/^https:\/\//.test(r.url), `${s.id}: non-https url ${r.url}`));
});
Object.keys(D.presets.drew.ratings).forEach(k => need(ids.has(k), `preset rating for unknown stage ${k}`));
need(Object.keys(D.presets.drew.ratings).length === 10, "preset must rate all 10 stages");
D.presets.drew.done.forEach(d => need(ids.has(d.split(":")[0]), `preset done id bad: ${d}`));
need(D.plan.phases.length === 3, "plan must have 3 phases");
// safety: offensive stages and study-only resources must carry the authorization banner
need(/authorized/i.test(D.stages.find(s => s.id === "offsec").banner || ""), "offsec banner missing");
D.stages.flatMap(s => s.resources).filter(r => /claude-red/i.test(r.name)).forEach(r => need(r.flag === "study-only", "claude-red must be flagged study-only"));
// no PII / secrets patterns
const pii = [/\b\d{3}[-.\s]\d{3}[-.\s]\d{4}\b/, /[\w.+-]+@[\w-]+\.[\w.]+/, /\b(api[_-]?key|secret|password|token)\s*[:=]/i];
pii.forEach(re => need(!re.test(src), `data.js matches sensitive pattern ${re}`));
if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
const urls = [...new Set([...src.matchAll(/https:\/\/[^"\s)]+/g)].map(m => m[0]))];
if (process.argv.includes("--urls")) console.log(urls.join("\n"));
else console.log(`OK: 10 stages, ${urls.length} unique links`);
