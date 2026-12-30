import { Component } from "react";

import { getCaseStudy, getNextCaseStudy } from "@/data/case-studies";
import { profile } from "@/data/profile";
import { HIRE_PROMPT } from "@/data/prompts";
import { projects } from "@/data/projects";
import { track } from "@/lib/analytics";
import { CaseStudy } from "./case-study";
import { Chat } from "./chat";
import { paintOrb } from "./orb";
import { BackButton, Cover, OptionPill, plainClick } from "./pieces";
import { Talk } from "./talk";

// Everything comes out of the orb. One component owns the four screens because
// each change of screen is a single continuous movement between two of them.
//
//   home     /                       cases   /#work
//   project  /case-studies/{slug}    chat    /#ask

const SETTLE = "cubic-bezier(.2,.8,.2,1)";
const BOX = 540; // the orb's canvas, in CSS pixels, at full size
const MID = 260; // the height of its centre when it hasn't been moved
const CASES = { x: 0, y: -164, s: 0.36, e: 1 };
const DROP = "inset(8% 16.5% round 400px)"; // a cover closed down to a drop
const BEAD = "inset(0px calc(50% - 34px) round 34px)"; // the question box closed to a bead
const STRIP = "inset(0px calc(0% - 0px) round 34px)";
const HOME_TITLE = "Apramit Pradhan | AI Product Designer Portfolio";
const RECENT = 4000; // an answer newer than this is spoken word by word

const STUDIES = projects.map((p) => getCaseStudy(p.id)).filter(Boolean);
const count = ["No", "One", "Two", "Three", "Four", "Five", "Six"][STUDIES.length] || STUDIES.length;

function readUrl() {
  const m = window.location.pathname.match(/^\/case-studies\/([\w-]+)\/?$/);
  if (m) {
    const pick = STUDIES.findIndex((s) => s.slug === m[1]);
    return pick < 0 ? { view: "cases", pick: 0 } : { view: "project", pick };
  }
  const view = { "#work": "cases", "#ask": "chat" }[window.location.hash] || "home";
  return { view, pick: 0 };
}

const urlFor = (view, pick) =>
  ({ home: "/", cases: "/#work", chat: "/#ask" })[view] || `/case-studies/${STUDIES[pick].slug}`;

const fade = (el, ms = 180) => el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms, fill: "forwards" });
const rise = (el, delay, from = 12, ms = 420) =>
  el.animate([{ opacity: 0, transform: `translateY(${from}px)` }, { opacity: 1, transform: "none" }], {
    duration: ms,
    delay,
    easing: SETTLE,
    fill: "backwards",
  });

export class Stage extends Component {
  constructor(props) {
    super(props);
    const { view, pick } = readUrl();
    this.state = { view, pick, from: null, moving: false, draft: "", auto: false, speaking: null, talk: null, seen: false };
    this.t = 7;
    this.timers = [];
    this.lanes = [];
    this.arts = [];
    this.cards = [];
    this.asked = new Set();
    this.origin = null; // "chat" when a project was opened from the conversation
    this.orb = { ...this.rest(view), vx: 0, vy: 0, vs: 0 };
    this.goal = this.rest(view);

    const keep = (key) => (el) => {
      this[key] = el;
    };
    this.refs_ = {
      root: keep("root"),
      box: keep("box"),
      orb: keep("canvas"),
      glow: keep("glow"),
      home: keep("home"),
      cases: keep("casesEl"),
      casesTitle: keep("casesTitle"),
      btnCases: keep("btnCases"),
      btnChat: keep("btnChat"),
      project: keep("projectEl"),
      hero: keep("hero"),
      projectTitle: keep("projectTitle"),
      next: keep("nextArt"),
      chat: keep("chatEl"),
      log: keep("log"),
      form: keep("form"),
      input: keep("input"),
      film: keep("film"),
    };
    this.cardRefs = STUDIES.map((_, i) => ({
      lane: (el) => (this.lanes[i] = el),
      art: (el) => (this.arts[i] = el),
      card: (el) => (this.cards[i] = el),
    }));
  }

  componentDidMount() {
    this.mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.onMotion = () => this.play();
    this.onResize = () => {
      this.size();
      if (!this.state.moving) this.goal = this.rest(this.state.view);
      if (this.mq.matches) this.settle();
    };
    this.onPop = () => this.jump(readUrl());
    this.mq.addEventListener("change", this.onMotion);
    window.addEventListener("resize", this.onResize);
    window.addEventListener("popstate", this.onPop);
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    this.size();
    this.settle();
    this.play();
    this.arrive();
    if (this.state.view === "project") this.toSection(window.location.hash);
  }

