// COMP 4736 Part 10 widgets (memory management), all on the shared stepper of widgets-os5.js:
//   fit-play        first, next, best and worst fit on a list of holes (slides 29-33)
//   buddy-play      buddy system: splits, allocations, releases and merges (slides 34-36)
//   translate-play  virtual to physical address: a page table read in KB ranges or in bits, with an
//                   optional page fault handled by the OS (slides 50-56, 62-69), two-level tables
//                   (slides 91-97) and an inverted table (slide 87)
//   tlb-play        a string of page references: TLB hit, soft miss or hard miss (slides 75-80)
// Facts and wording come from courses/comp4736-p10/_SOURCE-NOTES.md. Each builder is a pure function of
// its data and returns frames; frames[0] is the state before anything happens.
import { el } from "./dom.js";
import { stepPlay, svgEl, sty } from "./widgets-os5.js";

const K = (x) => (x % 1024 === 0 ? `${x / 1024}K` : String(x));
const log2 = (n) => Math.round(Math.log2(n));
const bin = (v, w) => v.toString(2).padStart(w, "0");
const uniq = (opts, right) => {
  const seen = new Set([right]), out = [];
  for (const o of opts) if (o && !seen.has(o[0])) { seen.add(o[0]); out.push(o); }
  return out;
};
const cell = (tag, text, css) => sty(el(tag, null, text), "padding:2px 8px;border:1px solid var(--rule);text-align:center;" + (css || ""));
function grid(head, rows, hiRow, opts = {}) {
  const t = sty(el("table"), "border-collapse:collapse;font-size:12px;font-family:var(--mono)" + (opts.css || ""));
  if (head) { const tr = el("tr"); head.forEach((h) => tr.append(cell("th", h, "background:var(--paper-2)"))); t.append(tr); }
  rows.forEach((r, i) => {
    const tr = el("tr");
    const hi = typeof hiRow === "function" ? hiRow(i) : i === hiRow;
    r.forEach((c) => tr.append(cell("td", String(c), hi ? `background:${opts.hiBg || "var(--hl-soft)"};font-weight:700` : "")));
    t.append(tr);
  });
  return t;
}
const note = (text, css) => sty(el("div", null, text), "font-size:12px;margin-top:6px;" + (css || ""));
const row = (...kids) => { const d = sty(el("div"), "display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start"); d.append(...kids); return d; };
const titled = (title, node) => { const d = el("div"); d.append(sty(el("div", null, title), "font-size:11px;color:var(--ink-dim);margin-bottom:2px"), node); return d; };

