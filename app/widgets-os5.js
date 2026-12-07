// COMP 4736 Part 9 widgets (deadlocks), all on the shared playback bar (app/playback.js):
//   rag-play        resource-allocation graphs: requests and releases (Fig. 6-4), and the slide 31 cycle search
//   safety-play     the matrix algorithm: deadlock detection (slide 45) and the banker's safety check (slides 79-87)
//   trajectory-play two-process resource trajectories with forbidden and unsafe regions (slides 66-71)
//   ssf-play        shortest seek first disk-arm order (slides 105-106)
// Facts and wording come from courses/comp4736-p9/_SOURCE-NOTES.md. Each widget builds a list of frames
// (a pure function of its data), and onFrame draws frame ceil(pos).
import { el } from "./dom.js";
import { createPlayback } from "./playback.js";

const SVG_NS = "http://www.w3.org/2000/svg";
export function svgEl(tag, attrs = {}, text) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  if (text != null) e.textContent = text;
  return e;
}
export const sty = (e, css) => { e.style.cssText = css; return e; };
const setText = (node, t) => { if (node.textContent !== t) node.textContent = t; };
const vec = (v) => `(${v.join(", ")})`;
function shuffled(opts, seed) {
  const a = opts.slice();
  let x = seed * 9301 + 49297;
  for (let i = a.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// ---------- shared stepper ----------
// build(data) returns frames: frames[0] = { state, text } (before anything happens), frames[i] = { state, text, ask? }.
// ask = [question, right, [wrong, why], ...] is put while frame i - 1 is on screen; play holds until it is answered.
// cfg.preset picks a preset; cfg.data supplies the page's own example (then the preset menu is hidden).
export function stepPlay(box, cfg, { title, presets, fallback, build, draw }) {
  const all = cfg.data ? { [cfg.data.name || "this example"]: cfg.data } : presets;
  let name = cfg.data ? Object.keys(all)[0] : presets[cfg.preset] ? cfg.preset : fallback;
  let frames = build(all[name]), pb = null;
  box.append(el("h4", null, cfg.title || title));
  if (!cfg.data && Object.keys(presets).length > 1) {
    const sel = document.createElement("select");
    for (const k of Object.keys(presets)) { const o = el("option", null, k); o.value = k; if (k === name) o.selected = true; sel.append(o); }
    sty(sel, "max-width:100%");
    const prow = el("div", "unit-row");
    prow.append(el("label", null, "example"), sel);
    box.append(prow);
    sel.addEventListener("change", () => { name = sel.value; restart(); });
  }
  const pcheck = el("label", "playback-check");
  const cb = document.createElement("input");
  cb.type = "checkbox"; cb.checked = !!cfg.predict;
  pcheck.append(cb, " Predict each key step before it runs");
  const stage = sty(el("div"), "margin:8px 0");
  const caption = el("p", "playback-caption");
  caption.setAttribute("aria-live", "polite");
  const ask = el("div", "viz-btn-row playback-ask");
  ask.hidden = true;
  box.append(pcheck, stage, caption, ask);

  const P = { answered: new Set(), first: 0, asked: 0, wrong: null, missed: false };
  const asks = () => frames.map((f, i) => (f.ask ? i : -1)).filter((i) => i > 0);
  const nextAsk = () => (cb.checked ? asks().find((i) => !P.answered.has(i)) : undefined);
  const limit = () => { const k = nextAsk(); return k == null ? frames.length - 1 : k - 1; };

  function frame(pos) {
    const N = frames.length - 1, k = nextAsk();
    const asking = k != null && Math.abs(pos - (k - 1)) < 1e-6;
    const f = asking ? k - 1 : Math.max(0, Math.min(N, Math.ceil(pos - 1e-9)));
    stage.innerHTML = "";
    draw(stage, frames[f].state, { asking, data: all[name] });
    let text;
    if (asking) text = `Step ${k} of ${N}. ${frames[k].ask[0]}`;
    else if (f === 0) text = `${frames[0].text} Press Play, or step forward one at a time.`;
    else text = frames[f].text + (f === N && P.asked ? ` ${P.first} of ${P.asked} right on the first try.` : "");
    setText(caption, text);
    renderAsk(asking ? k : null);
  }
  let askKey = "";
  function renderAsk(k) {
    const key = k == null ? "" : `${name}|${k}|${P.wrong}`;
    if (key === askKey) return;
    askKey = key; ask.innerHTML = ""; ask.hidden = k == null;
    if (k == null) return;
    const a = frames[k].ask;
    const opts = shuffled([{ label: a[1], ok: true }, ...a.slice(2).map(([label, why]) => ({ label, why }))], k + 1);
    for (const o of opts) {
      const b = el("button", "viz-btn" + (o.label === P.wrong ? " playback-wrong" : ""), o.label);
      b.type = "button";
      b.addEventListener("click", () => {
        if (!P.missed && P.wrong == null) P.asked++;
        if (!o.ok) { P.missed = true; P.wrong = o.label; frame(pb.pos()); return; }
        if (!P.missed) P.first++;
        P.missed = false; P.wrong = null; P.answered.add(k);
        pb.next();
      });
      ask.append(b);
    }
    const w = opts.find((o) => o.label === P.wrong);
    if (w) ask.append(el("span", "playback-feedback", `Not ${w.label}. ${w.why}`));
  }
  function restart() {
    frames = build(all[name]);
    P.answered.clear(); P.first = 0; P.asked = 0; P.wrong = null; P.missed = false; askKey = "";
    pb.reset(frames.length - 1);
  }
  pb = createPlayback({ count: frames.length - 1, unit: "step", onFrame: frame, stepMs: () => cfg.stepMs || 1500, limit,
    onBlocked: () => { ask.classList.remove("playback-nudge"); void ask.offsetWidth; ask.classList.add("playback-nudge"); } });
  box.append(pb.el);
  cb.addEventListener("change", () => { const p = pb.pos(); P.answered.clear(); for (const i of asks()) if (i - 1 < p - 1e-9) P.answered.add(i); pb.set(p); });
}

// ---------- rag-play ----------
// nodes: { A: ["p", col, row], R: ["r", col, row, units?] }. Edge "R>A" = resource held by process (solid);
// "A>S" = process waiting for resource (dashed). "R>A*2" carries a count. bend: { "C>R": px } curves an edge.
// mode "events": steps [{ add: [...], del: [...], text, ask }]. mode "dfs": arcs (in the order tried) and starts;
// the frames follow slide 31's five steps.
export const RAG_PRESETS = {
  "slide 23: round robin, deadlock": {
    intro: "Slide 23 (Fig. 6-4 d-j): A, B and C each request two of R, S, T, and the scheduler runs them in turn.",
    nodes: { A: ["p", 0, 0], B: ["p", 1, 0], C: ["p", 2, 0], R: ["r", 0, 1], S: ["r", 1, 1], T: ["r", 2, 1] },
    bend: { "C>R": -60 },
    steps: [
      { add: ["R>A"], text: "(e) A requests R. R is free, so A gets it: an arc from R to A means A holds R." },
      { add: ["S>B"], text: "(f) B requests S and gets it." },
      { add: ["T>C"], text: "(g) C requests T and gets it." },
      { add: ["A>S"], text: "(h) A requests S. B holds S, so A blocks: an arc from A to S means A is waiting for S.",
        ask: ["A requests S, which B holds. What happens?", "A blocks, waiting for S", ["A gets S", "S is held by B and resources are not shared."], ["Deadlock", "Not yet: B and C can still run."]] },
      { add: ["B>T"], text: "(i) B requests T, held by C. B blocks." },
      { add: ["C>R"], text: "(j) C requests R, held by A. C blocks. Every process waits for a resource held by the next one: A → S → B → T → C → R → A.",
        ask: ["C requests R, which A holds. A and B are already blocked. What is the state now?", "Deadlock: the graph has a cycle", ["C waits a while, then gets R", "A will never release R: it is blocked waiting for S."], ["Only C is blocked", "A and B were already blocked, and now nobody can run."]] },
    ],
  },
  "slide 24: B suspended, no deadlock": {
    intro: "Slide 24 (Fig. 6-4 k-q): the same requests, but the OS does not run B yet.",
    nodes: { A: ["p", 0, 0], B: ["p", 1, 0], C: ["p", 2, 0], R: ["r", 0, 1], S: ["r", 1, 1], T: ["r", 2, 1] },
    bend: { "C>R": -60, "R>C": 60 },
    steps: [
      { add: ["R>A"], text: "(l) A requests R and gets it." },
      { add: ["T>C"], text: "(m) C requests T and gets it." },
      { add: ["S>A"], text: "(n) A requests S. B has not run, so S is free: A gets it and now holds R and S.",
        ask: ["A requests S. B has not run yet. Does A get S?", "Yes", ["No, B holds S", "B was suspended before it requested anything."]] },
      { add: ["C>R"], text: "(o) C requests R, held by A. C blocks, but A is not waiting for anything, so there is no cycle." },
      { del: ["R>A", "C>R"], add: ["R>C"], text: "(p) A releases R, and the waiting C gets it. C holds R and T.",
        ask: ["A releases R while C is waiting for it. What happens?", "C gets R and can run", ["R stays free", "C is blocked on R, so the release wakes C and R is granted to it."]] },
      { del: ["S>A"], text: "(q) A releases S and is done. C can finish, then B can run with nothing in its way. No deadlock." },
    ],
  },
  "slides 29-30: is it deadlocked?": {
    intro: "Slide 29: seven processes, one resource of each type. The graph is built one process at a time.",
    nodes: { R: ["r", 0, 0], A: ["p", 1, 0], B: ["p", 3, 0], C: ["p", 0, 1], S: ["r", 1, 1], D: ["p", 2, 1], T: ["r", 3, 1], E: ["p", 4, 1], F: ["p", 1, 2], U: ["r", 2, 2], V: ["r", 4, 2], W: ["r", 1, 3], G: ["p", 2, 3] },
    bend: { "V>G": 40 },
    steps: [
      { add: ["R>A", "A>S"], text: "1. Process A holds R and wants S." },
      { add: ["B>T"], text: "2. Process B holds nothing but wants T." },
      { add: ["C>S"], text: "3. Process C holds nothing but wants S." },
      { add: ["U>D", "D>S", "D>T"], text: "4. Process D holds U and wants S and T." },
      { add: ["T>E", "E>V"], text: "5. Process E holds T and wants V." },
      { add: ["W>F", "F>S"], text: "6. Process F holds W and wants S." },
      { add: ["V>G", "G>U"], text: "7. Process G holds V and wants U. The arcs D → T → E → V → G → U → D form a cycle (slide 30 b).",
        ask: ["G holds V and wants U. Which processes are deadlocked?", "D, E and G", ["All seven", "S is free (nothing holds it), so A, C or F can get it and finish; B waits on T but is not in the cycle."], ["None", "D → T → E → V → G → U → D is a cycle, and each resource has one unit."]] },
    ],
  },
  "slides 31-41: the detection algorithm": {
    intro: "Slide 31's algorithm on the slide 30 graph: from each start node, follow unmarked arcs and keep the path in L; a node appearing twice in L is a cycle.",
    mode: "dfs",
    nodes: { R: ["r", 0, 0], A: ["p", 1, 0], B: ["p", 3, 0], C: ["p", 0, 1], S: ["r", 1, 1], D: ["p", 2, 1], T: ["r", 3, 1], E: ["p", 4, 1], F: ["p", 1, 2], U: ["r", 2, 2], V: ["r", 4, 2], W: ["r", 1, 3], G: ["p", 2, 3] },
    bend: { "V>G": 40 },
    arcs: ["R>A", "A>S", "C>S", "F>S", "W>F", "D>S", "D>T", "B>T", "U>D", "T>E", "E>V", "V>G", "G>U"],
    starts: ["R", "A", "B", "C", "D", "E", "F", "G", "S", "T", "U", "V", "W"],
  },
};

function findCycle(nodes, edges) {
  const out = {};
  for (const k of edges.keys()) { const [a, b] = k.split(">"); (out[a] ||= []).push(b); }
  const color = {}, stack = [];
  let found = null;
  const dfs = (u) => {
    color[u] = 1; stack.push(u);
    for (const v of out[u] || []) {
      if (found) return;
      if (color[v] === 1) { found = stack.slice(stack.indexOf(v)); return; }
      if (!color[v]) dfs(v);
    }
    stack.pop(); color[u] = 2;
  };
  for (const n of Object.keys(nodes)) if (!color[n] && !found) dfs(n);
  return found;
}

export function buildRag(pr) {
  const parse = (s) => { const [k, c] = s.split("*"); return [k, +(c || 1)]; };
  const single = Object.values(pr.nodes).every((n) => n[0] === "p" || !(n[3] > 1));
  const frames = [];
  const snap = (edges, extra = {}) => {
    const cycle = single && extra.L == null ? findCycle(pr.nodes, edges) : null;
    return { edges: new Map(edges), cycle, ...extra };
  };
  if (pr.mode !== "dfs") {
    const edges = new Map();
    frames.push({ state: snap(edges), text: pr.intro });
    for (const s of pr.steps) {
      for (const d of s.del || []) edges.delete(parse(d)[0]);
      for (const a of s.add || []) { const [k, c] = parse(a); edges.set(k, c); }
      frames.push({ state: snap(edges), text: s.text, ask: s.ask });
    }
    return frames;
  }
  // slide 31, for each start node N
  const edges = new Map(pr.arcs.map((a) => [a, 1]));
  const outs = (n) => pr.arcs.filter((a) => a.startsWith(n + ">"));
  const show = (L, cur, marked, extra = {}) => snap(edges, { L: L.slice(), cur, marked: new Set(marked), ...extra });
  const Ls = (L) => `L = [${L.join(", ")}]`;
  frames.push({ state: show([], null, []), text: pr.intro });
  for (const N of pr.starts) {
    const L = [], marked = new Set();
    let cur = N, push = true;
    frames.push({ state: show(L, N, marked), text: `Start at ${N}. Step 1: L is empty and every arc is unmarked.` });
    for (let guard = 0; guard < 200; guard++) {
      if (push) {
        L.push(cur);
        if (L.indexOf(cur) !== L.length - 1) {
          const cyc = L.slice(L.indexOf(cur));
          frames.push({ state: show(L, cur, marked, { found: cyc }), text: `→ ${cur}: ${Ls(L)}. ${cur} now appears twice, so the graph contains a cycle: ${cyc.join(" → ")}. The algorithm terminates.`,
            ask: [`The path reaches ${cur}, and L is now [${L.join(", ")}]. What does step 2 conclude?`, "There is a cycle", ["Keep going", `${cur} is already in L, and step 2 stops as soon as a node appears twice.`], ["Dead end: back up", "A dead end is a node with no unmarked outgoing arcs. This is a repeat."]] });
          return frames;
        }
        frames.push({ state: show(L, cur, marked), text: `→ ${cur}: ${Ls(L)}.` });
      }
      const next = outs(cur).find((a) => !marked.has(a));
      if (next) { marked.add(next); cur = next.split(">")[1]; push = true; continue; }
      if (L.length === 1) {
        frames.push({ state: show(L, cur, marked), text: `${cur} is the start node and has no unmarked arcs left: no cycle starts from ${N}. Next start node.` });
        break;
      }
      const dead = L.pop(), back = L[L.length - 1];
      frames.push({ state: show(L, back, marked), text: `${dead} has no unmarked outgoing arcs: a dead end. Remove it from L and go back to ${back}. ${Ls(L)}.`,
        ask: [`${dead} has no unmarked outgoing arcs. What does step 5 do?`, `Remove ${dead}, go back to ${back}`, ["Report that there is no cycle", `${dead} is not the start node, so it is only a dead end.`], [`Stay at ${dead}`, "With no arcs to follow, the search must back up."]] });
      cur = back; push = false;
    }
  }
  frames.push({ state: show([], null, new Set()), text: "Every start node was tried and no node ever appeared twice: the graph has no cycle." });
  return frames;
}

function drawRag(stage, st, { data: pr }) {
  const gx = 70, gy = 62, m = 30;
  const cols = Math.max(...Object.values(pr.nodes).map((n) => n[1])) + 1, rows = Math.max(...Object.values(pr.nodes).map((n) => n[2])) + 1;
  const W = m * 2 + (cols - 1) * gx, H = m * 2 + (rows - 1) * gy + 10;
  const pos = (k) => [m + pr.nodes[k][1] * gx, m + pr.nodes[k][2] * gy];
  const svg = sty(svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "curve-svg net-svg", role: "img", "aria-label": "Resource-allocation graph" }), `max-width:${Math.min(460, W * 1.25)}px;display:block`);
  const defs = svgEl("defs");
  for (const [id, col] of [["ah", "var(--ink-2)"], ["ahr", "var(--red)"], ["ahg", "var(--green)"]]) {
    const mk = svgEl("marker", { id: `rag-${id}`, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" });
    mk.append(svgEl("path", { d: "M0,0 L10,5 L0,10 z", fill: col }));
    defs.append(mk);
  }
  svg.append(defs);
  const cyc = st.found || st.cycle;
  const inCycle = (a, b) => cyc && cyc.some((x, i) => x === a && cyc[(i + 1) % cyc.length] === b);
  for (const [k, count] of st.edges) {
    const [a, b] = k.split(">");
    const [x1, y1] = pos(a), [x2, y2] = pos(b);
    const holds = pr.nodes[a][0] === "r";
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1, ux = dx / len, uy = dy / len;
    const bend = (pr.bend || {})[k] || 0;
    const mx = (x1 + x2) / 2 - uy * bend, my = (y1 + y2) / 2 + ux * bend;
    // shorten both ends toward the control point
    const sh = (px, py, qx, qy) => { const l = Math.hypot(qx - px, qy - py) || 1; return [px + ((qx - px) / l) * 18, py + ((qy - py) / l) * 18]; };
    const [sx, sy] = sh(x1, y1, mx, my), [ex, ey] = sh(x2, y2, mx, my);
    const marked = st.marked && st.marked.has(k);
    const red = inCycle(a, b), col = red ? "var(--red)" : marked ? "var(--green)" : "var(--ink-2)";
    svg.append(svgEl("path", { d: `M${sx},${sy} Q${mx},${my} ${ex},${ey}`, fill: "none", stroke: col, "stroke-width": red || marked ? 2.2 : 1.5,
      "stroke-dasharray": holds || st.L ? "" : "5 3", "marker-end": `url(#rag-${red ? "ahr" : marked ? "ahg" : "ah"})` }));
    if (count > 1) svg.append(svgEl("text", { x: mx + 6, y: my - 4, "font-size": 10, fill: "var(--ink-dim)" }, String(count)));
  }
  for (const k of Object.keys(pr.nodes)) {
    const [kind, , , units] = pr.nodes[k], [x, y] = pos(k);
    const hot = st.cur === k, inL = st.L && st.L.includes(k);
    const fill = hot ? "var(--hl-soft)" : cyc && cyc.includes(k) ? "var(--red-soft, var(--hl-soft))" : inL ? "var(--green-soft)" : "var(--paper)";
    const stroke = cyc && cyc.includes(k) ? "var(--red)" : "var(--ink-2)";
    if (kind === "p") svg.append(svgEl("circle", { cx: x, cy: y, r: 15, fill, stroke, "stroke-width": 1.5 }));
    else svg.append(svgEl("rect", { x: x - 14, y: y - 14, width: 28, height: 28, fill, stroke, "stroke-width": 1.5 }));
    if (units > 1) for (let u = 0; u < units; u++) svg.append(svgEl("circle", { cx: x - 8 + (u % 3) * 8, cy: y + 8, r: 2, fill: "var(--ink-2)" }));
    svg.append(svgEl("text", { x, y: y + (units > 1 ? 1 : 4), "text-anchor": "middle", "font-size": 12, "font-weight": 600, fill: "var(--ink)" }, k));
  }
  stage.append(svg);
  const key = sty(el("div"), "font-size:12px;color:var(--ink-dim);margin-top:4px");
  if (st.L) {
    const line = sty(el("div"), "font-family:var(--mono);font-size:13px;color:var(--ink)");
    line.append("L = [");
    st.L.forEach((n, i) => {
      if (i) line.append(", ");
      line.append(sty(el("span", null, n), st.found && n === st.found[0] ? "color:var(--red);font-weight:700" : st.found && st.found.includes(n) ? "color:var(--green);font-weight:700" : ""));
    });
    line.append("]");
    stage.append(line);
    key.textContent = "Green arcs are marked (already followed from this start node).";
  } else {
    const procs = Object.keys(pr.nodes).filter((k) => pr.nodes[k][0] === "p");
    const hold = (p) => [...st.edges.keys()].filter((k) => k.endsWith(">" + p)).map((k) => k.split(">")[0]);
    const want = (p) => [...st.edges.keys()].filter((k) => k.startsWith(p + ">")).map((k) => k.split(">")[1]);
    const tbl = sty(el("div"), "display:grid;grid-template-columns:auto auto auto;gap:1px 14px;font-size:12px;margin-top:4px");
    tbl.append(sty(el("span", null, ""), ""), sty(el("span", null, "holds"), "color:var(--ink-dim)"), sty(el("span", null, "waits for"), "color:var(--ink-dim)"));
    for (const p of procs) tbl.append(sty(el("span", null, p), "font-weight:600"), el("span", null, hold(p).join(", ") || "–"), sty(el("span", null, want(p).join(", ") || "–"), want(p).length ? "color:var(--red)" : ""));
    stage.append(tbl);
    key.textContent = "Square = resource, circle = process. Solid arc resource → process: held. Dashed arc process → resource: waiting.";
    if (st.cycle) stage.append(sty(el("div", null, `Cycle: ${[...st.cycle, st.cycle[0]].join(" → ")}. With one unit of each resource, that is a deadlock.`), "color:var(--red);font-weight:600;font-size:13px;margin-top:4px"));
  }
  stage.append(key);
}
function ragPlay(box, cfg) {
  stepPlay(box, cfg, { title: "Build the resource-allocation graph", presets: RAG_PRESETS, fallback: "slide 23: round robin, deadlock", build: buildRag, draw: drawRag });
}

// ---------- safety-play ----------
// data: { mode: "detect" | "banker", procs, res, E?, A?, C, R } (R = current requests for detect, remaining needs for banker),
// or the single-resource form { mode: "banker", procs, total, has, max }. A missing A is E minus the column sums of C.
export const SAFETY_PRESETS = {
  "slides 46-59: no deadlock": { mode: "detect", source: "Slides 46-47 (Fig. 6-7)", procs: ["P1", "P2", "P3"], res: ["Tape", "Plot", "Scan", "Blu"], E: [4, 2, 3, 1], A: [2, 1, 0, 0],
    C: [[0, 0, 1, 0], [2, 0, 0, 1], [0, 1, 2, 0]], R: [[2, 0, 0, 1], [1, 0, 1, 0], [2, 1, 0, 0]] },
  "slide 60: P3 also wants a Blu-ray": { mode: "detect", source: "Slide 60: the same system, but P3 also wants a Blu-ray", procs: ["P1", "P2", "P3"], res: ["Tape", "Plot", "Scan", "Blu"], E: [4, 2, 3, 1], A: [2, 1, 0, 0],
    C: [[0, 0, 1, 0], [2, 0, 0, 1], [0, 1, 2, 0]], R: [[2, 0, 0, 1], [1, 0, 1, 0], [2, 1, 0, 1]] },
  "slides 73-75: state (a) is safe": { mode: "banker", source: "Slides 73-75 (Fig. 6-9 a): 10 units in total", procs: ["A", "B", "C"], total: 10, has: [3, 2, 2], max: [9, 4, 7] },
  "slides 76-78: A got one more, unsafe": { mode: "banker", source: "Slides 76-78 (Fig. 6-10 b): A requested and got one more unit", procs: ["A", "B", "C"], total: 10, has: [4, 2, 2], max: [9, 4, 7] },
  "slides 80-82: banker's (b), safe": { mode: "banker", source: "Slides 80-82 (Fig. 6-11 b): 10 units in total", procs: ["A", "B", "C", "D"], total: 10, has: [1, 1, 2, 4], max: [6, 5, 4, 7] },
  "slide 83: banker's (c), unsafe": { mode: "banker", source: "Slide 83 (Fig. 6-11 c): B got one more unit", procs: ["A", "B", "C", "D"], total: 10, has: [1, 2, 2, 4], max: [6, 5, 4, 7] },
  "slides 85-87: banker's, four resources": { mode: "banker", source: "Slides 85-87 (Fig. 6-12)", procs: ["A", "B", "C", "D", "E"], res: ["Tape", "Plot", "Print", "CD"], E: [6, 3, 4, 2],
    C: [[3, 0, 1, 1], [0, 1, 0, 0], [1, 1, 1, 0], [1, 1, 0, 1], [0, 0, 0, 0]], R: [[1, 1, 0, 0], [0, 1, 1, 2], [3, 1, 0, 0], [0, 0, 1, 0], [2, 1, 1, 0]] },
};

export function buildSafety(d) {
  const single = d.has != null;
  const C0 = single ? d.has.map((h) => [h]) : d.C;
  const R0 = single ? d.max.map((mx, i) => [mx - d.has[i]]) : d.R;
  const res = single ? ["units"] : d.res;
  const m = res.length, n = d.procs.length;
  const colsum = (j) => C0.reduce((s, row) => s + row[j], 0);
  const E = single ? [d.total] : d.E || res.map((_, j) => (d.A[j] + colsum(j)));
  const computedA = !d.A;
  const A0 = d.A ? d.A.slice() : E.map((e, j) => e - colsum(j));
  const banker = d.mode === "banker";
  const want = banker ? "still needs" : "wants";
  const frames = [];
  let A = A0.slice(), C = C0.map((r) => r.slice()), done = new Array(n).fill(false), order = [];
  const S = (extra = {}) => ({ E, A: A.slice(), C: C.map((r) => r.slice()), R: R0, done: done.slice(), order: order.slice(), res, single, max: d.max, procs: d.procs, banker, ...extra });
  const p = (i) => d.procs[i];
  const v = (row) => (single ? String(row[0]) : vec(row));
  frames.push({ state: S(), text: `${d.source || "This example"}.${banker ? " Each row shows what the process has and what it still needs to reach its maximum." : " Each row of R is what that process is waiting for."}` });
  if (computedA) {
    const parts = res.map((_, j) => `${E[j]} − ${colsum(j)}`).join(", ");
    frames.push({ state: S({ hiA: true }), text: single ? `Free = total − everything held = ${d.total} − (${d.has.join(" + ")}) = ${A[0]}.` : `Available = E − column sums of C = (${parts}) = ${vec(A)}.` });
  }
  for (let round = 0; round <= n; round++) {
    let ran = false;
    for (let i = 0; i < n; i++) {
      if (done[i]) continue;
      const bad = R0[i].map((x, j) => (x > A[j] ? j : -1)).filter((j) => j >= 0);
      const fits = bad.length === 0;
      const why = fits ? (single ? `${R0[i][0]} ≤ ${A[0]}` : R0[i].map((x, j) => `${x} ≤ ${A[j]}`).join(", "))
        : bad.map((j) => (single ? `needs ${R0[i][j]}, only ${A[j]} free` : `${res[j]}: ${want} ${R0[i][j]}, only ${A[j]} free`)).join("; ");
      frames.push({ state: S({ check: i, bad }), text: fits ? `${p(i)} ${want} ${v(R0[i])} and ${v(A)} ${single ? "is" : "are"} free: ${why}. ${p(i)} can run to completion.` : `${p(i)} ${want} ${v(R0[i])} but only ${v(A)} ${single ? "is" : "are"} free${single ? "" : ` (${why})`}. ${p(i)} must wait.`,
        ask: [`${p(i)} ${want} ${v(R0[i])}. ${single ? "Free" : "Available"} is ${v(A)}. Can ${p(i)} be satisfied now?`, fits ? "Yes" : "No", fits ? ["No", `Every entry fits: ${why}.`] : ["Yes", `${why}.`]] });
      if (fits) {
        const before = A.slice();
        A = A.map((a, j) => a + C[i][j]);
        const held = C[i].slice();
        C[i] = C[i].map(() => 0); done[i] = true; order.push(p(i));
        frames.push({ state: S({ released: i }), text: single ? `${p(i)} is given the ${R0[i][0]} it still needs (free ${before[0]} − ${R0[i][0]} = ${before[0] - R0[i][0]}), runs to its maximum of ${held[0] + R0[i][0]}, finishes and returns all ${held[0] + R0[i][0]}: free = ${before[0] - R0[i][0]} + ${held[0] + R0[i][0]} = ${A[0]}.`
          : `${p(i)} finishes and returns what it holds: ${single ? "" : "Available = "}${vec(held)} + ${vec(before)} = ${vec(A)}.` });
        ran = true;
        break;
      }
    }
    if (done.every(Boolean)) {
      frames.push({ state: S({ verdict: true }), text: banker ? `Safe. Every process can finish, in the order ${order.join(", ")}.` : `No deadlock. Every process was marked, in the order ${order.join(", ")}.`,
        ask: [banker ? "Every process has been checked off. Is the state safe?" : "Every process has been marked. Is there a deadlock?", banker ? "Safe" : "No deadlock", banker ? ["Unsafe", "There is an order in which every process finishes."] : ["Deadlock", "A process is deadlocked only if it stays unmarked."]] });
      return frames;
    }
    if (!ran) {
      const left = d.procs.filter((_, i) => !done[i]);
      frames.push({ state: S({ verdict: false }), text: banker ? `Unsafe. No remaining process (${left.join(", ")}) can be sure of getting what it may still need, so no order is guaranteed to finish.${order.length ? ` (${order.join(", ")} could finish first.)` : ""}`
        : `No unmarked process fits: ${left.join(", ")} ${left.length > 1 ? "are" : "is"} deadlocked.`,
        ask: [banker ? `None of ${left.join(", ")} fits. Is the state safe?` : `None of ${left.join(", ")} fits. What does the algorithm conclude?`, banker ? "Unsafe" : `${left.join(", ")} deadlocked`, banker ? ["Safe", "No process can be guaranteed to finish, so no safe order exists."] : ["No deadlock", "The unmarked processes can never get what they wait for."]] });
      return frames;
    }
  }
  return frames;
}

function drawSafety(stage, st) {
  const cell = "padding:2px 8px;text-align:center;border:1px solid var(--rule);font-family:var(--mono);font-size:12px";
  const head = "padding:2px 8px;text-align:center;font-size:11px;color:var(--ink-dim);font-weight:400";
  const vecRow = (label, vals, hot) => {
    const t = sty(el("table"), "border-collapse:collapse;margin:2px 0");
    const tr = el("tr");
    tr.append(sty(el("th", null, label), head + ";text-align:right;min-width:4.5em"));
    vals.forEach((x) => tr.append(sty(el("td", null, String(x)), cell + (hot ? ";background:var(--hl-soft);font-weight:600" : ""))));
    t.append(tr);
    return t;
  };
  if (!st.single) {
    const hr = sty(el("table"), "border-collapse:collapse");
    const tr = el("tr"); tr.append(sty(el("th"), head + ";min-width:4.5em"));
    st.res.forEach((r) => tr.append(sty(el("th", null, r), head)));
    hr.append(tr); stage.append(hr);
    stage.append(vecRow("E", st.E), vecRow("Available", st.A, st.hiA || st.released != null));
  } else stage.append(vecRow("Free", st.A, st.hiA || st.released != null));
  const wrap = sty(el("div"), "display:flex;flex-wrap:wrap;gap:16px;margin-top:6px");
  const mat = (title, rows, kind) => {
    const box = el("div");
    box.append(sty(el("div", null, title), "font-size:11px;color:var(--ink-dim)"));
    const t = sty(el("table"), "border-collapse:collapse");
    rows.forEach((row, i) => {
      const tr = el("tr");
      const mark = st.done[i] ? "✓" : st.check === i ? (st.bad.length ? "✗" : "✓") : "";
      tr.append(sty(el("th", null, `${st.procs[i]} ${kind === "R" ? mark : ""}`), head + ";text-align:left;color:var(--ink);font-weight:600" + (mark === "✗" && !st.done[i] ? ";color:var(--red)" : mark ? ";color:var(--green)" : "")));
      row.forEach((x, j) => {
        let bg = "";
        if (kind === "R" && st.check === i) bg = st.bad.includes(j) ? ";background:var(--red-soft, #f6d5d5);color:var(--red);font-weight:700" : ";background:var(--green-soft)";
        if (kind === "C" && st.released === i) bg = ";background:var(--hl-soft)";
        tr.append(sty(el("td", null, st.done[i] && kind !== "C" ? "–" : String(x)), cell + bg + (st.done[i] ? ";color:var(--ink-dim)" : "")));
      });
      t.append(tr);
    });
    box.append(t);
    return box;
  };
  if (st.single) {
    wrap.append(mat("Has", st.C, "C"), mat("Max", st.max.map((x) => [x]), "M"), mat("Needs = Max − Has", st.R, "R"));
  } else wrap.append(mat("C: allocated (held)", st.C, "C"), mat(st.banker ? "R: still needed" : "R: requests", st.R, "R"));
  stage.append(wrap);
  if (st.order.length) stage.append(sty(el("div", null, `Finished so far: ${st.order.join(", ")}`), "font-size:12px;color:var(--ink-dim);margin-top:4px"));
  if (st.verdict != null) stage.append(sty(el("div", null, st.banker ? (st.verdict ? "Safe" : "Unsafe") : st.verdict ? "No deadlock" : "Deadlock"), `font-weight:700;font-size:15px;margin-top:4px;color:${st.verdict ? "var(--green)" : "var(--red)"}`));
}
function safetyPlay(box, cfg) {
  stepPlay(box, cfg, { title: "Run the algorithm row by row", presets: SAFETY_PRESETS, fallback: "slides 46-59: no deadlock", build: buildSafety, draw: drawSafety });
}

// ---------- trajectory-play ----------
// a, b: { printer: [request, release], plotter: [request, release] } on each process's instruction axis (0..end).
// A process holds a device for request < x <= release. moves: [{ who: "A" | "B", to, label?, text, ask?, stuck? }].
export const TRAJ_PRESETS = {
  "slide 71: the safe path": {
    intro: "Slides 66-71: A uses the printer from I1 to I3 and the plotter from I2 to I4; B uses the plotter from I5 to I7 and the printer from I6 to I8.",
    a: { printer: [30, 62], plotter: [45, 78] }, b: { plotter: [40, 66], printer: [50, 78] }, end: 92,
    moves: [
      { who: "A", to: 10, label: "q", text: "p → q: process A is selected by the scheduler and executes some instructions. One CPU, so the path moves right (A runs) or up (B runs), never diagonally." },
      { who: "B", to: 25, label: "r", text: "q → r: process B is selected and executes some instructions." },
      { who: "A", to: 33, label: "s", text: "r → s: process A passes I1, requests the printer and is granted it." },
      { who: "B", to: 40, label: "t", text: "s → t: B reaches I5 and requests the plotter.",
        ask: ["At t, B requests the free plotter while A holds the printer. Should the OS grant it?", "No: suspend B", ["Yes: the plotter is free", "Granting it enters the box I1-I2 × I5-I6. From there the two processes reach the corner of I2 and I6 and deadlock."]] },
      { who: "A", to: 80, text: "The only safe thing is to run A until it gets to I4. A takes the plotter at I2 and releases the printer at I3 and the plotter at I4. The path runs along I5, below both forbidden regions." },
      { who: "B", to: 92, text: "Beyond I4, any trajectory to u will do. B now gets the plotter and the printer in turn." },
      { who: "A", to: 92, label: "u", text: "u: both processes finished." },
    ],
  },
  "grant B the plotter at t: deadlock": {
    intro: "The same two processes, but at t the OS grants B the plotter.",
    a: { printer: [30, 62], plotter: [45, 78] }, b: { plotter: [40, 66], printer: [50, 78] }, end: 92,
    moves: [
      { who: "A", to: 10, label: "q", text: "p → q: A runs." },
      { who: "B", to: 25, label: "r", text: "q → r: B runs." },
      { who: "A", to: 33, label: "s", text: "r → s: A requests and is granted the printer." },
      { who: "B", to: 40, label: "t", text: "s → t: B requests the plotter, and this time the OS grants it. The path enters the box I1-I2 × I5-I6." },
      { who: "B", to: 50, text: "B runs up to I6, where it requests the printer. A holds the printer, so B blocks.",
        ask: ["B is inside the box and reaches I6, wanting the printer that A holds. What happens to B?", "B blocks", ["B gets the printer", "A holds it until I3, and mutual exclusion forbids sharing it."]] },
      { who: "A", to: 45, stuck: true, text: "A runs to I2 and requests the plotter, which B holds. A blocks too. Each holds what the other wants: deadlock at the corner of I2 and I6.",
        ask: ["A runs to I2 and requests the plotter, which B holds. What is the state?", "Deadlock", ["A waits, then gets the plotter", "B will never release the plotter: it is blocked waiting for A's printer."]] },
    ],
  },
  "both take the plotter first": {
    intro: "A variant: A uses the plotter from I1 to I3 and the printer from I2 to I4; B is unchanged (plotter I5-I7, printer I6-I8). Both now ask for the plotter first.",
    a: { plotter: [30, 62], printer: [45, 78] }, b: { plotter: [40, 66], printer: [50, 78] }, end: 92,
    moves: [
      { who: "A", to: 10, label: "q", text: "p → q: A runs." },
      { who: "B", to: 25, label: "r", text: "q → r: B runs." },
      { who: "A", to: 33, label: "s", text: "r → s: A passes I1 and is granted the plotter." },
      { who: "B", to: 40, label: "t", text: "s → t: B reaches I5 and requests the plotter.",
        ask: ["At t, B requests the plotter. A holds it. Can B enter the box I1-I2 × I5-I6?", "No: both would hold the plotter", ["Yes, but it is unsafe", "Here the box lies inside the forbidden plotter region: it cannot be entered at all."], ["Yes, it is safe", "A holds the plotter from I1 to I3, so B cannot have it."]] },
      { who: "A", to: 64, text: "B is blocked, so A runs. It takes the printer at I2 and releases the plotter at I3." },
      { who: "B", to: 50, text: "B gets the plotter and runs to I6, where it requests the printer. A still holds it, so B blocks again." },
      { who: "A", to: 80, text: "A releases the printer at I4." },
      { who: "B", to: 92, text: "B gets the printer and finishes. Both processes take the plotter first, so no circular wait can form: there is no unsafe region at all." },
      { who: "A", to: 92, label: "u", text: "u: both finished." },
    ],
  },
};

function holds(span, x) { return x > span[0] && x <= span[1]; }
export function trajRegions(pr) {
  const n = pr.end;
  const forb = (x, y) => Object.keys(pr.a).some((r) => pr.b[r] && holds(pr.a[r], x) && holds(pr.b[r], y));
  const safe = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(false));
  for (let x = n; x >= 0; x--) for (let y = n; y >= 0; y--) {
    if (forb(x, y)) continue;
    safe[x][y] = (x === n && y === n) || (x < n && safe[x + 1][y]) || (y < n && safe[x][y + 1]);
  }
  let box = null;
  for (let x = 0; x <= n; x++) for (let y = 0; y <= n; y++) if (!forb(x, y) && !safe[x][y]) {
    box = box ? [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)] : [x, y, x, y];
  }
  return { forb, safe, unsafe: box };
}
export function buildTraj(pr) {
  const frames = [];
  let x = 0, y = 0;
  const pts = [{ x, y, label: "p" }];
  const S = (extra = {}) => ({ pts: pts.slice(), ...extra });
  frames.push({ state: S(), text: pr.intro });
  for (const mv of pr.moves) {
    if (mv.who === "A") x = mv.to; else y = mv.to;
    pts.push({ x, y, label: mv.label });
    frames.push({ state: S({ stuck: mv.stuck }), text: mv.text, ask: mv.ask });
  }
  return frames;
}
function drawTraj(stage, st, { data: pr }) {
  const n = pr.end, W = 360, H = 300, L = 58, B = 252, sx = (W - L - 20) / n, sy = (B - 24) / n;
  const X = (x) => L + x * sx, Y = (y) => B - y * sy;
  const svg = sty(svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "curve-svg net-svg", role: "img", "aria-label": "Resource trajectory" }), "max-width:440px;display:block");
  const reg = trajRegions(pr);
  const cols = { printer: ["var(--red)", "rgba(220,80,80,0.14)"], plotter: ["var(--green)", "rgba(60,170,90,0.14)"] };
  for (const r of Object.keys(pr.a)) if (pr.b[r]) {
    const [a0, a1] = pr.a[r], [b0, b1] = pr.b[r], c = cols[r] || ["var(--ink-2)", "rgba(0,0,0,0.08)"];
    svg.append(svgEl("rect", { x: X(a0), y: Y(b1), width: (a1 - a0) * sx, height: (b1 - b0) * sy, fill: c[1], stroke: c[0], "stroke-dasharray": "4 3" }));
  }
  if (reg.unsafe) {
    const [x0, y0, x1, y1] = reg.unsafe;
    svg.append(svgEl("rect", { x: X(x0 - 1), y: Y(y1), width: (x1 - x0 + 1) * sx, height: (y1 - y0 + 1) * sy, fill: "var(--hl-soft)", stroke: "var(--hl)", "stroke-width": 1.5 }));
    svg.append(svgEl("text", { x: X(x0 - 1) + 2, y: Y(y0 - 1) - 3, "font-size": 9, fill: "var(--ink)" }, "unsafe"));
  }
  svg.append(svgEl("line", { x1: L, y1: B, x2: W - 10, y2: B, stroke: "var(--ink-2)" }), svgEl("line", { x1: L, y1: B, x2: L, y2: 12, stroke: "var(--ink-2)" }));
  svg.append(svgEl("text", { x: W - 12, y: B - 5, "font-size": 11, "text-anchor": "end", fill: "var(--ink)" }, "A"), svgEl("text", { x: L + 5, y: 16, "font-size": 11, fill: "var(--ink)" }, "B"));
  const ticks = (spans) => [...new Set(Object.values(spans).flat())].sort((p, q) => p - q);
  ticks(pr.a).forEach((t, i) => {
    svg.append(svgEl("line", { x1: X(t), y1: B, x2: X(t), y2: 24, stroke: "var(--rule)" }));
    svg.append(svgEl("text", { x: X(t), y: B + 13, "font-size": 10, "text-anchor": "middle", fill: "var(--ink-dim)" }, `I${i + 1}`));
  });
  ticks(pr.b).forEach((t, i) => {
    svg.append(svgEl("line", { x1: L, y1: Y(t), x2: W - 20, y2: Y(t), stroke: "var(--rule)" }));
    svg.append(svgEl("text", { x: L - 4, y: Y(t) + 3, "font-size": 10, "text-anchor": "end", fill: "var(--ink-dim)" }, `I${i + 5}`));
  });
  // device spans under and beside the axes
  Object.entries(pr.a).forEach(([r, [s, e]], k) => svg.append(svgEl("line", { x1: X(s), y1: B + 20 + k * 9, x2: X(e), y2: B + 20 + k * 9, stroke: (cols[r] || ["var(--ink-2)"])[0], "stroke-width": 2 }),
    svgEl("text", { x: X(e) + 3, y: B + 23 + k * 9, "font-size": 8.5, fill: "var(--ink-dim)" }, r)));
  Object.entries(pr.b).forEach(([r, [s, e]], k) => svg.append(svgEl("line", { x1: 16 + k * 9, y1: Y(s), x2: 16 + k * 9, y2: Y(e), stroke: (cols[r] || ["var(--ink-2)"])[0], "stroke-width": 2 }),
    svgEl("text", { x: 2, y: Y(e) - 3 - k * 9, "font-size": 8.5, fill: "var(--ink-dim)" }, r)));
  const pts = st.pts;
  svg.append(svgEl("polyline", { points: pts.map((p) => `${X(p.x)},${Y(p.y)}`).join(" "), fill: "none", stroke: "var(--ink)", "stroke-width": 2.2, "stroke-dasharray": "5 2" }));
  for (const p of pts) if (p.label) svg.append(svgEl("text", { x: X(p.x) + 3, y: Y(p.y) - 4, "font-size": 10, fill: "var(--blue)" }, p.label));
  const last = pts[pts.length - 1];
  svg.append(svgEl("circle", { cx: X(last.x), cy: Y(last.y), r: st.stuck ? 5 : 3.5, fill: st.stuck ? "var(--red)" : "var(--ink)" }));
  stage.append(svg);
  const hold = (who, x) => Object.keys(who).filter((r) => holds(who[r], x)).join(", ") || "nothing";
  const info = sty(el("div"), "font-size:12px;display:grid;grid-template-columns:auto 1fr;gap:1px 10px;margin-top:4px");
  info.append(sty(el("span", null, "A holds"), "color:var(--ink-dim)"), el("span", null, hold(pr.a, last.x)), sty(el("span", null, "B holds"), "color:var(--ink-dim)"), el("span", null, hold(pr.b, last.y)));
  stage.append(info);
  stage.append(sty(el("div", null, `Shaded: both processes would hold the same device, which mutual exclusion forbids.${reg.unsafe ? " Yellow: unsafe, every path from there runs into a forbidden region." : " No unsafe region in this example."}`), "font-size:11.5px;color:var(--ink-dim);margin-top:3px"));
  if (st.stuck) stage.append(sty(el("div", null, "Deadlock: neither process can move."), "color:var(--red);font-weight:600;font-size:13px"));
}
function trajectoryPlay(box, cfg) {
  stepPlay(box, cfg, { title: "Follow the trajectory", presets: TRAJ_PRESETS, fallback: "slide 71: the safe path", build: buildTraj, draw: drawTraj });
}

