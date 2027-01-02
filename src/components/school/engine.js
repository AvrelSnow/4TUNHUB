/* eslint-disable @typescript-eslint/no-unused-vars, @typescript-eslint/no-unused-expressions */
/**
 * The machine school's player: every screen, exercise and drawing.
 *
 * Plain DOM, no React: it was drawn, played and corrected as a mockup, and
 * its drawings redraw many times a second. School.tsx mounts it on one page
 * only, and it downloads only there. What it remembers goes through
 * lib/school (record.ts holds the rules, store.ts the storage).
 *
 * Text a learner typed is always escaped (`esc`) before it is shown.
 * French: every added node is translated from its English text (`tr`), so a
 * screen never needs two versions. A missing line shows in English and in
 * `window.__schoolMiss` during development.
 */
import { AV0, AVO, av } from "./avatar";
import { FOUR, KEYS, LESSONS, P4, STAGES } from "@/lib/school/lessons";
import { PER_DAY, TOTAL, answered, dueToday, empty, keeper } from "@/lib/school/record";
import { forgetSchool, readSaved, saveSchool } from "@/lib/school/store";
import { backupText, parseBackup, restore } from "@/lib/backup";
import { setSoundEnabled, soundEnabled } from "@/lib/sound";
import { dayNumber, localDate, streak } from "@/lib/xp-streak";
import { asset } from "@/lib/assets";

/* The four parts of the photograph that can be tapped: name, x %, y %, right?, what to say. */
const HOT = [
  ["Part A", 37, 25, 0, "That is the roller. It is what gets pressed on the tyre."],
  ["Part B", 60.5, 20, 0, "That is the motor. It makes the electricity."],
  ["Part C", 58.3, 46.8, 1, ""],
  ["Part D", 75, 55, 0, "That is the cable. It carries the current."],
  ["Part E", 52.6, 64, 0, "That is the bolt the arm turns on. It lets the arm move, it does not push."],
];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/* A number never leaves its unit. */
const bind = (o) => {
  for (const k in o) {
    if (typeof o[k] === "string")
      o[k] = o[k]
        .replace(/(\d) (?=(N|mm|cm|m|kg|g|kN|W|V|L|MPa|rpm|watts|washers|%)(?![a-z])|\d{3}(?!\d))/g, "$1\u00a0")
        .replace(/([Ø±√÷×]) (?=\d)/g, "$1\u00a0")
        .replace(/ (?=[=÷×−] )/g, "\u00a0");
    else if (o[k] && typeof o[k] === "object") bind(o[k]);
  }
};
bind(LESSONS);
bind(FOUR);

const I=(d,w=2.2)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={check:I('<path d="M5 12.5l4.5 4.5L19 7.5"/>',3),x:I('<path d="M6 6l12 12M18 6L6 18"/>',2.6),
flame:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 1.600-4.600 2.600-6.200.7 1.300 1.300 2 2.200 2.400C10.500 7.500 11 4.500 12 2z" fill="#ffb000" stroke="#14181d" stroke-width="1.700" stroke-linejoin="round"/></svg>',
gear:I('<circle cx="12" cy="12" r="3.200"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.600l-2.200 2.200M7.800 16.200l-2.200 2.200"/>'),
redo:I('<path d="M20 11a8 8 0 1 0-2.300 6M20 4v7h-7"/>'),book:I('<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2zM9 4v16M12.500 9H16M12.500 13H16"/>'),me:I('<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>'),
scale:I('<path d="M12 4v16M7 20h10M5 7h14M5 7l-2.500 6h5zM19 7l-2.500 6h5z"/>'),pos:I('<circle cx="12" cy="12" r="6"/><path d="M12 2v20M2 12h20"/>'),cube:I('<path d="M12 3l8 4.500v9L12 21l-8-4.500v-9zM12 12l8-4.500M12 12v9M12 12L4 7.500"/>'),mesh:I('<path d="M3 5h18v14H3zM3 12h18M9 5v14M15 5v14M3 12l6-7M9 12l6-7M15 12l6-7"/>'),star:I('<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>'),lock:I('<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>')};

/** French of one English line. `fr` is { FR, FRP }, or null in English. */
const translator = (fr) => (s) => {
  if (!fr) return s;
  const k = s.replace(/\u00a0/g, " ").trim();
  let r = Object.hasOwn(fr.FR, k) ? fr.FR[k] : null;
  if (r == null)
    for (const [a, b] of fr.FRP) {
      const m = k.match(a);
      if (m) {
        r = typeof b === "function" ? b(...m.slice(1)) : k.replace(a, b);
        break;
      }
    }
  if (r == null) {
    if (process.env.NODE_ENV !== "production" && /[a-z]{2}/i.test(k)) (window.__schoolMiss ??= new Set()).add(k);
    return s;
  }
  return r
    .replace(/-(?=(?:t-)?(?:elles?|ils?|on|ce|nous|vous)(?![a-zà-ÿ]))/g, "-\u2060")
    .replace(/ (?=[?!:;»÷×=])/g, "\u00a0")
    .replace(/« /g, "«\u00a0")
    .replace(/([×÷−Ø±√]) (?=\d)/g, "$1\u00a0")
    .replace(/(\d) (?=(N|mm|cm|m|kg|g|kN|W|V|A|MPa|tr\/min|%)(?![a-zà-ÿ])|\d{3}(?!\d))/g, "$1\u00a0");
};

/**
 * Starts the school inside `host` and returns the function that stops it.
 * `links`: academy, basics, practice, language (the same page in the other
 * language) and its name.
 */
export function mount(host, { fr, links }) {
const LANG = fr ? "fr" : "en", T = translator(fr);
host.innerHTML = '<div class="app"></div>';
const app = host.firstChild;
const $ = (s, r = host) => r.querySelector(s), $$ = (s, r = host) => [...r.querySelectorAll(s)];
const end = new AbortController(), on = (t, k, f) => t.addEventListener(k, f, { signal: end.signal });

const tr = (n) => {
  const W = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
    acceptNode: (x) => (x.nodeType === 1 && x.getAttribute("translate") === "no" ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  let x = n;
  do {
    if (x.nodeType === 3) {
      if (x.data.trim() && !x.parentElement?.closest("[translate=no]")) {
        const m = x.data.match(/^\s*|\s*$/g);
        x.data = m[0] + T(x.data) + (m[1] || "");
      }
    } else if (x.nodeType === 1) {
      for (const a of ["alt", "aria-label", "placeholder"]) if (x.getAttribute(a)) x.setAttribute(a, T(x.getAttribute(a)));
    }
  } while ((x = W.nextNode()));
};
const watch = fr && new MutationObserver((r) => { for (const m of r) for (const n of m.addedNodes) if (n.isConnected) tr(n); });
watch?.observe(host, { childList: true, subtree: true });

/* ---------- what is remembered ---------- */
let S = structuredClone(readSaved()), scr = "", X = null;
const save = () => saveSchool(structuredClone(S));
const today = () => localDate();
const run = () => streak(S.days, today());
const stage = () => Math.floor(S.done / 3), all = () => S.done >= TOTAL;
const key = (n) => KEYS[n] ?? "";
const face = () => {
  const a = { ...AV0 };
  for (const k in AV0) if (k === "glasses" ? S.av[k] === 0 || S.av[k] === 1 : typeof AV0[k] === "number" ? AVO[k][S.av[k]] != null : AVO[k].includes(S.av[k])) a[k] = S.av[k];
  return a;
};
const A = (mood, cls) => av(face(), mood, cls);
/* Four short notes, only when the site's sound is on. */
let ac;
const snd = (k) => {
  if (!soundEnabled()) return;
  try {
    ac ??= new AudioContext();
    ({ ok: [660, 880], no: [300, 240], tap: [520], end: [523, 659, 784, 1047] })[k].forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * 0.1;
      o.type = "triangle"; o.frequency.value = f;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.11, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + 0.28);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.3);
    });
  } catch { /* no sound on this device */ }
};

