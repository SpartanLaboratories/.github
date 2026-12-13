// The cases of the work boards' sound (GUIDANCE.md §6, "Sound"; plan/RULES.md §3, "Sound"; dated 68), run by verify-templates.js (it
// passes its helpers in), or on its own with no browser: node verify/cases-sound.js [--out <dir>].
// The issue and tracking board, the repository work board and the org work board carry one sound module, the same text in each: what a
// run completed between two of its states (a step left for any step but a halt, an escalation or a cancellation; else its last stage
// done, a plan or architecture stage by its id, any other the generic clip), the Resolution clip on the route that re-plans first, a
// completion announced once across the boards of one machine (claimed in localStorage), nothing before the board settles, nothing while the
// sound is off or before the page's first click, and the switch put in the topbar, on until turned off. The clips' words (SOUND_SAY)
// are the transcripts of templates/sounds/sounds.json, every clip there, and plan/scripts/sounds.js copies them into a checkout's
// docs/plans/.live/sounds/ and nowhere a commit reads. The module runs here in a vm against a small stand-in for the page, so nothing
// needs a browser; hearing it is the user's browser check. Each group returns [title, cases], a case [name, ok, detail].
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), vm = require("vm");

const MOD_START = "/* ---------- Sound (GUIDANCE.md §6, \"Sound\"; plan/RULES.md §3, \"Sound\") ----------", MOD_END = "return {mount,announce,said,on}; })();";