// ---------- fit-play ----------
const ALGOS = { first: "First fit", next: "Next fit", best: "Best fit", worst: "Worst fit" };
const RULE = {
  first: "take the first hole in the list that is big enough.",
  next: "like first fit, but each search starts at the hole where the last one stopped.",
  best: "search the entire list and take the smallest hole that is big enough.",
  worst: "take the largest hole, so the piece left over is big enough to be useful.",
};
export const FIT_PRESETS = {
  "slide 33: a block of 2": {
    intro: "Slides 20 and 33: the holes are at 5 (3 units), 18 (2 units) and 29 (3 units). A block of 2 units is needed.",
    unit: "units", holes: [{ at: 5, size: 3 }, { at: 18, size: 2 }, { at: 29, size: 3 }], requests: [2], algos: ["first", "best", "worst"],
  },
  "seven holes, three requests": {
    intro: "Holes in memory order: 6, 14, 9, 22, 5, 17 and 11 MB. Requests arrive for 10, 8 and 13 MB, in that order.",
    unit: "MB", holes: [6, 14, 9, 22, 5, 17, 11], requests: [10, 8, 13],
  },
};
function normFit(raw) {
  return { ...raw, unit: raw.unit || "MB", algos: raw.algos || ["first", "next", "best", "worst"],
    holes: raw.holes.map((h) => (typeof h === "number" ? { size: h } : h)) };
}
function holeName(pr, i) {
  const h = pr.holes[i];
  if (h.at != null) return `the hole at ${h.at}`;
  const dup = pr.holes.filter((x) => x.size === h.size).length > 1;
  return `the ${h.size} ${pr.unit} hole${dup ? ` (hole ${i + 1})` : ""}`;
}
function holeShort(pr, i) {
  const h = pr.holes[i];
  if (h.at != null) return `at ${h.at}`;
  const dup = pr.holes.filter((x) => x.size === h.size).length > 1;
  return dup ? `${h.size} (#${i + 1})` : String(h.size);
}
export function pickHole(algo, left, req, ptr) {
  const n = left.length, fits = (i) => left[i] >= req;
  if (algo === "first") { for (let i = 0; i < n; i++) if (fits(i)) return i; return -1; }
  if (algo === "next") { for (let k = 0; k < n; k++) { const i = (ptr + k) % n; if (fits(i)) return i; } return -1; }
  let b = -1;
  for (let i = 0; i < n; i++) if (fits(i) && (b < 0 || (algo === "best" ? left[i] < left[b] : left[i] > left[b]))) b = i;
  return b;
}
export function buildFit(raw) {
  const pr = normFit(raw), U = pr.unit, n = pr.holes.length, frames = [], table = {};
  let left = [], used = [], ptr = 0, algo = null;
  const S = (extra = {}) => ({ algo, left: left.slice(), used: used.map((u) => u.slice()), ptr, table: JSON.parse(JSON.stringify(table)), ...extra });
  left = pr.holes.map((h) => h.size); used = pr.holes.map(() => []);
  frames.push({ state: S(), text: pr.intro });
  for (const a of pr.algos) {
    algo = a; left = pr.holes.map((h) => h.size); used = pr.holes.map(() => []); ptr = 0; table[a] = [];
    frames.push({ state: S(), text: `${ALGOS[a]}: ${RULE[a]} Start again from the original holes.` });
    for (const req of pr.requests) {
      const i = pickHole(a, left, req, ptr);
      const free = (k) => `${left[k]} free`;
      let why;
      if (i < 0) why = `No hole has ${req} ${U} free, so the request must wait.`;
      else if (a === "first") {
        const small = []; for (let k = 0; k < i; k++) small.push(`${left[k]} is too small`);
        why = `Scanning from the start: ${small.length ? small.join(", ") + "; " : ""}${holeName(pr, i)} (${free(i)}) is the first that fits.`;
      } else if (a === "next") {
        const small = []; for (let k = 0; k < n; k++) { const j = (ptr + k) % n; if (j === i) break; small.push(`${left[j]} is too small`); }
        why = `The search starts at ${holeName(pr, ptr)}, where the last one stopped${small.length ? ": " + small.join(", ") : ""}. ${holeName(pr, i)[0].toUpperCase() + holeName(pr, i).slice(1)} (${free(i)}) fits.`;
      } else {
        const fit = left.map((x, k) => [x, k]).filter(([x]) => x >= req).map(([x]) => x);
        why = `Holes with at least ${req} ${U} free: ${fit.join(", ")}. The ${a === "best" ? "smallest" : "largest"} is ${left[i]}, ${holeName(pr, i)}.`;
      }
      // wrong options: other holes the student might pick, each with its reason
      const wrong = [];
      if (i >= 0) {
        for (let k = 0; k < n; k++) {
          if (k === i) continue;
          const lab = holeShort(pr, k) === holeShort(pr, i) ? null : holeName(pr, k);
          if (!lab) continue;
          if (left[k] < req) { if (!wrong.some((w) => w.small)) wrong.push({ small: true, o: [lab, `It has only ${left[k]} ${U} free.`] }); continue; }
          const r = a === "first" ? `It is big enough, but ${holeName(pr, i)} comes first in the list.`
            : a === "next" ? `The search starts at ${holeName(pr, ptr)}, and ${holeName(pr, i)} is the first hole from there that fits.`
            : a === "best" ? `It has ${left[k]} ${U} free; ${holeName(pr, i)} has ${left[i]}, the smallest that fits.`
            : `It has ${left[k]} ${U} free; ${holeName(pr, i)} has ${left[i]}, the largest.`;
          wrong.push({ o: [lab, r] });
        }
      } else wrong.push({ o: [holeName(pr, left.indexOf(Math.max(...left))), `Its ${Math.max(...left)} ${U} free is less than ${req}.`] });
      const right = i < 0 ? "none: the request waits" : holeName(pr, i);
      const opts = uniq(wrong.slice(0, 3).map((w) => w.o), right);
      if (i >= 0) { used[i].push(req); left[i] -= req; ptr = i; }
      table[a].push(i < 0 ? "waits" : holeShort(pr, i));
      frames.push({ state: S({ pick: i }), text: `${ALGOS[a]}, ${req} ${U}: ${why}${i >= 0 ? ` It gets ${req} ${U}; ${left[i]} ${U} of the hole stays free.` : ""}`,
        ask: opts.length ? [`${ALGOS[a]}: which hole gets the ${req} ${U} request?`, right, ...opts] : undefined });
    }
  }
  frames.push({ state: S({ end: true, algo: null }), text: "Done. Each row is one algorithm, each column one request, and each cell names the hole the request went into, by its original size, the way a final answers it." });
  return frames;
}
function drawFit(stage, st, { data }) {
  const pr = normFit(data), U = pr.unit, n = pr.holes.length, W = 540, L = 6, G = 8;
  const total = pr.holes.reduce((s, h) => s + h.size, 0), sx = (W - 2 * L - G * (n - 1)) / total;
  const svg = sty(svgEl("svg", { viewBox: `0 0 ${W} 84`, class: "curve-svg net-svg", role: "img", "aria-label": "Holes in memory order" }), "max-width:560px;display:block");
  let x = L;
  pr.holes.forEach((h, i) => {
    const w = h.size * sx, chosen = st.pick === i;
    svg.append(svgEl("text", { x: x + w / 2, y: 13, "font-size": 11, "text-anchor": "middle", fill: "var(--ink-dim)" }, h.at != null ? `at ${h.at}: ${h.size}` : `${h.size} ${U}`));
    svg.append(svgEl("rect", { x, y: 20, width: w, height: 34, fill: "var(--paper)", stroke: chosen ? "var(--hl)" : "var(--ink-2)", "stroke-width": chosen ? 3 : 1.2 }));
    let ux = x;
    for (const r of st.used[i]) {
      svg.append(svgEl("rect", { x: ux, y: 20, width: r * sx, height: 34, fill: "var(--blue-soft)", stroke: "var(--blue)" }));
      svg.append(svgEl("text", { x: ux + (r * sx) / 2, y: 41, "font-size": 11, "text-anchor": "middle", fill: "var(--ink)", "font-weight": 700 }, String(r)));
      ux += r * sx;
    }
    if (st.left[i] > 0 && st.used[i].length) svg.append(svgEl("text", { x: ux + (st.left[i] * sx) / 2, y: 41, "font-size": 10, "text-anchor": "middle", fill: "var(--ink-dim)" }, `${st.left[i]}`));
    if (st.algo === "next" && st.ptr === i) svg.append(svgEl("text", { x: x + w / 2, y: 72, "font-size": 11, "text-anchor": "middle", fill: "var(--blue)" }, "▲ next search starts here"));
    x += w + G;
  });
  stage.append(note(st.algo ? `${ALGOS[st.algo]}: blue = allocated, the number after it = still free.` : "Holes in memory order."), svg);
  const algos = pr.algos.filter((a) => st.table[a]);
  if (algos.length) stage.append(titled("hole chosen (by original size)", grid(["", ...pr.requests.map((r) => `${r} ${U}`)],
    algos.map((a) => [ALGOS[a], ...pr.requests.map((_, j) => st.table[a][j] ?? "")]), algos.indexOf(st.algo))));
}
function fitPlay(box, cfg) {
  stepPlay(box, cfg, { title: "Place each request in a hole", presets: FIT_PRESETS, fallback: "seven holes, three requests", build: buildFit, draw: drawFit });
}

