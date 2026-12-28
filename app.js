/* MSRA Pulse — Offline-ready MSRA Revision PWA Logic */
(() => {
  "use strict";

  const STORAGE_KEY = "msra_pulse_state_v1";
  const BASE = window.MSRA_DATA;

  const ICONS = {
    home: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>`,
    practice: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>`,
    mock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2"/><path d="M9 2h6"/></svg>`,
    cards: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/></svg>`,
    guides: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
    planner: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/></svg>`,
    bank: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>`,
    more: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>`
  };

  const NAV_ITEMS = [
    { id: "home", label: "Home", icon: ICONS.home },
    { id: "practice", label: "Practice", icon: ICONS.practice },
    { id: "mock", label: "Mock Exam", icon: ICONS.mock },
    { id: "cards", label: "Flashcards", icon: ICONS.cards },
    { id: "guides", label: "Guidelines", icon: ICONS.guides },
    { id: "planner", label: "Planner", icon: ICONS.planner },
    { id: "bank", label: "My Bank", icon: ICONS.bank }
  ];

  function defaultState() {
    const exam = new Date();
    exam.setDate(exam.getDate() + 45);
    return {
      theme: "light",
      examDate: exam.toISOString().slice(0, 10),
      dailyGoal: 15,
      streak: { count: 0, lastDate: null },
      dailyCount: { date: todayStr(), count: 0 },
      answers: {},       // qid -> { scorePct, correct, attempts, lastAt, userAnswer }
      flagged: {},       // qid -> true
      qNotes: {},        // qid -> string
      cardProgress: {},  // cid -> { interval, ease, dueDate, reps }
      mockHistory: [],   // [{ id, date, label, scorePct, cpsPct, pdPct, total, avgSec, items }]
      tasks: BASE.starterTasks.map((t) => ({ ...t })),
      personalNotes: "High-yield reminders:\n• Add weak NICE thresholds here\n• Track 2WW cancer referral criteria\n• Note PD scenarios that tripped you up\n",
      customQuestions: [],
      customCards: []
    };
  }

  function todayStr() {
    return new Date().toISOString().slice(0, 10);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let view = "home";

  // Practice UI state
  let pFilter = { paper: "ALL", topic: "ALL", type: "ALL", status: "ALL" };
  let pIndex = 0;
  let pSelected = null;      // index for sba
  let pMulti = [];           // array of indices for multi
  let pRankOrder = null;     // array of option objects for ranking
  let pSubmitted = false;
  let pLastResult = null;

  // Mock UI state
  let mock = null;           // active mock session
  let mockResult = null;     // completed mock summary
  let mockTimer = null;

  // Flashcards UI state
  let cFilter = { paper: "ALL", mode: "DUE" };
  let cIndex = 0;
  let cFlipped = false;

  // Guidelines UI state
  let gQuery = "";
  let gPaper = "ALL";
  let gOpen = { "gl-card": true };

  // My Bank UI state
  let bTab = "question";     // question | flashcard | backup
  let bQType = "sba";        // sba | ranking | multi

  // PWA deferred prompt
  let deferredInstallPrompt = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast("Storage full — consider exporting a backup.");
    }
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function allQuestions() {
    return [...BASE.questions, ...(state.customQuestions || [])];
  }

  function allCards() {
    return [...BASE.flashcards, ...(state.customCards || [])];
  }

  function getTopics(paper = "ALL") {
    const set = new Set();
    allQuestions().forEach((q) => {
      if (paper === "ALL" || q.paper === paper) set.add(q.topic);
    });
    return Array.from(set).sort();
  }

  function recordStudyActivity(isQuestion = true) {
    const t = todayStr();
    if (state.dailyCount.date !== t) {
      state.dailyCount = { date: t, count: 0 };
    }
    if (isQuestion) state.dailyCount.count += 1;

    if (state.streak.lastDate !== t) {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yStr = y.toISOString().slice(0, 10);
      state.streak.count = state.streak.lastDate === yStr ? state.streak.count + 1 : 1;
      state.streak.lastDate = t;
    }
  }

  function showToast(msg) {
    const root = document.getElementById("toast-root");
    if (!root) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    root.innerHTML = "";
    root.appendChild(el);
    setTimeout(() => {
      if (root.contains(el)) el.remove();
    }, 2600);
  }

  // ==================== SCORING ENGINE ====================
  function scoreQuestion(q, response) {
    if (q.type === "sba") {
      const ok = response === q.correctIndex;
      return {
        marks: ok ? 1 : 0,
        maxMarks: 1,
        scorePct: ok ? 100 : 0,
        correct: ok,
        detail: null
      };
    }
    if (q.type === "multi") {
      const picked = Array.isArray(response) ? response : [];
      const correctSet = new Set(q.correctIndices || []);
      let hits = 0;
      picked.forEach((idx) => {
        if (correctSet.has(idx)) hits += 1;
      });
      const maxMarks = correctSet.size * 4;
      const marks = hits * 4;
      const pct = maxMarks ? Math.round((marks / maxMarks) * 100) : 0;
      return {
        marks,
        maxMarks,
        scorePct: pct,
        correct: hits === correctSet.size,
        hits
      };
    }
    if (q.type === "ranking") {
      // response is array of option IDs in user's order [pos1, pos2, pos3, pos4, pos5]
      const orderedIds = Array.isArray(response) ? response : q.options.map((o) => o.id);
      let marks = 0;
      const perOption = {};
      q.options.forEach((opt) => {
        const userPos = orderedIds.indexOf(opt.id) + 1;
        const diff = Math.abs(userPos - opt.idealRank);
        const pts = Math.max(0, 4 - diff);
        marks += pts;
        perOption[opt.id] = { userPos, idealRank: opt.idealRank, diff, pts };
      });
      const maxMarks = q.options.length * 4;
      const pct = Math.round((marks / maxMarks) * 100);
      return {
        marks,
        maxMarks,
        scorePct: pct,
        correct: pct >= 75,
        perOption
      };
    }
    return { marks: 0, maxMarks: 1, scorePct: 0, correct: false };
  }

  function applyAnswerRecord(q, res, userAnswer) {
    const prev = state.answers[q.id] || { attempts: 0 };
    state.answers[q.id] = {
      scorePct: res.scorePct,
      correct: res.correct,
      attempts: prev.attempts + 1,
      lastAt: todayStr(),
      userAnswer
    };
    recordStudyActivity(true);
    saveState();
  }

  // ==================== TOPIC STATS ====================
  function computeStats() {
    const qs = allQuestions();
    const map = {};
    let answered = 0;
    let sumPct = 0;
    let cpsCount = 0, cpsSum = 0;
    let pdCount = 0, pdSum = 0;

    qs.forEach((q) => {
      if (!map[q.topic]) {
        map[q.topic] = { topic: q.topic, paper: q.paper, total: 0, answered: 0, sumPct: 0 };
      }
      map[q.topic].total += 1;
      const a = state.answers[q.id];
      if (a) {
        map[q.topic].answered += 1;
        map[q.topic].sumPct += a.scorePct;
        answered += 1;
        sumPct += a.scorePct;
        if (q.paper === "CPS") { cpsCount += 1; cpsSum += a.scorePct; }
        else { pdCount += 1; pdSum += a.scorePct; }
      }
    });

    const topics = Object.values(map).map((t) => ({
      ...t,
      avgPct: t.answered ? Math.round(t.sumPct / t.answered) : null
    }));

    return {
      totalQs: qs.length,
      answered,
      overallPct: answered ? Math.round(sumPct / answered) : 0,
      cpsAnswered: cpsCount,
      cpsPct: cpsCount ? Math.round(cpsSum / cpsCount) : null,
      pdAnswered: pdCount,
      pdPct: pdCount ? Math.round(pdSum / pdCount) : null,
      flaggedCount: Object.keys(state.flagged).filter((k) => state.flagged[k]).length,
      topics
    };
  }

  function dueFlashcards() {
    const t = todayStr();
    return allCards().filter((c) => {
      const p = state.cardProgress[c.id];
      return !p || !p.dueDate || p.dueDate <= t;
    });
  }

  function daysUntilExam() {
    const target = new Date(state.examDate + "T00:00:00");
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    const diff = Math.round((target - now) / 86400000);
    return diff;
  }

  // ==================== THEME ====================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const lbl = document.getElementById("theme-label");
    const mt = document.getElementById("mobile-theme-toggle");
    if (lbl) lbl.textContent = state.theme === "dark" ? "Dark mode" : "Light mode";
    if (mt) mt.textContent = state.theme === "dark" ? "Light" : "Dark";
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    saveState();
  }

  // ==================== NAVIGATION ====================
  function navigate(target) {
    if (view === "mock" && target !== "mock" && mock && !mockResult) {
      if (!confirm("Leave the active mock exam? Your timer will stop.")) return;
      stopMockTimer();
      mock = null;
    }
    view = target;
    renderNav();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderNav() {
    const dNav = document.getElementById("desktop-nav");
    const mNav = document.getElementById("mobile-nav");
    if (dNav) {
      dNav.innerHTML = NAV_ITEMS.map(
        (n) => `
        <button class="nav-btn ${view === n.id ? "active" : ""}" data-nav="${n.id}">
          ${n.icon}
          <span>${n.label}</span>
        </button>`
      ).join("");
      dNav.querySelectorAll("[data-nav]").forEach((btn) =>
        btn.addEventListener("click", () => navigate(btn.dataset.nav))
      );
    }
    if (mNav) {
      const mobilePrimary = ["home", "practice", "mock", "cards"];
      const inMore = !mobilePrimary.includes(view);
      mNav.innerHTML =
        mobilePrimary
          .map((id) => {
            const n = NAV_ITEMS.find((x) => x.id === id);
            return `<button class="bnav-btn ${view === n.id ? "active" : ""}" data-nav="${n.id}">${n.icon}<span>${n.label === "Mock Exam" ? "Mock" : n.label === "Flashcards" ? "Cards" : n.label}</span></button>`;
          })
          .join("") +
        `<button class="bnav-btn ${inMore ? "active" : ""}" id="mobile-more-btn">${ICONS.more}<span>More</span></button>`;

      mNav.querySelectorAll("[data-nav]").forEach((btn) =>
        btn.addEventListener("click", () => navigate(btn.dataset.nav))
      );
      const moreBtn = document.getElementById("mobile-more-btn");
      if (moreBtn) moreBtn.addEventListener("click", openMoreModal);
    }
  }

  function openMoreModal() {
    const root = document.getElementById("modal-root");
    root.innerHTML = `
      <div class="modal-backdrop" id="more-backdrop">
        <div class="modal-panel">
          <div class="row-between mb-3">
            <h3 class="card-title" style="margin:0;">More Study Tools</h3>
            <button class="btn btn-ghost btn-sm" id="close-more">Close</button>
          </div>
          <div class="stack">
            ${["guides", "planner", "bank"].map((id) => {
              const n = NAV_ITEMS.find((x) => x.id === id);
              return `<button class="option-btn" data-mnav="${n.id}">
                <span class="option-key" style="background:var(--primary-soft);color:var(--primary);">${n.icon.replace("width=\"24\"", "width=\"16\"")}</span>
                <div>
                  <div class="font-semibold">${n.label}</div>
                  <div class="text-xs text-muted">${
                    id === "guides" ? "NICE & GMC high-yield cheat sheets + notes"
                    : id === "planner" ? "Exam countdown, checklist & weak topics"
                    : "Add custom questions, cards & JSON backups"
                  }</div>
                </div>
              </button>`;
            }).join("")}
          </div>
        </div>
      </div>`;
    document.getElementById("close-more").onclick = () => (root.innerHTML = "");
    document.getElementById("more-backdrop").onclick = (e) => {
      if (e.target.id === "more-backdrop") root.innerHTML = "";
    };
    root.querySelectorAll("[data-mnav]").forEach((b) =>
      b.addEventListener("click", () => {
        root.innerHTML = "";
        navigate(b.dataset.mnav);
      })
    );
  }

  // ==================== VIEW RENDERER ====================
  function render() {
    const root = document.getElementById("app-content");
    if (!root) return;
    if (view === "home") renderHome(root);
    else if (view === "practice") renderPractice(root);
    else if (view === "mock") renderMock(root);
    else if (view === "cards") renderCards(root);
    else if (view === "guides") renderGuides(root);
    else if (view === "planner") renderPlanner(root);
    else if (view === "bank") renderBank(root);
  }

  // ==================== 1. HOME ====================
  function renderHome(root) {
    const st = computeStats();
    const due = dueFlashcards().length;
    const daysLeft = daysUntilExam();
    const todayDone = state.dailyCount.date === todayStr() ? state.dailyCount.count : 0;
    const goalPct = Math.min(100, Math.round((todayDone / Math.max(1, state.dailyGoal)) * 100));

    const weakTopics = [...st.topics]
      .filter((t) => t.answered > 0)
      .sort((a, b) => a.avgPct - b.avgPct)
      .slice(0, 5);

    const suggestedTopic = weakTopics[0] ? weakTopics[0].topic : "Cardiology";

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">MSRA Readiness</h1>
          <p class="page-subtitle">Balanced Clinical Problem Solving (CPS) &amp; Professional Dilemma (PD) prep</p>
        </div>
        <span class="badge ${daysLeft > 14 ? "badge-cps" : daysLeft >= 0 ? "badge-warning" : "badge-neutral"}">
          ${daysLeft > 0 ? `${daysLeft} days to exam` : daysLeft === 0 ? "Exam day!" : `${Math.abs(daysLeft)} days past target date`}
        </span>
      </div>

      <div class="hero-banner">
        <div>
          <h2>Ready for a focused session?</h2>
          <p>${todayDone} of ${state.dailyGoal} daily questions done • ${due} flashcards due for review</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-hero" id="home-start-practice">Start Practice</button>
          <button class="btn btn-hero-ghost" id="home-start-mock">Timed Mini-Mock</button>
        </div>
      </div>

      <div class="grid grid-4 mb-3">
        <div class="kpi-card">
          <div class="kpi-label">Overall Score</div>
          <div class="kpi-value">${st.answered ? st.overallPct + "%" : "—"}</div>
          <div class="kpi-sub">${st.answered} / ${st.totalQs} questions attempted</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">CPS Clinical</div>
          <div class="kpi-value" style="color:var(--cps);">${st.cpsPct !== null ? st.cpsPct + "%" : "—"}</div>
          <div class="kpi-sub">${st.cpsAnswered} answered</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">PD / SJT Score</div>
          <div class="kpi-value" style="color:var(--pd);">${st.pdPct !== null ? st.pdPct + "%" : "—"}</div>
          <div class="kpi-sub">${st.pdAnswered} scenarios scored</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Study Streak</div>
          <div class="kpi-value">${state.streak.count}d</div>
          <div class="kpi-sub">${due} flashcards due today</div>
        </div>
      </div>

      <div class="grid grid-2">
        <div class="card">
          <div class="row-between mb-2">
            <h3 class="card-title" style="margin:0;">Daily Goal</h3>
            <span class="text-sm font-semibold mono">${todayDone} / ${state.dailyGoal} Qs</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill ${goalPct >= 100 ? "success" : ""}" style="width:${goalPct}%"></div>
          </div>
          <div class="row-wrap mt-3">
            <button class="btn btn-secondary btn-sm" id="home-drill-weak">Drill ${esc(suggestedTopic)}</button>
            <button class="btn btn-secondary btn-sm" id="home-open-cards">Review Cards (${due})</button>
            ${st.flaggedCount ? `<button class="btn btn-secondary btn-sm" id="home-flagged">Flagged (${st.flaggedCount})</button>` : ""}
          </div>
        </div>

        <div class="card">
          <div class="row-between mb-2">
            <h3 class="card-title" style="margin:0;">Topics Needing Focus</h3>
            <button class="btn btn-ghost btn-sm" id="home-all-topics">View tracker</button>
          </div>
          ${weakTopics.length ? weakTopics.map((t) => {
            const cls = t.avgPct >= 75 ? "success" : t.avgPct >= 50 ? "warning" : "danger";
            return `<div class="topic-row">
              <div style="flex:1;min-width:0;">
                <div class="row-between" style="margin-bottom:4px;">
                  <span class="text-sm font-semibold">${esc(t.topic)}</span>
                  <span class="text-xs mono font-semibold">${t.avgPct}%</span>
                </div>
                <div class="progress-track" style="height:6px;">
                  <div class="progress-fill ${cls}" style="width:${t.avgPct}%"></div>
                </div>
              </div>
              <button class="btn btn-ghost btn-sm" data-drill="${esc(t.topic)}">Drill</button>
            </div>`;
          }).join("") : `<p class="text-sm text-muted" style="margin:8px 0 0;">Answer a few CPS or PD questions and your weakest areas will appear here automatically.</p>`}
        </div>
      </div>

      <div class="card mt-3">
        <div class="row-between">
          <div>
            <h3 class="card-title" style="margin:0 0 3px;">Exam Format Snapshot</h3>
            <p class="text-sm text-muted" style="margin:0;">Real MSRA pacing: <strong>CPS</strong> = 97 Qs / 75 min (~46s/Q) • <strong>PD</strong> = 50 Qs / 95 min (~1.9m/Q, ranking + pick 3 of 8).</p>
          </div>
          <button class="btn btn-secondary btn-sm" id="home-guides">Open Cheat Sheets</button>
        </div>
      </div>
      <p class="text-xs text-muted mt-3" style="text-align:center;">${esc(BASE.meta.disclaimer)}</p>
    `;

    document.getElementById("home-start-practice").onclick = () => {
      pFilter = { paper: "ALL", topic: "ALL", type: "ALL", status: "ALL" };
      resetPracticeQuestionState();
      navigate("practice");
    };
    document.getElementById("home-start-mock").onclick = () => navigate("mock");
    document.getElementById("home-drill-weak").onclick = () => {
      pFilter = { paper: "ALL", topic: suggestedTopic, type: "ALL", status: "ALL" };
      pIndex = 0;
      resetPracticeQuestionState();
      navigate("practice");
    };
    document.getElementById("home-open-cards").onclick = () => {
      cFilter = { paper: "ALL", mode: due > 0 ? "DUE" : "ALL" };
      cIndex = 0;
      cFlipped = false;
      navigate("cards");
    };
    const hf = document.getElementById("home-flagged");
    if (hf) hf.onclick = () => {
      pFilter = { paper: "ALL", topic: "ALL", type: "ALL", status: "FLAGGED" };
      pIndex = 0;
      resetPracticeQuestionState();
      navigate("practice");
    };
    document.getElementById("home-all-topics").onclick = () => navigate("planner");
    document.getElementById("home-guides").onclick = () => navigate("guides");
    root.querySelectorAll("[data-drill]").forEach((b) =>
      b.addEventListener("click", () => {
        pFilter = { paper: "ALL", topic: b.dataset.drill, type: "ALL", status: "ALL" };
        pIndex = 0;
        resetPracticeQuestionState();
        navigate("practice");
      })
    );
  }

  // ==================== 2. PRACTICE ====================
  function getFilteredQuestions() {
    return allQuestions().filter((q) => {
      if (pFilter.paper !== "ALL" && q.paper !== pFilter.paper) return false;
      if (pFilter.topic !== "ALL" && q.topic !== pFilter.topic) return false;
      if (pFilter.type !== "ALL" && q.type !== pFilter.type) return false;
      const ans = state.answers[q.id];
      if (pFilter.status === "UNSEEN" && ans) return false;
      if (pFilter.status === "INCORRECT" && (!ans || ans.scorePct >= 75)) return false;
      if (pFilter.status === "FLAGGED" && !state.flagged[q.id]) return false;
      if (pFilter.status === "CUSTOM" && !q.custom) return false;
      return true;
    });
  }

  function resetPracticeQuestionState() {
    pSelected = null;
    pMulti = [];
    pRankOrder = null;
    pSubmitted = false;
    pLastResult = null;
  }

  function ensureRankOrder(q) {
    if (!pRankOrder || pRankOrder.length !== q.options.length) {
      // Shuffle gently on first load so ideal order isn't handed out directly
      const copy = q.options.map((o) => ({ ...o }));
      for (let i = copy.length - 1; i > 0; i--) {
        const j = (q.id.charCodeAt(i % q.id.length) + i * 7) % (i + 1);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      // Guarantee it's not trivially already 1,2,3,4,5
      if (copy.every((o, idx) => o.idealRank === idx + 1)) {
        [copy[0], copy[copy.length - 1]] = [copy[copy.length - 1], copy[0]];
      }
      pRankOrder = copy;
    }
  }

  function renderPractice(root) {
    const list = getFilteredQuestions();
    if (pIndex >= list.length) pIndex = 0;
    const topics = getTopics(pFilter.paper);
    const q = list[pIndex];

    const filterHtml = `
      <div class="page-head">
        <div>
          <h1 class="page-title">Practice Bank</h1>
          <p class="page-subtitle">Instant explanations with real MSRA SJT proximity scoring</p>
        </div>
        <div class="pill-group">
          ${["ALL", "CPS", "PD"].map((p) => `<button class="pill-btn ${pFilter.paper === p ? "active" : ""}" data-pp="${p}">${p === "ALL" ? "All" : p}</button>`).join("")}
        </div>
      </div>

      <div class="filter-bar">
        <select class="select" id="pf-topic" style="width:auto;min-width:160px;">
          <option value="ALL">All Topics</option>
          ${topics.map((t) => `<option value="${esc(t)}" ${pFilter.topic === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
        </select>
        <select class="select" id="pf-type" style="width:auto;min-width:150px;">
          <option value="ALL" ${pFilter.type === "ALL" ? "selected" : ""}>All Formats</option>
          <option value="sba" ${pFilter.type === "sba" ? "selected" : ""}>SBA (Single Best)</option>
          <option value="ranking" ${pFilter.type === "ranking" ? "selected" : ""}>PD Ranking (1–5)</option>
          <option value="multi" ${pFilter.type === "multi" ? "selected" : ""}>PD Pick 3 of 8</option>
        </select>
        <select class="select" id="pf-status" style="width:auto;min-width:140px;">
          <option value="ALL" ${pFilter.status === "ALL" ? "selected" : ""}>All Status</option>
          <option value="UNSEEN" ${pFilter.status === "UNSEEN" ? "selected" : ""}>Unseen</option>
          <option value="INCORRECT" ${pFilter.status === "INCORRECT" ? "selected" : ""}>Needs Review</option>
          <option value="FLAGGED" ${pFilter.status === "FLAGGED" ? "selected" : ""}>Flagged</option>
          <option value="CUSTOM" ${pFilter.status === "CUSTOM" ? "selected" : ""}>My Custom Qs</option>
        </select>
        <span class="text-sm text-muted" style="margin-left:auto;">${list.length} matching</span>
      </div>`;

    if (!q) {
      root.innerHTML = filterHtml + `
        <div class="card" style="text-align:center;padding:38px 20px;">
          <h3 class="card-title">No questions match those filters</h3>
          <p class="text-sm text-muted mb-3">Try clearing a filter or add your own question in My Bank.</p>
          <button class="btn btn-primary btn-sm" id="pf-reset">Reset Filters</button>
        </div>`;
      bindPracticeFilters(root);
      const rBtn = document.getElementById("pf-reset");
      if (rBtn) rBtn.onclick = () => {
        pFilter = { paper: "ALL", topic: "ALL", type: "ALL", status: "ALL" };
        pIndex = 0;
        resetPracticeQuestionState();
        render();
      };
      return;
    }

    if (q.type === "ranking") ensureRankOrder(q);
    const isFlagged = !!state.flagged[q.id];
    const typeLabel = q.type === "sba" ? "Single Best Answer" : q.type === "ranking" ? "Ranking (1 = Most → 5 = Least)" : "Pick 3 Most Appropriate";
    const noteVal = state.qNotes[q.id] || "";

    let bodyHtml = "";
    if (q.type === "sba") {
      bodyHtml = `<div class="option-list">
        ${q.options.map((opt, idx) => {
          let cls = "";
          if (pSubmitted) {
            if (idx === q.correctIndex) cls = "correct";
            else if (idx === pSelected && idx !== q.correctIndex) cls = "wrong";
          } else if (pSelected === idx) cls = "selected";
          return `<button class="option-btn ${cls}" data-sba="${idx}" ${pSubmitted ? "disabled" : ""}>
            <span class="option-key">${String.fromCharCode(65 + idx)}</span>
            <span>${esc(opt)}</span>
          </button>`;
        }).join("")}
      </div>`;
    } else if (q.type === "multi") {
      bodyHtml = `<p class="text-sm text-muted mb-2">Selected: <strong>${pMulti.length} / 3</strong></p>
      <div class="option-list">
        ${q.options.map((opt, idx) => {
          const picked = pMulti.includes(idx);
          const isAns = q.correctIndices.includes(idx);
          let cls = "";
          if (pSubmitted) {
            if (isAns) cls = "correct";
            else if (picked && !isAns) cls = "wrong";
          } else if (picked) cls = "selected";
          return `<button class="option-btn ${cls}" data-multi="${idx}" ${pSubmitted ? "disabled" : ""}>
            <span class="option-key">${String.fromCharCode(65 + idx)}</span>
            <span>${esc(opt)}</span>
          </button>`;
        }).join("")}
      </div>`;
    } else if (q.type === "ranking") {
      bodyHtml = `<p class="text-sm text-muted mb-2">Use ▲ / ▼ arrows to rank from <strong>1 (Most appropriate)</strong> to <strong>5 (Least appropriate)</strong>.</p>
      <div class="stack" style="gap:8px;">
        ${pRankOrder.map((opt, idx) => {
          let cls = "";
          let feedbackTag = "";
          if (pSubmitted && pLastResult && pLastResult.perOption) {
            const info = pLastResult.perOption[opt.id];
            cls = info.diff === 0 ? "exact" : info.diff === 1 ? "close" : "far";
            feedbackTag = `<div class="text-xs mt-2"><strong>Ideal rank: #${info.idealRank}</strong> (${info.pts}/4 marks) — ${esc(opt.rationale || "")}</div>`;
          }
          return `<div class="rank-item ${cls}">
            <div class="rank-badge">${idx + 1}</div>
            <div style="flex:1;min-width:0;">
              <div>${esc(opt.text)}</div>
              ${feedbackTag}
            </div>
            ${!pSubmitted ? `<div class="rank-controls">
              <button class="rank-move" data-move="up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""} aria-label="Move up">▲</button>
              <button class="rank-move" data-move="down" data-idx="${idx}" ${idx === pRankOrder.length - 1 ? "disabled" : ""} aria-label="Move down">▼</button>
            </div>` : ""}
          </div>`;
        }).join("")}
      </div>`;
    }

    let explainHtml = "";
    if (pSubmitted && pLastResult) {
      const boxCls = pLastResult.scorePct >= 75 ? "ok" : pLastResult.scorePct >= 50 ? "partial" : "bad";
      const headline = q.type === "sba"
        ? (pLastResult.correct ? "Correct! Well done." : `Not quite — answer is ${String.fromCharCode(65 + q.correctIndex)}.`)
        : q.type === "multi"
        ? `You scored ${pLastResult.marks}/${pLastResult.maxMarks} marks (${pLastResult.hits}/3 correct).`
        : `SJT Proximity Score: ${pLastResult.marks}/${pLastResult.maxMarks} marks (${pLastResult.scorePct}%).`;

      explainHtml = `
        <div class="explain-box ${boxCls}">
          <div class="font-bold mb-2">${headline}</div>
          <div class="text-sm">${esc(q.explanation)}</div>
          ${q.pearl ? `<div class="pearl-strip"><strong>High-Yield Pearl:</strong> ${esc(q.pearl)}</div>` : ""}
        </div>`;
    }

    root.innerHTML = filterHtml + `
      <div class="card">
        <div class="row-between">
          <div class="row-wrap">
            <span class="badge ${q.paper === "CPS" ? "badge-cps" : "badge-pd"}">${q.paper}</span>
            <span class="badge badge-neutral">${esc(q.topic)}</span>
            <span class="text-xs text-muted">${typeLabel}</span>
            ${q.custom ? `<span class="badge badge-warning">Custom</span>` : ""}
          </div>
          <div class="row" style="gap:6px;">
            <span class="text-xs mono text-muted">${pIndex + 1} / ${list.length}</span>
            <button class="btn ${isFlagged ? "btn-primary" : "btn-secondary"} btn-sm" id="q-flag">${isFlagged ? "Flagged" : "Flag"}</button>
          </div>
        </div>

        <p class="q-stem">${esc(q.stem)}</p>

        ${bodyHtml}
        ${explainHtml}

        <div class="row-between mt-4" style="border-top:1px solid var(--border);padding-top:14px;">
          <div class="row" style="gap:8px;">
            <button class="btn btn-secondary btn-sm" id="q-prev" ${pIndex === 0 ? "disabled" : ""}>← Prev</button>
            <button class="btn btn-secondary btn-sm" id="q-next" ${pIndex >= list.length - 1 ? "disabled" : ""}>Next →</button>
          </div>
          <div class="row" style="gap:8px;">
            ${!pSubmitted
              ? `<button class="btn btn-primary" id="q-check" ${
                  (q.type === "sba" && pSelected === null) || (q.type === "multi" && pMulti.length !== 3)
                    ? "disabled" : ""
                }>Check Answer</button>`
              : `<button class="btn btn-secondary btn-sm" id="q-retry">Try Again</button>
                 <button class="btn btn-primary" id="q-next-primary">${pIndex >= list.length - 1 ? "Finish & Restart" : "Next Question →"}</button>`
            }
          </div>
        </div>

        <div class="mt-3">
          <label class="field-label text-xs text-muted" for="q-note">Personal note on this question (auto-saved)</label>
          <input class="input" id="q-note" type="text" value="${esc(noteVal)}" placeholder="e.g. Don't confuse S5(2) with S136..." />
        </div>
      </div>`;

    bindPracticeFilters(root);

    document.getElementById("q-flag").onclick = () => {
      state.flagged[q.id] = !state.flagged[q.id];
      saveState();
      render();
    };
    document.getElementById("q-note").addEventListener("change", (e) => {
      state.qNotes[q.id] = e.target.value;
      saveState();
      showToast("Note saved");
    });

    root.querySelectorAll("[data-sba]").forEach((b) =>
      b.addEventListener("click", () => {
        pSelected = Number(b.dataset.sba);
        render();
      })
    );
    root.querySelectorAll("[data-multi]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.multi);
        if (pMulti.includes(idx)) pMulti = pMulti.filter((x) => x !== idx);
        else if (pMulti.length < 3) pMulti = [...pMulti, idx];
        render();
      })
    );
    root.querySelectorAll("[data-move]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const dir = b.dataset.move === "up" ? -1 : 1;
        const swap = idx + dir;
        if (swap < 0 || swap >= pRankOrder.length) return;
        [pRankOrder[idx], pRankOrder[swap]] = [pRankOrder[swap], pRankOrder[idx]];
        render();
      })
    );

    const checkBtn = document.getElementById("q-check");
    if (checkBtn) checkBtn.onclick = () => {
      const resp = q.type === "sba" ? pSelected : q.type === "multi" ? pMulti : pRankOrder.map((o) => o.id);
      pLastResult = scoreQuestion(q, resp);
      pSubmitted = true;
      applyAnswerRecord(q, pLastResult, resp);
      render();
    };
    const retryBtn = document.getElementById("q-retry");
    if (retryBtn) retryBtn.onclick = () => {
      resetPracticeQuestionState();
      render();
    };
    document.getElementById("q-prev").onclick = () => {
      if (pIndex > 0) { pIndex -= 1; resetPracticeQuestionState(); render(); }
    };
    document.getElementById("q-next").onclick = () => {
      if (pIndex < list.length - 1) { pIndex += 1; resetPracticeQuestionState(); render(); }
    };
    const np = document.getElementById("q-next-primary");
    if (np) np.onclick = () => {
      pIndex = pIndex >= list.length - 1 ? 0 : pIndex + 1;
      resetPracticeQuestionState();
      render();
    };
  }

  function bindPracticeFilters(root) {
    root.querySelectorAll("[data-pp]").forEach((b) =>
      b.addEventListener("click", () => {
        pFilter.paper = b.dataset.pp;
        pFilter.topic = "ALL";
        pIndex = 0;
        resetPracticeQuestionState();
        render();
      })
    );
    const t = document.getElementById("pf-topic");
    if (t) t.onchange = () => { pFilter.topic = t.value; pIndex = 0; resetPracticeQuestionState(); render(); };
    const ty = document.getElementById("pf-type");
    if (ty) ty.onchange = () => { pFilter.type = ty.value; pIndex = 0; resetPracticeQuestionState(); render(); };
    const s = document.getElementById("pf-status");
    if (s) s.onchange = () => { pFilter.status = s.value; pIndex = 0; resetPracticeQuestionState(); render(); };
  }

  // ==================== 3. TIMED MOCK EXAM ====================
  function stopMockTimer() {
    if (mockTimer) { clearInterval(mockTimer); mockTimer = null; }
  }

  function formatSec(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startMock({ label, paper, count, secPerQ }) {
    let pool = allQuestions().filter((q) => paper === "ALL" || q.paper === paper);
    pool = shuffle(pool).slice(0, Math.min(count, pool.length));
    if (!pool.length) { showToast("No questions available for this preset."); return; }

    const responses = {};
    pool.forEach((q) => {
      if (q.type === "ranking") responses[q.id] = shuffle(q.options.map((o) => o.id));
      else if (q.type === "multi") responses[q.id] = [];
      else responses[q.id] = null;
    });

    mockResult = null;
    mock = {
      label,
      questions: pool,
      index: 0,
      responses,
      touched: {},
      flagged: {},
      totalSec: pool.length * secPerQ,
      remainingSec: pool.length * secPerQ,
      paused: false,
      startedAt: Date.now()
    };

    stopMockTimer();
    mockTimer = setInterval(() => {
      if (!mock || mock.paused) return;
      mock.remainingSec -= 1;
      const chip = document.getElementById("mock-timer");
      if (chip) {
        chip.textContent = formatSec(mock.remainingSec);
        chip.classList.toggle("urgent", mock.remainingSec <= 60);
      }
      if (mock.remainingSec <= 0) {
        finishMock();
      }
    }, 1000);

    render();
  }

  function finishMock() {
    if (!mock) return;
    stopMockTimer();
    const spent = Math.max(1, mock.totalSec - mock.remainingSec);
    let totalPct = 0;
    let cpsCount = 0, cpsSum = 0;
    let pdCount = 0, pdSum = 0;
    const reviewItems = [];

    mock.questions.forEach((q) => {
      const resp = mock.responses[q.id];
      const res = scoreQuestion(q, resp);
      totalPct += res.scorePct;
      if (q.paper === "CPS") { cpsCount += 1; cpsSum += res.scorePct; }
      else { pdCount += 1; pdSum += res.scorePct; }
      applyAnswerRecord(q, res, resp);
      reviewItems.push({ q, resp, res });
    });

    const summary = {
      id: "mock-" + Date.now(),
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }),
      label: mock.label,
      scorePct: Math.round(totalPct / mock.questions.length),
      cpsPct: cpsCount ? Math.round(cpsSum / cpsCount) : null,
      pdPct: pdCount ? Math.round(pdSum / pdCount) : null,
      total: mock.questions.length,
      avgSec: Math.round(spent / mock.questions.length),
      spentSec: spent
    };

    state.mockHistory.unshift(summary);
    state.mockHistory = state.mockHistory.slice(0, 20);
    saveState();

    mockResult = { ...summary, reviewItems };
    mock = null;
    render();
  }

  function renderMock(root) {
    if (mockResult) {
      const r = mockResult;
      root.innerHTML = `
        <div class="page-head">
          <div>
            <h1 class="page-title">Mock Exam Report</h1>
            <p class="page-subtitle">${esc(r.label)} • ${r.date}</p>
          </div>
          <button class="btn btn-primary" id="mock-new">Start Another Mock</button>
        </div>

        <div class="grid grid-4 mb-3">
          <div class="kpi-card">
            <div class="kpi-label">Overall Score</div>
            <div class="kpi-value" style="color:${r.scorePct >= 70 ? "var(--success)" : r.scorePct >= 50 ? "var(--warning)" : "var(--danger)"};">${r.scorePct}%</div>
            <div class="kpi-sub">${r.total} questions</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">CPS Paper</div>
            <div class="kpi-value">${r.cpsPct !== null ? r.cpsPct + "%" : "—"}</div>
            <div class="kpi-sub">Clinical problem solving</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">PD Paper</div>
            <div class="kpi-value">${r.pdPct !== null ? r.pdPct + "%" : "—"}</div>
            <div class="kpi-sub">Professional dilemma</div>
          </div>
          <div class="kpi-card">
            <div class="kpi-label">Pace</div>
            <div class="kpi-value">${r.avgSec}s</div>
            <div class="kpi-sub">avg per question (${formatSec(r.spentSec)} total)</div>
          </div>
        </div>

        <div class="stack">
          ${r.reviewItems.map(({ q, res }, i) => `
            <div class="card">
              <div class="row-between mb-2">
                <div class="row-wrap">
                  <span class="font-bold">Q${i + 1}</span>
                  <span class="badge ${q.paper === "CPS" ? "badge-cps" : "badge-pd"}">${q.paper}</span>
                  <span class="badge badge-neutral">${esc(q.topic)}</span>
                </div>
                <span class="badge ${res.scorePct >= 75 ? "badge-success" : res.scorePct >= 50 ? "badge-warning" : "badge-danger"}">${res.scorePct}% (${res.marks}/${res.maxMarks})</span>
              </div>
              <p class="text-sm font-semibold" style="margin:6px 0 8px;">${esc(q.stem)}</p>
              <div class="explain-box ${res.scorePct >= 75 ? "ok" : res.scorePct >= 50 ? "partial" : "bad"}" style="margin-top:8px;">
                <div class="text-sm">${esc(q.explanation)}</div>
                ${q.pearl ? `<div class="pearl-strip"><strong>Pearl:</strong> ${esc(q.pearl)}</div>` : ""}
              </div>
            </div>`).join("")}
        </div>`;

      document.getElementById("mock-new").onclick = () => { mockResult = null; render(); };
      return;
    }

    if (!mock) {
      const totalQ = allQuestions().length;
      const cpsQ = allQuestions().filter((q) => q.paper === "CPS").length;
      const pdQ = allQuestions().filter((q) => q.paper === "PD").length;

      root.innerHTML = `
        <div class="page-head">
          <div>
            <h1 class="page-title">Timed Mock Exam</h1>
            <p class="page-subtitle">Simulate real MSRA exam pacing and track score progression</p>
          </div>
        </div>

        <div class="grid grid-3 mb-3">
          <div class="card">
            <span class="badge badge-cps mb-2">Real CPS Pace</span>
            <h3 class="card-title">Quick CPS Drill</h3>
            <p class="text-sm text-muted">10 clinical SBA questions in ~8 minutes (46 sec/Q pace).</p>
            <button class="btn btn-primary mt-2" style="width:100%;" id="preset-cps">Start CPS Drill</button>
          </div>
          <div class="card">
            <span class="badge badge-pd mb-2">Real PD Pace</span>
            <h3 class="card-title">Quick PD Drill</h3>
            <p class="text-sm text-muted">6 SJT scenarios (ranking &amp; pick 3) in ~11 minutes (110 sec/Q pace).</p>
            <button class="btn btn-primary mt-2" style="width:100%;" id="preset-pd">Start PD Drill</button>
          </div>
          <div class="card">
            <span class="badge badge-success mb-2">Balanced Mix</span>
            <h3 class="card-title">Mixed Mini-Mock</h3>
            <p class="text-sm text-muted">12 mixed CPS &amp; PD questions in ~14 minutes (70 sec/Q average).</p>
            <button class="btn btn-primary mt-2" style="width:100%;" id="preset-mix">Start Mixed Mock</button>
          </div>
        </div>

        <div class="card mb-3">
          <h3 class="card-title">Custom Mock Builder</h3>
          <div class="grid grid-3" style="align-items:end;">
            <div>
              <label class="field-label" for="cm-paper">Paper</label>
              <select class="select" id="cm-paper">
                <option value="ALL">Both CPS &amp; PD (${totalQ} available)</option>
                <option value="CPS">CPS Only (${cpsQ} available)</option>
                <option value="PD">PD Only (${pdQ} available)</option>
              </select>
            </div>
            <div>
              <label class="field-label" for="cm-count">Questions</label>
              <input class="input" type="number" id="cm-count" min="3" max="${totalQ}" value="10" />
            </div>
            <div>
              <label class="field-label" for="cm-sec">Seconds per Question</label>
              <input class="input" type="number" id="cm-sec" min="20" max="240" value="60" />
            </div>
          </div>
          <button class="btn btn-secondary mt-3" id="cm-start">Launch Custom Mock</button>
        </div>

        ${state.mockHistory.length ? `
          <div class="card">
            <h3 class="card-title">Recent Mock History</h3>
            <div class="stack" style="gap:8px;">
              ${state.mockHistory.slice(0, 6).map((h) => `
                <div class="row-between" style="padding:8px 0;border-bottom:1px solid var(--border);">
                  <div>
                    <div class="font-semibold text-sm">${esc(h.label)}</div>
                    <div class="text-xs text-muted">${esc(h.date)} • ${h.total} Qs • ${h.avgSec}s/Q</div>
                  </div>
                  <span class="badge ${h.scorePct >= 70 ? "badge-success" : h.scorePct >= 50 ? "badge-warning" : "badge-danger"}">${h.scorePct}%</span>
                </div>`).join("")}
            </div>
          </div>` : ""}`;

      document.getElementById("preset-cps").onclick = () => startMock({ label: "Quick CPS Drill", paper: "CPS", count: 10, secPerQ: 46 });
      document.getElementById("preset-pd").onclick = () => startMock({ label: "Quick PD Drill", paper: "PD", count: 6, secPerQ: 110 });
      document.getElementById("preset-mix").onclick = () => startMock({ label: "Mixed Mini-Mock", paper: "ALL", count: 12, secPerQ: 70 });
      document.getElementById("cm-start").onclick = () => {
        const paper = document.getElementById("cm-paper").value;
        const count = Math.max(1, Number(document.getElementById("cm-count").value) || 10);
        const secPerQ = Math.max(20, Number(document.getElementById("cm-sec").value) || 60);
        startMock({ label: `Custom ${paper === "ALL" ? "Mixed" : paper} Mock`, paper, count, secPerQ });
      };
      return;
    }

    // Active Mock Exam Screen
    const q = mock.questions[mock.index];
    const resp = mock.responses[q.id];
    const isFlagged = !!mock.flagged[q.id];

    let optHtml = "";
    if (q.type === "sba") {
      optHtml = `<div class="option-list">
        ${q.options.map((opt, idx) => `
          <button class="option-btn ${resp === idx ? "selected" : ""}" data-msba="${idx}">
            <span class="option-key">${String.fromCharCode(65 + idx)}</span>
            <span>${esc(opt)}</span>
          </button>`).join("")}
      </div>`;
    } else if (q.type === "multi") {
      optHtml = `<p class="text-sm text-muted mb-2">Pick exactly <strong>3</strong> options (${resp.length}/3 selected)</p>
      <div class="option-list">
        ${q.options.map((opt, idx) => `
          <button class="option-btn ${resp.includes(idx) ? "selected" : ""}" data-mmulti="${idx}">
            <span class="option-key">${String.fromCharCode(65 + idx)}</span>
            <span>${esc(opt)}</span>
          </button>`).join("")}
      </div>`;
    } else if (q.type === "ranking") {
      const orderedOpts = resp.map((id) => q.options.find((o) => o.id === id)).filter(Boolean);
      optHtml = `<p class="text-sm text-muted mb-2">Rank from <strong>1 (Most appropriate)</strong> to <strong>5 (Least appropriate)</strong>.</p>
      <div class="stack" style="gap:8px;">
        ${orderedOpts.map((opt, idx) => `
          <div class="rank-item">
            <div class="rank-badge">${idx + 1}</div>
            <div style="flex:1;min-width:0;">${esc(opt.text)}</div>
            <div class="rank-controls">
              <button class="rank-move" data-mmove="up" data-idx="${idx}" ${idx === 0 ? "disabled" : ""}>▲</button>
              <button class="rank-move" data-mmove="down" data-idx="${idx}" ${idx === orderedOpts.length - 1 ? "disabled" : ""}>▼</button>
            </div>
          </div>`).join("")}
      </div>`;
    }

    root.innerHTML = `
      <div class="mock-bar">
        <div class="row">
          <span class="font-bold">${esc(mock.label)}</span>
          <span class="badge badge-neutral">Q${mock.index + 1} / ${mock.questions.length}</span>
        </div>
        <div class="row" style="gap:8px;">
          <span class="timer-chip ${mock.remainingSec <= 60 ? "urgent" : ""}" id="mock-timer">${formatSec(mock.remainingSec)}</span>
          <button class="btn btn-secondary btn-sm" id="mock-pause">${mock.paused ? "Resume" : "Pause"}</button>
          <button class="btn btn-danger btn-sm" id="mock-submit">Submit</button>
        </div>
      </div>

      <div class="card">
        <div class="row-between">
          <div class="row-wrap">
            <span class="badge ${q.paper === "CPS" ? "badge-cps" : "badge-pd"}">${q.paper}</span>
            <span class="badge badge-neutral">${esc(q.topic)}</span>
          </div>
          <button class="btn ${isFlagged ? "btn-primary" : "btn-secondary"} btn-sm" id="mock-flag">${isFlagged ? "Flagged" : "Flag"}</button>
        </div>

        <p class="q-stem">${esc(q.stem)}</p>
        ${optHtml}

        <div class="row-between mt-4" style="border-top:1px solid var(--border);padding-top:14px;">
          <button class="btn btn-secondary btn-sm" id="mock-prev" ${mock.index === 0 ? "disabled" : ""}>← Prev</button>
          <button class="btn btn-primary btn-sm" id="mock-next">${mock.index >= mock.questions.length - 1 ? "Review / Submit" : "Next →"}</button>
        </div>

        <div class="q-palette">
          ${mock.questions.map((mq, i) => {
            const cls = i === mock.index ? "current" : mock.flagged[mq.id] ? "flagged" : mock.touched[mq.id] ? "answered" : "";
            return `<button class="q-dot ${cls}" data-mjump="${i}">${i + 1}</button>`;
          }).join("")}
        </div>
      </div>`;

    document.getElementById("mock-pause").onclick = () => { mock.paused = !mock.paused; render(); };
    document.getElementById("mock-submit").onclick = () => {
      if (confirm("Submit your mock exam and view your score report?")) finishMock();
    };
    document.getElementById("mock-flag").onclick = () => { mock.flagged[q.id] = !mock.flagged[q.id]; render(); };
    document.getElementById("mock-prev").onclick = () => { if (mock.index > 0) { mock.index -= 1; render(); } };
    document.getElementById("mock-next").onclick = () => {
      if (mock.index >= mock.questions.length - 1) {
        if (confirm("Submit your mock exam now?")) finishMock();
      } else {
        mock.index += 1;
        render();
      }
    };
    root.querySelectorAll("[data-mjump]").forEach((b) =>
      b.addEventListener("click", () => { mock.index = Number(b.dataset.mjump); render(); })
    );
    root.querySelectorAll("[data-msba]").forEach((b) =>
      b.addEventListener("click", () => {
        mock.responses[q.id] = Number(b.dataset.msba);
        mock.touched[q.id] = true;
        render();
      })
    );
    root.querySelectorAll("[data-mmulti]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.mmulti);
        const cur = mock.responses[q.id];
        if (cur.includes(idx)) mock.responses[q.id] = cur.filter((x) => x !== idx);
        else if (cur.length < 3) mock.responses[q.id] = [...cur, idx];
        mock.touched[q.id] = mock.responses[q.id].length > 0;
        render();
      })
    );
    root.querySelectorAll("[data-mmove]").forEach((b) =>
      b.addEventListener("click", () => {
        const idx = Number(b.dataset.idx);
        const swap = idx + (b.dataset.mmove === "up" ? -1 : 1);
        const arr = mock.responses[q.id];
        if (swap < 0 || swap >= arr.length) return;
        [arr[idx], arr[swap]] = [arr[swap], arr[idx]];
        mock.touched[q.id] = true;
        render();
      })
    );
  }

  // ==================== 4. FLASHCARDS (SM-2) ====================
  function getFilteredCards() {
    const t = todayStr();
    return allCards().filter((c) => {
      if (cFilter.paper !== "ALL" && c.paper !== cFilter.paper) return false;
      if (cFilter.mode === "DUE") {
        const p = state.cardProgress[c.id];
        return !p || !p.dueDate || p.dueDate <= t;
      }
      return true;
    });
  }

  function rateCard(cardId, quality) {
    // quality: 0 Again, 1 Hard, 2 Good, 3 Easy
    const prev = state.cardProgress[cardId] || { interval: 0, ease: 2.5, reps: 0 };
    let { interval, ease, reps } = prev;
    if (quality === 0) {
      interval = 0;
      reps = 0;
      ease = Math.max(1.3, ease - 0.2);
    } else if (quality === 1) {
      interval = reps === 0 ? 1 : Math.max(1, Math.round(interval * 1.2));
      reps += 1;
      ease = Math.max(1.3, ease - 0.12);
    } else if (quality === 2) {
      interval = reps === 0 ? 2 : reps === 1 ? 4 : Math.round(interval * ease);
      reps += 1;
    } else {
      interval = reps === 0 ? 5 : Math.round(interval * ease * 1.3);
      reps += 1;
      ease = Math.min(3.0, ease + 0.12);
    }

    const due = new Date();
    due.setDate(due.getDate() + interval);
    state.cardProgress[cardId] = {
      interval,
      ease: Number(ease.toFixed(2)),
      reps,
      dueDate: due.toISOString().slice(0, 10)
    };
    recordStudyActivity(false);
    saveState();
    cFlipped = false;
    if (cFilter.mode !== "DUE") cIndex += 1;
    render();
  }

  function renderCards(root) {
    const deck = getFilteredCards();
    const dueTotal = dueFlashcards().length;
    if (cIndex >= deck.length) cIndex = 0;
    const card = deck[cIndex];

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">High-Yield Flashcards</h1>
          <p class="page-subtitle">Spaced repetition schedules tricky NICE &amp; GMC pearls right before you forget them</p>
        </div>
        <span class="badge badge-cps">${dueTotal} due today</span>
      </div>

      <div class="filter-bar">
        <div class="pill-group">
          ${["DUE", "ALL"].map((m) => `<button class="pill-btn ${cFilter.mode === m ? "active" : ""}" data-cmode="${m}">${m === "DUE" ? "Due Today" : "All Cards"}</button>`).join("")}
        </div>
        <div class="pill-group">
          ${["ALL", "CPS", "PD"].map((p) => `<button class="pill-btn ${cFilter.paper === p ? "active" : ""}" data-cpaper="${p}">${p === "ALL" ? "All" : p}</button>`).join("")}
        </div>
        <span class="text-sm text-muted" style="margin-left:auto;">${deck.length} card${deck.length === 1 ? "" : "s"}</span>
      </div>

      ${!card ? `
        <div class="card" style="text-align:center;padding:42px 22px;">
          <h3 class="card-title">All caught up for today!</h3>
          <p class="text-sm text-muted mb-3">Every card in this filter is scheduled for future review.</p>
          <button class="btn btn-primary btn-sm" id="fc-show-all">Browse All Cards</button>
        </div>` : `
        <div class="flashcard-stage">
          <div class="flashcard ${cFlipped ? "flipped" : ""}" id="fc-card" role="button" tabindex="0" aria-label="Flip flashcard">
            <div class="row-between">
              <div class="row-wrap">
                <span class="badge ${card.paper === "CPS" ? "badge-cps" : "badge-pd"}">${card.paper}</span>
                <span class="badge badge-neutral">${esc(card.topic)}</span>
              </div>
              <span class="text-xs text-muted">${cFlipped ? "Answer" : "Tap to flip"}</span>
            </div>
            <div class="flashcard-body">${esc(cFlipped ? card.back : card.front)}</div>
            <div class="row-between text-xs text-muted">
              <span>Card ${cIndex + 1} of ${deck.length}</span>
              <span>${cFlipped ? "Rate your recall below" : "Spacebar or click to reveal"}</span>
            </div>
          </div>
        </div>

        ${cFlipped ? `
          <div class="rating-grid">
            <button class="rate-btn rate-again" data-rate="0">Again<span>Today</span></button>
            <button class="rate-btn rate-hard" data-rate="1">Hard<span>1 day</span></button>
            <button class="rate-btn rate-good" data-rate="2">Good<span>Next review</span></button>
            <button class="rate-btn rate-easy" data-rate="3">Easy<span>Later</span></button>
          </div>` : `
          <div class="row-between">
            <button class="btn btn-secondary btn-sm" id="fc-prev" ${cIndex === 0 ? "disabled" : ""}>← Prev</button>
            <button class="btn btn-primary" id="fc-reveal">Reveal Answer</button>
            <button class="btn btn-secondary btn-sm" id="fc-next" ${cIndex >= deck.length - 1 ? "disabled" : ""}>Next →</button>
          </div>`}
      `}`;

    root.querySelectorAll("[data-cmode]").forEach((b) =>
      b.addEventListener("click", () => { cFilter.mode = b.dataset.cmode; cIndex = 0; cFlipped = false; render(); })
    );
    root.querySelectorAll("[data-cpaper]").forEach((b) =>
      b.addEventListener("click", () => { cFilter.paper = b.dataset.cpaper; cIndex = 0; cFlipped = false; render(); })
    );

    const sa = document.getElementById("fc-show-all");
    if (sa) sa.onclick = () => { cFilter.mode = "ALL"; cIndex = 0; render(); };

    const fc = document.getElementById("fc-card");
    if (fc) {
      fc.onclick = () => { cFlipped = !cFlipped; render(); };
      fc.onkeydown = (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); cFlipped = !cFlipped; render(); } };
    }
    const rv = document.getElementById("fc-reveal");
    if (rv) rv.onclick = () => { cFlipped = true; render(); };
    const pr = document.getElementById("fc-prev");
    if (pr) pr.onclick = () => { if (cIndex > 0) { cIndex -= 1; cFlipped = false; render(); } };
    const nx = document.getElementById("fc-next");
    if (nx) nx.onclick = () => { if (cIndex < deck.length - 1) { cIndex += 1; cFlipped = false; render(); } };

    root.querySelectorAll("[data-rate]").forEach((b) =>
      b.addEventListener("click", () => rateCard(card.id, Number(b.dataset.rate)))
    );
  }

  // ==================== 5. GUIDELINES & NOTES ====================
  function renderGuides(root) {
    const q = gQuery.trim().toLowerCase();
    const list = BASE.guidelines.filter((g) => {
      if (gPaper !== "ALL" && g.paper !== gPaper) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.tags.some((t) => t.toLowerCase().includes(q)) ||
        g.points.some((p) => p.toLowerCase().includes(q))
      );
    });

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">Guidelines &amp; Notes</h1>
          <p class="page-subtitle">High-yield UK NICE &amp; GMC Good Medical Practice cheat sheets</p>
        </div>
      </div>

      <div class="filter-bar">
        <input class="input" id="g-search" type="search" value="${esc(gQuery)}" placeholder="Search NICE, 2WW, asthma, MHA, lithium, GMC..." style="flex:1;min-width:210px;" />
        <div class="pill-group">
          ${["ALL", "CPS", "PD"].map((p) => `<button class="pill-btn ${gPaper === p ? "active" : ""}" data-gp="${p}">${p === "ALL" ? "All" : p}</button>`).join("")}
        </div>
      </div>

      <div class="stack mb-3">
        ${list.map((g) => {
          const open = !!gOpen[g.id] || !!q;
          return `<div class="guide-card">
            <button class="guide-head" data-gtoggle="${g.id}">
              <div>
                <div class="row-wrap mb-2" style="gap:6px;">
                  <span class="badge ${g.paper === "CPS" ? "badge-cps" : "badge-pd"}">${g.paper}</span>
                  ${g.tags.map((t) => `<span class="badge badge-neutral">${esc(t)}</span>`).join("")}
                </div>
                <div class="font-bold">${esc(g.title)}</div>
                <div class="text-sm text-muted">${esc(g.summary)}</div>
              </div>
              <span class="text-muted">${open ? "▲" : "▼"}</span>
            </button>
            ${open ? `<div class="guide-body">
              <ul>${g.points.map((pt) => `<li class="text-sm">${esc(pt)}</li>`).join("")}</ul>
            </div>` : ""}
          </div>`;
        }).join("") || `<div class="card text-sm text-muted">No matching guidelines found.</div>`}
      </div>

      <div class="card">
        <div class="row-between mb-2">
          <h3 class="card-title" style="margin:0;">My Study Notes Scratchpad</h3>
          <span class="text-xs text-muted" id="notes-status">Saved locally</span>
        </div>
        <textarea class="textarea" id="personal-notes" style="min-height:170px;">${esc(state.personalNotes)}</textarea>
      </div>`;

    const sInput = document.getElementById("g-search");
    sInput.addEventListener("input", () => {
      gQuery = sInput.value;
      const pos = sInput.selectionStart;
      render();
      const nf = document.getElementById("g-search");
      if (nf) { nf.focus(); nf.setSelectionRange(pos, pos); }
    });
    root.querySelectorAll("[data-gp]").forEach((b) =>
      b.addEventListener("click", () => { gPaper = b.dataset.gp; render(); })
    );
    root.querySelectorAll("[data-gtoggle]").forEach((b) =>
      b.addEventListener("click", () => {
        const id = b.dataset.gtoggle;
        gOpen[id] = !gOpen[id];
        render();
      })
    );
    const pn = document.getElementById("personal-notes");
    let noteTimer = null;
    pn.addEventListener("input", () => {
      state.personalNotes = pn.value;
      const ns = document.getElementById("notes-status");
      if (ns) ns.textContent = "Saving…";
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => {
        saveState();
        if (ns) ns.textContent = "Saved locally";
      }, 350);
    });
  }

  // ==================== 6. PLANNER & WEAK-TOPIC TRACKER ====================
  function renderPlanner(root) {
    const st = computeStats();
    const daysLeft = daysUntilExam();
    const sortedTopics = [...st.topics].sort((a, b) => {
      if (a.answered && !b.answered) return -1;
      if (!a.answered && b.answered) return 1;
      return (a.avgPct ?? 999) - (b.avgPct ?? 999);
    });

    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">Planner &amp; Progress</h1>
          <p class="page-subtitle">Set your target exam date, daily study goal, and crush your weakest topics</p>
        </div>
      </div>

      <div class="grid grid-2 mb-3">
        <div class="card">
          <h3 class="card-title">Exam Settings</h3>
          <div class="grid grid-2">
            <div>
              <label class="field-label" for="pl-date">Target Exam Date</label>
              <input class="input" type="date" id="pl-date" value="${esc(state.examDate)}" />
              <div class="text-xs text-muted mt-2">${daysLeft > 0 ? `${daysLeft} days remaining` : daysLeft === 0 ? "Exam day!" : "Update date for next sitting"}</div>
            </div>
            <div>
              <label class="field-label" for="pl-goal">Daily Question Goal</label>
              <input class="input" type="number" min="5" max="150" id="pl-goal" value="${state.dailyGoal}" />
              <div class="text-xs text-muted mt-2">Recommended: 20–40 Qs/day</div>
            </div>
          </div>
          <button class="btn btn-primary btn-sm mt-3" id="pl-save">Save Targets</button>
        </div>

        <div class="card">
          <h3 class="card-title">Weekly Study Checklist</h3>
          <div class="row mb-2">
            <input class="input" id="task-input" type="text" placeholder="Add study task (e.g. Revise paediatrics milestones)" />
            <button class="btn btn-primary btn-sm" id="task-add">Add</button>
          </div>
          <div class="stack" style="gap:7px;">
            ${state.tasks.map((t) => `
              <div class="task-row ${t.done ? "done" : ""}">
                <input type="checkbox" data-ttoggle="${t.id}" ${t.done ? "checked" : ""} style="width:17px;height:17px;accent-color:var(--primary);" />
                <span class="badge badge-neutral" style="font-size:11px;">${esc(t.day || "Task")}</span>
                <span class="task-text text-sm" style="flex:1;min-width:0;">${esc(t.text)}</span>
                <button class="btn btn-ghost btn-sm" data-tdel="${t.id}" aria-label="Delete task">✕</button>
              </div>`).join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="card-title">Topic Accuracy &amp; Weak-Area Tracker</h3>
        ${sortedTopics.map((t) => {
          const status = !t.answered ? { lbl: "Not Started", cls: "badge-neutral", bar: "" }
            : t.avgPct >= 75 ? { lbl: "Strong", cls: "badge-success", bar: "success" }
            : t.avgPct >= 50 ? { lbl: "Developing", cls: "badge-warning", bar: "warning" }
            : { lbl: "Needs Work", cls: "badge-danger", bar: "danger" };
          return `<div class="topic-row">
            <div style="flex:1;min-width:0;">
              <div class="row-between" style="margin-bottom:5px;">
                <div class="row-wrap" style="gap:6px;">
                  <span class="badge ${t.paper === "CPS" ? "badge-cps" : "badge-pd"}">${t.paper}</span>
                  <span class="font-semibold text-sm">${esc(t.topic)}</span>
                </div>
                <div class="row" style="gap:8px;">
                  <span class="badge ${status.cls}">${status.lbl}</span>
                  <span class="text-xs mono font-semibold">${t.answered ? `${t.avgPct}% (${t.answered}/${t.total})` : `0/${t.total}`}</span>
                </div>
              </div>
              <div class="progress-track" style="height:6px;">
                <div class="progress-fill ${status.bar}" style="width:${t.answered ? t.avgPct : 0}%"></div>
              </div>
            </div>
            <button class="btn btn-secondary btn-sm" data-pdrill="${esc(t.topic)}">Drill</button>
          </div>`;
        }).join("")}
      </div>`;

    document.getElementById("pl-save").onclick = () => {
      state.examDate = document.getElementById("pl-date").value || state.examDate;
      state.dailyGoal = Math.max(5, Number(document.getElementById("pl-goal").value) || 15);
      saveState();
      showToast("Targets saved!");
      render();
    };
    const addTask = () => {
      const inp = document.getElementById("task-input");
      const val = inp.value.trim();
      if (!val) return;
      state.tasks.unshift({ id: "t-" + Date.now(), text: val, done: false, day: "Any" });
      saveState();
      render();
    };
    document.getElementById("task-add").onclick = addTask;
    document.getElementById("task-input").addEventListener("keydown", (e) => {
      if (e.key === "Enter") addTask();
    });
    root.querySelectorAll("[data-ttoggle]").forEach((cb) =>
      cb.addEventListener("change", () => {
        const task = state.tasks.find((x) => x.id === cb.dataset.ttoggle);
        if (task) { task.done = cb.checked; saveState(); render(); }
      })
    );
    root.querySelectorAll("[data-tdel]").forEach((b) =>
      b.addEventListener("click", () => {
        state.tasks = state.tasks.filter((x) => x.id !== b.dataset.tdel);
        saveState();
        render();
      })
    );
    root.querySelectorAll("[data-pdrill]").forEach((b) =>
      b.addEventListener("click", () => {
        pFilter = { paper: "ALL", topic: b.dataset.pdrill, type: "ALL", status: "ALL" };
        pIndex = 0;
        resetPracticeQuestionState();
        navigate("practice");
      })
    );
  }

  // ==================== 7. MY BANK & BACKUP ====================
  function renderBank(root) {
    root.innerHTML = `
      <div class="page-head">
        <div>
          <h1 class="page-title">My Bank &amp; Sync</h1>
          <p class="page-subtitle">Add your own MSRA questions &amp; flashcards, or move data between phone and tablet</p>
        </div>
        <div class="pill-group">
          <button class="pill-btn ${bTab === "question" ? "active" : ""}" data-btab="question">Add Question</button>
          <button class="pill-btn ${bTab === "flashcard" ? "active" : ""}" data-btab="flashcard">Add Card</button>
          <button class="pill-btn ${bTab === "backup" ? "active" : ""}" data-btab="backup">Backup / Sync</button>
        </div>
      </div>

      ${bTab === "question" ? renderAddQuestionTab() : bTab === "flashcard" ? renderAddCardTab() : renderBackupTab()}
    `;

    root.querySelectorAll("[data-btab]").forEach((b) =>
      b.addEventListener("click", () => { bTab = b.dataset.btab; render(); })
    );

    if (bTab === "question") bindAddQuestionEvents(root);
    else if (bTab === "flashcard") bindAddCardEvents(root);
    else bindBackupEvents(root);
  }

  function renderAddQuestionTab() {
    const customs = state.customQuestions || [];
    return `
      <div class="card mb-3">
        <div class="row-between mb-3">
          <h3 class="card-title" style="margin:0;">Create Custom Question</h3>
          <div class="pill-group">
            <button class="pill-btn ${bQType === "sba" ? "active" : ""}" data-bqt="sba">CPS SBA</button>
            <button class="pill-btn ${bQType === "ranking" ? "active" : ""}" data-bqt="ranking">PD Ranking</button>
          </div>
        </div>

        <div class="grid grid-2 mb-2">
          <div>
            <label class="field-label" for="cq-paper">Paper</label>
            <select class="select" id="cq-paper">
              <option value="CPS" ${bQType === "sba" ? "selected" : ""}>CPS</option>
              <option value="PD" ${bQType === "ranking" ? "selected" : ""}>PD</option>
            </select>
          </div>
          <div>
            <label class="field-label" for="cq-topic">Topic / Specialty</label>
            <input class="input" id="cq-topic" placeholder="e.g. Cardiology or Safeguarding" />
          </div>
        </div>

        <div class="mb-2">
          <label class="field-label" for="cq-stem">Question Stem / Scenario</label>
          <textarea class="textarea" id="cq-stem" placeholder="Write the clinical vignette or ethical scenario..."></textarea>
        </div>

        ${bQType === "sba" ? `
          <div class="stack mb-2" style="gap:8px;">
            ${[0, 1, 2, 3, 4].map((i) => `
              <div class="row">
                <span class="option-key">${String.fromCharCode(65 + i)}</span>
                <input class="input" id="cq-opt-${i}" placeholder="Option ${String.fromCharCode(65 + i)}" />
              </div>`).join("")}
          </div>
          <div class="mb-2" style="max-width:240px;">
            <label class="field-label" for="cq-correct">Correct Answer</label>
            <select class="select" id="cq-correct">
              ${[0, 1, 2, 3, 4].map((i) => `<option value="${i}">Option ${String.fromCharCode(65 + i)}</option>`).join("")}
            </select>
          </div>
        ` : `
          <p class="text-xs text-muted mb-2">Enter actions in <strong>ideal rank order</strong> (#1 = most appropriate, #5 = least appropriate). The app shuffles them automatically during practice!</p>
          <div class="stack mb-2" style="gap:8px;">
            ${[1, 2, 3, 4, 5].map((r) => `
              <div class="row">
                <span class="rank-badge">${r}</span>
                <input class="input" id="cq-rank-${r}" placeholder="Action ideally ranked #${r}" />
              </div>`).join("")}
          </div>
        `}

        <div class="mb-2">
          <label class="field-label" for="cq-exp">Explanation</label>
          <textarea class="textarea" id="cq-exp" style="min-height:70px;" placeholder="Why is this the best answer/ranking?"></textarea>
        </div>
        <div class="mb-3">
          <label class="field-label" for="cq-pearl">High-Yield Pearl (optional)</label>
          <input class="input" id="cq-pearl" placeholder="One-line takeaway to remember..." />
        </div>
        <button class="btn btn-primary" id="cq-save">Save Question to Bank</button>
      </div>

      <div class="card">
        <h3 class="card-title">My Custom Questions (${customs.length})</h3>
        ${customs.length ? `<div class="stack" style="gap:8px;">
          ${customs.map((q) => `
            <div class="row-between" style="padding:10px;border:1px solid var(--border);border-radius:10px;">
              <div style="min-width:0;flex:1;">
                <div class="row-wrap mb-2" style="gap:5px;">
                  <span class="badge ${q.paper === "CPS" ? "badge-cps" : "badge-pd"}">${q.paper}</span>
                  <span class="badge badge-neutral">${esc(q.topic)}</span>
                  <span class="text-xs text-muted">${q.type.toUpperCase()}</span>
                </div>
                <div class="text-sm">${esc(q.stem.slice(0, 120))}${q.stem.length > 120 ? "…" : ""}</div>
              </div>
              <button class="btn btn-danger btn-sm" data-delq="${q.id}">Delete</button>
            </div>`).join("")}
        </div>` : `<p class="text-sm text-muted">No custom questions yet. Add any question you want above.</p>`}
      </div>`;
  }

  function bindAddQuestionEvents(root) {
    root.querySelectorAll("[data-bqt]").forEach((b) =>
      b.addEventListener("click", () => { bQType = b.dataset.bqt; render(); })
    );
    document.getElementById("cq-save").onclick = () => {
      const paper = document.getElementById("cq-paper").value;
      const topic = document.getElementById("cq-topic").value.trim() || "General";
      const stem = document.getElementById("cq-stem").value.trim();
      const explanation = document.getElementById("cq-exp").value.trim() || "Custom question explanation.";
      const pearl = document.getElementById("cq-pearl").value.trim();
      if (!stem) { showToast("Please enter a question stem."); return; }

      let newQ;
      if (bQType === "sba") {
        const opts = [0, 1, 2, 3, 4].map((i) => document.getElementById(`cq-opt-${i}`).value.trim()).filter(Boolean);
        if (opts.length < 2) { showToast("Please enter at least 2 options."); return; }
        const ci = Math.min(opts.length - 1, Number(document.getElementById("cq-correct").value) || 0);
        newQ = { id: "custom-q-" + Date.now(), custom: true, paper, type: "sba", topic, stem, options: opts, correctIndex: ci, explanation, pearl };
      } else {
        const opts = [1, 2, 3, 4, 5].map((r, i) => ({
          id: String.fromCharCode(65 + i),
          text: document.getElementById(`cq-rank-${r}`).value.trim(),
          idealRank: r,
          rationale: `Ideal position #${r}.`
        })).filter((o) => o.text);
        if (opts.length < 3) { showToast("Please enter at least 3 ranked actions."); return; }
        newQ = { id: "custom-q-" + Date.now(), custom: true, paper: "PD", type: "ranking", topic, stem, options: opts, explanation, pearl };
      }
      state.customQuestions.unshift(newQ);
      saveState();
      showToast("Question added to your bank!");
      render();
    };
    root.querySelectorAll("[data-delq]").forEach((b) =>
      b.addEventListener("click", () => {
        state.customQuestions = state.customQuestions.filter((q) => q.id !== b.dataset.delq);
        saveState();
        showToast("Question deleted");
        render();
      })
    );
  }

  function renderAddCardTab() {
    const cards = state.customCards || [];
    return `
      <div class="card mb-3">
        <h3 class="card-title">Create Custom Flashcard</h3>
        <div class="grid grid-2 mb-2">
          <div>
            <label class="field-label" for="cc-paper">Paper</label>
            <select class="select" id="cc-paper"><option value="CPS">CPS</option><option value="PD">PD</option></select>
          </div>
          <div>
            <label class="field-label" for="cc-topic">Topic</label>
            <input class="input" id="cc-topic" placeholder="e.g. Pharmacology" />
          </div>
        </div>
        <div class="mb-2">
          <label class="field-label" for="cc-front">Front (Prompt / Question)</label>
          <textarea class="textarea" id="cc-front" style="min-height:70px;" placeholder="e.g. First-line antibiotic for pyelonephritis?"></textarea>
        </div>
        <div class="mb-3">
          <label class="field-label" for="cc-back">Back (Answer)</label>
          <textarea class="textarea" id="cc-back" style="min-height:80px;" placeholder="e.g. Ciprofloxacin 500 mg BD for 7 days (or co-amoxiclav)..."></textarea>
        </div>
        <button class="btn btn-primary" id="cc-save">Add Flashcard</button>
      </div>

      <div class="card">
        <h3 class="card-title">My Custom Flashcards (${cards.length})</h3>
        ${cards.length ? `<div class="stack" style="gap:8px;">
          ${cards.map((c) => `
            <div class="row-between" style="padding:10px;border:1px solid var(--border);border-radius:10px;">
              <div>
                <span class="badge ${c.paper === "CPS" ? "badge-cps" : "badge-pd"}">${c.paper}</span>
                <span class="text-sm font-semibold" style="margin-left:6px;">${esc(c.front)}</span>
              </div>
              <button class="btn btn-danger btn-sm" data-delc="${c.id}">Delete</button>
            </div>`).join("")}
        </div>` : `<p class="text-sm text-muted">No custom flashcards yet.</p>`}
      </div>`;
  }

  function bindAddCardEvents(root) {
    document.getElementById("cc-save").onclick = () => {
      const paper = document.getElementById("cc-paper").value;
      const topic = document.getElementById("cc-topic").value.trim() || "General";
      const front = document.getElementById("cc-front").value.trim();
      const back = document.getElementById("cc-back").value.trim();
      if (!front || !back) { showToast("Please fill in both front and back."); return; }
      state.customCards.unshift({ id: "custom-c-" + Date.now(), custom: true, paper, topic, front, back });
      saveState();
      showToast("Flashcard added!");
      render();
    };
    root.querySelectorAll("[data-delc]").forEach((b) =>
      b.addEventListener("click", () => {
        state.customCards = state.customCards.filter((c) => c.id !== b.dataset.delc);
        saveState();
        showToast("Flashcard deleted");
        render();
      })
    );
  }

  function renderBackupTab() {
    return `
      <div class="grid grid-2">
        <div class="card">
          <h3 class="card-title">Export Backup</h3>
          <p class="text-sm text-muted mb-3">Download all your progress, mock scores, flashcards schedule, notes, and custom questions as a single JSON file.</p>
          <button class="btn btn-primary" id="bk-export">Download Backup (.json)</button>
        </div>
        <div class="card">
          <h3 class="card-title">Import Backup</h3>
          <p class="text-sm text-muted mb-3">Restore a backup on your phone, iPad, or desktop so your study data moves with you.</p>
          <input class="input" type="file" accept="application/json,.json" id="bk-import" />
        </div>
      </div>

      <div class="card mt-3">
        <h3 class="card-title">Install on Phone &amp; Tablet</h3>
        <ul class="text-sm text-muted" style="margin:0;padding-left:18px;line-height:1.7;">
          <li><strong>iPhone / iPad (Safari):</strong> Open this hosted app link → tap the <strong>Share</strong> icon → <strong>Add to Home Screen</strong>.</li>
          <li><strong>Android (Chrome):</strong> Open the app link → tap the <strong>⋮ menu</strong> → <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
          <li><strong>Works Offline:</strong> Once loaded once, the app caches itself for trains, commutes, and hospital Wi-Fi dead zones.</li>
        </ul>
      </div>

      <div class="card mt-3" style="border-color:var(--danger);">
        <div class="row-between">
          <div>
            <h3 class="card-title" style="margin:0 0 3px;color:var(--danger);">Reset Study Progress</h3>
            <p class="text-sm text-muted" style="margin:0;">Clears attempt history, streak, mock history, and flashcard scheduling. Export a backup first!</p>
          </div>
          <button class="btn btn-danger btn-sm" id="bk-reset">Reset Data</button>
        </div>
      </div>`;
  }

  function bindBackupEvents() {
    document.getElementById("bk-export").onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `msra-pulse-backup-${todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Backup downloaded!");
    };
    document.getElementById("bk-import").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (typeof parsed !== "object" || !parsed) throw new Error("Invalid file");
          state = { ...defaultState(), ...parsed };
          applyTheme();
          saveState();
          showToast("Backup restored!");
          render();
        } catch {
          showToast("Could not read that backup file.");
        }
      };
      reader.readAsText(file);
    });
    document.getElementById("bk-reset").onclick = () => {
      if (!confirm("Reset all MSRA Pulse progress and custom data? This cannot be undone.")) return;
      state = defaultState();
      applyTheme();
      saveState();
      showToast("Progress reset.");
      render();
    };
  }

  // ==================== INIT ====================
  function init() {
    applyTheme();
    renderNav();
    render();

    const t1 = document.getElementById("theme-toggle");
    const t2 = document.getElementById("mobile-theme-toggle");
    if (t1) t1.addEventListener("click", toggleTheme);
    if (t2) t2.addEventListener("click", toggleTheme);

    // PWA Install Prompt
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      const b1 = document.getElementById("install-btn");
      const b2 = document.getElementById("mobile-install-btn");
      if (b1) { b1.classList.remove("hidden"); b1.onclick = triggerInstall; }
      if (b2) { b2.style.display = "inline-flex"; b2.onclick = triggerInstall; }
    });

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  }

  async function triggerInstall() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const res = await deferredInstallPrompt.userChoice;
    if (res && res.outcome === "accepted") showToast("MSRA Pulse installed!");
    deferredInstallPrompt = null;
    const b1 = document.getElementById("install-btn");
    const b2 = document.getElementById("mobile-install-btn");
    if (b1) b1.classList.add("hidden");
    if (b2) b2.style.display = "none";
  }

  init();
})();