module.exports = function casesSound(X) {
  const { sk, out } = X, targets = X.targets || [];
  const rd = f => fs.readFileSync(f, "utf8"), js = x => JSON.stringify(x);
  const tp = name => (targets.find(t => t.name === name) || {}).path || sk(name);
  const groups = [];
  const guard = (title, fn) => { const c = []; try { fn(c); } catch (e) { c.push(["the cases run to the end", false, String(e.stack).split(/\r?\n/).slice(0, 3).join(" ")]); } groups.push([title, c]); };
  const T = { "plan-board": rd(tp("templates/work/dashboard.html")), "work-board": rd(tp("templates/work/board.html")), "org-work-board": rd(tp("templates/work/org-board.html")) };
  const modOf = h => { const a = h.indexOf(MOD_START); if (a < 0) return null; const b = h.indexOf(MOD_END, a); return b < 0 ? null : h.slice(a, b + MOD_END.length); };

  /* a stand-in for the page: a shared localStorage (one machine's boards), a clock, timers run by hand, Web Audio and Audio counted */
  function page(o) {
    const timers = [], played = [], tones = [], listeners = {}, store = o.store, byId = new Map();
    const clock = o.clock;
    const el = (id, attrs) => { const e = { id, attrs: {}, className: "", innerHTML: "", listeners: {}, parentElement: null, classList: { set: new Set(), toggle(c, on) { if (on) this.set.add(c); else this.set.delete(c); }, contains(c) { return this.set.has(c); } },
      getAttribute(n) { return n in this.attrs ? this.attrs[n] : null; }, setAttribute(n, v) { this.attrs[n] = String(v); },
      addEventListener(t, f) { (this.listeners[t] = this.listeners[t] || []).push(f); }, querySelector(s) { return s === ".switch-track" && /switch-track/.test(this.innerHTML) ? {} : null; },
      insertBefore(n, ref) { n.parentElement = this; n.before = ref ? ref.id : null; byId.set(n.id, n); } };
      Object.assign(e.attrs, attrs || {}); return e; };
    const tools = el("tools"); (o.els || ["inspector-switch", "theme"]).forEach(id => { const e = el(id); e.parentElement = tools; byId.set(id, e); });
    class Ctx { constructor() { this.state = "running"; this.currentTime = 0; this.destination = {}; }
      resume() { this.state = "running"; return Promise.resolve(); }
      createOscillator() { const n = { type: "", frequency: { setValueAtTime(f) { n.f = f; } }, connect() {}, start() { tones.push(n.f); }, stop() {} }; return n; }
      createGain() { return { gain: { setValueAtTime() {}, exponentialRampToValueAtTime() {} }, connect() {} }; } }
    class Audio { constructor(src) { this.src = src; played.push(src); } play() { const me = this; timers.push({ at: clock.t + 1500, f: () => me.onended && me.onended() }); return Promise.resolve(); } }
    const ctx = {
      location: { href: o.href || "file:///C:/r/docs/plans/12-x/dashboard.html", protocol: "file:" },
      navigator: { userActivation: { hasBeenActive: !!o.active } },
      localStorage: { getItem: k => store.has(k) ? store.get(k) : null, setItem: (k, v) => store.set(k, String(v)) },
      document: { getElementById: id => byId.get(id) || null, createElement: () => el(null), addEventListener: (t, f) => { (listeners[t] = listeners[t] || []).push(f); } },
      window: { addEventListener() {}, AudioContext: Ctx }, Audio,
      setTimeout: (f, ms) => { timers.push({ at: clock.t + (ms || 0), f }); return timers.length; },
      Date: { now: () => clock.t }, Math: Object.assign(Object.create(Math), { random: () => o.random == null ? 0.5 : o.random }),
      Promise, JSON, Map, Set, Array, Object, String, Number, RegExp, console };
    ctx.window.Audio = Audio;
    vm.createContext(ctx);
    vm.runInContext(o.mod + "\nthis.SOUND=SOUND; this.SOUND_SAY=SOUND_SAY;", ctx);
    /* runs every timer due by the clock, the clock moved to each */
    const run = until => { for (;;) { timers.sort((a, b) => a.at - b.at); const t = timers[0]; if (!t || t.at > until) break; timers.shift(); clock.t = Math.max(clock.t, t.at); t.f(); } clock.t = Math.max(clock.t, until); };
    const gesture = () => { ctx.navigator.userActivation.hasBeenActive = true; (listeners.pointerdown || []).forEach(f => f({ type: "pointerdown" })); };
    return { S: ctx.SOUND, SAY: ctx.SOUND_SAY, played, tones, run, gesture, sw: () => byId.get("sound-switch"), store };
  }

  const mods = Object.fromEntries(Object.entries(T).map(([k, h]) => [k, modOf(h)]));
  const mod = mods["plan-board"];

  guard("the sound module, one text on every work board", c => {
    Object.entries(mods).forEach(([k, m]) => c.push([`the ${k} template carries the sound module`, !!m, m ? "" : "no module between its heading and its return line"]));
    c.push(["the three templates carry the same module, word for word", !!mod && mods["work-board"] === mod && mods["org-work-board"] === mod, "the module differs between the templates: one change goes to all three"]);
    const P = T["plan-board"], W = T["work-board"], O = T["org-work-board"];
    c.push(["the issue board's redraw takes what changed before it replaces its data, and announces it after", /const heard=soundSaid\(PLAN,data\);\s*LIVE\.json=j; PLAN=data;/.test(P) && /liveChip\(\); SOUND\.announce\(heard\);/.test(P), ""]);
    c.push(["an update older than the data shown completes nothing on the issue board (stampOf)", /function soundSaid\(A,B\)\{ const a=stampOf\(A\), b=stampOf\(B\); if\(!A\|\|!B\|\|\(a!=null&&b!=null&&b<a\)\) return \[\];/.test(P), ""]);
    c.push(["a tracking board reads each unit's run it mirrors (unit.live)", /SOUND\.said\(repo,u\.issue,was\.get\(u\.issue\),u\.live\)/.test(P), ""]);
    c.push(["the repository work board announces each run's step from its rows", /const heard=soundSaid\(B,data\);/.test(W) && /SOUND\.said\(repo,r\.issue,\{step:was\.get\(r\.issue\)\.step\},\{step:r\.step\}\)/.test(W), ""]);
    c.push(["the org work board announces a repository's update against the data it read before", /if\(prev&&isLive\(\)\) SOUND\.announce\(soundSaid\(prev\.data,got\)\);/.test(O), ""]);
    c.push(["each board puts the switch up only where it follows a live run", /if\(runLive\(\)&&LIVE_LOCAL\) SOUND\.mount\(\);/.test(P) && /if\(isLive\(\)\) SOUND\.mount\(\); \}/.test(W) && /if\(isLive\(\)\) SOUND\.mount\(\); \}/.test(O), ""]);
    Object.entries(T).forEach(([k, h]) => c.push([`the ${k} template fades the knob of a switch waiting for the first click`, /\.switch\.waiting \.switch-knob\{opacity:\.4\}/.test(h), ""]));
  });

  guard("the clips and their words", c => {
    const S = JSON.parse(rd(sk("templates/sounds/sounds.json"))), files = S.files || [], p = page({ mod, store: new Map(), clock: { t: 0 } });
    const SAY = JSON.parse(js(p.SAY)), want = Object.fromEntries(files.map(f => [f.file.replace(/\.mp3$/, ""), f.text]));
    c.push(["the board's words (SOUND_SAY) are the transcripts of sounds.json, clip for clip", js(Object.keys(SAY).sort()) === js(Object.keys(want).sort()) && Object.keys(want).every(k => SAY[k] === want[k]), js({ board: SAY, list: want })]);
    const missing = files.filter(f => !fs.existsSync(sk("templates/sounds/" + f.file)));
    c.push(["every clip sounds.json lists is in templates/sounds/", !missing.length, missing.map(f => f.file).join(", ")]);
    const extra = fs.readdirSync(sk("templates/sounds")).filter(n => /\.mp3$/i.test(n) && !files.some(f => f.file === n));
    c.push(["no clip in templates/sounds/ that sounds.json leaves out", !extra.length, extra.join(", ")]);
    c.push(["no clip for landed: the run's end, never a step it completes (merge's clip announces the landing)", !files.some(f => f.key === "landed") && !("step-landed" in SAY), ""]);
    c.push(["no chime or effect file among the clips: speech only, the boards make their chimes", files.every(f => ["step", "route", "stage", "stage-generic"].includes(f.kind)) && files.every(f => / complete\.$/.test(f.text)), ""]);
    const steps = (/const STEPS=\[([^\]]*)\]/.exec(mod) || [, ""])[1].match(/"([^"]+)"/g).map(s => s.slice(1, -1));
    c.push(["every step the board announces has its clip", steps.every(s => ("step-" + s) in SAY), steps.filter(s => !(("step-" + s) in SAY)).join(", ")]);
  });

  guard("what a run completed", c => {
    const p = page({ mod, store: new Map(), clock: { t: 0 } }), said = (a, b) => JSON.parse(js(p.S.said("Owner/Repo", 12, a, b)));
    const one = (name, a, b, want) => { const got = said(a, b); c.push([name, js(got) === js(want), js(got)]); };
    one("a step left for the next completed it", { step: "research" }, { step: "plan" }, [{ key: "owner/repo#12|step|research", kind: "step", clip: "step-research" }]);
    one("a Quality Review completed", { step: "qa" }, { step: "remediation" }, [{ key: "owner/repo#12|step|qa", kind: "step", clip: "step-qa" }]);
    one("a Correction completed", { step: "remediation", remediation: { route: "remediation" } }, { step: "qa" }, [{ key: "owner/repo#12|step|remediation", kind: "step", clip: "step-remediation" }]);
    one("a Resolution completed: the route that re-plans first has its own clip", { step: "remediation", remediation: { route: "re-plan-then-remediation" } }, { step: "qa" }, [{ key: "owner/repo#12|step|remediation", kind: "step", clip: "route-re-plan-then-remediation" }]);
    one("the merge completed as the run lands", { step: "merge" }, { step: "landed" }, [{ key: "owner/repo#12|step|merge", kind: "step", clip: "step-merge" }]);
    one("a halt completes nothing", { step: "implementation" }, { step: "halted" }, []);
    one("a resume from a halt completes nothing", { step: "halted" }, { step: "implementation" }, []);
    one("an escalation and a cancellation complete nothing", { step: "qa" }, { step: "cancelled" }, []);
    one("the same step completes nothing", { step: "plan" }, { step: "plan" }, []);
    one("a plan stage done is announced by its id", { step: "plan", plan: { stages: [{ id: "write", state: "current" }, { id: "check", state: "todo" }] } }, { step: "plan", plan: { stages: [{ id: "write", state: "done" }, { id: "check", state: "current" }] } }, [{ key: "owner/repo#12|stage|plan:write:1", kind: "stage", clip: "stage-write" }]);
    one("a stage's second round done is a completion of its own", { step: "plan", plan: { stages: [{ id: "check", state: "current", rounds: [{}] }] } }, { step: "plan", plan: { stages: [{ id: "check", state: "done", rounds: [{}] }] } }, [{ key: "owner/repo#12|stage|plan:check:2", kind: "stage", clip: "stage-check" }]);
    one("an architecture stage done is announced by its id", { step: "architecture", architecture: { stages: [{ id: "consequences", state: "current" }] } }, { step: "architecture", architecture: { stages: [{ id: "consequences", state: "done" }] } }, [{ key: "owner/repo#12|stage|arch:consequences:1", kind: "stage", clip: "stage-consequences" }]);
    one("an implementation stage done takes the generic clip, its name being free text", { step: "implementation", stages: [{ id: "S2", name: "Wire the seam", state: "current" }] }, { step: "implementation", stages: [{ id: "S2", name: "Wire the seam", state: "done" }] }, [{ key: "owner/repo#12|stage|impl:S2:1", kind: "stage", clip: "stage-generic" }]);
    one("a stage recorded late completed nothing now", { step: "implementation", stages: [{ id: "S1", state: "todo" }] }, { step: "implementation", stages: [{ id: "S1", state: "done", late: true }] }, []);
    one("a step completed outranks its stage completed in the same update: one announcement", { step: "plan", plan: { stages: [{ id: "report", state: "current" }] } }, { step: "branch", plan: { stages: [{ id: "report", state: "done" }] } }, [{ key: "owner/repo#12|step|plan", kind: "step", clip: "step-plan" }]);
    one("a stage with an id no clip names takes the generic clip", { step: "plan", plan: { stages: [{ id: "x", state: "current" }] } }, { step: "plan", plan: { stages: [{ id: "x", state: "done" }] } }, [{ key: "owner/repo#12|stage|plan:x:1", kind: "stage", clip: "stage-generic" }]);
    one("a run with no earlier state completes nothing", undefined, { step: "plan" }, []);
  });

  guard("announced once, and only when the browser lets it", c => {
    const clock = { t: 0 }, store = new Map(), a = page({ mod, store, clock, active: true }), b = page({ mod, store, clock, active: true, href: "file:///C:/r/docs/plans/.live/index.html" });
    const it = [{ key: "owner/repo#12|step|research", kind: "step", clip: "step-research" }];
    a.S.announce(it); b.S.announce(it); a.run(5000); b.run(5000);
    c.push(["nothing in the first seconds: what a board reads as it opens is the state it opened on", !a.played.length && !b.played.length && !a.tones.length, js([a.played, b.played])]);
    clock.t = 20000; a.S.announce(it); b.S.announce(it); a.run(30000); b.run(30000);
    c.push(["two boards open on one machine: the completion is spoken once", a.played.length + b.played.length === 1, js([a.played, b.played])]);
    const who = a.played.length ? a : b;
    c.push(["the board that speaks reads the clip from its checkout's docs/plans/.live/sounds/", who.played[0] === "file:///C:/r/docs/plans/.live/sounds/step-research.mp3", js(who.played)]);
    c.push(["a step's chime, two rising notes, comes from the board's own audio", who.tones.length === 3 && who.tones[0] < who.tones[1], js(who.tones)]);
    clock.t = 20000 + 3 * 60000 + 1000; a.S.announce(it); a.run(clock.t + 10000);
    c.push(["the same completion again after SOUND_ONCE_MS is spoken again", a.played.length + b.played.length === 2, js([a.played, b.played])]);
    const s2 = new Map(), c2 = { t: 0 }, idle = page({ mod, store: s2, clock: c2, active: false }), other = page({ mod, store: s2, clock: c2, active: true }); c2.t = 20000;
    const it2 = [{ key: "owner/repo#13|stage|impl:S1:1", kind: "stage", clip: "stage-generic" }];
    idle.S.announce(it2); idle.run(c2.t + 5000); other.S.announce(it2); other.run(c2.t + 5000);
    c.push(["a board the page has not been clicked on stays silent and claims nothing: another board speaks it", !idle.played.length && other.played.length === 1, js([idle.played, other.played])]);
    const s3 = new Map([["dashboards-sound", "off"]]), c3 = { t: 0 }, off = page({ mod, store: s3, clock: c3, active: true }); c3.t = 20000;
    off.S.announce(it); off.run(40000);
    c.push(["the sound off: nothing is played and nothing claimed", !off.played.length && !off.tones.length && !s3.has("dashboards-sound-said"), js(off.played)]);
    const s4 = new Map(), c4 = { t: 0 }, q = page({ mod, store: s4, clock: c4, active: true }); c4.t = 20000;
    q.S.announce([{ key: "o/r#1|step|qa", kind: "step", clip: "step-qa" }, { key: "o/r#2|step|plan", kind: "step", clip: "step-plan" }]); q.run(c4.t + 20000);
    c.push(["two runs' completions in one update are spoken one after the other", js(q.played.map(u => u.split("/").pop())) === js(["step-qa.mp3", "step-plan.mp3"]), js(q.played)]);
    const c5 = { t: 0 }, none = page({ mod, store: new Map(), clock: c5, active: true, href: "https://example.org/board.html" }); c5.t = 20000;
    none.S.announce(it); none.run(40000);
    c.push(["a board opened outside a checkout's docs/plans/ plays the chime alone", !none.played.length && none.tones.length === 3, js(none.played)]);
  });

  guard("the sound switch", c => {
    const store = new Map(), p = page({ mod, store, clock: { t: 0 }, active: false });
    p.S.mount(); const sw = p.sw();
    c.push(["the switch is put in the topbar left of the inspector switch", !!sw && sw.before === "inspector-switch" && sw.attrs.role === "switch" && /switch-word">sound</.test(sw.innerHTML), sw ? js({ before: sw.before, role: sw.attrs.role }) : "no switch"]);
    c.push(["it starts on", sw && sw.attrs["aria-checked"] === "true", sw && sw.attrs["aria-checked"]]);
    c.push(["on, before the page's first click, it is drawn waiting and says why", sw && sw.classList.contains("waiting") && /first click/.test(sw.title), sw && sw.title]);
    p.gesture(); p.run(10);
    c.push(["after the first click it no longer waits", sw && !sw.classList.contains("waiting"), sw && sw.title]);
    (sw.listeners.click || []).forEach(f => f());
    c.push(["a click turns it off and remembers it for every board (dashboards-sound)", sw.attrs["aria-checked"] === "false" && store.get("dashboards-sound") === "off", js([...store])]);
    (sw.listeners.click || []).forEach(f => f());
    c.push(["a click turns it on again, with a short chime to say so", sw.attrs["aria-checked"] === "true" && store.get("dashboards-sound") === "on" && p.tones.length === 1, js(p.tones)]);
    const q = page({ mod, store: new Map(), clock: { t: 0 }, els: ["theme"] }); q.S.mount();
    c.push(["on a board with no inspector switch it stands left of the theme switch", q.sw() && q.sw().before === "theme", q.sw() ? q.sw().before : "no switch"]);
  });

  guard("the clips copied into a checkout's live view", c => {
    const S = require(sk("plan/scripts/sounds.js")), root = fs.mkdtempSync(path.join(os.tmpdir(), "dashboards-sound-"));
    try {
      fs.mkdirSync(path.join(root, "docs", "plans"), { recursive: true });
      const n = S.clips().length, r1 = S.ensure(root), dir = path.join(root, "docs", "plans", ".live", "sounds");
      c.push(["every clip is copied into docs/plans/.live/sounds/", r1.wrote && r1.wrote.length === n && fs.readdirSync(dir).filter(f => /\.mp3$/.test(f)).length === n, js(r1)]);
      const r2 = S.ensure(root);
      c.push(["run again, nothing is written", r2.wrote && !r2.wrote.length && !r2.removed.length, js(r2)]);
      fs.writeFileSync(path.join(dir, "step-landed.mp3"), "x"); fs.writeFileSync(path.join(dir, "step-plan.mp3"), "x");
      const r3 = S.ensure(root);
      c.push(["a clip the list no longer names is removed, one that differs is written again", js(r3.removed) === js(["step-landed.mp3"]) && js(r3.wrote) === js(["step-plan.mp3"]), js(r3)]);
      const bare = fs.mkdtempSync(path.join(os.tmpdir(), "dashboards-sound-"));
      c.push(["a tree with no docs/plans/ gets nothing", !!S.ensure(bare).skipped && !fs.existsSync(path.join(bare, "docs")), ""]); fs.rmSync(bare, { recursive: true, force: true });
      const bjs = rd(sk("plan/scripts/board.js")), ojs = rd(sk("plan/scripts/org-board.js"));
      c.push(["board.js --live copies them into every tree it writes the live markers in", /try \{ require\("\.\/sounds\.js"\)\.ensure\(t\); \}/.test(bjs), ""]);
      c.push(["org-board.js copies them into its checkout with the live view", /try \{ require\("\.\/sounds\.js"\)\.ensure\(root\); \}/.test(ojs), ""]);
    } finally { fs.rmSync(root, { recursive: true, force: true }); }
  });

  guard("the probe", c => {
    const F = require(sk("system/scripts/features.js")), f = F.FEATURES.find(x => x.id === "board-sound");
    c.push(["the probe is there, dated 68, for the work boards, and says why the state boards do not fit", !!f && f.since === 68 && js(f.types) === js(["plan-board", "work-board", "org-work-board"]) && ["system", "supersystem"].every(k => f.notFor && f.notFor[k]), f ? js({ since: f.since, types: f.types }) : "missing"]);
    Object.entries(T).forEach(([k, h]) => { c.push([`it passes the ${k} template`, f && f.test(h, k) === true, f ? String(f.test(h, k)) : ""]); c.push([`it fails the ${k} template with the module taken out`, f && f.test(h.replace(MOD_START, "/* removed */").replace("const SOUND=(()=>{", "const NOSOUND=(()=>{"), k) !== true, ""]); });
  });
  return groups;
};

if (require.main === module) {
  const skill = path.resolve(__dirname, ".."), sk = p => path.join(skill, p);
  const oi = process.argv.indexOf("--out"), out = oi > 0 ? path.resolve(process.argv[oi + 1]) : fs.mkdtempSync(path.join(os.tmpdir(), "dashboards-verify-sound-"));
  let fails = 0;
  module.exports({ sk, out, targets: [] }).forEach(([title, cases]) => { console.log(title); cases.forEach(([name, ok, detail]) => { if (!ok) fails++; console.log(`  ${ok ? "ok  " : "FAIL"} ${name}${!ok && detail ? ` — ${detail}` : ""}`); }); });
  console.log(fails ? `${fails} failed` : "all passed"); process.exit(fails ? 1 : 0);
}