// ---------- buddy-play ----------
// ops: [{ name, req }] allocates; [{ free: name }] releases. Blocks split into halves; the lower-address
// half is used, and a request takes the smallest free block that fits (lowest address on a tie).
export const BUDDY_PRESETS = {
  "slide 36: 25 KB, then 126 KB": {
    intro: "Slide 36: a buddy system with 512 KB. A 25 KB process arrives, then a 126 KB process.",
    total: 512, unit: "KB", ops: [{ name: "P25", req: 25 }, { name: "P126", req: 126 }],
  },
  "1 MB: four requests, two releases": {
    intro: "1024 KB, smallest block 32 KB. A asks for 100 KB, B for 30 KB, C for 240 KB; A is released; D asks for 60 KB; B is released.",
    total: 1024, unit: "KB", min: 32,
    ops: [{ name: "A", req: 100 }, { name: "B", req: 30 }, { name: "C", req: 240 }, { free: "A" }, { name: "D", req: 60 }, { free: "B" }],
  },
};
const pow2 = (x) => { let p = 1; while (p < x) p *= 2; return p; };
function bLeaves(n, out = []) { if (n.kids) { bLeaves(n.kids[0], out); bLeaves(n.kids[1], out); } else out.push(n); return out; }
function bParent(root, node) {
  if (!root.kids) return null;
  if (root.kids.includes(node)) return root;
  return bParent(root.kids[0], node) || bParent(root.kids[1], node);
}
export function buildBuddy(pr) {
  const U = pr.unit || "KB", min = pr.min || 1, frames = [];
  const root = { size: pr.total, addr: 0, kids: null, owner: null };
  const S = (hi, extra = {}) => ({ root: JSON.parse(JSON.stringify(root)), hi: hi ? [hi.addr, hi.size] : null, ...extra });
  frames.push({ state: S(null), text: pr.intro });
  for (const op of pr.ops) {
    if (op.req != null) {
      const size = Math.max(min, pow2(op.req));
      const free = bLeaves(root).filter((b) => !b.owner && b.size >= size).sort((p, q) => p.size - q.size || p.addr - q.addr);
      const wrongs = [[`${op.req} ${U}`, "Buddy blocks are always powers of two."], [`${size * 2} ${U}`, `${size} ${U} is already the smallest power of two that holds ${op.req} ${U}.`]];
      if (size / 2 >= min && size / 2 !== op.req) wrongs.push([`${size / 2} ${U}`, `${size / 2} ${U} is smaller than ${op.req} ${U}.`]);
      const ask = [`${op.name} requests ${op.req} ${U}. What size of block does it get?`, `${size} ${U}`, ...uniq(wrongs, `${size} ${U}`)];
      if (!free.length) { frames.push({ state: S(null), text: `${op.name} needs a ${size} ${U} block, and no free block is that big: the request waits.`, ask }); continue; }
      let b = free[0];
      frames.push({ state: S(b), text: `${op.name} requests ${op.req} ${U}. The smallest power of two that holds it is ${size} ${U}.${b.size === size ? ` A free ${size} ${U} block exists.` : ` There is no free ${size} ${U} block; the smallest free block that is big enough is ${b.size} ${U}.`}`, ask });
      while (b.size > size) {
        const h = b.size / 2;
        b.kids = [{ size: h, addr: b.addr, kids: null, owner: null }, { size: h, addr: b.addr + h, kids: null, owner: null }];
        frames.push({ state: S(b.kids[0]), text: `Split the ${b.size} ${U} block into two ${h} ${U} buddies.` });
        b = b.kids[0];
      }
      b.owner = op.name; b.req = op.req;
      frames.push({ state: S(b), text: `${op.name} gets the ${size} ${U} block at address ${b.addr} ${U}. Internal fragmentation: ${size} − ${op.req} = ${size - op.req} ${U}.` });
    } else {
      let b = bLeaves(root).find((x) => x.owner === op.free);
      if (!b) continue;
      b.owner = null; delete b.req;
      let p = bParent(root, b);
      const buddyFree = p && p.kids.every((k) => !k.kids && !k.owner);
      frames.push({ state: S(b), text: `${op.free} releases its ${b.size} ${U} block. Check its buddy, the other half of the same ${b.size * 2} ${U} block.`,
        ask: p ? [`${op.free} releases its ${b.size} ${U} block. Can it merge with its buddy?`, buddyFree ? "Yes: the buddy is free" : "No: the buddy is in use or split",
          buddyFree ? ["No: the buddy is in use or split", "Its buddy is a free block of the same size."] : ["Yes: the buddy is free", "The buddy is allocated or split into smaller blocks, so it is not one free block."]] : undefined });
      while (p && p.kids.every((k) => !k.kids && !k.owner)) {
        p.kids = null;
        frames.push({ state: S(p), text: `Both ${p.size / 2} ${U} buddies are free, so they coalesce into one ${p.size} ${U} block.` });
        b = p; p = bParent(root, b);
      }
      if (p) frames.push({ state: S(b), text: `The buddy of this ${b.size} ${U} block is not free, so merging stops here.` });
    }
  }
  const lv = bLeaves(root), frag = lv.filter((b) => b.owner).reduce((s, b) => s + b.size - b.req, 0), fr = lv.filter((b) => !b.owner).reduce((s, b) => s + b.size, 0);
  frames.push({ state: S(null), text: `Done. Free: ${fr} ${U}. Internal fragmentation inside allocated blocks: ${frag} ${U}.` });
  return frames;
}
function treeText(n, U, prefix = "", last = true, rootNode = true, out = []) {
  const lab = `${n.size} ${U}` + (n.kids ? "" : n.owner ? ` (${n.owner}, ${n.req} ${U})` : " (free)");
  out.push(rootNode ? lab : prefix + (last ? "└── " : "├── ") + lab);
  if (n.kids) { const pre = rootNode ? "" : prefix + (last ? "    " : "│   "); n.kids.forEach((k, j) => treeText(k, U, pre, j === 1, false, out)); }
  return out;
}
function drawBuddy(stage, st, { data }) {
  const U = data.unit || "KB", W = 540, sx = (W - 4) / data.total;
  const svg = sty(svgEl("svg", { viewBox: `0 0 ${W} 58`, class: "curve-svg net-svg", role: "img", "aria-label": "Memory blocks by address" }), "max-width:560px;display:block");
  for (const b of bLeaves(st.root)) {
    const hi = st.hi && st.hi[0] === b.addr && st.hi[1] === b.size;
    svg.append(svgEl("rect", { x: 2 + b.addr * sx, y: 6, width: b.size * sx, height: 34, fill: b.owner ? "var(--blue-soft)" : "var(--paper)", stroke: hi ? "var(--hl)" : "var(--ink-2)", "stroke-width": hi ? 3 : 1 }));
    if (b.size * sx > 26) svg.append(svgEl("text", { x: 2 + (b.addr + b.size / 2) * sx, y: 27, "font-size": 10.5, "text-anchor": "middle", fill: "var(--ink)", "font-weight": b.owner ? 700 : 400 }, b.owner ? `${b.owner} ${b.size}` : String(b.size)));
    svg.append(svgEl("text", { x: 2 + b.addr * sx + 1, y: 52, "font-size": 8.5, fill: "var(--ink-dim)" }, String(b.addr)));
  }
  stage.append(note(`Memory by address (${U}); blue blocks are allocated.`), svg);
  stage.append(sty(el("pre", null, treeText(st.root, U).join("\n")), "font-size:12px;margin:6px 0 0;padding:6px 8px;background:var(--paper-2)"));
}
function buddyPlay(box, cfg) {
  stepPlay(box, cfg, { title: "Split and merge buddies", presets: BUDDY_PRESETS, fallback: "slide 36: 25 KB, then 126 KB", build: buildBuddy, draw: drawBuddy });
}