  componentDidUpdate(prev) {
    if (prev.messages !== this.props.messages) this.heard(prev.messages);
    if (prev.isTyping !== this.props.isTyping && this.props.isTyping) this.goal.e = 7;
    if (this.pending) {
      const go = this.pending;
      this.pending = null;
      go();
    }
  }

  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.stopSection?.();
    this.film?.pause();
    this.mq.removeEventListener("change", this.onMotion);
    window.removeEventListener("resize", this.onResize);
    window.removeEventListener("popstate", this.onPop);
  }

  after(ms, fn) {
    this.timers.push(setTimeout(fn, ms));
  }

  /* ---- where the orb rests ---- */

  // On the home screen the orb takes whatever height the words and options leave.
  homeSpot() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const below = w <= 760 ? 440 : w <= 960 ? 490 : 285; // words and options, see skein.css
    const s = Math.min(1, Math.max(0.56, (h - below - 45) / 451), Math.max(0.56, (w - 24) / 430));
    const spare = Math.max(0, h - below - 45 - 451 * s);
    return { x: 0, y: 45 + 215 * s + spare * 0.4 - MID, s, e: 1 };
  }
  // How wide his face is while he answers; the orb opens into a rim around it.
  get face() {
    return Math.round(Math.max(108, Math.min(window.innerWidth <= 760 ? 148 : 176, window.innerHeight * 0.22)));
  }
  chatSpot(talking = this.props.messages.length > 0) {
    if (this.state.talk) return { x: 0, y: 20 + this.face / 2 - MID, s: (this.face * 1.16) / 430, e: 2 };
    return talking ? { x: 0, y: -202, s: 0.24, e: 1 } : { x: 0, y: -112, s: 0.5, e: 1 };
  }
  rest(view) {
    if (view === "home") return this.homeSpot();
    if (view === "cases") return { ...CASES };
    if (view === "chat") return this.chatSpot();
    return { x: 0, y: -40, s: 0, e: 1 };
  }
  get homeMid() {
    return MID + this.homeSpot().y;
  }
  size() {
    const { y, s } = this.homeSpot();
    this.root?.style.setProperty("--home-top", `${Math.round(MID + y + 236 * s)}px`);
    this.root?.style.setProperty("--face", `${this.face}px`);
  }
  settle() {
    Object.assign(this.orb, this.goal, { vx: 0, vy: 0, vs: 0 });
    this.place();
    this.draw();
  }

  /* ---- moving between screens ---- */

  go(view, pick = this.state.pick, hash = "") {
    const url = urlFor(view, pick) + hash;
    if (url !== window.location.pathname + window.location.hash) window.history.pushState({}, "", url);
    if (view === "project") track(`/view/case-study/${STUDIES[pick].slug}`);
  }
  arrive() {
    const { view, pick } = this.state;
    document.title =
      view === "project" ? `${STUDIES[pick].title} Case Study — Apramit Pradhan, AI Product Designer` : HOME_TITLE;
  }
  toTop() {
    window.scrollTo(0, 0);
  }
  focusOn(view) {
    const back = this.cameFrom;
    this.cameFrom = null;
    const el = {
      project: () => this.projectTitle,
      cases: () => (back != null ? this.cards[back] : this.casesTitle),
      chat: () => (window.matchMedia("(pointer: fine)").matches ? this.input : null),
      home: () => (this.pressed?.isConnected ? this.pressed : null),
    }[view]();
    el?.focus({ preventScroll: true });
  }
  done(view) {
    this.setState({ moving: false, from: null });
    this.goal.e = 1;
    this.focusOn(view);
  }

  // No choreography: the browser's Back button, deep links and Reduce Motion.
  jump({ view, pick }, hash = window.location.hash) {
    if (view === this.state.view && (view !== "project" || pick === this.state.pick)) {
      if (view === "project") this.toSection(hash);
      return;
    }
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.hush();
    this.pending = () => {
      this.toTop();
      this.goal = this.rest(view);
      if (this.mq.matches) this.settle();
      this.arrive();
      this.focusOn(view);
      if (view === "project") this.toSection(hash);
      if (view === "chat") this.follow(true);
    };
    this.setState({ view, pick, from: null, moving: false, ...(this.state.auto && { auto: false, draft: "" }) });
  }

  show(view, pressed) {
    if (this.state.moving || this.state.view === view) return;
    if (pressed) this.pressed = pressed;
    const old = this.state.view;
    this.origin = null;
    this.hush();
    this.go(view);
    const auto = view === "chat" && !this.busy && !this.state.draft.trim() && !this.pitched;
    if (this.mq.matches) {
      this.jump({ view, pick: this.state.pick });
      if (auto) {
        this.setState({ auto });
        this.after(400, this.typeHire);
      }
      return;
    }
    this.pending = () => {
      this.arrive();
      if (view === "home") {
        if (old === "chat") this.leaveChat();
        else this.leaveCases();
      } else this.enter(view);
    };
    if (auto) this.warmUp();
    this.setState({ view, from: old, moving: true, auto });
  }

  // How far cover i is from a point on the orb's axis, at height `from`.
  drop(i, from) {
    const root = this.root.getBoundingClientRect();
    const b = this.arts[i].getBoundingClientRect();
    return { x: root.left + root.width / 2 - b.left - b.width / 2, y: from - (b.top + b.height / 2 - root.top) };
  }

  enter(view) {
    const btn = this.pressed;
    const rest = this.rest(view);
    const mid = this.homeMid;
    window.scrollTo({ top: 0, behavior: "smooth" });

    // 1. the pressed pill closes down to its icon and is drawn into the orb
    const root = this.root.getBoundingClientRect();
    const b = btn.getBoundingClientRect();
    const dx = root.left + root.width / 2 - b.left - 48;
    const dy = mid - (b.top + b.height / 2 - root.top);
    const pad = (b.height - 58) / 2;
    btn.style.transformOrigin = "48px 50%";
    btn.animate(
      [
        { clipPath: "inset(0px 0px 0px 0px round 46px)" },
        { clipPath: `inset(${pad}px calc(100% - 77px) ${pad}px 19px round 40px)` },
      ],
      { duration: 240, easing: SETTLE, fill: "forwards" }
    );
    btn.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: `translate(${dx * 0.75}px,${dy * 0.72}px) scale(.8)`, opacity: 1, offset: 0.8 },
        { transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: 0 },
      ],
      { duration: 360, delay: 170, easing: "cubic-bezier(.6,0,.9,.4)", fill: "forwards" }
    );
    this.home.querySelectorAll(".sk-out").forEach((el, i) => {
      if (el === btn) return;
      el.animate(
        [{ opacity: 1, transform: "none" }, { opacity: 0, transform: `translateY(${i < 2 ? -14 : 18}px)` }],
        { duration: 240, delay: i * 25, easing: "ease-in", fill: "forwards" }
      );
    });

    // 2. the orb swallows it, swells, then lifts away
    const full = this.homeSpot();
    this.goal = { ...full, s: full.s * 0.93, e: 2.5 };
    this.after(500, () => {
      this.orb.vs = 3.2 * full.s;
      this.goal = { ...full, e: 6 };
    });
    this.after(640, () => {
      this.goal = { ...rest, e: 3 };
    });

    // 3. what the visitor asked for falls out of it
    if (view === "chat") {
      this.pourChat(mid, 600);
      this.after(1700, () => {
        this.done("chat");
        if (this.state.auto) this.after(200, this.typeHire);
      });
    } else {
      this.pourCases(mid, 600);
      this.after(1920, () => this.done("cases"));
    }
  }

  // Drops leave the orb's axis at height `from`, travel on curves and open into covers.
  pourCases(from, base) {
    this.arts.forEach((art, i) => {
      const d = this.drop(i, from);
      const delay = base + i * 85;
      this.lanes[i].animate([{ transform: `translateX(${d.x}px)` }, { transform: "none" }], {
        duration: 640,
        delay,
        easing: "cubic-bezier(.5,0,.2,1)",
        fill: "backwards",
      });
      art.animate(
        [
          { transform: `translateY(${d.y}px) scale(.16)`, clipPath: DROP, opacity: 0, easing: "cubic-bezier(.45,0,.3,1)" },
          { transform: `translateY(${d.y * 0.86}px) scale(.3)`, clipPath: DROP, opacity: 1, offset: 0.16, easing: "cubic-bezier(.45,0,.3,1)" },
          { transform: "translateY(0px) scale(.5)", clipPath: DROP, opacity: 1, offset: 0.58, easing: SETTLE },
          { transform: "translateY(0px) scale(1)", clipPath: "inset(0% 0% round 28px)", opacity: 1 },
        ],
        { duration: 1060, delay, fill: "backwards" }
      );
    });
    this.casesEl.querySelectorAll(".sk-in").forEach((el, i) => rise(el, base + 300 + i * 50, 10));
    this.casesEl.querySelectorAll(".sk-words").forEach((el, i) => rise(el, base + 730 + i * 85));
  }

  // One drop falls to the foot of the page and stretches into the question box.
  pourChat(from, base) {
    const root = this.root.getBoundingClientRect();
    const b = this.form.getBoundingClientRect();
    const y = from - (b.top + b.height / 2 - root.top);
    this.follow(true);
    this.form.animate(
      [
        { transform: `translateY(${y}px) scale(.5)`, clipPath: BEAD, opacity: 0, easing: "cubic-bezier(.55,0,.8,.5)" },
        { transform: `translateY(${y * 0.85}px) scale(.9)`, clipPath: BEAD, opacity: 1, offset: 0.14, easing: "cubic-bezier(.55,0,.8,.6)" },
        { transform: "translateY(0px) scale(1.12,.86)", clipPath: BEAD, opacity: 1, offset: 0.55, easing: SETTLE },
        { transform: "none", clipPath: STRIP, opacity: 1 },
      ],
      { duration: 940, delay: base, fill: "backwards" }
    );
    [...this.form.children].forEach((el) =>
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, delay: base + 700, fill: "backwards" })
    );
    this.chatEl.querySelectorAll(".sk-say, .sk-chip").forEach((el, i) => rise(el, base + 420 + i * 65));
  }

  leaveCases() {
    const mid = this.homeMid;
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.casesEl.querySelectorAll(".sk-in, .sk-words").forEach((el) => fade(el, 160));
    const easing = "cubic-bezier(.5,0,.7,.6)";
    this.arts.forEach((art, i) => {
      const d = this.drop(i, mid);
      const timing = { duration: 520, delay: (this.arts.length - 1 - i) * 45, easing, fill: "both" };
      this.lanes[i].animate(
        [{ transform: "none" }, { transform: "none", offset: 0.3 }, { transform: `translateX(${d.x}px)` }],
        timing
      );
      art.animate(
        [
          { transform: "translateY(0px) scale(1)", clipPath: "inset(0% 0% round 28px)", opacity: 1 },
          { transform: "translateY(0px) scale(.46)", clipPath: DROP, opacity: 1, offset: 0.45 },
          { transform: `translateY(${d.y * 0.9}px) scale(.24)`, clipPath: DROP, opacity: 1, offset: 0.88 },
          { transform: `translateY(${d.y}px) scale(.12)`, clipPath: DROP, opacity: 0 },
        ],
        timing
      );
    });
    this.homeAgain();
  }

  leaveChat() {
    const root = this.root.getBoundingClientRect();
    const b = this.form.getBoundingClientRect();
    const y = this.homeMid - (b.top + b.height / 2 - root.top);
    this.chatEl.querySelectorAll(".sk-say, .sk-chip").forEach((el) => fade(el));
    [...this.form.children].forEach((el) => fade(el, 120));
    this.form.animate(
      [
        { transform: "none", clipPath: STRIP, opacity: 1 },
        { transform: "none", clipPath: BEAD, opacity: 1, offset: 0.42, easing: "cubic-bezier(.5,0,.8,.5)" },
        { transform: `translateY(${y}px) scale(.4)`, clipPath: BEAD, opacity: 0 },
      ],
      { duration: 540, easing: "cubic-bezier(.4,0,.3,1)", fill: "forwards" }
    );
    this.homeAgain();
  }

  homeAgain() {
    const full = this.homeSpot();
    this.after(130, () => {
      this.goal = { ...full, s: full.s * 0.9, e: 3 };
    });
    this.after(520, () => {
      this.orb.vs = 2 * full.s;
      this.goal = full;
    });
    this.home.querySelectorAll(".sk-out").forEach((el, i) => rise(el, 520 + i * 60));
    this.after(1000, () => this.done("home"));
  }

  /* ---- into a project, on to the next one, and back out ---- */

  // The other covers and the orb dive into the chosen cover, which then opens.
  openCase(i) {
    if (this.state.moving) return;
    this.origin = null;
    this.go("project", i);
    if (this.mq.matches) return this.jump({ view: "project", pick: i }, "");
    this.setState({ moving: true });
    const root = this.root.getBoundingClientRect();
    const b = this.arts[i].getBoundingClientRect();
    const cx = b.left + b.width / 2;
    const cy = b.top + b.height / 2;
    this.casesEl.querySelectorAll(".sk-in, .sk-words").forEach((el) => fade(el));
    this.arts.forEach((art, j) => {
      if (j === i) {
        this.lanes[j].style.zIndex = 1;
        art.animate(
          [
            { transform: "scale(1)" },
            { transform: "scale(.93)", offset: 0.55, easing: "cubic-bezier(.3,0,.2,1)" },
            { transform: "scale(1.04)" },
          ],
          { duration: 520, easing: "ease-out", fill: "forwards" }
        );
        return;
      }
      const o = art.getBoundingClientRect();
      const to = `translate(${cx - o.left - o.width / 2}px,${cy - o.top - o.height / 2}px)`;
      art.animate(
        [
          { transform: "none", clipPath: "inset(0% 0% round 28px)", opacity: 1 },
          { transform: "scale(.42)", clipPath: DROP, opacity: 1, offset: 0.45, easing: "cubic-bezier(.6,0,.9,.5)" },
          { transform: `${to} scale(.14)`, clipPath: DROP, opacity: 0.9, offset: 0.96 },
          { transform: `${to} scale(.1)`, clipPath: DROP, opacity: 0 },
        ],
        { duration: 440, easing: "cubic-bezier(.3,0,.3,1)", fill: "forwards" }
      );
    });
    this.goal = { x: cx - root.left - root.width / 2, y: cy - root.top - MID, s: 0.05, e: 5 };
    this.after(530, () => this.unfoldFrom(this.arts[i], i));
  }

  openFromChat = (href, art) => {
    if (this.state.moving || this.busy) return;
    this.hush();
    const [path, section] = href.split("#");
    const pick = STUDIES.findIndex((s) => path.endsWith(`/${s.slug}`));
    if (pick < 0) return;
    const hash = section ? `#${section}` : "";
    this.origin = "chat";
    this.kept = this.log?.scrollTop;
    this.go("project", pick, hash);
    if (this.mq.matches || !art) return this.jump({ view: "project", pick }, hash);
    this.setState({ moving: true });
    this.chatEl.querySelectorAll(".sk-say, .sk-chip, form").forEach((el) => fade(el, 200));
    this.goal = { x: 0, y: -202, s: 0, e: 4 };
    this.after(210, () => this.unfoldFrom(art, pick));
  };

  nextCase = () => {
    if (this.state.moving) return;
    const pick = STUDIES.indexOf(getNextCaseStudy(STUDIES[this.state.pick].slug));
    this.go("project", pick);
    if (this.mq.matches) return this.jump({ view: "project", pick }, "");
    this.setState({ moving: true });
    this.fades = [...this.projectEl.querySelectorAll(".sk-word"), this.hero].map((el) => fade(el, 200));
    this.after(210, () => this.unfoldFrom(this.nextArt, pick));
  };

  unfoldFrom(art, pick) {
    const src = art.getBoundingClientRect();
    const img = art.querySelector("img").getBoundingClientRect();
    const zoom = this.shown(art);
    Object.assign(this.orb, { s: 0, vs: 0 });
    this.goal = this.rest("project");
    this.pending = () => this.unfold(src, img.width * zoom);
    this.setState({ view: "project", pick, from: null });
  }

  // How wide the picture itself is drawn, as a share of its <img> box.
  shown(art) {
    const img = art.querySelector("img");
    const { naturalWidth: nw, naturalHeight: nh, offsetWidth: w, offsetHeight: h } = img;
    if (!nw || !nh) return 1;
    const scale = art.dataset.fit === "contain" ? Math.min(w / nw, h / nh) : Math.max(w / nw, h / nh);
    return (nw * scale) / w;
  }

  // The banner starts as the cover that was pressed, in the same place and with
  // the picture at the same size, and grows to its full width from there.
  unfold(src, picture) {
    this.toTop();
    this.arrive();
    (this.fades || []).forEach((f) => f.cancel());
    this.fades = [];
    const hero = this.hero;
    const img = hero.querySelector("img");
    const b = hero.getBoundingClientRect();
    const z = Math.max(src.width / b.width, src.height / b.height);
    const ix = Math.max(0, ((b.width - src.width / z) / 2 / b.width) * 100);
    const iy = Math.max(0, ((b.height - src.height / z) / 2 / b.height) * 100);
    const dx = src.left + src.width / 2 - b.left - b.width / 2;
    const dy = src.top + src.height / 2 - b.top - b.height / 2;
    const timing = { duration: 820, easing: "cubic-bezier(.5,0,.1,1)", fill: "backwards" };
    hero.animate(
      [
        { transform: `translate(${dx}px,${dy}px) scale(${z})`, clipPath: `inset(${iy}% ${ix}% round ${28 / z}px)` },
        { transform: "none", clipPath: "inset(0% 0% round 32px)" },
      ],
      timing
    );
    const start = () => {
      const full = img.offsetWidth * this.shown(hero) * z;
      const k = full ? picture / full : 1;
      img.animate([{ transform: `scale(${k})` }, { transform: "none" }], timing);
    };
    if (img.complete) start();
    [...this.projectEl.querySelectorAll(".sk-word")].slice(0, 12).forEach((el, i) => rise(el, 480 + Math.min(i, 5) * 70, i ? 22 : 0, 520));
    this.after(1050, () => this.done("project"));
  }

  closeCase = () => {
    if (this.state.moving) return;
    const i = this.state.pick;
    const view = this.origin === "chat" ? "chat" : "cases";
    this.go(view);
    this.cameFrom = i;
    if (this.mq.matches) return this.jump({ view, pick: i });
    this.setState({ moving: true });
    this.toTop();
    const h = this.hero;
    const w = h.offsetWidth;
    const t = h.offsetHeight;
    const mid = h.offsetTop + t / 2;
    const side = Math.max(0, ((w - t) / 2 / w) * 100);
    this.projectEl.querySelectorAll(".sk-word, .sk-next").forEach((el) => fade(el));
    h.animate(
      [
        { transform: "none", clipPath: "inset(0% 0% round 32px)" },
        { transform: "scale(.6)", clipPath: `inset(0% ${side}% round 400px)`, offset: 0.6 },
        { transform: "scale(.12)", clipPath: `inset(0% ${side}% round 400px)` },
      ],
      { duration: 460, easing: "cubic-bezier(.5,0,.6,.7)", fill: "forwards" }
    );
    this.after(460, () => {
      Object.assign(this.orb, { x: 0, y: mid - MID, s: 0.1, vs: 3, vy: 0, vx: 0 });
      this.goal = { ...this.rest(view), e: 3 };
      this.pending = () => {
        this.arrive();
        if (view === "chat") {
          if (this.log) this.log.scrollTop = this.kept || 0;
          this.chatEl.querySelectorAll(".sk-say, .sk-chip, form").forEach((el, n) => rise(el, 160 + n * 60, 14));
        } else this.pourCases(mid, 40);
      };
      this.setState({ view, from: null });
      this.after(view === "chat" ? 760 : 1360, () => this.done(view));
    });
  };

  // Links such as /case-studies/fitlyn#research. Pictures above the section are
  // still loading, so keep it in place until the page settles or the reader moves.
  toSection(hash) {
    this.stopSection?.();
    const id = (hash || "").slice(1);
    if (!id || !STUDIES[this.state.pick].sections.some((s) => s.id === id)) return;
    const jump = () => document.getElementById(id)?.scrollIntoView({ block: "start" });
    requestAnimationFrame(jump);
    const watch = new ResizeObserver(jump);
    watch.observe(document.body);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"];
    const timer = setTimeout(() => this.stopSection?.(), 3000);
    this.stopSection = () => {
      clearTimeout(timer);
      watch.disconnect();
      events.forEach((e) => window.removeEventListener(e, this.stopSection));
      this.stopSection = null;
    };
    events.forEach((e) => window.addEventListener(e, this.stopSection, { passive: true }));
  }

  /* ---- the conversation ---- */

  get busy() {
    return this.props.isTyping || !!this.state.speaking;
  }

  get pitched() {
    return this.props.messages.some((m) => m.type === HIRE_PROMPT.key);
  }

  // "Why hire me?" types its question into the box and sends it. Editing the box,
  // asking something else or leaving the chat stops it.
  typeHire = () => {
    const { label } = HIRE_PROMPT;
    let n = 0;
    const tick = () => {
      if (!this.state.auto) return;
      if (this.state.view !== "chat" || this.state.moving) return this.setState({ auto: false, draft: "" });
      if (n === label.length) return this.ask(label, undefined, this.form);
      n = this.mq.matches ? label.length : n + 1;
      this.setState({ draft: label.slice(0, n) });
      this.after(n === label.length ? 420 : 38, tick);
    };
    tick();
  };

  ask = (text, key, source) => {
    if (this.state.auto && !key) {
      // also covers a visitor who presses Enter before the typing finishes
      text = HIRE_PROMPT.label;
      key = HIRE_PROMPT.key;
      this.asked.add("why-hire"); // the same question in other words
    }
    const clean = text.trim();
    if (!clean || this.busy || this.state.moving) {
      this.input?.focus();
      return;
    }
    if (key) this.asked.add(key);
    this.from = source?.getBoundingClientRect();
    this.setState({ draft: "", auto: false });
    this.hush();
    this.props.send(clean, key);
  };

  heard(before) {
    const { messages } = this.props;
    const last = messages[messages.length - 1];
    if (!last || messages.length <= before.length) return;
    if (last.role === "user") {
      if (this.state.view === "chat") this.goal = { ...this.chatSpot(true), e: 7 };
      if (this.mq.matches) this.settle();
      this.follow(true);
      this.lift(before.length === 0);
      this.after(430, () => {
        this.orb.vs += 1.4;
      });
      return;
    }
    if (this.mq.matches || !last.text || Date.now() - (last.at || 0) > RECENT) {
      this.goal.e = 1;
      this.follow();
      return;
    }
    this.speak(last);
    if (last.type === HIRE_PROMPT.key && !this.state.seen && this.state.view === "chat") this.present();
  }

  /* ---- he answers "Why hire me?" himself ---- */

  // Browsers only allow sound that starts from a click, and the answer comes a few
  // seconds after it. Starting the film in the click and pausing it at once earns
  // that permission (its first half second is silent) and begins the download.
  warmUp() {
    this.film.muted = false;
    this.film.play().then(() => this.live || this.film.pause(), () => {});
  }

  present = () => {
    const film = this.film;
    this.live = true;
    film.muted = false;
    film.currentTime = 0;
    film.play().catch((e) => {
      if (!this.live || e.name === "AbortError") return;
      film.muted = true; // sound was refused: start silent, with captions
      film.play().catch(this.hush);
    });
  };

  onPlaying = () => {
    if (!this.live || this.state.talk) return;
    this.setState({ talk: this.film.muted ? "quiet" : "on", seen: true }, () => {
      this.goal = this.chatSpot();
      if (this.mq.matches) this.settle();
    });
  };

  onSound = () => {
    const film = this.film;
    if (this.state.talk === "quiet") {
      film.currentTime = 0; // they missed the start
      this.setState({ talk: "on" });
    }
    film.muted = !film.muted;
  };

  // Ends it, whether he finished, was skipped, or the visitor moved on.
  hush = () => {
    if (!this.live) return;
    this.live = false;
    this.film?.pause();
    if (!this.state.talk) return;
    this.setState({ talk: null }, () => {
      if (this.state.view !== "chat" || this.state.moving) return;
      this.goal = this.chatSpot();
      if (this.mq.matches) this.settle();
    });
  };

  // The question rises out of the suggestion or the box it came from.
  lift(first) {
    const bubble = [...(this.log?.querySelectorAll(".sk-question") || [])].pop();
    if (!bubble || !this.from || this.mq.matches) return;
    const r = bubble.getBoundingClientRect();
    const x = this.from.left + Math.min(this.from.width, r.width) / 2 - r.left - r.width / 2;
    const y = this.from.top + this.from.height / 2 - r.top - r.height / 2;
    bubble.animate(
      [{ transform: `translate(${x}px,${y}px) scale(.92)`, opacity: 0.3 }, { transform: "none", opacity: 1 }],
      { duration: first ? 620 : 480, easing: "cubic-bezier(.3,0,.1,1)" }
    );
  }

  // The answer appears word by word while the orb beats gently.
  speak(msg) {
    const words = msg.text.split(" ");
    this.goal.e = 3;
    let n = 0;
    const tick = () => {
      n = Math.min(words.length, n + 1);
      this.pending = () => this.follow();
      this.setState({ speaking: { id: msg.id, shown: n } });
      if (n % 5 === 0) this.orb.vs += 0.35;
      if (n < words.length) return this.after(/[.:,?]$/.test(words[n - 1]) ? 95 : 26, tick);
      this.after(220, () => {
        this.goal.e = 1;
        this.pending = () => {
          this.follow();
          this.chatEl?.querySelectorAll(".sk-chip").forEach((el, i) => rise(el, 160 + i * 60, 8, 360));
        };
        this.setState({ speaking: null });
      });
    };
    tick();
  }

  // Keep the newest words in view unless the reader has scrolled up, but stop once
  // the question reaches the top, so a long answer is read from its first line.
  follow(force) {
    const l = this.log;
    if (!l) return;
    if (force) this.stick = true;
    if (!l.watched) {
      l.watched = true;
      l.addEventListener("scroll", () => (this.stick = l.scrollHeight - l.scrollTop - l.clientHeight < 90), { passive: true });
      // pictures inside an answer load late and make it taller
      l.addEventListener("load", () => this.follow(), true);
    }
    if (this.stick === false) return;
    const asked = [...l.querySelectorAll(".sk-question")].pop();
    const top = asked ? asked.offsetTop - l.firstElementChild.offsetTop - 28 : Infinity; // 28: the faded edge
    l.scrollTop = Math.min(l.scrollHeight, top);
  }

  /* ---- drawing the orb ---- */

  place() {
    if (!this.box) return;
    const { x, y, s } = this.orb;
    this.box.style.transform = `translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${Math.max(0, s).toFixed(4)})`;
  }

  play() {
    cancelAnimationFrame(this.raf);
    if (this.mq.matches) {
      this.settle();
      return;
    }
    const gap = window.matchMedia("(pointer: coarse)").matches ? 30 : 15;
    let last = 0;
    const loop = (now) => {
      this.raf = requestAnimationFrame(loop);
      if (now - last < gap) return;
      const dt = last ? Math.min(0.04, (now - last) / 1000) : 0;
      last = now;
      const o = this.orb;
      const q = this.goal;
      for (let n = 0; n < 2; n++) {
        const h = dt / 2;
        o.vx += ((q.x - o.x) * 95 - o.vx * 17) * h;
        o.x += o.vx * h;
        o.vy += ((q.y - o.y) * 95 - o.vy * 17) * h;
        o.y += o.vy * h;
        o.vs += ((q.s - o.s) * 110 - o.vs * 15) * h;
        o.s += o.vs * h;
      }
      o.e += (q.e - o.e) * Math.min(1, dt * 6);
      this.t += dt * o.e;
      this.place();
      const visible = o.s > 0.01 && window.scrollY < MID + o.y + BOX * 0.5 * o.s;
      if (visible) this.draw();
    };
    this.raf = requestAnimationFrame(loop);
  }

  draw() {
    const c = this.canvas;
    if (!c) return;
    const px = this.orb.s < 0.42 ? 420 : 860; // a small orb needs fewer pixels
    if (c.width !== px) {
      c.width = px;
      c.height = px;
    }
    const g = c.getContext("2d");
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, px, px);
    g.setTransform(px / 640, 0, 0, px / 640, px / 2, px / 2);
    g.lineWidth = 0.8;
    paintOrb(g, this.t, 0.55);
    const w = this.glow;
    if (w.width !== 90) {
      w.width = 90;
      w.height = 90;
    }
    const k = w.getContext("2d");
    k.clearRect(0, 0, 90, 90);
    k.drawImage(c, 0, 0, 90, 90);
  }

  render() {
    const { view, from, moving, pick, draft, auto, speaking, talk, seen } = this.state;
    const { messages, isTyping } = this.props;
    const on = (name) => view === name || (moving && from === name);
    const r = this.refs_;
    return (
      <main ref={r.root} className={`sk-screen ${talk ? "is-live" : ""}`}>
        <div ref={r.box} aria-hidden="true" className="sk-orb">
          <canvas ref={r.glow} className="sk-orb-glow" />
          <canvas ref={r.orb} />
        </div>

        {on("home") && (
          <div ref={r.home} className="sk-view sk-home">
            <h1 className="sk-display sk-out">{profile.greeting.title.replace(/\.$/, "").replace("'", "’")}</h1>
            <div className="sk-out">
              <p className="sk-home-lead">{profile.greeting.lead}</p>
              <ul className="sk-highlights">
                {profile.highlights.map(({ value, label }) => (
                  <li key={label}><strong>{value}</strong> {label}</li>
                ))}
              </ul>
            </div>
            <nav aria-label="Portfolio" className="sk-options">
              <OptionPill
                innerRef={r.btnCases}
                icon="work"
                label="Show case studies"
                text="The work and the thinking"
                type="button"
                onClick={(e) => this.show("cases", e.currentTarget)}
              />
              <OptionPill as="a" icon="download" label="Download resume" text="Save it as a PDF" href={profile.resumeUrl} download />
              <OptionPill
                innerRef={r.btnChat}
                icon="hire"
                label="Why hire me?"
                text="Ask the tough questions"
                type="button"
                onClick={(e) => this.show("chat", e.currentTarget)}
              />
            </nav>
            <a href="/about" className="sk-back sk-home-about sk-out">
              About
            </a>
          </div>
        )}

        {on("cases") && (
          <section ref={r.cases} aria-labelledby="cases-title" className="sk-view sk-cases">
            <BackButton className="sk-in" onClick={() => this.show("home")} />
            <h1 id="cases-title" ref={r.casesTitle} tabIndex={-1} className="sk-display sk-in">
              Case studies
            </h1>
            <p className="sk-cases-lead sk-in">{count} projects, from the problem to the result</p>
            <div className="sk-cards">
              {STUDIES.map((study, i) => {
                const project = projects[i];
                const { lane, art, card } = this.cardRefs[i];
                return (
                  <a
                    key={study.slug}
                    ref={card}
                    href={project.url}
                    className="sk-card"
                    onClick={(e) => {
                      if (!plainClick(e)) return;
                      e.preventDefault();
                      this.openCase(i);
                    }}
                  >
                    <span ref={lane} className="sk-lane">
                      <Cover study={study} innerRef={art} eager />
                    </span>
                    <span className="sk-words">
                      <span className="sk-card-title">{project.title}</span>
                      <span className="sk-card-text">{project.subtitle}</span>
                      <span className="sk-card-result">
                        {project.metrics[0].value} {project.metrics[0].label.toLowerCase()}
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        )}

        {on("project") && (
          <CaseStudy
            study={STUDIES[pick]}
            next={getNextCaseStudy(STUDIES[pick].slug)}
            upLabel={this.origin === "chat" ? "Back to chat" : "All case studies"}
            onUp={this.closeCase}
            onNext={this.nextCase}
            refs={r}
          />
        )}

        {on("chat") && (
          <Chat
            messages={messages}
            isTyping={isTyping}
            speaking={speaking}
            busy={this.busy || auto}
            askedKeys={this.asked}
            draft={draft}
            onDraft={(value) => this.setState({ draft: value, auto: false })}
            onAsk={this.ask}
            onBack={() => this.show("home")}
            onOpen={this.openFromChat}
            film={{ seen, play: !talk && this.present }}
            refs={r}
          />
        )}

        <Talk talk={talk} filmRef={r.film} onPlaying={this.onPlaying} onDone={this.hush} onSound={this.onSound} />
      </main>
    );
  }
}
