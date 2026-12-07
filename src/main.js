import "./style.css";
import { CHARACTERS, PARTY_DATA } from "./data.js";

const STORAGE_KEYS = {
  char: "bg3_active_char_v1",
  mode: "bg3_active_mode_v1",
  checks: "bg3_checks_v1",
  wheelIdx: "bg3_wheel_idx_v1"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_e) {
    return fallback;
  }
}

function saveJSON(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (_e) {
    // ignore storage errors in private browsing
  }
}

// Initialize default owned equipment on first load
const initialChecks = loadJSON(STORAGE_KEYS.checks, null) || {};
if (Object.keys(initialChecks).length === 0) {
  Object.values(CHARACTERS).forEach((char) => {
    char.equipment.forEach((eq) => {
      if (eq.defaultOwned) {
        initialChecks[eq.id] = true;
      }
    });
  });
  saveJSON(STORAGE_KEYS.checks, initialChecks);
}

const state = {
  charId: getInitialChar(),
  mode: localStorage.getItem(STORAGE_KEYS.mode) || "quick", // "quick" | "build"
  checks: initialChecks,
  wheelIndexByChar: loadJSON(STORAGE_KEYS.wheelIdx, {
    astarion: 0,
    sorcerer: 0,
    paladin: 0,
    laezel: 0
  })
};