/* ---------- the screens ---------- */
/* The size keeps its place while it loads: the answers under it never jump. */
const SIZE = { phones: [1200, 900], spring: [1000, 820] };
const img = (n, a = "", c = "") => { const [w, h] = SIZE[n] ?? [985, 636]; return `<img src="${asset(`/images/school/${n}.webp`)}" width="${w}" height="${h}" alt="${a}" class="${c}">`; };
const TABS = [["learn", "Learn", IC.gear], ["practise", "Practise", IC.redo], ["notes", "Notebook", IC.book], ["me", "Me", IC.me]];
const inRow = (n) => `${n} ${n === 1 ? "day" : "days"} in a row`;
const shell = (tab, body) => `<header class="top"><div class="wrap"><a href="${links.academy}" class="home" aria-label="Back to the Academy"><img class="mark" src="/4tunhub-mark.svg" alt=""><img class="logo" src="/4tunhub-logo.svg" alt=""></a><nav class="tabs" aria-label="Academy">${TABS.map(([k, t, i]) => `<button data-go="${k}" ${tab === k ? 'aria-current="page"' : ""}>${i}<span>${t}</span></button>`).join("")}</nav>
<div class="pills"><button class="pill" data-go="streak" aria-label="${inRow(run().current)}">${IC.flame}<span class="num">${run().current}</span></button><button class="pill" data-go="avatar" aria-label="Your avatar">${A("ok")}</button></div></div></header><div class="wrap main">${body}</div>`;
const mach = (n, old) => `<div class="pic">${old != null && old !== n ? img("m" + old) : ""}${img("m" + n, n === 7 ? "The charger, every part in colour" : `The charger: the parts of ${n} stages are in colour, the others are still white`, old != null && old !== n ? "new" : "")}</div>`;
/* where to look when a part gets its colour */
const ZO=[[88,22],[30,72],[2,82],[45,92],[50,70],[45,10],[92,20],[50,50]];
const lit = () => Math.min(7, stage());
/* The last seven days, today at the end: done, forgiven, or empty. */
const days = () => {
  const now = dayNumber(today()), f = run().forgiven, done = new Set(S.days);
  return `<div class="days">${[...Array(7)].map((_, i) => {
    const n = now - 6 + i, d = new Date(n * 864e5), iso = d.toISOString().slice(0, 10), y = done.has(iso);
    return `<div class="${y ? "y" : f.includes(iso) ? "fg" : ""}"><span translate="no">${(LANG === "fr" ? "DLMMJVS" : "SMTWTFS")[d.getUTCDay()]}</span><i>${y ? IC.check : ""}</i></div>`;
  }).join("")}</div>`;
};
const due = () => dueToday(S.due, today());
const dueName = (d) => LESSONS[d.l].q[d.i].about ?? LESSONS[d.l].t;
const V = {
hello: () => `<div class="mo"><div class="mid"><div class="pic">${img("m0", "A pedal-power phone charger, all in white")}</div><h1 tabindex="-1">Learn mechanical engineering on a machine we designed.</h1><p class="mut">It starts white. Prove that you understand a part, and it gets its colour.</p></div><button class="btn" data-go="level">Start</button><a class="lk mid1" href="${links.academy}">Back to the Academy</a></div>`,
level: () => `<div class="mo"><div class="mid"><h1 tabindex="-1">Where do you start from?</h1><div class="opts">${["From zero", "I know some physics", "I study or work in engineering"].map((x, i) => `<button class="o" data-lev="${i}">${x}</button>`).join("")}</div></div></div>`,
go1: () => S.lev === 2
  ? `<div class="mo c"><div class="mid">${A("think", "l")}<h1 tabindex="-1">Then prove it, and skip ahead.</h1><p class="mut">Five questions, no help. Pass, and the first part is yours. If not, you start with it.</p></div><button class="btn" data-lesson="skip">Prove it</button><button class="btn q" data-lesson="need">Start from the beginning</button></div>`
  : `<div class="mo c"><div class="mid">${A("happy", "l happy")}<h1 tabindex="-1">First question, right now.</h1><p class="mut">Four questions, about two minutes. No account needed.</p></div><button class="btn" data-lesson="need">Let’s go</button></div>`,
learn: () => {
  const s = stage(), k = S.done % 3, here = S.at && S.at.l === key(S.done);
  return shell("learn", `<div class="learn"><section class="mach"><div class="mhead"><h1 tabindex="-1">${all() ? "You can explain this whole machine." : "Phone charger"}</h1></div>${mach(lit())}
<div class="how1"><div class="bar"><i style="width:${(S.done / TOTAL) * 100}%"></i></div><p class="sm mut">${s} of 8 parts proved. ${all() ? "Every part has its colour." : here ? "" : "Next:"}</p>${here ? `<p class="sm mut">You stopped at question ${S.at.i + 1}.</p>` : ""}</div>${all()
    ? `<button class="btn top12" data-go="${S.four?.end ? "file" : "boss"}">${S.four?.end ? "My design file" : "The last challenge"}</button>`
    : `<button class="btn top12" data-lesson="${key(S.done)}">${STAGES[s].l[k]}</button>`}${due().length ? `<button class="btn q top12" data-go="practise">${due().length === 1 ? "One question for today" : `${Math.min(PER_DAY, due().length)} questions for today`}</button>` : ""}</section>
<ol class="road">${STAGES.map((x, i) => { const d = i < s, n = i === s; return `<li class="st ${d ? "done" : n ? "now" : "wait"}"><button class="coin" data-stage="${i}" aria-label="Stage ${i + 1}: ${x.t}">${d ? IC.check : i + 1}</button><div><p class="t">${x.t}</p><h2>${x.q}</h2>${n ? `<div class="card"><ul>${x.l.map((l, j) => `<li class="${j < k ? "d" : j === k ? "c" : ""}"><span class="dot">${j < k ? IC.check : ""}</span>${l}</li>`).join("")}</ul></div>` : ""}</div></li>`; }).join("")}
<li class="st fin"><button class="coin" data-go="boss" aria-label="Last challenge">${IC.star}</button><div><p class="t">Last challenge</p><h2>Now make it charge four phones.</h2></div></li></ol></div>`);
},
practise: () => {
  const d = due(), n = Math.min(PER_DAY, d.length);
  return shell("practise", `<div class="pg n"><h1 tabindex="-1">${n ? (n === 1 ? "One question for today." : `${n} questions for today.`) : S.done ? "Nothing to repeat today." : "Your first questions come after your first lesson."}</h1><p class="mut">What you learned comes back the next day, then later and later, so that it stays. A miss comes back sooner.</p>${n ? `<div class="stat"><ul class="card flat">${d.slice(0, n).map((x) => `<li><span class="dot"></span>${dueName(x)}</li>`).join("")}</ul>${d.length > n ? `<p class="sm mut">${d.length - n} more wait for the next days.</p>` : ""}<button class="btn" data-review>Start</button></div>` : ""}
<div class="rows"><a class="row" href="${links.basics}"><span class="ic">${IC.scale}</span><span><h3>The basics</h3><span class="sm mut">13 short lessons on forces, stress and bending</span></span></a><a class="row" href="${links.practice}"><span class="ic">${IC.cube}</span><span><h3>Bigger problems</h3><span class="sm mut">Six full problems, with a grader</span></span></a></div></div>`);
},
notes: () => shell("notes", `<div class="pg"><h1 tabindex="-1">Your engineering notebook.</h1><p class="mut w38">Each lesson leaves one page: the numbers, what is still not sure, and your own words. Show it when someone asks what you can do.</p>${S.four?.end ? `<div class="w46">${file4()}<button class="btn q" data-go="file">Open my design file</button></div>` : ""}${S.notes.length ? `<div class="ms">${S.notes.map(page).join("")}</div>` : '<div class="stat mut">Your first page arrives after your first lesson.</div>'}</div>`),
me: () => { const n = run().current; return shell("me", `<div class="pg"><div class="who"><button data-go="avatar" aria-label="Change your avatar" class="big1">${A("ok")}</button><div><h1 tabindex="-1">${S.name ? `<span translate="no">${esc(S.name)}</span>` : "You"}</h1><button class="lk" data-go="avatar">Change my avatar and name</button></div></div>
<div class="mecols"><section><h2>${inRow(n)}</h2>${days()}<p class="sm mut">One missed day a week is forgiven.</p></section>
<section><h2>What you have proved</h2><ul class="card pv flat">${STAGES.map((x, i) => `<li class="${i < stage() ? "" : "w"}"><span class="dot">${i < stage() ? IC.check : ""}</span><span>${i < stage() ? "I can " + x.can : x.t}</span></li>`).join("")}</ul></section></div>
<div class="rows w46"><button class="row" data-sound aria-pressed="${soundEnabled()}"><span class="ic">${IC.star}</span><span><h3>Sounds</h3></span><span class="tag ${soundEnabled() ? "on" : ""}">${soundEnabled() ? "On" : "Off"}</span></button><a class="row" href="${links.language}" lang="${LANG === "fr" ? "en" : "fr"}" translate="no"><span class="ic">${IC.book}</span><span><h3>${LANG === "fr" ? "English" : "Français"}</h3></span></a></div>
<section class="stat w46"><h2>Your progress is only on this device.</h2><p class="mut">There is no account, and nothing is sent to us. Save a copy to take it to another phone or computer.</p><div class="two"><button class="btn q" data-copy>Save a copy</button><button class="btn q" data-load>Load a copy</button></div><input type="file" id="file" accept="application/json,.json" hidden aria-label="Load a copy"><button class="lk" data-wipe>Delete my progress here</button><p role="status" class="sm" id="said"></p></section></div>`); },
avatar: () => {
  const a = face();
  const sw = (k, t) => `<div><h3>${t}</h3><div class="swb">${AVO[k].map((c, i) => typeof AV0[k] === "number"
    ? `<button style="background:${c}" data-av="${k}" data-v="${i}" aria-label="${t} ${i + 1}" aria-pressed="${a[k] === i}"></button>`
    : `<button class="tx" data-av="${k}" data-v="${c}" aria-pressed="${a[k] === c}">${{ short: "Short", round: "Round", braids: "Braids", bun: "Bun", none: "None", helmet: "Helmet", cap: "Cap", scarf: "Scarf" }[c]}</button>`).join("")}</div></div>`;
  return shell("me", `<div class="pg"><h1 tabindex="-1">This is you.</h1><div class="avc"><div class="me1">${A("happy")}</div><div class="avs"><div><label for="nm"><h3>First name</h3></label><input id="nm" class="line" maxlength="40" autocomplete="given-name" value="${esc(S.name)}"><p class="sm mut">You can leave it empty. It stays on this device.</p></div>${sw("skin", "Skin")}${sw("hair", "Hair")}${sw("hc", "Hair colour")}${sw("head", "On your head")}${sw("coat", "Work coat")}<div><h3>Safety glasses</h3><div class="swb"><button class="tx" data-av="glasses" data-v="1" aria-pressed="${!!a.glasses}">On</button><button class="tx" data-av="glasses" data-v="0" aria-pressed="${!a.glasses}">Off</button></div></div><button class="btn" data-go="${S.done <= 1 ? "learn" : "me"}">Save</button></div></div></div>`);
},
streak: () => { const n = run().current; return `<div class="mo c"><div class="mid"><div class="pop fl">${IC.flame}</div><h1 tabindex="-1">${inRow(n)}</h1>${days()}<p class="mut">One missed day a week is forgiven. What you proved stays yours.</p></div><button class="btn" data-go="${S.done === 1 && !S.av.skin && S.av.skin !== 0 ? "offer" : "learn"}">Continue</button></div>`; },
offer: () => `<div class="mo c"><div class="mid">${A("ok", "l")}<h1 tabindex="-1">Make it yours.</h1><p class="mut">Choose the engineer who learns with you.</p></div><button class="btn" data-go="avatar">Choose my avatar</button><button class="btn q" data-go="learn">Later</button></div>`,
back: () => { const n = Math.min(PER_DAY, due().length); return `<div class="mo c"><div class="mid">${A("happy", "l happy")}<h1 tabindex="-1">${S.name ? `<span>Welcome back</span>, <span translate="no">${esc(S.name)}</span>.` : "Welcome back."}</h1><p class="mut">${n ? "Nothing is lost. A few questions to warm up, then your next lesson." : "Nothing is lost. Your next lesson is waiting."}</p></div>${n ? '<button class="btn" data-review>Continue</button><button class="btn q" data-go="learn">See the machine</button>' : '<button class="btn" data-go="learn">Continue</button>'}</div>`; },
boss:()=>shell("learn",`<div class="pg n"><button class="lk" data-go="learn" >Back to the charger</button><h1 tabindex="-1">Now make it charge four phones.</h1><div class="wide">${img("m7","The whole charger")}</div><p>Nobody has built this version yet, so more than one answer can stand. You change the machine in six steps, with your notebook open, and you defend each choice in one sentence.</p><ol class="card" style="display:grid">${FOUR.map((x,i)=>`<li class="${S.four&&(S.four.end||i<S.four.i)?"d":""}"><span class="dot sm" style="width:28px;height:28px">${S.four&&(S.four.end||i<S.four.i)?IC.check:i+1}</span>${x.t}</li>`).join("")}</ol><p class="mut">Your answers become one page: the design file of your machine.</p>${!all()?'<button class="btn" disabled>Opens after stage 8</button>':`<button class="btn" data-go="${S.four?.end?"file":"four"}">${S.four?.end?"See my design file":S.four?.i?"Continue":"Start"}</button>`}</div>`),
four:()=>{const F=S.four??={i:0,a:[],say:[]},e=FOUR[F.i];X={k:"four",L:{},st:"ask",v:null};return`<div class="les"><div class="lt"><button class="x" data-go="boss" aria-label="Leave the challenge">${IC.x}</button><div class="bar" role="progressbar" aria-label="The last challenge" aria-valuemin="0" aria-valuemax="6" aria-valuenow="${F.i}"><i style="width:${F.i/6*100}%"></i></div></div><div class="ex"><p class="sm" style="font-weight:700">Step ${F.i+1} of 6</p><h2 tabindex="-1">${e.q}</h2>${K[e.k].h(e)}<div id="nb"><button class="lk" data-nb="${e.n}">Look in my notebook</button></div><div id="fb" aria-live="polite"></div><div id="fs"></div><div class="foot"><button class="btn" id="chk" disabled>Check</button></div></div></div>`},
four1:()=>`<div class="mo c"><div class="mid">${A("happy","l happy")}<h1 tabindex="-1">You designed a machine that does not exist yet.</h1><p class="mut">Every choice has a number and a reason. Show the file to a workshop, a teacher or an employer.</p></div><button class="btn" data-go="file">See my design file</button></div>`,
file:()=>shell("notes",`<div class="pg n"><button class="lk" data-go="notes" style="justify-self:start">Back to my notebook</button><h1 tabindex="-1">My design file</h1>${file4(1)}<button class="btn" data-copy4>Copy the text</button><button class="btn q" data-again4>Design it again</button></div>`),
lesson: () => LV(),
end: () => {
  const L = X.L, n = L.q.length, next = proof(), left = X.back.size;
  if (L.test && !X.pass) return `<div class="mo c"><div class="mid">${A("think", "l")}<h1 tabindex="-1">Not proved yet.</h1><p class="mut">${X.first} of ${n}, and you need ${n - 1}. Look again at: <b class="ink" translate="no">${X.bad.map(T).join(", ").toLowerCase()}</b>.</p></div><button class="btn" data-lesson="${X.k === "skip" && S.done < 2 ? "need" : key(L.stage * 3 + 1)}">See the lesson again</button><button class="btn q" data-lesson="${X.k}">Try again now</button></div>`;
  return `<div class="mo c"><div class="mid">${A("happy", "l happy")}<h1 tabindex="-1">${X.k === "review" ? "Done for today." : `You can now ${L.can ?? STAGES[L.stage].can}.`}</h1><p class="mut">${X.first} of ${n} right the first time.${left ? ` ${left === 1 ? "One question comes" : left + " questions come"} back in practice.` : ""}</p>${L.note ? `<div class="left">${page(X.k)}</div><p class="mut">This page is in your notebook.</p>` : ""}</div><button class="btn" data-end>${next ? "Now prove it" : "Continue"}</button></div>`;
},
part: () => `<div class="mo c"><div class="mid"><h1 tabindex="-1">${STAGES[stage() - 1].t}: proved.</h1>${stage() === 1 ? `<div class="fig new">${img("phones", "The shelf and its two phones, now in colour")}</div>` : `<div class="zoom" style="--x:${ZO[stage() - 1][0]}%;--y:${ZO[stage() - 1][1]}%">${mach(lit(), stage() === 8 ? 7 : lit() - 1)}</div>`}<p class="mut">${stage()} of 8 parts ${stage() === 1 ? "has its" : "have their"} colour. Next: ${STAGES[stage()] ? STAGES[stage()].q : "the last challenge."}</p></div><button class="btn" data-go="${X?.day ? "streak" : "learn"}">Continue</button></div>`,
};
const page = (n) => { const x = LESSONS[n].note; return `<article class="pad"><p class="sm mut">${STAGES[LESSONS[n].stage].t}</p><h2>${x.q}</h2><p class="r num">${x.n}</p><ul>${x.w.map((w) => `<li>${w}</li>`).join("")}</ul><p class="sm top12"><b>Not sure yet:</b> ${x.s}</p>${S.said[n] ? `<p class="mine"><b>In your words</b><span translate="no">${esc(S.said[n])}</span></p>` : ""}</article>`; };