// ---------- ssf-play ----------
export const SSF_PRESETS = {
  "slides 105-106": { intro: "Slide 105: the arm is at cylinder 11; requests arrive for 1, 36, 16, 34, 9 and 12, in that order.", start: 11, requests: [1, 36, 16, 34, 9, 12], max: 39 },
};
export function buildSsf(pr) {
  const frames = [];
  let at = pr.start, total = 0;
  const pending = pr.requests.slice(), served = [pr.start];
  const S = (extra = {}) => ({ at, pending: pending.slice(), served: served.slice(), total, ...extra });
  frames.push({ state: S(), text: pr.intro });
  while (pending.length) {
    const d = pending.map((c) => [c, Math.abs(c - at)]).sort((p, q) => p[1] - q[1] || p[0] - q[0]);
    const [pick, dist] = d[0];
    const list = d.map(([c, x]) => `|${at} − ${c}| = ${x}`).join(", ");
    const from = at;
    const wrong = [];
    if (d[1]) wrong.push([String(d[1][0]), `|${at} − ${d[1][0]}| = ${d[1][1]}, but ${pick} is only ${dist} away.`]);
    if (pending[0] !== pick && pending[0] !== (d[1] || [])[0]) wrong.push([String(pending[0]), "SSF does not serve requests in arrival order; it picks the closest one."]);
    pending.splice(pending.indexOf(pick), 1); served.push(pick); at = pick; total += dist;
    frames.push({ state: S({ from, dists: d }), text: `From ${from}: ${list}. The closest is ${pick}, so the arm moves ${dist} cylinder${dist === 1 ? "" : "s"}. Total so far ${total}.`,
      ask: wrong.length ? [`The arm is at ${from}. Pending: ${d.map((x) => x[0]).sort((p, q) => p - q).join(", ")}. Which cylinder is served next?`, String(pick), ...wrong] : undefined });
  }
  frames.push({ state: S({ end: true }), text: `Order: ${served.join(", ")}. The arm moved ${total} cylinders in all. Requests far from the arm (here 1, 34 and 36) wait longest; if new requests keep arriving near the arm, they may never be served.` });
  return frames;
}
function drawSsf(stage, st, { data: pr }) {
  const W = 360, L = 12, sx = (W - 2 * L) / pr.max, X = (c) => L + c * sx;
  const rows = st.served.length, H = 46 + rows * 16;
  const svg = sty(svgEl("svg", { viewBox: `0 0 ${W} ${H}`, class: "curve-svg net-svg", role: "img", "aria-label": "Disk arm seeks" }), "max-width:460px;display:block");
  svg.append(svgEl("line", { x1: L, y1: 24, x2: W - L, y2: 24, stroke: "var(--ink-2)" }));
  for (let c = 0; c <= pr.max; c += 5) svg.append(svgEl("text", { x: X(c), y: 12, "font-size": 9, "text-anchor": "middle", fill: "var(--ink-dim)" }, String(c)));
  for (const c of pr.requests.concat(pr.start)) {
    const done = st.served.includes(c) && c !== st.at;
    svg.append(svgEl("text", { x: X(c), y: 28, "font-size": 11, "text-anchor": "middle", fill: c === st.at ? "var(--blue)" : done ? "var(--ink-dim)" : "var(--red)", "font-weight": 700 }, c === st.at ? "▲" : done ? "·" : "×"));
  }
  const pts = st.served.map((c, i) => `${X(c)},${40 + i * 16}`).join(" ");
  svg.append(svgEl("polyline", { points: pts, fill: "none", stroke: "var(--ink)", "stroke-width": 1.6 }));
  st.served.forEach((c, i) => svg.append(svgEl("circle", { cx: X(c), cy: 40 + i * 16, r: 2.5, fill: "var(--ink)" }), svgEl("text", { x: X(c) + 5, y: 44 + i * 16, "font-size": 9.5, fill: "var(--ink-dim)" }, String(c))));
  stage.append(svg);
  stage.append(sty(el("div", null, `Arm at ${st.at}. Served: ${st.served.join(", ")}. Pending: ${st.pending.join(", ") || "none"}. Arm movement: ${st.total} cylinders.`), "font-size:12px;margin-top:4px"));
}
function ssfPlay(box, cfg) {
  stepPlay(box, cfg, { title: "Serve the closest request each time", presets: SSF_PRESETS, fallback: "slides 105-106", build: buildSsf, draw: drawSsf });
}

export const WIDGETS = { "rag-play": ragPlay, "safety-play": safetyPlay, "trajectory-play": trajectoryPlay, "ssf-play": ssfPlay };