function getInitialChar() {
  const hash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
  if (CHARACTERS[hash] || hash === "party") {
    return hash;
  }
  const saved = localStorage.getItem(STORAGE_KEYS.char);
  if (saved && (CHARACTERS[saved] || saved === "party")) {
    return saved;
  }
  return "astarion";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function badgeLabel(type) {
  switch (type) {
    case "action":
      return "Action";
    case "bonus":
      return "Bonus Action";
    case "reaction":
      return "Reaction";
    case "toggle":
      return "Toggle";
    default:
      return "Free / Passive";
  }
}

function applyTheme(charId) {
  const root = document.documentElement;
  const watermarkEl = document.getElementById("bg-watermark-img");
  if (charId === "party") {
    root.style.setProperty("--accent", "#2c593d");
    root.style.setProperty("--accent-light", "#3c7853");
    root.style.setProperty("--accent-soft", "#ebf5ee");
    if (watermarkEl) {
      watermarkEl.src = "/images/watermark-astarion.webp";
      watermarkEl.style.opacity = "0.08";
    }
    return;
  }

  const char = CHARACTERS[charId];
  root.style.setProperty("--accent", char.themeColor);
  root.style.setProperty("--accent-light", char.themeAccent);
  root.style.setProperty("--accent-soft", char.themeSoft);
  if (watermarkEl) {
    watermarkEl.src = char.watermark;
    watermarkEl.style.opacity = "0.14";
  }
}

function renderTopNav() {
  const tabsEl = document.getElementById("char-tabs");
  const subNavEl = document.getElementById("sub-nav");

  const items = [
    { id: "astarion", label: "Astarion", img: CHARACTERS.astarion.portrait },
    { id: "sorcerer", label: "Sorceress", img: CHARACTERS.sorcerer.portrait },
    { id: "paladin", label: "Paladin", img: CHARACTERS.paladin.portrait },
    { id: "laezel", label: "Lae'zel", img: CHARACTERS.laezel.portrait },
    { id: "party", label: "Party Hub", img: CHARACTERS.paladin.badge }
  ];

  tabsEl.innerHTML = items
    .map(
      (item) => `
      <button
        type="button"
        class="char-tab ${state.charId === item.id ? "active" : ""}"
        data-char="${item.id}"
      >
        <img class="char-tab-avatar" src="${item.img}" alt="${escapeHtml(item.label)}" />
        <span class="char-tab-name">${escapeHtml(item.label)}</span>
      </button>
    `
    )
    .join("");

  if (state.charId === "party") {
    subNavEl.innerHTML = `
      <div class="jump-strip">
        <a class="jump-chip" href="#sec-party-roster">Roster</a>
        <a class="jump-chip" href="#sec-party-morning">Morning Routine</a>
        <a class="jump-chip" href="#sec-party-boss">Boss Combo</a>
        <a class="jump-chip" href="#sec-party-gear">Gear Matrix</a>
        <a class="jump-chip" href="#sec-party-radial">Controller Tips</a>
      </div>
    `;
    return;
  }

  const quickChips = `
    <a class="jump-chip" href="#sec-30s">30s Cheat Sheet</a>
    <a class="jump-chip" href="#sec-longrest">Long Rest</a>
    <a class="jump-chip" href="#sec-turnloop">Turn Loop</a>
    <a class="jump-chip" href="#sec-boss">Boss Plan</a>
    <a class="jump-chip" href="#sec-radial">Radial Wheel</a>
    <a class="jump-chip" href="#sec-faq">Jargon &amp; Tips</a>
  `;

  const buildChips = `
    <a class="jump-chip" href="#sec-stats">Stats &amp; Respec</a>
    <a class="jump-chip" href="#sec-levelup">Level 1–12 Guide</a>
    <a class="jump-chip" href="#sec-gear">Equipment Checklist</a>
    <a class="jump-chip" href="#sec-radial">Radial Wheel</a>
    <a class="jump-chip" href="#sec-faq">Traps &amp; FAQ</a>
  `;

  subNavEl.innerHTML = `
    <div class="mode-toggle" role="tablist" aria-label="Guide Mode">
      <button
        type="button"
        class="mode-btn ${state.mode === "quick" ? "active" : ""}"
        data-mode="quick"
      >
        ⚡ Quick Play (Couch)
      </button>
      <button
        type="button"
        class="mode-btn ${state.mode === "build" ? "active" : ""}"
        data-mode="build"
      >
        🛠️ Build, Lvl-Up &amp; Gear
      </button>
    </div>
    <div class="jump-strip">
      ${state.mode === "quick" ? quickChips : buildChips}
    </div>
  `;
}

function renderRadialSection(char) {
  const wheelIdx = state.wheelIndexByChar[char.id] || 0;
  const activeWheel = char.radials[wheelIdx] || char.radials[0];

  const byPos = {};
  activeWheel.slots.forEach((s) => {
    byPos[s.pos] = s;
  });

  // 3x3 Compass Grid order: NW, N, NE, W, CENTER, E, SW, S, SE
  const gridOrder = ["NW", "N", "NE", "W", "CENTER", "E", "SW", "S", "SE"];

  const compassCells = gridOrder
    .map((pos) => {
      if (pos === "CENTER") {
        return `
          <div class="radial-cell center-hub">
            <div>🎮 L1 / LB</div>
            <div style="font-size:0.65rem;opacity:0.85;margin-top:2px;">Wheel ${wheelIdx + 1} of ${char.radials.length}</div>
          </div>
        `;
      }
      const slot = byPos[pos] || { dir: pos, name: "Empty", type: "free", note: "" };
      return `
        <div class="radial-cell">
          <div class="radial-pos-row">
            <span class="radial-clock">${escapeHtml(pos)} · ${escapeHtml(slot.dir)}</span>
            <span class="act-badge ${slot.type}" style="font-size:0.55rem;padding:1px 5px;">${escapeHtml(slot.type === "bonus" ? "BA" : slot.type === "action" ? "ACT" : slot.type === "toggle" ? "TGL" : "FREE")}</span>
          </div>
          <div class="radial-slot-name">${escapeHtml(slot.name)}</div>
          <div class="radial-slot-note">${escapeHtml(slot.note)}</div>
        </div>
      `;
    })
    .join("");

  return `
    <section class="section-card" id="sec-radial">
      <div class="section-header">
        <h2 class="section-title">🎮 Console Radial Wheel Layout</h2>
      </div>
      <p class="section-sub">
        On PS5/Xbox: open your radial (L1/LB), highlight any slot, and press <strong>Square / X</strong> to Swap or Clear. Turn off <em>"Automatically Add to Radial"</em> in Options → Interface!
      </p>

      <div class="wheel-tabs">
        ${char.radials
          .map(
            (w, idx) => `
            <button
              type="button"
              class="wheel-tab-btn ${idx === wheelIdx ? "active" : ""}"
              data-wheel-idx="${idx}"
            >
              Wheel ${idx + 1}${idx === 0 ? " (Main)" : idx === 1 ? " (Spells/Burst)" : " (Morning)"}
            </button>
          `
          )
          .join("")}
      </div>

      <p class="wheel-caption"><strong>${escapeHtml(activeWheel.wheelTitle)}:</strong> ${escapeHtml(activeWheel.wheelNote)}</p>

      <div class="radial-compass" aria-label="8-Slot Controller Radial Wheel Diagram">
        ${compassCells}
      </div>
    </section>
  `;
}

function renderFaqSection(char) {
  return `
    <section class="section-card" id="sec-faq">
      <div class="section-header">
        <h2 class="section-title">💡 Key Mechanics, Traps &amp; Jargon</h2>
      </div>
      <p class="section-sub">Tap any question to expand the plain-English explanation.</p>
      <div class="details-stack">
        ${char.jargon
          .map(
            (j, idx) => `
            <details class="faq-box" ${idx === 0 ? "open" : ""}>
              <summary>${escapeHtml(j.term)}</summary>
              <p>${escapeHtml(j.def)}</p>
            </details>
          `
          )
          .join("")}
      </div>
    </section>
  `;
}

function renderCharacterQuickMode(char) {
  return `
    <section class="section-card" id="sec-30s">
      <div class="section-header">
        <h2 class="section-title">⚡ 30-Second Couch Cheat Sheet</h2>
      </div>
      <div class="rule-list">
        ${char.thirtySec
          .map(
            (r) => `
            <div class="rule-item">
              <div class="rule-item-top">
                <span class="act-badge ${r.type}">${escapeHtml(r.badge)}</span>
                <span class="rule-title">${escapeHtml(r.title)}</span>
              </div>
              <p class="rule-text">${escapeHtml(r.text)}</p>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    <section class="section-card" id="sec-longrest">
      <div class="section-header">
        <h2 class="section-title">☀️ After Long Rest Checklist</h2>
        <button type="button" class="small-btn" data-reset-group="longrest-${char.id}">Reset Morning</button>
      </div>
      <p class="section-sub">Tap each step after waking up at camp so nothing gets forgotten.</p>
      <div class="check-list">
        ${char.longRest
          .map((item) => {
            const checked = Boolean(state.checks[item.id]);
            return `
              <div class="check-item ${checked ? "checked" : ""}" data-check-id="${item.id}">
                <div class="check-box">${checked ? "✓" : ""}</div>
                <div class="check-body">
                  <div class="check-title">${escapeHtml(item.title)}</div>
                  <p class="check-detail">${escapeHtml(item.detail)}</p>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>

    <section class="section-card" id="sec-turnloop">
      <div class="section-header">
        <h2 class="section-title">⚔️ Typical Fight Turn Loop</h2>
      </div>
      ${char.turnLoop
        .map(
          (phase) => `
          <div class="phase-block">
            <h3 class="phase-title">${escapeHtml(phase.phase)}</h3>
            <div class="rule-list">
              ${phase.steps
                .map(
                  (st) => `
                  <div class="rule-item">
                    <div class="rule-item-top">
                      <span class="act-badge ${st.type}">${escapeHtml(badgeLabel(st.type))}</span>
                      <span class="rule-title">${escapeHtml(st.name)}</span>
                    </div>
                    <p class="rule-text">${escapeHtml(st.desc)}</p>
                  </div>
                `
                )
                .join("")}
            </div>
          </div>
        `
        )
        .join("")}
    </section>

    <section class="section-card" id="sec-boss">
      <div class="section-header">
        <h2 class="section-title">🐉 Plan vs. High-HP Boss</h2>
      </div>
      <div class="boss-box">
        <h3 class="boss-headline">${escapeHtml(char.bossPlan.headline)}</h3>
        <p class="boss-summary">${escapeHtml(char.bossPlan.summary)}</p>
        <ol class="boss-steps">
          ${char.bossPlan.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ol>
      </div>
    </section>

    ${renderRadialSection(char)}
    ${renderFaqSection(char)}
  `;
}

function renderCharacterBuildMode(char) {
  return `
    <section class="section-card" id="sec-stats">
      <div class="section-header">
        <h2 class="section-title">📐 Ability Scores &amp; Respec Summary</h2>
      </div>
      <div class="stat-grid">
        ${char.stats
          .map(
            (st) => `
            <div class="stat-box">
              <div class="stat-label">${escapeHtml(st.label)}</div>
              <div class="stat-val">${escapeHtml(st.val)}</div>
              <div class="stat-note">${escapeHtml(st.note)}</div>
            </div>
          `
          )
          .join("")}
      </div>
      <div class="rule-item" style="border-left: 3.5px solid var(--accent);">
        <div class="rule-item-top">
          <span class="act-badge free">Withers Respec (100g)</span>
          <span class="rule-title">Exact Rebuild Instructions</span>
        </div>
        <p class="rule-text">${escapeHtml(char.respecNote)}</p>
      </div>
    </section>

    <section class="section-card" id="sec-levelup">
      <div class="section-header">
        <h2 class="section-title">⬆️ Level 1–12 Progression Guide</h2>
      </div>
      <p class="section-sub">Levels 9–12 are highlighted for your current Act 2 / Act 3 progression.</p>
      <div class="lvl-list">
        ${char.levelUp
          .map(
            (row) => `
            <div class="lvl-row ${row.lvl >= 9 ? "current-band" : ""}">
              <div class="lvl-num">
                <span style="font-size:0.6rem;font-weight:700;opacity:0.85;">LVL</span>
                <span>${row.lvl}</span>
              </div>
              <div class="lvl-body">
                <div class="lvl-cls">${escapeHtml(row.cls)}</div>
                <div class="lvl-pick">${escapeHtml(row.pick)}</div>
                <p class="lvl-notes">${escapeHtml(row.notes)}</p>
              </div>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    <section class="section-card" id="sec-gear">
      <div class="section-header">
        <h2 class="section-title">🛡️ Equipment Checklist (Act 2 &amp; Act 3)</h2>
      </div>
      <p class="section-sub">Tap items you already own/equipped to track your gear progression.</p>
      <div class="check-list">
        ${char.equipment
          .map((eq) => {
            const checked = Boolean(state.checks[eq.id]);
            return `
              <div class="check-item ${checked ? "checked" : ""}" data-check-id="${eq.id}">
                <div class="check-box">${checked ? "✓" : ""}</div>
                <div class="check-body">
                  <div class="rule-item-top" style="margin-bottom:2px;">
                    <span class="act-badge ${eq.act.includes("3") ? "reaction" : "action"}">${escapeHtml(eq.act)}</span>
                    <span class="act-badge free">${escapeHtml(eq.slot)}</span>
                  </div>
                  <div class="check-title">${escapeHtml(eq.item)}</div>
                  <p class="check-detail"><strong>Where:</strong> ${escapeHtml(eq.where)}</p>
                  <p class="check-detail" style="margin-top:2px;"><strong>Why:</strong> ${escapeHtml(eq.why)}</p>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>

    ${renderRadialSection(char)}
    ${renderFaqSection(char)}
  `;
}

function renderPartyHub() {
  return `
    <div class="hero-card">
      <div class="hero-top">
        <div class="hero-portrait-box">
          <img class="hero-portrait" src="/images/thumbs/paladin-badge.webp" alt="Party Crest" style="object-fit:contain;padding:6px;" />
        </div>
        <div class="hero-titles">
          <p class="hero-eyebrow">Baldur's Gate 3 · Co-Op Campaign</p>
          <h1 class="hero-name">Whole-Party Playbook</h1>
          <p class="hero-subtitle">Hexadin 11/1 · Fire Sorceress 12 · Astarion 5/5/2 · Lae'zel 12</p>
        </div>
      </div>
      <p class="hero-tagline">
        Short-rest martial engine supercharged by Twinned Haste, +4/+6 Aura of Protection, and Hold Person/Monster auto-crits.
      </p>
    </div>

    <section class="section-card" id="sec-party-roster">
      <div class="section-header">
        <h2 class="section-title">👥 Tap a Character Guide</h2>
      </div>
      <div class="party-roster-grid">
        ${Object.values(CHARACTERS)
          .map(
            (c) => `
            <button type="button" class="roster-mini-card" data-char="${c.id}">
              <img class="roster-mini-img" src="${c.portrait}" alt="${escapeHtml(c.name)}" />
              <div>
                <div class="roster-mini-title">${escapeHtml(c.name)}</div>
                <div class="roster-mini-sub">${escapeHtml(c.subtitle)}</div>
              </div>
            </button>
          `
          )
          .join("")}
      </div>
    </section>

    <section class="section-card" id="sec-party-morning">
      <div class="section-header">
        <h2 class="section-title">☀️ Whole-Party Morning Checklist</h2>
        <button type="button" class="small-btn" data-reset-group="party-morning">Reset All</button>
      </div>
      <p class="section-sub">Do these 5 steps in order right after every Long Rest before leaving camp.</p>
      <div class="check-list">
        ${PARTY_DATA.morningRoutine
          .map((item) => {
            const checked = Boolean(state.checks[item.id]);
            return `
              <div class="check-item ${checked ? "checked" : ""}" data-check-id="${item.id}">
                <div class="check-box">${checked ? "✓" : ""}</div>
                <div class="check-body">
                  <div class="rule-item-top">
                    <span class="act-badge action" style="background:${item.color};color:#fff;">${escapeHtml(item.who)}</span>
                  </div>
                  <div class="check-title">${escapeHtml(item.title)}</div>
                  <p class="check-detail">${escapeHtml(item.desc)}</p>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    </section>

    <section class="section-card" id="sec-party-boss">
      <div class="section-header">
        <h2 class="section-title">🐉 Whole-Party Boss Kill Sequence</h2>
      </div>
      <div class="rule-list">
        ${PARTY_DATA.bossSynergy
          .map(
            (b) => `
            <div class="rule-item">
              <div class="rule-item-top">
                <span class="act-badge reaction">${escapeHtml(b.who)}</span>
                <span class="rule-title">${escapeHtml(b.step)}: ${escapeHtml(b.action)}</span>
              </div>
              <p class="rule-text">${escapeHtml(b.detail)}</p>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    <section class="section-card" id="sec-party-gear">
      <div class="section-header">
        <h2 class="section-title">🛡️ Zero-Conflict Gear Allocation</h2>
      </div>
      <p class="section-sub">None of the 4 builds compete for the same weapons, armour, or rings.</p>
      <div class="rule-list">
        ${PARTY_DATA.gearMatrix
          .map(
            (g) => `
            <div class="rule-item">
              <div class="rule-title" style="color:var(--accent);margin-bottom:5px;">${escapeHtml(g.slot)}</div>
              <p class="rule-text"><strong>Paladin:</strong> ${escapeHtml(g.paladin)}</p>
              <p class="rule-text"><strong>Lae'zel:</strong> ${escapeHtml(g.laezel)}</p>
              <p class="rule-text"><strong>Astarion:</strong> ${escapeHtml(g.astarion)}</p>
              <p class="rule-text"><strong>Sorceress:</strong> ${escapeHtml(g.sorcerer)}</p>
            </div>
          `
          )
          .join("")}
      </div>
    </section>

    <section class="section-card" id="sec-party-radial">
      <div class="section-header">
        <h2 class="section-title">🎮 Console Controller Efficiency Tips</h2>
      </div>
      <div class="boss-box">
        <ol class="boss-steps">
          ${PARTY_DATA.controllerTips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ol>
      </div>
    </section>
  `;
}

function renderMainContent() {
  const mainEl = document.getElementById("main-content");
  if (state.charId === "party") {
    mainEl.innerHTML = renderPartyHub();
    return;
  }

  const char = CHARACTERS[state.charId];
  const heroHtml = `
    <div class="hero-card">
      <div class="hero-top">
        <div class="hero-portrait-box">
          <img class="hero-portrait" src="${char.portrait}" alt="${escapeHtml(char.name)}" />
          <img class="hero-badge" src="${char.badge}" alt="" />
        </div>
        <div class="hero-titles">
          <p class="hero-eyebrow">${escapeHtml(char.player)}</p>
          <h1 class="hero-name">${escapeHtml(char.name)}</h1>
          <p class="hero-subtitle">${escapeHtml(char.subtitle)}</p>
        </div>
      </div>
      <p class="hero-tagline">${escapeHtml(char.tagline)}</p>
      <div class="quick-pills-grid">
        ${char.quickPills
          .map(
            (p) => `
            <div class="quick-pill">
              <span class="quick-pill-label">${escapeHtml(p.label)}</span>
              <span class="quick-pill-val">${escapeHtml(p.value)}</span>
            </div>
          `
          )
          .join("")}
      </div>
    </div>
  `;

  const bodyHtml =
    state.mode === "quick" ? renderCharacterQuickMode(char) : renderCharacterBuildMode(char);

  mainEl.innerHTML = heroHtml + bodyHtml;
}

function renderApp() {
  applyTheme(state.charId);
  renderTopNav();
  renderMainContent();
}

// Event Delegation for Fast Mobile Touch Response
document.addEventListener("click", (e) => {
  const charBtn = e.target.closest("[data-char]");
  if (charBtn) {
    const nextChar = charBtn.getAttribute("data-char");
    if (nextChar && nextChar !== state.charId) {
      state.charId = nextChar;
      localStorage.setItem(STORAGE_KEYS.char, nextChar);
      history.replaceState(null, "", `#${nextChar}`);
      renderApp();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    return;
  }

  const modeBtn = e.target.closest("[data-mode]");
  if (modeBtn) {
    const nextMode = modeBtn.getAttribute("data-mode");
    if (nextMode && nextMode !== state.mode) {
      state.mode = nextMode;
      localStorage.setItem(STORAGE_KEYS.mode, nextMode);
      renderApp();
    }
    return;
  }

  const wheelBtn = e.target.closest("[data-wheel-idx]");
  if (wheelBtn) {
    const idx = Number(wheelBtn.getAttribute("data-wheel-idx"));
    state.wheelIndexByChar[state.charId] = idx;
    saveJSON(STORAGE_KEYS.wheelIdx, state.wheelIndexByChar);
    renderMainContent();
    return;
  }

  const checkItem = e.target.closest("[data-check-id]");
  if (checkItem) {
    const id = checkItem.getAttribute("data-check-id");
    state.checks[id] = !state.checks[id];
    saveJSON(STORAGE_KEYS.checks, state.checks);
    checkItem.classList.toggle("checked", Boolean(state.checks[id]));
    const box = checkItem.querySelector(".check-box");
    if (box) {
      box.textContent = state.checks[id] ? "✓" : "";
    }
    return;
  }

  const resetBtn = e.target.closest("[data-reset-group]");
  if (resetBtn) {
    const group = resetBtn.getAttribute("data-reset-group");
    if (group === "party-morning") {
      PARTY_DATA.morningRoutine.forEach((item) => {
        delete state.checks[item.id];
      });
    } else if (group.startsWith("longrest-")) {
      const cid = group.replace("longrest-", "");
      const char = CHARACTERS[cid];
      if (char) {
        char.longRest.forEach((item) => {
          delete state.checks[item.id];
        });
      }
    }
    saveJSON(STORAGE_KEYS.checks, state.checks);
    renderMainContent();
  }
});

window.addEventListener("hashchange", () => {
  const hash = (window.location.hash || "").replace(/^#/, "").toLowerCase();
  if ((CHARACTERS[hash] || hash === "party") && hash !== state.charId) {
    state.charId = hash;
    localStorage.setItem(STORAGE_KEYS.char, hash);
    renderApp();
  }
});

renderApp();