/* ---------- the lesson player ---------- */
/* `ref` says which question it is, so that practice can bring it back. */
const ask = (l, i, alt) => { const e = LESSONS[l].q[i]; return { ...e, ...(alt ? e.alt : null), ref: l + ":" + i, alted: alt ? 1 : 0 }; };
const begin = (k) => {
  const L = LESSONS[k], at = !L.test && S.at?.l === k ? S.at : null;
  X = { k, L, n: L.q.length, i: at?.i ?? 0, q: at ? at.q.map(([i, a]) => ask(k, i, a)) : L.q.map((_, i) => ask(k, i)), first: at?.first ?? 0, tries: 0, bad: [], back: new Set(at?.back) };
  go("lesson");
};
const review = () => {
  const q = due().slice(0, PER_DAY).map((d) => ask(d.l, d.i, LESSONS[d.l].q[d.i].alt && d.box % 2 === 0));
  if (!q.length) return go("practise");
  X = { k: "review", L: { t: "Practise", stage: 0, q }, n: q.length, i: 0, q: [...q], first: 0, tries: 0, bad: [], back: new Set() };
  go("lesson");
};
const keepAt = () => {
  if (X.L.test || X.k === "review") return;
  S.at = X.i < X.q.length ? { l: X.k, i: X.i, q: X.q.map((e) => [+e.ref.split(":")[1], e.alted]), first: X.first, back: [...X.back] } : null;
  save();
};
const proof = () => X.k === key(S.done - 1) && S.done % 3 === 2 && key(S.done);
const cur = () => scr === "four" ? FOUR[S.four.i] : X.q[X.i];
const again = (e) => { X.back.add(e.ref); const [l, i] = e.ref.split(":"); X.q.push(ask(l, +i, !!e.alt)); };
const LV = () => {
  const e = cur(); X.v = null; X.st = "ask"; X.tries = 0; X.help = 0;
  return `<div class="les"><div class="lt"><button class="x" data-go="quit" aria-label="Leave the lesson">${IC.x}</button><div class="bar" role="progressbar" aria-label="Lesson" aria-valuemin="0" aria-valuemax="${X.q.length}" aria-valuenow="${X.i}"><i style="width:${(X.i / X.q.length) * 100}%"></i></div></div><div class="ex">${X.i >= X.n || X.L.test ? `<p class="sm b7">${X.L.test ? "Prove it: no help, one try" : "Once more"}</p>` : ""}<h2 tabindex="-1">${e.q}</h2>${K[e.k].h(e)}${e.ex && !X.L.test ? '<div id="hp"><button class="lk" data-help>Show me how</button></div>' : ""}<div id="fb" aria-live="polite"></div><div class="foot"><button class="btn" id="chk" disabled>Check</button></div></div></div>`;
};
const ready = (v) => { X.v = v; $("#chk").disabled = v == null || v === ""; };
const springSVG=n=>{const L=150-n*17,x0=70,c=[...Array(6)].map((_,i)=>{const a=x0+L*i/6,b=x0+L*(i+.5)/6,d=x0+L*(i+1)/6;return`L${b} 44L${d} 96`}).join("");return`<svg viewBox="0 0 330 140" style="max-width:26rem;margin:auto;width:100%" role="img" aria-label="The spring between the arm and the bracket, with ${n} washers"><path d="M52 18h18v104H52z" fill="#14181d"/><text x="44" y="74" text-anchor="end" font-size="14" font-weight="650" fill="#14181d">arm</text><path d="M${x0} 96${c}" fill="none" stroke="${n>2?"#a3231b":"#7c838c"}" stroke-width="6.500" stroke-linejoin="round" stroke-linecap="round"/>${[...Array(n)].map((_,i)=>`<rect x="${x0+L+4+i*17}" y="30" width="13" height="80" rx="3" fill="#ffb000" stroke="#14181d" stroke-width="2"/>`).join("")}<path d="M226 18h18v104h-18z" fill="#14181d"/><text x="252" y="74" font-size="14" font-weight="650" fill="#14181d">bracket</text></svg>`};
const wash=n=>({pull:[4.1,5.2,6.2,7.3][n],w:[441,591,741,890][n]}); /* worst case each: axle 1.4 mm too far for the grip, 1.4 mm too near for the wire */
/* rows of bars: how to write the value, its scale, its limit, and when it is bad */
const BK={N:[v=>`${v} N, needs 4.5`,10,4.5,v=>v<4.5],v:[v=>`${v} V, limit 28.5`,2.5,28.5,v=>v>28.5],mm:[v=>`${v} mm`,18],mh:[v=>`${v} mm, cabinet at 490`,.125,490,v=>v>490],kN:[v=>`${v} kN`,5],wt:[v=>`${v} W`,3.5],am:[v=>`${v} A`,40],vo:[v=>`${v} V`,7],kc:[v=>`${v} kN, breaks at 8`,10,8],mp:[(v,l)=>`${v} MPa, limit ${l}`,.125,0,(v,l)=>v>l]};
const bars=(b,lim="N")=>{const[t,w,L,bad]=BK[lim];return`<div class="meters" id="bars">${b.map(([n,v,l=L])=>`<div class="me"><div><span>${n}</span><span class="num v">${t(v,l)}</span></div><div class="tr ${bad?.(v,l)?"bad":""}"><i style="width:${v*w}%"></i>${l?`<u style="left:${l*w}%"></u>`:""}</div></div>`).join("")}</div>`};
/* rollers: width in mm, fastest safe pedalling, volts at 60 turns (calc file, adult bicycle; 50 and 80 worked out the same way) */
const RO=[[36,71,20.4],[50,98,14.7],[58,114,12.6],[80,157,9.2]];
const rollSVG=d=>{const r=d*.46;return`<svg viewBox="0 0 330 150" style="max-width:26rem;margin:auto;width:100%" role="img" aria-label="${`The tyre and a roller of ${d} mm, at the same scale`}"><circle cx="9.4" cy="75" r="140.6" fill="#fff" stroke="#14181d" stroke-width="22"/><circle cx="${161+r}" cy="75" r="${r}" fill="#ffb000" stroke="#14181d" stroke-width="3"/><circle cx="${161+r}" cy="75" r="3.500" fill="#14181d"/><text x="58" y="80" font-size="14" font-weight="650" fill="#14181d">tyre</text><text x="${172+2*r}" y="80" font-size="16" font-weight="700" fill="#14181d">${d} mm</text></svg>`};
/* the base seen from above, to scale: rails, stands, and three places for a cross tube (base_frame_v3) */
const baseSVG=()=>{const s=.135,X0=10,y0=20,H=73,t=5.4,b=(x,c,l)=>`<rect x="${x-4}" y="${y0+t}" width="8" height="${H-2*t}" fill="${c}" stroke="#14181d" stroke-width="1"/><path d="M${x} ${y0+H}v14" stroke="#14181d" stroke-width="1.500"/><circle cx="${x}" cy="${y0+H+27}" r="13" fill="#ffb000"/><text x="${x}" y="${y0+H+32}" text-anchor="middle" font-size="15" font-weight="750" fill="#14181d">${l}</text>`,r=X0+383*s,f=X0+1463*s;
return`<div class="fig" style="padding:14px 6px"><svg viewBox="0 0 330 138" style="width:100%;max-width:30rem;margin:auto" role="img" aria-label="The base from above, with three places for a cross tube: A, B and C">${b((r+f)/2,"#ffe08a","A")}${b(r,"#ffb000","B")}${b(f,"#ffb000","B")}${b(X0+1950*s,"#ffe08a","C")}${[0,(H-18.6-t)/2,(H+18.6-t)/2,H-t].map(y=>`<rect x="${X0}" y="${y0+y}" width="${2290*s}" height="${t}" fill="#7c838c"/>`).join("")}<path d="M${X0} ${y0}h${t}v${H}h-${t}zM${X0+2290*s-t} ${y0}h${t}v${H}h-${t}z" fill="#7c838c"/>${[r,f].map(x=>[(H-18.6)/2,(H+18.6)/2].map(y=>`<rect x="${x-5}" y="${y0+y-2.5}" width="10" height="5" fill="#14181d"/>`).join("")).join("")}<text x="${r}" y="13" text-anchor="middle" font-size="12.500" font-weight="650" fill="#555a62">rear stands</text><text x="${f}" y="13" text-anchor="middle" font-size="12.500" font-weight="650" fill="#555a62">front stands</text></svg></div>`};
/* what the frame can become: name, swings a second (stand_vibration, cross_tube_low), angle drawn */
const SW=[["First base",1.5,7],["Two tubes",4.3,1.6],["With 4 plates",13.2,.4]];
const swSVG=n=>{const[,f,a]=SW[n],body=`<rect x="134" y="104" width="5" height="60" fill="#14181d"/><rect x="191" y="104" width="5" height="60" fill="#14181d"/>${n>1?'<path d="M134 164h-20l20-34zM196 164h20l-20-34z" fill="#ffb000" stroke="#14181d" stroke-width="1.500"/>':""}<rect x="155" y="62" width="20" height="101" rx="10" fill="#555a62"/><path d="M130 108h70" stroke="#14181d" stroke-width="4"/><path d="M147 66q0-34 18-34t18 34z" fill="#c9ced4"/><circle cx="165" cy="18" r="12" fill="#c9ced4"/>`;
return`<svg viewBox="0 0 330 196" style="max-width:24rem;margin:auto;width:100%" role="img" aria-label="The machine seen from behind, swinging from side to side"><path d="M20 184h290" stroke="#14181d" stroke-width="2.500"/>${n<2?`<g opacity=".16"><g transform="rotate(${-a} 165 184)">${body}</g><g transform="rotate(${a} 165 184)">${body}</g></g>`:""}<g class="sw" style="--a:${a}deg;animation-duration:${(1/f).toFixed(3)}s;animation-iteration-count:${Math.round(4*f)}">${body}</g>${n?'<path d="M81 165h51v18H81zM198 165h51v18h-51z" fill="#ffb000" stroke="#14181d" stroke-width="1.500"/><path d="M146 174h38v9h-38z" fill="#ffb000" stroke="#14181d" stroke-width="1.500"/>':""}${[65,130,184,249].map(x=>`<rect x="${x}" y="165" width="16" height="18" fill="#fff" stroke="#14181d" stroke-width="3"/>`).join("")}</svg>`};
/* a stand pushed at the top, with three places to compare */
const standFig=()=>`<div class="fig" style="padding:14px 6px"><svg viewBox="0 0 330 190" style="width:100%;max-width:26rem;margin:auto" role="img" aria-label="A bar welded at its foot and pushed at the top, with three places: A at the top, B in the middle, C at the foot"><path d="M60 168h210" stroke="#14181d" stroke-width="10"/><rect x="156" y="20" width="16" height="143" fill="#7c838c"/><path d="M144 163l12-12v12zM184 163l-12-12v12z" fill="#ffb000" stroke="#14181d" stroke-width="1.500"/><path d="M78 34h56" stroke="#14181d" stroke-width="6"/><path d="M130 22l22 12-22 12z" fill="#14181d"/><text x="70" y="39" text-anchor="end" font-size="14" font-weight="650" fill="#14181d">push</text>${[["A",34],["B",92],["C",146]].map(([l,y])=>`<path d="M174 ${y}h34" stroke="#14181d" stroke-width="1.500"/><circle cx="222" cy="${y}" r="14" fill="#ffb000"/><text x="222" y="${y+5}" text-anchor="middle" font-size="15" font-weight="750" fill="#14181d">${l}</text>`).join("")}<text x="136" y="150" text-anchor="end" font-size="14" font-weight="650" fill="#14181d">weld</text></svg></div>`;
/* bars for the adult stand, 100 N at 327 mm: width, thickness, MPa, times strong enough, mm at the top (adult_bicycle chapter 5; 12.7 and 20 worked out the same way) */
const ST=[[12.7,8,242,.97,10.3],[20,8,153,1.5,6.5],[30,8,102,2.3,4.3],[40,10,49,4.8,1.7]];
const barSVG=n=>{const[b,t,,x,m]=ST[n],d=m*4.2,w=t*1.5;return`<svg viewBox="0 0 330 176" style="max-width:26rem;margin:auto;width:100%" role="img" aria-label="${`A bar of ${b} × ${t} mm: how it bends, and its section`}"><path d="M20 160h130" stroke="#14181d" stroke-width="9"/><path d="M85 156V26" stroke="#c9ced4" stroke-width="${w}"/><path d="M85 156Q85 78 ${85+d} 26" fill="none" stroke="${x<2?"#a3231b":"#7c838c"}" stroke-width="${w}"/><path d="M22 28h34" stroke="#14181d" stroke-width="5"/><path d="M53 18l18 10-18 10z" fill="#14181d"/><rect x="${245-t*1.1}" y="${88-b*1.1}" width="${t*2.2}" height="${b*2.2}" fill="#ffb000" stroke="#14181d" stroke-width="2.500"/><path d="M190 88h26" stroke="#14181d" stroke-width="5"/><path d="M213 78l18 10-18 10z" fill="#14181d"/><text x="245" y="160" text-anchor="middle" font-size="16" font-weight="700" fill="#14181d">${b} × ${t} mm</text><text x="245" y="26" text-anchor="middle" font-size="13" font-weight="650" fill="#555a62">seen from above</text></svg>`};
/* rear nut, class 8.8 axle M10x1: torque, N held by a dry nut, MPa with an oiled nut (axle_nuts.txt; 5 and 60 worked out the same way) */
const NU=[[5,375,52],[25,1875,258],[60,4500,620]];
const nutSVG=n=>{const[t,,s]=NU[n],a=[16,34,60][n];return`<svg viewBox="0 0 330 150" style="max-width:26rem;margin:auto;width:100%" role="img" aria-label="The axle, the bicycle, the stand and the nut, cut in the middle"><path d="M40 75h222" stroke="${s>600?"#a3231b":"#9aa0a8"}" stroke-width="22"/><path d="M212 65v20M219 65v20M226 65v20M233 65v20M240 65v20M247 65v20M254 65v20" stroke="#14181d" stroke-width="1.500"/><rect x="70" y="46" width="48" height="58" fill="#e2e5e9" stroke="#14181d" stroke-width="2.500"/><rect x="119" y="26" width="18" height="98" fill="#fff" stroke="#14181d" stroke-width="2.500"/><rect x="138" y="26" width="24" height="98" fill="#7c838c" stroke="#14181d" stroke-width="2.500"/><rect x="163" y="50" width="32" height="50" rx="4" fill="#ffb000" stroke="#14181d" stroke-width="2.500"/><g fill="#14181d"><path d="M${166+a} 34h-${a-10}" stroke="#14181d" stroke-width="7"/><path d="M178 22l-14 12 14 12z"/><path d="M${115-a} 34h${a-10}" stroke="#14181d" stroke-width="7"/><path d="M103 22l14 12-14 12z"/></g><g font-size="13" font-weight="650" fill="#14181d" text-anchor="middle"><text x="94" y="122">hub</text><text x="122" y="142">bicycle</text><text x="172" y="142">stand</text><text x="196" y="118">nut</text><text x="286" y="80">axle</text></g></svg>`};
const step3=(n,N,h,meters,t,a)=>`${h}<div class="step" style="margin:6px 0 18px"><button data-w="-1" ${n?"":"disabled"} aria-label="${a[0]}">−</button><b>${t}</b><button data-w="1" ${n<N?"":"disabled"} aria-label="${a[1]}">+</button></div><div class="meters">${meters.map(([l,v,w,u,bad])=>`<div class="me"><div><span>${l}</span><span class="num v">${v}</span></div><div class="tr ${bad?"bad":""}"><i style="width:${Math.min(100,w)}%"></i>${u?`<u style="left:${u}%"></u>`:""}</div></div>`).join("")}</div>`;
const steps=(html,no)=>({h:()=>`<div id="wz"></div>`,ok:(e,v)=>v===e.a,no:(e,v)=>no[v],mark:(e,v,ok)=>{if(!ok&&X.st==="done")X.show(e.a)},
 on:()=>{let n=0;const d=()=>{$("#wz").innerHTML=html(n);ready(n)};$("#wz").onclick=e=>{const b=e.target.closest("[data-w]");if(!b||X.st!=="ask")return;n+=+b.dataset.w;$("#fb").innerHTML="";snd("tap");d();($(`[data-w="${b.dataset.w}"]:not([disabled])`)??$("[data-w]:not([disabled])")).focus()};X.show=i=>{n=i;d()};d()}});