// ---------- translate-play ----------
// Single level: { pageSize, table: [frame | null per virtual page], frames?, addrs, bits?, fault?: { victim, dirty } }.
// Two level:    { mode: "two-level", bits: [pt1, pt2, offset], tables: [[frame | null] | null per top entry], addrs }.
// Inverted:     { mode: "inverted", rows: [[pid, page] | null per frame], lookups: [[pid, page]] }.
const SLIDE52 = [2, 1, 6, 0, 4, 3, null, null, null, 5, null, 7, null, null, null, null];
export const TRANSLATE_PRESETS = {
  "slides 53-56: 0, 8192, 20500": {
    intro: "Slide 52: 4 KB pages, 64 KB of virtual addresses (16 pages), 32 KB of physical memory (8 frames). Translate MOV REG,0, MOV REG,8192 and MOV REG,20500.",
    pageSize: 4096, table: SLIDE52, frames: 8, addrs: [0, 8192, 20500],
  },
  "page fault on 32780": {
    intro: "Same table. MOV REG,32780 refers to page 8, which is not mapped. Memory is full, so the OS evicts page 1 (in frame 1) to make room. (The eviction choice is Tanenbaum's example, not on the slides.)",
    pageSize: 4096, table: SLIDE52, frames: 8, addrs: [32780], fault: { victim: 1, dirty: false },
  },
  "slides 68-69: 8196 in bits": {
    intro: "Slides 68-69: the MMU splits the 16-bit address 8196 into a 4-bit page number and a 12-bit offset.",
    pageSize: 4096, table: SLIDE52, frames: 8, addrs: [8196], bits: true,
  },
  "slides 95-97: two-level, page 13": {
    intro: "Slides 92-97: 64 bytes of virtual addresses, 4-byte pages. Pages 0-5 map to frames 3, 6, 8, 9, 12, 10; the rest are x. With 2 + 2 + 2 bits, tables 2 and 3 hold only x. Translate 22 (page 5) and 53 (page 13).",
    mode: "two-level", bits: [2, 2, 2], tables: [[3, 6, 8, 9], [12, 10, null, null], null, null], addrs: [22, 53],
  },
  "slide 87: inverted table": {
    intro: "Slide 87: one row per page frame. Look up (PID B, page 5), then (A, 18) and (A, 5).",
    mode: "inverted", rows: [null, null, ["A", 3], null, null, ["A", 18], null, null, ["B", 5], null, null, null, null, null, null, ["B", 2]],
    lookups: [["B", 5], ["A", 18], ["A", 5]],
  },
};
function physOpts(phys, v, start, off) {
  return uniq([[String(v), "That is the virtual address. The frame number replaces the page number."],
    [String(start), `That is where the frame starts. Add the offset ${off}.`],
    [String(start + off + 1024), "Check the frame's start address."]], String(phys));
}
function buildSingle(pr) {
  const ps = pr.pageSize, table = pr.table.slice(), nv = table.length;
  const nf = pr.frames || pow2(Math.max(...table.filter((f) => f != null)) + 1);
  const ob = log2(ps), pb = log2(nv), fb = log2(nf), frames = [], done = [];
  const S = (cur) => ({ table: table.slice(), cur, done: done.slice() });
  frames.push({ state: S(null), text: pr.intro });
  for (const v of pr.addrs) {
    const page = Math.floor(v / ps), A = page * ps, off = v - A;
    const pageWrong = [page + 1, page - 1].filter((q) => q >= 0 && q < nv).map((q) => [`page ${q}`, pr.bits ? `The high ${pb} bits ${bin(v, pb + ob).slice(0, pb)} are ${page}.` : `Page ${q} covers ${K(q * ps)}–${K((q + 1) * ps)}.`]);
    frames.push({ state: S({ v, page, off, stage: 1 }),
      text: pr.bits ? `${v} = ${bin(v, pb + ob)} in binary. The high ${pb} bits ${bin(page, pb)} are the page number, ${page}; the low ${ob} bits are the offset, ${off}.`
        : `${v} lies in ${K(A)}–${K(A + ps)}, virtual page ${page}. Offset = ${v} − ${A} = ${off}.`,
      ask: [`Which virtual page holds address ${v}?`, `page ${page}`, ...pageWrong] });
    let f = table[page];
    if (f == null) {
      frames.push({ state: S({ v, page, off, stage: 2, fault: true }),
        text: `Entry ${page} is X${pr.bits ? " (present/absent bit 0)" : ""}: the page is not in memory. The MMU traps to the operating system. This trap is a page fault.`,
        ask: [`What does the page table give for page ${page}?`, "X: a page fault", [`frame ${page}`, "The page number is the index into the table, not the frame."], [`frame ${table.find((x) => x != null)}`, `That is another page's entry. Entry ${page} is X.`]] });
      if (!pr.fault) { done.push([v, "page fault"]); continue; }
      const victim = pr.fault.victim, fv = table[victim];
      frames.push({ state: S({ v, page, off, stage: 2, fault: true }), text: `The OS saves the process's state and finds the faulting page, ${page}. There is no free frame, so it picks a page to remove: page ${victim}, in frame ${fv}.` });
      frames.push({ state: S({ v, page, off, stage: 2, fault: true, evict: victim }), text: pr.fault.dirty ? `Page ${victim} was modified (dirty), so the OS first writes it back to disk.` : `Page ${victim} was not modified (clean): its disk copy is still valid, so no disk write is needed.`,
        ask: [`Page ${victim} is ${pr.fault.dirty ? "dirty" : "clean"}. Must the OS write it to disk before reusing frame ${fv}?`, pr.fault.dirty ? "Yes" : "No",
          pr.fault.dirty ? ["No", "A modified page must be written back, or the change is lost."] : ["Yes", "Only a modified (dirty) page is written back; a clean one is abandoned."]] });
      table[victim] = null; table[page] = fv; f = fv;
      frames.push({ state: S({ v, page, off, stage: 2, loaded: true }), text: `The OS loads page ${page} from disk into frame ${fv} and updates the page table: page ${victim} becomes X, page ${page} maps to frame ${fv}. Then it restores the process and restarts the instruction.` });
    } else {
      frames.push({ state: S({ v, page, off, stage: 2 }),
        text: pr.bits ? `Entry ${page} holds frame bits ${bin(f, fb)} (frame ${f}) with present/absent bit 1.` : `Entry ${page} says page ${page} is in page frame ${f} (${K(f * ps)}–${K((f + 1) * ps)}).`,
        ask: [`Which frame does page ${page} map to?`, `frame ${f}`, ...uniq([[`frame ${page}`, "The page number is the index into the table, not the frame."], ["page fault", `Entry ${page} is present.`]], `frame ${f}`)] });
    }
    const phys = f * ps + off;
    frames.push({ state: S({ v, page, off, f, phys, stage: 3 }),
      text: pr.bits ? `The ${fb}-bit frame number ${bin(f, fb)} replaces the page number and the ${ob}-bit offset is copied unchanged: ${bin(f, fb)} ${bin(off, ob)} = ${phys}.`
        : `Physical address = frame start + offset = ${f} × ${ps} + ${off} = ${f * ps} + ${off} = ${phys}.`,
      ask: [`What physical address does ${v} become?`, String(phys), ...physOpts(phys, v, f * ps, off)] });
    done.push([v, String(phys)]);
  }
  frames.push({ state: S(null), text: `Done: ${done.map(([v, r]) => `${v} → ${r}`).join(", ")}.` });
  return frames;
}
function buildTwo(pr) {
  const [t, s, o] = pr.bits, ps = 2 ** o, frames = [], done = [];
  const S = (cur) => ({ cur, done: done.slice() });
  frames.push({ state: S(null), text: pr.intro });
  for (const v of pr.addrs) {
    const b = bin(v, t + s + o), i1 = v >> (s + o), i2 = (v >> o) & (2 ** s - 1), off = v & (ps - 1);
    frames.push({ state: S({ v, i1, i2, off, stage: 1 }),
      text: `${v} = ${b.slice(0, t)} ${b.slice(t, t + s)} ${b.slice(t + s)} in binary: PT1 = ${i1}, PT2 = ${i2}, offset = ${off}.`,
      ask: [`Split ${v} (${b}) into ${t} + ${s} + ${o} bits. What are PT1 and PT2?`, `PT1 ${i1}, PT2 ${i2}`, ...uniq([[`PT1 ${i2}, PT2 ${i1}`, "PT1 is the high bits."], [`PT1 ${i1}, PT2 ${off}`, `PT2 is the middle ${s} bits; the last ${o} are the offset.`]], `PT1 ${i1}, PT2 ${i2}`)] });
    const tab = pr.tables[i1];
    if (!tab) {
      frames.push({ state: S({ v, i1, i2, off, stage: 2, fault: true }), text: `Top-level entry ${i1} points to no second-level table: none of its pages is mapped, so the table was never created. Page fault.`,
        ask: [`Top-level entry ${i1} has no second-level table. Result?`, "page fault", ["frame 0", "There is no table to read a frame from."]] });
      done.push([v, "page fault"]); continue;
    }
    const pf = tab[i2];
    if (pf == null) {
      frames.push({ state: S({ v, i1, i2, off, stage: 2, fault: true }), text: `Top-level entry ${i1} → second-level table ${i1}; its entry ${i2} is x. Page fault.`,
        ask: [`Second-level table ${i1}, entry ${i2}: what is there?`, "x: page fault", [`frame ${tab.find((x) => x != null)}`, `That is another entry of table ${i1}.`]] });
      done.push([v, "page fault"]); continue;
    }
    frames.push({ state: S({ v, i1, i2, off, pf, stage: 2 }), text: `Top-level entry ${i1} → second-level table ${i1}; its entry ${i2} gives page frame ${pf}.`,
      ask: [`Second-level table ${i1}, entry ${i2}: which frame?`, `frame ${pf}`, ...uniq([[`frame ${i2}`, "PT2 is the index, not the frame."], ["page fault", "That entry is present."]], `frame ${pf}`)] });
    const phys = pf * ps + off;
    frames.push({ state: S({ v, i1, i2, off, pf, phys, stage: 3 }), text: `Physical address = frame start + offset = ${pf} × ${ps} + ${off} = ${pf * ps} + ${off} = ${phys}.`,
      ask: [`What physical address does ${v} become?`, String(phys), ...uniq([[String(v), "That is the virtual address."], [String(pf * ps), `That is where frame ${pf} starts; add the offset.`], [String(pf + off), `Multiply the frame by the page size, ${ps}.`]], String(phys))] });
    done.push([v, String(phys)]);
  }
  frames.push({ state: S(null), text: `Done: ${done.map(([v, r]) => `${v} → ${r}`).join(", ")}.` });
  return frames;
}
function buildInv(pr) {
  const frames = [], done = [], S = (cur) => ({ cur, done: done.slice() });
  frames.push({ state: S(null), text: pr.intro });
  for (const [pid, p] of pr.lookups) {
    const f = pr.rows.findIndex((r) => r && r[0] === pid && r[1] === p);
    const right = f < 0 ? "no row: page fault" : `frame ${f}`;
    const opts = uniq([[`frame ${p}`, `${p} is the virtual page. The inverted table is indexed by frame number.`],
      ...pr.rows.map((r, i) => (r && i !== f && (r[0] === pid || r[1] === p) ? [`frame ${i}`, `Frame ${i} holds (${r[0]}, ${r[1]}): both the process and the page must match.`] : null)),
      f >= 0 ? ["no row: page fault", `Frame ${f} holds (${pid}, ${p}).`] : null], right);
    frames.push({ state: S({ pid, p, f, stage: 1 }), text: f < 0 ? `No row holds (process ${pid}, page ${p}): the page is not in memory. Page fault.` : `Frame ${f}'s row holds (process ${pid}, page ${p}), so the physical address is (${f} | offset).`,
      ask: [`Which page frame holds (process ${pid}, page ${p})?`, right, ...opts.slice(0, 3)] });
    done.push([`(${pid}, ${p})`, f < 0 ? "page fault" : `frame ${f}`]);
  }
  frames.push({ state: S(null), text: `Done: ${done.map(([v, r]) => `${v} → ${r}`).join(", ")}.` });
  return frames;
}
export function buildTranslate(pr) {
  return pr.mode === "two-level" ? buildTwo(pr) : pr.mode === "inverted" ? buildInv(pr) : buildSingle(pr);
}
function bitBoxes(groups) {
  const d = sty(el("div"), "display:flex;gap:6px;flex-wrap:wrap;margin:4px 0;font-family:var(--mono);font-size:13px");
  for (const [bits, label, color] of groups) {
    const g = el("div"), b = sty(el("div", null, bits), `padding:2px 6px;border:1.5px solid ${color};background:var(--paper);letter-spacing:2px`);
    g.append(b, sty(el("div", null, label), `font-size:10px;color:${color};text-align:center`));
    d.append(g);
  }
  return d;
}
function drawTranslate(stage, st, { data: pr }) {
  const c = st.cur;
  if (pr.mode === "two-level") {
    const [t, s, o] = pr.bits, ps = 2 ** o;
    if (c) {
      const b = bin(c.v, t + s + o);
      stage.append(bitBoxes([[b.slice(0, t), `PT1 = ${c.i1}`, "var(--red)"], [b.slice(t, t + s), `PT2 = ${c.i2}`, "var(--green)"], [b.slice(t + s), `offset = ${c.off}`, "var(--blue)"]]));
    }
    const top = grid(["PT1", "points to"], pr.tables.map((tb, i) => [i, tb ? `table ${i}` : "none"]), c ? c.i1 : -1);
    const seconds = pr.tables.map((tb, i) => (tb ? titled(`second-level table ${i}`, grid(["PT2", "PF"], tb.map((x, j) => [j, x == null ? "x" : x]), c && c.stage >= 2 && c.i1 === i ? c.i2 : -1)) : null)).filter(Boolean);
    stage.append(row(titled("top-level table", top), ...seconds));
    if (c && c.phys != null) stage.append(note(`frame ${c.pf} covers ${c.pf * ps}–${c.pf * ps + ps - 1}; physical = ${c.pf * ps} + ${c.off} = ${c.phys}`, "font-weight:700"));
  } else if (pr.mode === "inverted") {
    if (c) stage.append(note(`looking up: process ${c.pid}, virtual page ${c.p}`, "font-weight:700"));
    stage.append(grid(["PF", "PID", "P", "present"], pr.rows.map((r, i) => [i, r ? r[0] : "", r ? r[1] : "", r ? 1 : 0]), c && c.stage ? c.f : -1));
  } else {
    const ps = pr.pageSize, nv = st.table.length, nf = pr.frames || 8, ob = log2(ps), pb = log2(nv), fb = log2(nf);
    if (c) {
      if (pr.bits) {
        const groups = [[bin(c.page, pb), `page ${c.page}`, "var(--red)"], [bin(c.off, ob), `offset ${c.off}`, "var(--blue)"]];
        stage.append(titled(`incoming virtual address (${c.v})`, bitBoxes(groups)));
        if (c.stage >= 3) stage.append(titled(`outgoing physical address (${c.phys})`, bitBoxes([[bin(c.f, fb), `frame ${c.f}`, "var(--green)"], [bin(c.off, ob), "offset copied", "var(--blue)"]])));
      } else stage.append(note(`virtual ${c.v} = page start ${c.page * ps} + offset ${c.off}` + (c.stage >= 3 ? `  →  physical ${c.f * ps} + ${c.off} = ${c.phys}` : ""), "font-weight:700;font-family:var(--mono)"));
    }
    const pageRows = [], frameRows = [];
    for (let i = nv - 1; i >= 0; i--) {
      const f = st.table[i];
      pageRows.push(pr.bits ? [i, f == null ? "0".repeat(fb) : bin(f, fb), f == null ? 0 : 1] : [`${K(i * ps)}–${K((i + 1) * ps)}`, i, f == null ? "X" : f]);
    }
    for (let i = nf - 1; i >= 0; i--) {
      const owner = st.table.indexOf(i);
      frameRows.push([i, `${K(i * ps)}–${K((i + 1) * ps)}`, owner < 0 ? "" : `page ${owner}`]);
    }
    const pageHi = (r) => c && c.stage >= 1 && nv - 1 - r === c.page;
    const tbl = grid(pr.bits ? ["page", "frame", "present"] : ["virtual", "page", "frame"], pageRows, pageHi, c && c.fault ? { hiBg: "var(--red-soft)" } : {});
    const fr = grid(["frame", "physical", "holds"], frameRows, (r) => c && c.stage >= 3 && nf - 1 - r === c.f);
    stage.append(row(titled("page table", tbl), titled("physical memory", fr)));
  }
  if (st.done.length) stage.append(note("Results: " + st.done.map(([v, r]) => `${v} → ${r}`).join(";  ")));
}
function translatePlay(box, cfg) {
  stepPlay(box, cfg, { title: "Translate a virtual address", presets: TRANSLATE_PRESETS, fallback: "slides 53-56: 0, 8192, 20500", build: buildTranslate, draw: drawTranslate });
}

