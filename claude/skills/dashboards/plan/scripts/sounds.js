// The work boards' spoken clips on this machine (GUIDANCE.md §6, "Sound"; plan/RULES.md §3, "Sound"). Not a command: board.js --live and
// org-board.js call ensure(<checkout>) for every tree whose live view they write. It copies the clips templates/sounds/sounds.json lists into
// the checkout's git-ignored docs/plans/.live/sounds/, where a live board opened from that checkout reads them, writing only a clip that is
// missing or differs and removing an MP3 there that the list no longer names. Written only where docs/plans/.live/ is git-ignored
// (mdcopy.js liveWritable()): a clip is never committed to a repository. Returns { wrote: [file], removed: [file] } or { skipped: <why> }.
"use strict";
const fs = require("fs"), path = require("path");

const SRC = path.resolve(__dirname, "..", "..", "templates", "sounds");
/* the clips the list names, each { file, kind, key, text } */
function clips() {
  const m = JSON.parse(fs.readFileSync(path.join(SRC, "sounds.json"), "utf8"));
  return (m.files || []).filter(f => f && typeof f.file === "string" && /^[a-z0-9-]+\.mp3$/.test(f.file));
}
function ensure(root) {
  if (!fs.existsSync(path.join(root, "docs", "plans"))) return { skipped: "no docs/plans/ in this checkout" };
  if (!require("./mdcopy.js").liveWritable(root)) return { skipped: "docs/plans/.live/ is not git-ignored in this checkout: no clips copied" };
  const dir = path.join(root, "docs", "plans", ".live", "sounds"), list = clips(), names = new Set(list.map(f => f.file)), wrote = [], removed = [];
  fs.mkdirSync(dir, { recursive: true });
  list.forEach(f => {
    const from = path.join(SRC, f.file), to = path.join(dir, f.file);
    if (!fs.existsSync(from)) return;
    const a = fs.readFileSync(from);
    if (fs.existsSync(to) && fs.statSync(to).size === a.length && fs.readFileSync(to).equals(a)) return;
    const tmp = to + ".tmp-" + process.pid; fs.writeFileSync(tmp, a); fs.renameSync(tmp, to); wrote.push(f.file);
  });
  fs.readdirSync(dir).filter(n => /\.mp3$/i.test(n) && !names.has(n)).forEach(n => { try { fs.unlinkSync(path.join(dir, n)); removed.push(n); } catch (e) { /* a clip in use is left for the next run */ } });
  return { wrote, removed };
}
module.exports = { ensure, clips, SRC };