const DIM=(x,y,X,l)=>`<path d="M${x} ${y}H${X}M${x} ${y-7}v14M${X} ${y-7}v14" stroke="#14181d" stroke-width="2"/><text x="${(x+X)/2}" y="${y-8}" text-anchor="middle" font-size="15" font-weight="750" fill="#14181d">${l}</text>`;
/* a wheel above the floor: its size, and the space under it */
const wheelFig=e=>`<div class="fig" style="padding:12px 6px"><svg viewBox="0 0 330 178" style="width:100%;max-width:26rem;margin:auto" role="img" aria-label="A wheel above the floor, with its size, the space under it, and the height of the axle to find"><path d="M20 168h290" stroke="#14181d" stroke-width="8"/><circle cx="120" cy="82" r="64" fill="none" stroke="#14181d" stroke-width="11"/><circle cx="120" cy="82" r="6" fill="#ffb000" stroke="#14181d" stroke-width="2"/><path d="M56 66h128M56 59v14M184 59v14" stroke="#14181d" stroke-width="1.500"/><text x="120" y="56" text-anchor="middle" font-size="15" font-weight="750" fill="#14181d">${e.fd[0]}</text><path d="M120 152v12M112 152h16" stroke="#14181d" stroke-width="1.500"/><text x="58" y="160" text-anchor="middle" font-size="14" font-weight="700" fill="#14181d">${e.fd[1]}</text><path d="M128 82h104M224 82v82M217 82h14" stroke="#e69500" stroke-width="2.500"/><circle cx="254" cy="122" r="16" fill="#ffb000"/><text x="254" y="128" text-anchor="middle" font-size="17" font-weight="750" fill="#14181d">?</text></svg></div>`;
/* the rear wheel seen from above: hub, plates of the frame, stands */
const hubFig=e=>`<div class="fig" style="padding:12px 6px"><svg viewBox="0 0 330 186" style="width:100%;max-width:26rem;margin:auto" role="img" aria-label="The hub from above, between the two plates of the frame, with one stand outside each plate"><path d="M34 88h262" stroke="#9aa0a8" stroke-width="12"/><rect x="97" y="62" width="136" height="52" rx="8" fill="#e2e5e9" stroke="#14181d" stroke-width="2.500"/>${[82,234].map(x=>`<rect x="${x}" y="46" width="14" height="84" fill="#ffb000" stroke="#14181d" stroke-width="2"/>`).join("")}${[56,254].map(x=>`<rect x="${x}" y="56" width="20" height="64" fill="#7c838c" stroke="#14181d" stroke-width="2"/>`).join("")}${DIM(97,30,233,e.fd[0])}${DIM(77,158,253,"?")}<g font-size="14" font-weight="650" fill="#14181d" text-anchor="middle"><text x="165" y="93">hub</text><text x="44" y="138">stand</text><text x="286" y="138">stand</text><text x="272" y="36">${e.fd[1]==="?"?"frame":e.fd[1]}</text></g></svg></div>`;
/* foot plate of the motor bracket, PPC-302, to scale */
const plateFig=()=>`<div class="fig" style="padding:12px 6px"><svg viewBox="0 0 330 200" style="width:100%;max-width:26rem;margin:auto" role="img" aria-label="A plate with two holes: 33, 50 and 25 mm under it, 108 mm above it"><rect x="30" y="48" width="270" height="100" fill="#ffb000" stroke="#14181d" stroke-width="2.500"/><path d="M112.500 80v98M237.500 80v98" stroke="#14181d" stroke-width="1.200" stroke-dasharray="9 4 2 4"/>${[112.5,237.5].map(x=>`<circle cx="${x}" cy="98" r="11.500" fill="#fff" stroke="#14181d" stroke-width="2.500"/>`).join("")}${DIM(30,34,300,"108")}${DIM(30,184,112.5,"33")}${DIM(112.5,184,237.5,"50")}${DIM(237.5,184,300,"25")}</svg></div>`;
/* the two orders for one hole, 0.1 mm = 30 units: band ± 0.2, round zone Ø 0.3, middle of the hole 0.18 too high */
const twoFig=()=>`<div class="fig" style="padding:12px 6px"><svg viewBox="0 0 330 176" style="width:100%;max-width:26rem;margin:auto" role="img" aria-label="A band of plus or minus 0.2, a round zone of 0.3 inside it, and the middle of the hole 0.18 mm too high"><rect x="16" y="28" width="298" height="120" fill="#ffe9b0"/><path d="M16 28h298M16 148h298" stroke="#e69500" stroke-width="2.500"/><circle cx="150" cy="88" r="45" fill="#fff" stroke="#14181d" stroke-width="2.500"/><path d="M84 88h132M150 24v128" stroke="#7c838c" stroke-width="1.500" stroke-dasharray="14 4 3 4"/><circle cx="150" cy="34" r="8" fill="#a3231b" stroke="#fff" stroke-width="2"/><g font-size="15" font-weight="750" fill="#14181d"><text x="26" y="50">± 0.2</text><text x="202" y="118">Ø 0.3</text><text x="186" y="50" fill="#a3231b" font-size="14">0.18 mm</text></g><text x="165" y="170" text-anchor="middle" font-size="13" font-weight="650" fill="#555a62">drawn much bigger than it is</text></svg></div>`;
/* motor arm between the ears of the bracket, 83 and 80 to scale */
const earsFig=()=>`<div class="fig" style="padding:12px 6px"><svg viewBox="0 0 330 172" style="width:100%;max-width:26rem;margin:auto" role="img" aria-label="The motor arm, 80 mm, between two ears welded 83 mm apart"><rect x="57" y="150" width="216" height="11" fill="#7c838c" stroke="#14181d" stroke-width="2"/>${[[72,72,-1],[248,258,1]].map(([x,w,d])=>`<rect x="${x}" y="52" width="10" height="98" fill="#7c838c" stroke="#14181d" stroke-width="2"/><path d="M${w} 150v-11l${11*d} 11z" fill="#14181d"/>`).join("")}<rect x="85" y="62" width="160" height="36" fill="#ffb000" stroke="#14181d" stroke-width="2"/>${DIM(82,36,248,"83 mm")}${DIM(85,132,245,"80 mm")}<g font-size="14" font-weight="650" fill="#14181d"><text x="165" y="85" text-anchor="middle">arm</text><text x="64" y="84" text-anchor="end">ear</text><text x="266" y="84">ear</text></g></svg></div>`;
/* 38 teeth drive 14 teeth: sizes of the two gears to scale, the distance is not */
const gearFig=()=>{const g=(x,r,n)=>`<circle cx="${x}" cy="72" r="${r}" fill="#ffb000" stroke="#14181d" stroke-width="2"/><circle cx="${x}" cy="72" r="${r+1.5}" fill="none" stroke="#14181d" stroke-width="5" stroke-dasharray="${(2*Math.PI*(r+1.5)/n/2).toFixed(3)}"/>`;return`<div class="fig" style="padding:12px 6px"><svg viewBox="0 0 330 158" style="width:100%;max-width:26rem;margin:auto" role="img" aria-label="A small gear with 14 teeth and a big gear with 38 teeth, joined by a chain">${g(75,17.7,14)}${g(235,47.7,38)}<path d="M71.300 51.100L225.100 21.900A51.200 51.200 0 1 1 225.100 122.100L71.300 92.900A21.200 21.200 0 0 1 71.300 51.100Z" fill="none" stroke="#555a62" stroke-width="5" stroke-dasharray="6 2.500"/><g font-size="15" font-weight="750" fill="#14181d" text-anchor="middle"><text x="75" y="77">14</text><text x="235" y="77">38</text><g font-size="13" font-weight="650" fill="#555a62"><text x="75" y="150">rear wheel</text><text x="235" y="150">pedals</text></g></g></svg></div>`};
/* the tube between the tyre and the chainring, seen from above, 2.4 units per mm; the gaps shown are close to the real ones (54_gap_options.py) */
const GA=[["Leave it",1.9,5.1,[48,43,38,25,18]],["Move the whole tube",4.9,2.2,[45,40,35,22,15]],["Near the ring only",4.7,5.1,[48,43,38,22,18]]];
const gapSVG=n=>{const[,a,b,c]=GA[n],d=[240,300,318,364,430],X=v=>((v-294)*2.4).toFixed(1),Y=z=>(156-z*2.4).toFixed(1),q=[0,1,2,3,4],P=(i,o)=>`${X(d[i])} ${Y(c[i]+o)}`,ring='<circle fill="none" stroke="#a3231b" stroke-width="3.500" r="15" ';return`<svg viewBox="0 0 330 156" style="max-width:26rem;margin:auto;width:100%" role="img" aria-label="Seen from above: the tyre, the tube of the frame and the chainring"><rect x="-90" y="${Y(25)}" width="${+X(334)+90}" height="140" rx="60" fill="#14181d"/><path d="M${q.map(i=>P(i,9)).join("L")}L${[...q].reverse().map(i=>P(i,-9)).join("L")}Z" fill="#c9ced4" stroke="#14181d" stroke-width="1" stroke-linejoin="round"/><rect x="${X(362)}" y="${+Y(36.6)-10}" width="170" height="10" fill="#ffb000" stroke="#14181d"/>${a<3?ring+`cx="${X(363)}" cy="${+Y(35.5)}"/>`:""}${b<3?ring+`cx="78" cy="${+Y(23)}"/>`:""}<g font-size="14" font-weight="650"><text x="36" y="136" text-anchor="middle" fill="#fff">tyre</text><text x="32" y="${+Y(c[1])+3}" text-anchor="middle" fill="#14181d">tube</text><text x="246" y="${+Y(36.6)-18}" text-anchor="middle" fill="#14181d">chainring</text></g></svg>`};
const figs=e=>e.fig?({gear:gearFig,touch:()=>`<div class="fig" style="padding:12px 6px">${rollSVG(58)}</div>`,plate:plateFig,two:twoFig,ears:earsFig,base:baseSVG,stand:standFig,wheel:wheelFig,hub:hubFig}[e.fig])(e):"";
/* how far the cabinet goes forward: free space in front of the tyre and length of the base (41.2 and 2290 at 520: adult_bicycle chapter 7; the others follow from it) */
const CA=[[0,-479,1770],[400,-79,2170],[520,41,2290],[800,321,2570]];
const cabSVG=n=>{const[m,g]=CA[n],s=.12,x=130+g*s,w=434*s;return`<svg viewBox="0 6 236 138" style="max-width:20rem;margin:auto;width:100%" role="img" aria-label="The front wheel and the cabinet, seen from the side"><path d="M14 138h${Math.max(116,x+w+6-14)}" stroke="#14181d" stroke-width="7"/><circle cx="90.500" cy="90.400" r="36.500" fill="none" stroke="#14181d" stroke-width="6"/><circle cx="90.500" cy="90.400" r="4" fill="#ffb000"/><path d="M90 90L68 26M68 26h14M68 40H20" stroke="#9aa0a8" stroke-width="5" fill="none"/><path d="M${x+3} 134V74M${x+w-3} 134V74" stroke="#7c838c" stroke-width="5"/><rect x="${x}" y="${134.5-917*s}" width="${w}" height="${427*s}" fill="${g<0?"#a3231b":"#ffb000"}" fill-opacity="${g<0?.8:1}" stroke="#14181d" stroke-width="2.500"/></svg>`};
const same=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));
/* fuse next to the cells: 4.1 A needed, thinnest wire 9.4 A (design_values, DECISION_LOG 2026-12-14) */
const FU=[3,5,10,15];
const fuseSVG=n=>{const a=FU[n],hot=a>9.4,cut=a<4.1,w=hot?"#a3231b":"#14181d";return`<svg viewBox="0 0 330 132" style="max-width:26rem;margin:auto;width:100%" role="img" aria-label="Two cells, a fuse, a wire and the circuit board"><path d="M78 56h52M200 56h56" stroke="${w}" stroke-width="7"/><path d="M78 96h178" stroke="${w}" stroke-width="7"/>${[42,78].map(y=>`<rect x="14" y="${y}" width="58" height="30" rx="6" fill="#7c838c" stroke="#14181d" stroke-width="2.500"/><rect x="72" y="${y+9}" width="7" height="12" fill="#14181d"/>`).join("")}<rect x="130" y="36" width="70" height="40" rx="8" fill="#fff4d6" stroke="#14181d" stroke-width="2.500"/><path d="${cut?"M136 56h20l5-7M194 56h-20l-5 7":"M136 56h58"}" stroke="${cut?"#a3231b":"#e69500"}" stroke-width="4" fill="none"/><rect x="256" y="36" width="60" height="78" rx="6" fill="#e2e5e9" stroke="#14181d" stroke-width="2.500"/><g font-size="14" font-weight="650" fill="#14181d" text-anchor="middle"><text x="43" y="30">cells</text><text x="165" y="26" font-size="16" font-weight="750">${a} A</text><text x="286" y="26">board</text><text x="165" y="122" fill="${w}">wire</text></g></svg>`};
/* the last challenge: what the four phones ask from one or two sets of boards */
const EL=[[0,0,4,4],[1,0,4,4],[1,1,4,4],[0,0,2,2]];
const elSVG=n=>{const[C,B,ca,ba]=EL[n],two=n===3,box=(x,y,w,h,t,a,bad)=>`<rect x="${x}" y="${y-h/2}" width="${w}" height="${h}" rx="8" fill="${bad?"#fdeceb":"#fff4d6"}" stroke="${bad?"#a3231b":"#14181d"}" stroke-width="2.500"/><text x="${x+w/2}" y="${y-3}" text-anchor="middle">${t}</text><text x="${x+w/2}" y="${y+14}" text-anchor="middle" font-weight="750">${a} A</text>`,
row=(y,ph)=>`<path d="M184 ${y}h16M280 ${y}h14" stroke="#14181d" stroke-width="4"/>${box(84,y,102,C?68:46,"converter",ca,ca>3&&!C)}${box(200,y,72,B?68:46,"board",ba,ba>2.4&&!B)}<path d="M272 ${y}h22" stroke="#14181d" stroke-width="4"/>${ph.map(p=>`<path d="M294 ${y}V${p+13}h6" fill="none" stroke="#14181d" stroke-width="2.500"/><rect x="300" y="${p}" width="15" height="26" rx="3" fill="#14181d"/>`).join("")}`;
return`<svg viewBox="0 0 330 150" style="max-width:26rem;margin:auto;width:100%" role="img" aria-label="From the generator to the four phones"><g font-size="13" font-weight="650" fill="#14181d">${two?'<path d="M58 75h12M70 38v74M70 38h14M70 112h14" fill="none" stroke="#14181d" stroke-width="4"/>':'<path d="M58 75h26" stroke="#14181d" stroke-width="4"/>'}<circle cx="35" cy="75" r="23" fill="#7c838c" stroke="#14181d" stroke-width="2.500"/><text x="35" y="118" text-anchor="middle" font-size="12">generator</text>${two?row(38,[8,42])+row(112,[82,116]):row(75,[6,42,82,118])}</g></svg>`};
const pads=(n,N,t,a,k="")=>`<div class="step" style="margin:6px 0 10px"><button data-w="-1" data-k="${k}" ${n?"":"disabled"} aria-label="${a[0]}">−</button><b>${t}</b><button data-w="1" data-k="${k}" ${n<N?"":"disabled"} aria-label="${a[1]}">+</button></div>`;
const mets=m=>`<div class="meters" style="margin-top:16px">${m.map(([l,v,w,u,bad])=>`<div class="me"><div><span>${l}</span><span class="num v">${v}</span></div><div class="tr ${bad?"bad":""}"><i style="width:${Math.min(100,w)}%"></i>${u?`<u style="left:${u}%"></u>`:""}</div></div>`).join("")}</div>`;
const wzOn=f=>{$("#wz").onclick=e=>{const b=e.target.closest("[data-w]");if(!b||X.st!=="ask")return;const k=b.dataset.k,w=b.dataset.w;f(k,+w);$("#fb").innerHTML="";snd("tap");($(`[data-w="${w}"][data-k="${k}"]:not([disabled])`)??$(`[data-k="${k}"]:not([disabled])`))?.focus()}};
const K={
pace:{h:()=>`<div id="wz"></div>`,no:(e,v)=>e.no[v],mark(){},on:()=>{let n=S.four.a[1]??1;const d=()=>{const[p,g,r,f]=P4[n];$("#wz").innerHTML=pads(n,3,`${p} turns a minute`,["Slower","Faster"])+mets([["The generator can give",`${g} W, needs 25`,g*1.2,30,g<25],...(r?[["The legs give",`${r} W, today 31`,r*1.5],["Each foot pushes like",`${f} kg, today 3`,f*15]]:[])]);ready(n)};wzOn((k,w)=>{n+=w;d()});d()}},
grip:{h:()=>`<div id="wz"></div>`,ok:(e,v)=>P4[v.p][4]<=wash(v.w).pull&&wash(v.w).w<=775,mark(){},
 no:(e,v)=>wash(v.w).w>775?"The wire of the spring passes its limit. It could stay short for good, and then nothing presses the roller.":v.w<2?"Fewer washers press less. It slips more.":"It slips: the tyre must pull 7.8 N, and dust leaves 6.2. Power is force × speed. What happens to the force when the wheel goes faster?",
 on:()=>{const v={p:S.four.a[1]??1,w:2,...S.four.a[2]};const d=()=>{const w=wash(v.w),[p,,,,f]=P4[v.p];$("#wz").innerHTML=springSVG(v.w)+pads(v.p-1,2,`${p} turns a minute`,["Slower","Faster"],"p")+pads(v.w,3,`${v.w} ${v.w===1?"washer":"washers"}`,["Remove a washer","Add a washer"],"w")+mets([["The roller must pull",`${f} N, holds ${w.pull}`,f*10,w.pull*10,f>w.pull],["Wire at worst",`${w.w} MPa, limit 775`,w.w/10,77.5,w.w>775]]);ready({...v})};wzOn((k,x)=>{v[k]+=x;d()});d()}},
elec:{h:e=>`<div id="wz"></div>${K.choice.h(e)}`,on:()=>{$("#wz").innerHTML=elSVG(0)},tap:i=>{$("#wz").innerHTML=elSVG(i);ready(i)},no:(e,v)=>e.no[v],mark:(e,v,ok)=>K.choice.mark(e,v,ok)},
fuse:steps(n=>{const a=FU[n];return step3(n,3,fuseSVG(n),[["Lets the cells work",`${a} A, needs 4.1`,a*6,24.6,a<4.1],["Protects the wire",`${a} A, limit 9.4`,a*6,56.4,a>9.4]],`${a} A`,["A smaller fuse","A bigger fuse"])},["When the cells are nearly empty, 4.1 A flows. This fuse melts, but nothing was wrong.","","The wire carries 9.4 A at most. It can get too hot before this fuse melts.","In a short circuit, the wire can burn first, and the fuse stays whole."]),
gap:steps(n=>{const[t,a,b]=GA[n];return step3(n,2,`${gapSVG(n)}<p class="sm mut" style="text-align:center">Seen from above</p>`,[["Room at the chainring",`${a} mm`,a*15,0,a<3],["Room at the tyre",`${b} mm`,b*15,0,b<3]],t,["The way before","The next way"])},["The chainring still has only 1.9 mm.","The chainring has room, but the tyre has only 2.2 mm now. The problem has moved.",""]),
order:{h:e=>`<div class="opts">${e.o.map((o,i)=>`<button class="o" data-o="${i}" aria-pressed="false"><span class="n"></span><span>${o}</span></button>`).join("")}</div>`,on:()=>{X.v=null;X.ord=[]},
 show:v=>$$(".o").forEach((b,i)=>{const p=v.indexOf(i);b.setAttribute("aria-pressed",p>=0);$(".n",b).textContent=p<0?"":p+1}),
 tap:i=>{const v=X.ord,p=v.indexOf(i);p<0?v.push(i):v.splice(p);K.order.show(v);ready(v.length===$$(".o").length?[...v]:null)},
 ok:(e,v)=>v.every((x,i)=>x===e.a[i]),no:(e,v)=>e.noo[Math.min(e.noo.length-1,v.findIndex((x,i)=>x!==e.a[i]))],
 mark:e=>{if(X.st==="done"){K.order.show(e.a);$$(".o").forEach(b=>b.classList.add("good"))}else{X.ord.splice(X.ord.findIndex((x,i)=>x!==e.a[i]));K.order.show(X.ord)}}},
pick:{h:e=>`<div class="opts">${e.o.map((o,i)=>`<button class="o" data-o="${i}" aria-pressed="false"><span class="n">${i+1}</span>${o}</button>`).join("")}</div>`,on:()=>{X.v=[]},
 tap:i=>{const b=$$("[data-o]")[i],v=(X.v||[]).filter(x=>x!==i),on=v.length===(X.v||[]).length;if(on)v.push(i);b.setAttribute("aria-pressed",on);ready(v.length?v:null);X.v=v},
 ok:(e,v)=>same(v,e.a),no:(e,v)=>v.some(x=>!e.a.includes(x))?e.nox:e.nom,
 mark:(e,v,ok)=>{const o=$$(".o");if(X.st==="done"){o.forEach((b,i)=>{b.classList.toggle("good",e.a.includes(i));b.classList.toggle("bad",v.includes(i)&&!e.a.includes(i))});return}
  const x=v.filter(i=>!e.a.includes(i));x.forEach(i=>{o[i].classList.add("bad");o[i].setAttribute("aria-pressed","false")});X.v=v.filter(i=>e.a.includes(i));if(x.length&&X.v.length)setTimeout(()=>ready(X.v),0)}},
cab:steps(n=>{const[m,g,b]=CA[n];return step3(n,3,cabSVG(n),[["Free in front",g<0?"it hits":`${g} mm, needs 40`,Math.max(0,g)/4,10,g<40],["Length of the base",`${b} mm`,b/30]],`${m} mm forward`,["Nearer to the bicycle","Farther forward"])},["Here the cabinet stands on the wheel, and the wheel is 207 mm too high.","It is better, but the tyre still goes 79 mm into the space of the cabinet.","","It is free. But the base grows 280 mm more than it must: more steel, and more space in the room."]),
stand:steps(n=>{const[b,t,,x,m]=ST[n];return step3(n,3,`${barSVG(n)}<p class="sm mut" style="text-align:center">The bending is drawn bigger than it is.</p>`,[["Strong enough",`${x} times, needs 2`,x*20,40,x<2],["The top moves",`${m} mm`,m*9]],`${b} × ${t} mm`,["A smaller bar","A bigger bar"])},["That was the size of the first foot. On this taller stand it reaches 242 MPa: it stays bent.","1.5 times is not enough. A rider can also push harder than we think.","","It holds very well. But it needs 1.7 times as much steel, and a smaller bar already passes."]),
nut:steps(n=>{const[t,g,s]=NU[n];return step3(n,2,nutSVG(n),[["Holds, dry nut",`${g} N, load 338`,g/45,338/45,g<676],["Axle, oiled nut",`${s} MPa, limit 640`,s/8,80,s>600]],`${t} N·m`,["Loosen","Tighten"])},["It holds 375 N, and the load is 338 N. The first shock can make it slide.","","The axle reaches 620 MPa, and its limit is 640. A little too much, and it stays stretched."]),
choice:{h:e=>`${e.bars?bars(e.bars,e.lim):""}${figs(e)}${e.img?`<div class="fig">${img(e.img,e.alt0??"The shelf where two phones charge")}</div>`:""}<div class="opts">${e.o.map((o,i)=>`<button class="o" data-o="${i}" aria-pressed="false"><span class="n">${i+1}</span>${o}</button>`).join("")}</div>`,
 ok:(e,v)=>v===e.a,no:(e,v)=>e.no?.[v]??"",mark:(e,v,ok)=>{$$(".o")[v]?.classList.add(ok?"good":"bad");if(!ok&&X.st==="done")$$(".o")[e.a].classList.add("good")}},
hot:{h:e=>`<div class="hs">${img(e.img,"The generator unit, seen from behind")}${HOT.map((z,i)=>`<button style="left:${z[1]}%;top:${z[2]}%" data-o="${i}" aria-label="${z[0]}" aria-pressed="false"></button>`).join("")}</div>`,
 ok:(e,v)=>HOT[v][3],no:(e,v)=>HOT[v][4],mark:(e,v,ok)=>$$(".hs button")[v].classList.add(ok?"good":"bad"),now:1},
num:{h:e=>`${figs(e)}${e.f?`<p class="f">${e.f}</p>`:""}<div class="in"><input id="n" inputmode="decimal" autocomplete="off" aria-label="Your answer in ${e.u}"><b>${e.u}</b></div>`,
 ok:(e,v)=>Math.abs(v-e.a)<=e.tol,no:(e,v)=>e.near&&Math.abs(v-e.near[0])<=Math.max(e.tol,Math.min(.3,e.near[0]*.1))?e.near[1]:(e.f?"Not that one. Do the line above again, slowly.":"Not this one. Read the question again, slowly."),near:(e,v)=>!e.sum&&!(e.near&&Math.abs(v-e.near[0])<=Math.max(e.tol,Math.min(.3,e.near[0]*.1)))&&Math.abs(v-e.a)<=e.a*.06,mark(){},
 on:()=>{const n=$("#n");n.oninput=()=>{const v=n.value.trim().replace(",",".");ready(v&&isFinite(v)?+v:null)};n.onkeydown=e=>{if(e.key==="Enter"&&!$("#chk").disabled)$("#chk").click()}}},
est:{h:e=>`<div class="big num"><span id="ev">60</span> %</div><input type="range" id="r" min="0" max="100" step="5" value="60" aria-label="Your guess in percent"><div class="meters"><div class="me"><div><span>Effort of the rider</span></div><div class="tr"><i style="width:100%;background:#c9cdd2"></i><i id="eb" style="width:60%;background:var(--amber)"></i></div></div></div>`,
 ok:(e,v)=>Math.abs(v-e.a)<=e.tol,no:e=>e.no,mark(){},guess:1,on:()=>{const f=()=>{$("#ev").textContent=$("#r").value;$("#eb").style.width=$("#r").value+"%";ready(+$("#r").value)};$("#r").oninput=f;f()}},
washers:{h:()=>`<div id="wz"></div>`,ok:(e,v)=>v===e.a,no:(e,v)=>["It slips: 4.1 N of pull, and 4.5 is needed.","It holds, with 15 % in hand. But the friction is only a guess. Would you trust it with 15 %?","","It grips very well, but the wire passes its limit: the spring could stay short for good."][v],mark:(e,v,ok)=>{if(!ok&&X.st==="done")X.show(e.a)},
 on:()=>{let n=0;const d=()=>{const w=wash(n);$("#wz").innerHTML=`${springSVG(n)}<p class="sm mut" style="text-align:center">Not to scale</p><div class="step" style="margin:6px 0 18px"><button data-w="-1" ${n?"":"disabled"} aria-label="Remove a washer">−</button><b>${n} ${n===1?"washer":"washers"}</b><button data-w="1" ${n<3?"":"disabled"} aria-label="Add a washer">+</button></div><div class="meters"><div class="me"><div><span>Pull on the bad day</span><span class="num v">${w.pull} N, needs 4.5</span></div><div class="tr ${w.pull<4.5?"bad":""}"><i style="width:${w.pull*10}%"></i><u style="left:45%"></u></div></div><div class="me"><div><span>Wire at worst</span><span class="num v">${w.w} MPa, limit 775</span></div><div class="tr ${w.w>775?"bad":""}"><i style="width:${w.w/10}%"></i><u style="left:77.5%"></u></div></div></div>`;ready(n)};
 $("#wz").onclick=e=>{const b=e.target.closest("[data-w]");if(!b||X.st!=="ask")return;n+=+b.dataset.w;$("#fb").innerHTML="";snd("tap");d();($(`[data-w="${b.dataset.w}"]:not([disabled])`)??$("[data-w]:not([disabled])")).focus()};X.show=i=>{n=i;d()};d()}},
roller:{h:()=>`<div id="wz"></div>`,ok:(e,v)=>v===e.a,no:(e,v)=>["At 71 turns a minute the motor is already at its highest speed. People pedal up to 90.","It works up to 98 turns a minute, and people reach 90. Would you trust so little when someone sprints?","","Very safe, but only 9.2 V at an easy pace. For the same power the current must grow, and current heats the wires."][v],mark:(e,v,ok)=>{if(!ok&&X.st==="done")X.show(e.a)},
 on:()=>{let n=0;const d=()=>{const[w,mx,V]=RO[n];$("#wz").innerHTML=`${rollSVG(w)}<div class="step" style="margin:10px 0 18px"><button data-w="-1" ${n?"":"disabled"} aria-label="A smaller roller">−</button><b>${w} mm</b><button data-w="1" ${n<3?"":"disabled"} aria-label="A bigger roller">+</button></div><div class="meters"><div class="me"><div><span>Safe up to</span><span class="num v">${mx} turns, needs 90</span></div><div class="tr ${mx<90?"bad":""}"><i style="width:${mx/1.6}%"></i><u style="left:56.25%"></u></div></div><div class="me"><div><span>Voltage, easy pace</span><span class="num v">${V} V</span></div><div class="tr"><i style="width:${V*4}%"></i></div></div></div>`;ready(n)};
 $("#wz").onclick=e=>{const b=e.target.closest("[data-w]");if(!b||X.st!=="ask")return;n+=+b.dataset.w;$("#fb").innerHTML="";snd("tap");d();($(`[data-w="${b.dataset.w}"]:not([disabled])`)??$("[data-w]:not([disabled])")).focus()};X.show=i=>{n=i;d()};d()}},
swing:{h:()=>`<div id="wz"></div>`,ok:(e,v)=>v===e.a,no:(e,v)=>["1.5 swings and 1.5 pushes a second: each push arrives at the right moment, and the swing grows.","","It works, but 3 was enough. The four plates are more steel to cut and weld, for nothing."][v],mark:(e,v,ok)=>{if(!ok&&X.st==="done")X.show(e.a)},
 on:()=>{let n=0;const d=()=>{const[t,f]=SW[n];$("#wz").innerHTML=`${swSVG(n)}<p class="sm mut" style="text-align:center">Seen from behind. The movement is drawn bigger than it is.</p><div class="step" style="margin:6px 0 18px"><button data-w="-1" ${n?"":"disabled"} aria-label="Take steel away">−</button><b>${t}</b><button data-w="1" ${n<2?"":"disabled"} aria-label="Add steel">+</button></div><div class="meters"><div class="me"><div><span>Swings of the frame</span><span class="num v">${f} a second, needs 3</span></div><div class="tr ${f<3?"bad":""}"><i style="width:${f*7}%"></i><u style="left:21%"></u></div></div><div class="me"><div><span>Pushes at 90 turns</span><span class="num v">1.5 a second</span></div><div class="tr"><i style="width:10.5%"></i></div></div></div>`;ready(n)};
 $("#wz").onclick=e=>{const b=e.target.closest("[data-w]");if(!b||X.st!=="ask")return;n+=+b.dataset.w;$("#fb").innerHTML="";snd("tap");d();($(`[data-w="${b.dataset.w}"]:not([disabled])`)??$("[data-w]:not([disabled])")).focus()};X.show=i=>{n=i;d()};d()}},
line:{h:e=>`<div class="opts">${e.o.map((o,i)=>`<button class="o num" data-o="${i}" aria-pressed="false"><span class="n">${i+1}</span>${o}</button>`).join("")}</div>`,ok:(e,v)=>v===e.a,no:e=>e.hint??"This line is right. Ask yourself: is the spring longer or shorter now?",mark:(e,v,ok)=>K.choice.mark(e,v,ok)},
say:{h:()=>`<textarea id="ta" maxlength="600" aria-label="Your explanation" placeholder="Because…"></textarea><p class="sm mut">Nobody marks this one. You compare it with ours, and it goes in your notebook.</p>`,ok:()=>true,mark(){},on:()=>{$("#ta").oninput=()=>ready($("#ta").value.trim().length>7?1:null)}},
frame:{h:()=>`<div class="fig" style="padding:26px 10px"><div class="frame"><button data-o="0" aria-label="Position sign" aria-pressed="false"><svg viewBox="0 0 40 40" width="38"><g fill="none" stroke="currentColor" stroke-width="2.600"><circle cx="20" cy="20" r="11"/><path d="M20 2v36M2 20h36"/></g></svg></button><button data-o="1" aria-pressed="false">Ø 0.3</button><button data-o="2" aria-label="Letters A, B and C" aria-pressed="false">A</button><button data-o="2" aria-hidden="true" tabindex="-1">B</button><button data-o="2" aria-hidden="true" tabindex="-1">C</button></div></div>`,ok:(e,v)=>v===e.a,no:(e,v)=>e.no[v],mark:(e,v,ok)=>$$(".frame button")[v].classList.add(ok?"good":"bad")},
zone:{h:e=>`<svg class="zone" viewBox="-160 -160 320 320" tabindex="0" role="application" aria-label="The allowed zone. Move the axle with the arrow keys."></svg><p class="f" style="text-align:center">Off by <span id="dv">0.00</span> mm</p>`,ok:()=>true,mark(){},
 on:e=>{const z=$(".zone"),U=90,rd=e.mode==="round";let p=[0,0],mx=0;const seen=new Set;
 const d=()=>{const r=Math.hypot(...p);mx=Math.max(mx,r);if(r>1.38)seen.add(Math.round((Math.atan2(p[1],p[0])+Math.PI)/(Math.PI/2))%4);
 z.innerHTML=`${rd?`<circle r="${1.4*U}" fill="#fff4d6" stroke="#ffb000" stroke-width="4"/><path d="M${-U} ${-U}h${2*U}v${2*U}h${-2*U}z" fill="none" stroke="#9aa0a8" stroke-width="2.500" stroke-dasharray="7 7"/>`:`<path d="M${-U} ${-U}h${2*U}v${2*U}h${-2*U}z" fill="#fff4d6" stroke="#ffb000" stroke-width="4"/><text x="${U-4}" y="${U+26}" text-anchor="end" font-size="15" font-weight="650" fill="#555a62">2 mm</text>`}<path d="M-150 0h300M0-150v300" stroke="#9aa0a8" stroke-width="1.500" stroke-dasharray="16 5 3 5"/><path d="M0 0L${p[0]*U} ${-p[1]*U}" stroke="#14181d" stroke-width="4"/><circle cx="${p[0]*U}" cy="${-p[1]*U}" r="24" fill="rgb(20 24 29/.14)"/><circle cx="${p[0]*U}" cy="${-p[1]*U}" r="13" fill="#14181d" stroke="#fff" stroke-width="3"/>`;
 $("#dv").textContent=LANG==="fr"?r.toFixed(2).replace(".",","):r.toFixed(2);if(rd?seen.size>1:mx>1.38)ready(1)};
 const set=(x,y)=>{if(X.st!=="ask")return;if(rd){const r=Math.hypot(x,y);if(r>1.4){x*=1.4/r;y*=1.4/r}}else{x=Math.max(-1,Math.min(1,x));y=Math.max(-1,Math.min(1,y))}p=[x,y];d()};
 const at=ev=>{const b=z.getBoundingClientRect(),k=320/b.width;set(((ev.clientX-b.left)*k-160)/U,-((ev.clientY-b.top)*k-160)/U)};
 z.onpointerdown=ev=>{z.setPointerCapture(ev.pointerId);at(ev)};z.onpointermove=ev=>{if(z.hasPointerCapture(ev.pointerId))at(ev)};
 z.onkeydown=ev=>{const m={ArrowLeft:[-.2,0],ArrowRight:[.2,0],ArrowUp:[0,.2],ArrowDown:[0,-.2]}[ev.key];if(m){ev.preventDefault();set(p[0]+m[0],p[1]+m[1])}};d()}}};