// ---------- tlb-play ----------
// { size, tlb: [[page, frame]] (oldest first), table: { page: frame | null }, free: [frames for hard misses], refs }
// A miss loads the entry into the TLB, replacing the oldest one when the TLB is full.
export const TLB_PRESETS = {
  "a four-entry TLB": {
    intro: "A TLB with 4 entries holds pages 2, 5, 9 and 11. Pages 2, 5, 9, 11, 3 and 4 are in memory; pages 7 and 8 are on disk. The process references pages 5, 3, 7, 5, 9 and 3.",
    size: 4, tlb: [[2, 6], [5, 3], [9, 5], [11, 7]], table: { 2: 6, 3: 0, 4: 4, 5: 3, 7: null, 8: null, 9: 5, 11: 7 }, free: [1], refs: [5, 3, 7, 5, 9, 3],
  },
};
const pl = (n, w) => `${n} ${w}${n === 1 ? "" : w.endsWith("s") ? "es" : "s"}`;
const KIND = { hit: "TLB hit", soft: "soft miss", hard: "hard miss" };
const KIND_WHY = {
  hit: "The page is in the TLB, so the frame comes straight from it.",
  soft: "The page is in memory but not in the TLB: only the TLB is updated, with no disk I/O.",
  hard: "The page is neither in the TLB nor in memory: it must be loaded from disk.",
};
export function buildTlb(pr) {
  const frames = [], tlb = pr.tlb.map((e) => e.slice()), table = { ...pr.table }, free = pr.free.slice(), tally = { hit: 0, soft: 0, hard: 0 };
  const S = (extra = {}) => ({ tlb: tlb.map((e) => e.slice()), table: { ...table }, tally: { ...tally }, ...extra });
  frames.push({ state: S(), text: pr.intro });
  for (const p of pr.refs) {
    const ti = tlb.findIndex((e) => e[0] === p);
    const kind = ti >= 0 ? "hit" : table[p] != null ? "soft" : "hard";
    const ask = [`Page ${p} is referenced. What happens?`, KIND[kind], ...Object.keys(KIND).filter((k) => k !== kind).map((k) => [KIND[k], KIND_WHY[kind]])];
    tally[kind]++;
    if (kind === "hit") { frames.push({ state: S({ p, kind, tlbHi: ti }), text: `Page ${p}: TLB hit. The frame, ${tlb[ti][1]}, is taken directly from the TLB; the page table is not read.`, ask }); continue; }
    let text;
    if (kind === "hard") {
      const f = free.shift();
      table[p] = f;
      text = `Page ${p}: not in the TLB, and the page table marks it absent. Hard miss: a page fault, and the page is read from disk into frame ${f}. `;
    } else text = `Page ${p}: not in the TLB, so the MMU does an ordinary page-table lookup and finds frame ${table[p]}. Soft miss: no disk access. `;
    let out = null;
    if (tlb.length >= pr.size) out = tlb.shift();
    tlb.push([p, table[p]]);
    text += out ? `The TLB is full, so the oldest entry (page ${out[0]}) is replaced by page ${p}.` : `Page ${p} is added to the TLB.`;
    frames.push({ state: S({ p, kind, tlbHi: tlb.length - 1 }), text, ask });
  }
  frames.push({ state: S({ end: true }), text: `Done: ${pl(tally.hit, "hit")}, ${pl(tally.soft, "soft miss")}, ${pl(tally.hard, "hard miss")}. Only a hard miss touches the disk.` });
  return frames;
}
function drawTlb(stage, st) {
  const t = grid(["valid", "page", "frame"], st.tlb.map((e) => [1, e[0], e[1]]), st.tlbHi ?? -1);
  const pages = Object.keys(st.table).map(Number).sort((a, b) => a - b);
  const pt = grid(["page", "frame"], pages.map((p) => [p, st.table[p] == null ? "on disk" : st.table[p]]), (i) => st.kind && st.kind !== "hit" && pages[i] === st.p);
  stage.append(row(titled("TLB (oldest first)", t), titled("page table", pt)));
  if (st.p != null) stage.append(note(`page ${st.p}: ${KIND[st.kind]}`, `font-weight:700;color:${st.kind === "hit" ? "var(--green)" : st.kind === "soft" ? "var(--blue)" : "var(--red)"}`));
  stage.append(note(`hits ${st.tally.hit} · soft misses ${st.tally.soft} · hard misses ${st.tally.hard}`));
}
function tlbPlay(box, cfg) {
  stepPlay(box, cfg, { title: "Look it up in the TLB first", presets: TLB_PRESETS, fallback: "a four-entry TLB", build: buildTlb, draw: drawTlb });
}

export const WIDGETS = { "fit-play": fitPlay, "buddy-play": buddyPlay, "translate-play": translatePlay, "tlb-play": tlbPlay };