/* the four parts that can be tapped: name, x %, y %, right?, what to say */
const say=(k,h,t,extra="")=>{$("#fb").innerHTML=`<div class="fb ${k}">${A({ok:"happy",no:"oops",nr:"think"}[k],k==="ok"?"happy":"")}<b>${h}</b><div>${t}${extra}</div></div>`;setTimeout(()=>$("#chk")?.scrollIntoView({block:"nearest",behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"}),40)};
const lock=()=>$$(".ex .o,.ex .hs button,.ex .frame button,.ex input,.ex textarea,.ex .chip,.ex [data-w]").forEach(b=>b.disabled=true);
const check = () => {
  const e = cur(), k = K[e.k], v = X.v, b = $("#chk"), test = X.L.test;
  if (X.st === "done") return next();
  const done = () => { X.st = "done"; lock(); b.textContent = "Continue"; b.disabled = false; };
  if (e.k === "say") {
    S.said[X.k] = $("#ta").value.trim().slice(0, 600); save(); X.first++; snd("ok"); done();
    return say("ok", "Good engineers can say it simply.", "Did you say these three things?", `<div class="ck">${e.m.map((m) => `<label><input type="checkbox">${m}</label>`).join("")}</div>`);
  }
  const fresh = X.i < X.n;
  if (k.ok(e, v)) {
    if (fresh && (test || (!X.tries && !X.help))) X.first++;
    if (fresh && !test && (X.help || X.tries) && e.alt) again(e);
    X.st = "done"; k.mark(e, v, 1);
    if (e.bars2) $("#bars").outerHTML = bars(e.bars2, e.lim);
    snd("ok"); say("ok", k.guess ? "Good eye." : "Right.", e.why); return done();
  }
  X.tries++; snd("no");
  if (k.guess) { say("nr", "Here is the answer.", e.why); return done(); }
  const near = k.near?.(e, v);
  if (test ? near && X.tries < 2 : X.tries < 2) {
    k.mark(e, v, 0);
    say(near ? "nr" : "no", near ? "Very close." : "Not yet.", near ? "Your method is right. Check the last digits." : k.no(e, v) || "Not this one. Read the question again, slowly.");
    b.disabled = true;
    return void setTimeout(() => $$(".bad").forEach((x) => { if (x.dataset.o != null) x.disabled = true; }), 0);
  }
  X.st = "done"; k.mark(e, v, 0);
  if (e.bars2) $("#bars").outerHTML = bars(e.bars2, e.lim);
  say("nr", test ? "Not this time." : "Here is the way.", e.why);
  if (test) { X.bad.push(e.about); X.back.add(e.ref); } else if (fresh) again(e);
  done();
};
/* the last challenge: open notebook, several answers can stand, each one is defended in a sentence */
const fval=v=>v?.w!=null?v.p:v;
const check4=()=>{const F=S.four,e=cur(),k=K[e.k],v=X.v,b=$("#chk");if(X.st==="done"){F.say[F.i]=$("#ta").value.trim().slice(0,600);return next4()}
if(e.ok?e.ok.includes(v):k.ok(e,v)){X.st="done";k.mark(e,v,1);lock();F.a[F.i]=v;if(e.k==="grip")F.a[1]=v.p;save();snd("ok");say("ok",e.ok||e.k==="grip"?"This stands.":"Right.",typeof e.why==="string"?e.why:e.why[fval(v)]);
$("#nb")?.remove();$("#fs").innerHTML=`<label for="ta" style="display:block;font-weight:700;font-size:1.15rem;margin:22px 0 10px">${e.d}</label><textarea id="ta" maxlength="600" placeholder="One sentence is enough"></textarea><button class="lk" data-later>Write it later</button>`;b.textContent=F.i<5?"Next step":"Finish";b.disabled=true;$("#ta").value=F.say[F.i]??"";$("#ta").oninput=()=>{b.disabled=$("#ta").value.trim().length<8};$("#ta").oninput()}
else{snd("no");const c=k.near?.(e,v);k.mark(e,v,0);say(c?"nr":"no",c?"Very close.":"This does not stand yet.",c?"Your method is right. Check the last digits.":k.no(e,v));b.disabled=true;setTimeout(()=>$$(".bad").forEach(x=>{if(x.dataset.o!=null)x.disabled=true}),0)}};
const next4=()=>{const F=S.four;if(++F.i>5){F.i=5;F.end=1;save();snd("end");go("four1")}else{save();go("four")}};
/* the design file: what was chosen, how it is defended, what nobody knows yet */
const val4=i=>{const v=S.four.a[i];return[()=>`${v} W from the generator`,()=>`${P4[v][0]} turns a minute, ${P4[v][2]} W from the legs`,()=>`${P4[v.p][4]} N needed, ${wash(v.w).pull} N held, ${v.w} washers`,()=>FOUR[3].o[v],()=>"Three papers: wires, parts, plate",()=>FOUR[5].o[v]][i]()};
const file4=ed=>`<article class="pad"><p class="sm mut">The last challenge</p><h2>My four-phone charger</h2><p class="sm mut">Calculated, not built.</p><ol class="f4">${FOUR.map((x,i)=>`<li><b>${x.t}</b><span>${val4(i)}</span>${S.four.say[i]?`<q translate="no">${esc(S.four.say[i])}</q>`:""}${ed?`<button class="lk" data-fi="${i}">${S.four.say[i]?"Change my sentence":"Write my sentence"}</button>`:""}</li>`).join("")}</ol><p class="sm" style="margin-top:14px"><b>Not sure yet:</b> The 80 %, the friction and the values of the motor come from paper.${S.four.a[2].p===2?" The roller has almost nothing to spare.":""}</p></article>`;
const txt4=()=>[T("My four-phone charger"),T("Calculated, not built."),...FOUR.map((x,i)=>`${i+1}. ${T(x.t)}: ${T(val4(i))}${S.four.say[i]?`\n   ${S.four.say[i]}`:""}`),`${T("Not sure yet:")} ${T("The 80 %, the friction and the values of the motor come from paper.")}`].join("\n").replace(/ ?: /g,LANG==="fr"?"\u00a0: ":": ");
const next = () => { X.i++; keepAt(); if (X.i >= X.q.length) return finish(); go("lesson"); };
const finish = () => {
  const { k, L } = X, now = today();
  snd("end");
  X.pass = !L.test || X.first >= L.q.length - 1;
  if (k === "review") for (const e of L.q) { const [l, i] = e.ref.split(":"); S.due = answered(S.due, l, +i, !X.back.has(e.ref), now); }
  else if (X.pass) {
    if (L.note && !S.notes.includes(k)) S.notes.push(k);
    const i = L.test ? null : keeper(k), had = S.due.some((d) => d.l === k);
    if (i != null && !had) S.due = answered(S.due, k, i, false, now);
    for (const r of X.back) { const [l, j] = r.split(":"); S.due = answered(S.due, l, +j, false, now); }
    if (k === "skip" && S.done < 3) { S.done = 3; S.at = null; X.up = 1; }
    else if (k === key(S.done)) { S.done++; X.up = S.done % 3 === 0; }
  }
  /* A day counts when something was finished, once. */
  if (X.pass && !S.days.includes(now)) { S.days.push(now); X.day = 1; }
  save(); go("end");
};

/* ---------- moves ---------- */
/* The Back button of the phone goes to the machine first, then leaves. */
const isHome = (n) => n === "learn" || n === "hello" || n === "back";
const home = () => (S.done || S.at || S.lev != null ? "learn" : "hello");
/* A page reloaded inside a lesson still has that lesson's step in the history: `go` takes it back. */
let deep = !!window.history.state?.school, skipPop = false, opener = null;
const close = () => { $(".sheet")?.remove(); app.inert = false; opener?.isConnected && opener.focus(); opener = null; };
const go = (n, quiet) => {
  if (n === "quit") return sheet(`<h2 tabindex="-1">Stop here?</h2><p class="mut">${X.L.test || X.k === "review" ? "Next time, these questions start again from the first one." : "Next time, you come back to this same question."}</p><button class="btn" data-close>Keep going</button><button class="btn q" data-go="learn">Stop for now</button>`);
  opener = null; close();
  if (n === "learn") n = home();
  if (!quiet) {
    if (!isHome(n) && !deep) { window.history.pushState({ ...window.history.state, school: 1 }, ""); deep = true; }
    else if (isHome(n) && deep) { deep = false; skipPop = true; window.history.back(); }
  }
  const first = !scr;
  scr = n; app.innerHTML = V[n]();
  if (n === "lesson" || n === "four") { const e = cur(); K[e.k].on?.(e); }
  if (!first) { window.scrollTo(0, 0); $("h1,h2", app)?.focus({ preventScroll: true }); }
};
const sheet = (h) => {
  const from = document.activeElement; opener = null; close();
  const d = document.createElement("div"); d.className = "sheet"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "true");
  d.innerHTML = `<div>${h}</div>`; host.append(d); app.inert = true; opener = from;
  const t = $("h2", d); if (t) { t.id = "sheet-title"; d.setAttribute("aria-labelledby", "sheet-title"); t.focus(); }
};
const copied = (b, text) => {
  const say1 = (t) => { b.textContent = t; };
  const no = () => say1("Not copied. Select the page above.");
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => say1("Copied"), no); else no();
};
const told = (t) => { const p = $("#said"); if (p) p.textContent = t; };
on(host, "click", (ev) => {
  const b = ev.target.closest("button");
  if (!b) { if (ev.target.classList.contains("sheet")) close(); return; }
  const d = b.dataset;
  if ("close" in d) return close();
  if (b.id === "chk") return scr === "four" ? check4() : check();
  if ("later" in d) return next4();
  if (d.nb) return sheet(`<h2 tabindex="-1">My notebook</h2>${page(d.nb)}<button class="btn" data-close>Close</button>`);
  if (d.fi) return sheet(`<h2 tabindex="-1">${FOUR[d.fi].d}</h2><textarea id="fl" maxlength="600" aria-label="Your sentence" translate="no">${esc(S.four.say[d.fi] ?? "")}</textarea><button class="btn" data-fs="${d.fi}">Save</button>`);
  if (d.fs) { S.four.say[d.fs] = $("#fl").value.trim(); save(); return go("file"); }
  if ("again4" in d) { S.four = { i: 0, a: [], say: S.four.say }; save(); return go("four"); }
  if ("copy4" in d) return copied(b, txt4());
  if ("end" in d) return proof() ? begin(proof()) : go(X.up ? "part" : X.day ? "streak" : X.k === "review" ? "practise" : "learn");
  if ("help" in d) { X.help = 1; $("#hp").innerHTML = `<div class="how"><b>Another example, solved</b><ul>${cur().ex.map((x) => `<li>${x}</li>`).join("")}</ul><p class="sm mut">Now do yours.</p></div>`; return $("#n")?.focus(); }
  if ("review" in d) return review();
  if (d.lesson) return begin(d.lesson);
  if (d.lev) { S.lev = +d.lev; save(); snd("tap"); return go("go1"); }
  if (d.av) { S.av = { ...face(), [d.av]: typeof AV0[d.av] === "number" ? +d.v : d.v }; save(); const y = window.scrollY; app.innerHTML = V.avatar(); window.scrollTo(0, y); return $(`[data-av="${d.av}"][data-v="${d.v}"]`)?.focus({ preventScroll: true }); }
  if ("sound" in d) { setSoundEnabled(!soundEnabled()); const y = window.scrollY; app.innerHTML = V.me(); window.scrollTo(0, y); return $("[data-sound]").focus({ preventScroll: true }); }
  if ("copy" in d) {
    const url = URL.createObjectURL(new Blob([backupText()], { type: "application/json" })), a = document.createElement("a");
    a.href = url; a.download = `4tunhub-academy-${today()}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    return told("Saved. Open this page on the other device, and choose Load a copy.");
  }
  if ("load" in d) return $("#file").click();
  if ("wipe" in d) return sheet('<h2 tabindex="-1">Delete your progress here?</h2><p class="mut">Your parts, your notebook, your design file and your avatar go away from this device. A saved copy is not touched. The basics keep their own progress.</p><button class="btn" data-close>Keep everything</button><button class="btn q" data-wiped>Delete it</button>');
  if ("wiped" in d) { forgetSchool(); S = empty(); X = null; return go("learn"); }
  if (d.stage) {
    const i = +d.stage, x = STAGES[i], s = stage();
    return sheet(`<p class="sm mut">Stage ${i + 1}. ${x.t}</p><h2 tabindex="-1">${x.q}</h2><ul class="card">${x.l.map((l, j) => { const f = i * 3 + j < S.done; return `<li class="${f ? "d" : ""}"><span class="dot">${f ? IC.check : ""}</span><span class="grow">${l}</span>${f ? `<button class="lk" data-lesson="${KEYS[i * 3 + j]}">Do it again</button>` : ""}</li>`; }).join("")}</ul><p class="mut">After it, you can ${x.can}.</p>${i === s ? `<button class="btn" data-lesson="${key(S.done)}">Continue</button><button class="btn q" data-close>Close</button>` : `<button class="btn q" data-close>${i > s ? "Finish the stages before it first" : "Close"}</button>`}`);
  }
  if (d.o != null && X && (scr === "lesson" || scr === "four") && X.st === "ask") {
    const w = K[cur().k];
    $$("[data-o]").forEach((x) => x.setAttribute("aria-pressed", x === b)); snd("tap");
    if (w.tap) return w.tap(+d.o);
    ready(+d.o); if (w.now) check(); return;
  }
  if (d.go) go(d.go);
});
on(host, "input", (e) => { if (e.target.id === "nm") { S.name = e.target.value.trim().slice(0, 40); save(); } });
on(host, "change", async (e) => {
  if (e.target.id !== "file") return;
  const f = e.target.files?.[0]; e.target.value = "";
  if (!f) return;
  const saved = f.size < 1e6 ? parseBackup(await f.text()) : null;
  if (!saved) return told("This is not a saved copy from 4TUNHub.");
  if (!window.confirm(T("Replace the progress on this device with the copy?"))) return;
  restore(saved); S = structuredClone(readSaved()); go("me"); told("Loaded. Everything is back.");
});
on(document, "keydown", (e) => { if (e.key === "Escape" && $(".sheet")) close(); });
on(window, "popstate", () => { if (skipPop) { skipPop = false; return; } if (deep) { deep = false; go("learn", true); } });

/* After three days away, a word first. */
const last = [...S.days].sort().at(-1);
go(S.done && last && dayNumber(today()) - dayNumber(last) >= 3 ? "back" : "learn", !deep);
return () => { end.abort(); watch?.disconnect(); ac?.close(); host.innerHTML = ""; };
}
