(() => {
  const DATA = window.RUBYN_DATA || {};
  const videos = (DATA.youtube && Array.isArray(DATA.youtube.videos)) ? DATA.youtube.videos : [];
  const repos = (DATA.github && Array.isArray(DATA.github.repos)) ? DATA.github.repos : [];

  const state = {
    lang: "de",
    activeTag: null,
    showAllTags: false,
    searchQuery: "",
    repoLang: "ALL",
    repoSort: "updated",
    showAllVideos: false,
    showAllRepos: false,
    archStep: 0,
    cmdSelectedIndex: 0,
    cmdFiltered: [],
    openVideoId: null
  };
  const I18N = {
    de: {
      nav_studio: "Studio",
      nav_arch: "Architektur",
      nav_flagships: "Flaggschiffe",
      nav_videos: "Videos",
      nav_repos: "Repositories",
      cmd_label: "Suche",
      hero_sub: "Lokale KI, die man prüfen kann.",
      hero_manifesto: "Die KI schlägt vor, nachvollziehbarer Code entscheidet. Deterministische Werkzeuge für kritische Infrastrukturen, Betriebe und Bürger – offline lauffähig, quelloffen und ohne Cloud-Zwang.",
      cta_latest: "Neueste Demo starten",
      m_videos: "ERKLÄRVIDEOS",
      m_repos: "OPEN-SOURCE REPOS",
      m_tags: "THEMEN & TAGS",
      m_cloud: "OFFLINE PRÜFBAR",
      arch_title: "Wie Rubyn AI Sicherheit erzwingt",
      sec_flagships: "Flaggschiff-Systeme & Direktzugang",
      filter_sub: "Filtert Videos & Repositories gleichzeitig",
      reset_btn: "Filter löschen ×",
      more_tags: "Alle Schlagworte +",
      less_tags: "Weniger anzeigen −",
      show_more_items: "Mehr anzeigen",
      show_less_items: "Weniger anzeigen −",
      sec_videos: "Erklärvideos & Live-Simulationen",
      sec_repos: "Quellcode & Releases",
      watch: "Ansehen",
      copy: "Link",
      copied: "Link kopiert"
    },
    en: {
      nav_studio: "Studio",
      nav_arch: "Architecture",
      nav_flagships: "Flagships",
      nav_videos: "Videos",
      nav_repos: "Repositories",
      cmd_label: "Search",
      hero_sub: "Local AI you can verify.",
      hero_manifesto: "The AI proposes, transparent code decides. Deterministic tools for critical infrastructure, businesses, and citizens — offline-capable, open source, and without cloud lock-in.",
      cta_latest: "Watch Latest Demo",
      m_videos: "EXPLAINER VIDEOS",
      m_repos: "OPEN-SOURCE REPOS",
      m_tags: "TOPICS & TAGS",
      m_cloud: "OFFLINE VERIFIABLE",
      arch_title: "How Rubyn AI Enforces Safety",
      sec_flagships: "Flagship Systems & Direct Access",
      filter_sub: "Filters videos & repositories simultaneously",
      reset_btn: "Clear filter ×",
      more_tags: "All tags +",
      less_tags: "Show fewer −",
      show_more_items: "Show more",
      show_less_items: "Show fewer −",
      sec_videos: "Explainer Videos & Live Simulations",
      sec_repos: "Source Code & Releases",
      watch: "Watch",
      copy: "Link",
      copied: "Link copied"
    }
  };

  const ARCH_STEPS = [
    {
      kicker: "LAYER 01 · UNTRUSTED PROPOSAL",
      title: "Lokales Sprachmodell erzeugt strukturierten Vorschlag",
      desc: "Modelle laufen isoliert auf lokaler Hardware (Ollama / llama.cpp). Sie formulieren Hypothesen, Parameter-Vorschläge oder Code-Entwürfe – haben aber niemals direkten Schreib- oder Schaltzugriff auf reale Anlagen.",
      code: `// Layer 01: Local LLM Sandbox (Untrusted)
{
  "source": "local-llm (offline)",
  "proposal": "generator_load_schedule",
  "trust_level": "UNTRUSTED_DRAFT",
  "direct_execution": false
}`
    },
    {
      kicker: "LAYER 02 · DETERMINISTIC VALIDATOR",
      title: "Harte Physik-, Grenz- und Regelprüfung im Code",
      desc: "Nachvollziehbarer Code (Python / Rust / TypeScript) prüft jeden Vorschlag gegen physikalische Hardlimits, Anlaufströme, Normen (EN 16931 / ZUGFeRD) oder Blacklists. Alles außerhalb der Toleranz wird deterministisch blockiert.",
      code: `// Layer 02: Deterministic Guardrails
if (inrush_current > generator.max_peak_amp) {
  return Decision.BLOCK("OVERLOAD_RISK_3MIN");
}
if (backfeed_plug_detected) {
  return Decision.REJECT("LETHAL_BACKFEED");
}`
    },
    {
      kicker: "LAYER 03 · AUDITABLE OUTPUT",
      title: "Klare Ampel-Entscheidung & prüfbares Protokoll",
      desc: "Nur was jede deterministische Prüfung besteht, wird freigegeben – inklusive nachvollziehbarem Prüfbericht, Notfallkarte oder validiertem XML/PDF-Beleg. 100 % reproduzierbar, 0 % Blackbox.",
      code: `// Layer 03: Signed & Reproducible Result
{
  "status": "VERIFIED_GREEN",
  "runtime_hours": 12.4,
  "audit_trail": "SHA256:9f84c2...e10b",
  "cloud_calls": 0
}`
    }
  ];

  const LANG_COLORS = {
    Python: "#38bdf8",
    TypeScript: "#3b82f6",
    JavaScript: "#facc15",
    HTML: "#f97316",
    Rust: "#fb923c"
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(raw) {
    const s = String(raw || "").replace(/[^0-9]/g, "");
    if (s.length >= 8) return `${s.slice(6, 8)}.${s.slice(4, 6)}.${s.slice(0, 4)}`;
    const d = new Date(raw);
    return Number.isNaN(d.getTime()) ? String(raw || "") : d.toLocaleDateString("de-DE");
  }

  function extractHashtags(text) {
    return [...new Set(String(text || "").match(/#[A-Za-zÄÖÜäöüß0-9_-]+/g) || [])];
  }

  function cleanSummary(desc) {
    const lines = String(desc || "")
      .split(/\n+/)
      .map(l => l.trim())
      .filter(l => l && !l.startsWith("#") && !l.startsWith("http") && !l.startsWith("⬇") && !l.startsWith("⚠"));
    return lines[0] || "";
  }

  function videoDesc(v) {
    return (state.lang === "en" && v && v.description_en) ? v.description_en : (v ? v.description : "");
  }

  function findMatchingRepo(video) {
    const m = String(video.description || "").match(/github\.com\/RubynVedder\/([A-Za-z0-9_.-]+)/i);
    if (m) {
      const exact = repos.find(r => r.name.toLowerCase() === m[1].toLowerCase());
      if (exact) return exact;
    }
    const t = String(video.title || "").toLowerCase();
    return repos.find(r => t.includes(r.name.toLowerCase()) || t.includes(r.name.toLowerCase().replace(/-/g, " "))) || null;
  }

  const allTagStats = (() => {
    const map = new Map();
    videos.forEach(v => extractHashtags(v.description).forEach(tag => {
      const k = tag.toLowerCase();
      const cur = map.get(k) || { label: tag, count: 0 };
      cur.count += 1;
      map.set(k, cur);
    }));
    repos.forEach(r => (r.topics || []).forEach(t => {
      const label = `#${t}`;
      const k = label.toLowerCase();
      const cur = map.get(k) || { label, count: 0 };
      cur.count += 1;
      map.set(k, cur);
    }));
    return [...map.values()].sort((a, b) => b.count - a.count);
  })();

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { el.hidden = true; }, 2200);
  }

  function copyText(txt) {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(txt).then(() => showToast(I18N[state.lang].copied));
    }
  }

  /* Sichtbare Datenimpulse auf dem 48px-Raster */
  function initPulseGrid() {
    const canvas = document.getElementById("pulseCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const step = 48;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const pulses = Array.from({ length: 14 }, (_, i) => ({
      horiz: i % 2 === 0,
      pos: Math.floor(Math.random() * 25) * step,
      offset: Math.random() * 1200,
      speed: 1.4 + Math.random() * 1.6,
      len: 90 + Math.random() * 110
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      pulses.forEach(p => {
        p.offset += p.speed;
        if (p.horiz) {
          if (p.offset - p.len > w) {
            p.offset = -40;
            p.pos = Math.floor(Math.random() * Math.ceil(h / step)) * step;
          }
          const grad = ctx.createLinearGradient(p.offset - p.len, p.pos, p.offset, p.pos);
          grad.addColorStop(0, "rgba(56, 189, 248, 0)");
          grad.addColorStop(1, "rgba(56, 189, 248, 0.55)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.offset - p.len, p.pos);
          ctx.lineTo(p.offset, p.pos);
          ctx.stroke();
        } else {
          if (p.offset - p.len > h) {
            p.offset = -40;
            p.pos = Math.floor(Math.random() * Math.ceil(w / step)) * step;
          }
          const grad = ctx.createLinearGradient(p.pos, p.offset - p.len, p.pos, p.offset);
          grad.addColorStop(0, "rgba(56, 189, 248, 0)");
          grad.addColorStop(1, "rgba(56, 189, 248, 0.45)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(p.pos, p.offset - p.len);
          ctx.lineTo(p.pos, p.offset);
          ctx.stroke();
        }
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  document.addEventListener("mousemove", e => {
    const card = e.target.closest(".spotlight-card");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, { passive: true });

  function renderFeaturedDeck() {
    const deck = document.getElementById("featuredDeck");
    if (!deck || !videos.length) return;
    const v = videos[0];
    const repo = findMatchingRepo(v);
    deck.innerHTML = `
      <button type="button" class="deck-media" data-open-video="${esc(v.id)}">
        <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="${esc(v.title)}" />
        <div class="deck-overlay">
          <div class="deck-play-btn">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
        <span class="deck-tag">LATEST RELEASE · ${formatDate(v.upload_date)}</span>
        <span class="deck-time">${esc(v.duration_string || "")}</span>
      </button>
      <div class="deck-info">
        <h3>${esc(v.title)}</h3>
        <p>${esc(cleanSummary(videoDesc(v)))}</p>
        <div class="card-actions">
          <button type="button" class="action-primary" data-open-video="${esc(v.id)}">▶ ${I18N[state.lang].watch}</button>
          <div class="action-links">
            ${repo ? `<a href="${esc(repo.html_url)}" target="_blank" rel="noopener" class="ghost-act">GitHub ↗</a>` : ""}
            <a href="${esc(v.url)}" target="_blank" rel="noopener" class="ghost-act">YouTube ↗</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderArchStage() {
    const box = document.getElementById("archStage");
    if (!box) return;
    const step = ARCH_STEPS[state.archStep] || ARCH_STEPS[0];
    document.querySelectorAll(".arch-tab").forEach((btn, idx) => {
      btn.classList.toggle("active", idx === state.archStep);
    });
    box.innerHTML = `
      <div class="arch-copy">
        <span class="kicker">${esc(step.kicker)}</span>
        <h3>${esc(step.title)}</h3>
        <p>${esc(step.desc)}</p>
      </div>
      <pre class="arch-code">${esc(step.code)}</pre>
    `;
  }
  function renderBento() {
    const grid = document.getElementById("bentoGrid");
    if (!grid) return;
    const items = [
      { wide: true, status: "LIVE SIMULATOR", kicker: "KRITIS · KASKADEN & NOTBETRIEB", title: "KRITIS-CRS", desc: "Interaktiver Simulator für Trinkwasser, Strom und Notbetrieb in kritischen Infrastrukturen – direkt im Browser lauffähig ohne Installation.", url: "https://rubynvedder.github.io/kritis-crs/", cta: "Simulator starten ↗" },
      { wide: true, status: "VERBRAUCHERSCHUTZ", kicker: "ANDROID & WEB · SCAMLIGHT.DE", title: "ScamLight", desc: "Fake-Shop-Schutz mit 5 lokalen Prüfungen und klarer Rot-/Grün-Ampel – ohne Tracking und komplett kostenlos.", url: "https://scamlight.de", cta: "Portal öffnen ↗" },
      { wide: false, status: "OFFLINE CHECK", kicker: "NOTSTROM & BLACKOUT", title: "Notstrom-Check", desc: "Berechnet Dauerlast, Anlaufstrom und Laufzeit von Generatoren & Powerstations inkl. Notfallkarte.", url: "https://github.com/RubynVedder/notstrom-check/releases/latest", cta: "Release laden ↗" },
      { wide: false, status: "KÄLTETECHNIK", kicker: "SUPERMÄRKTE · PHARMA · PRAXEN", title: "Kühl-Check", desc: "Lokaler Sicherheits- und Ausfall-Check für Kühl- und Kälteanlagen kleiner Betriebe.", url: "https://github.com/RubynVedder/kuehl-check/releases/latest", cta: "Release laden ↗" },
      { wide: false, status: "ZUGFeRD / EN 16931", kicker: "WINDOWS 1-KLICK TOOL", title: "E-Rechnung 1-Klick", desc: "Kostenlose E-Rechnungen erstellen und validieren – lokal, ohne Konto und ohne Cloud.", url: "https://github.com/RubynVedder/e-rechnung-1klick/releases/latest", cta: "Release laden ↗" }
    ];
    grid.innerHTML = items.map(it => `
      <a href="${esc(it.url)}" target="_blank" rel="noopener" class="spotlight-card bento-item ${it.wide ? "bento-wide" : ""}">
        <div class="bento-top">
          <span class="kicker">${esc(it.kicker)}</span>
          <span class="bento-status">${esc(it.status)}</span>
        </div>
        <h3>${esc(it.title)}</h3>
        <p>${esc(it.desc)}</p>
        <span class="bento-foot">${esc(it.cta)}</span>
      </a>
    `).join("");
  }

  function renderTagCloud() {
    const cloud = document.getElementById("tagCloud");
    const resetBtn = document.getElementById("resetFilterBtn");
    const toggleBtn = document.getElementById("toggleAllTagsBtn");
    if (!cloud) return;
    const list = state.showAllTags ? allTagStats : allTagStats.slice(0, 14);
    cloud.innerHTML = list.map(t => {
      const active = state.activeTag && state.activeTag.toLowerCase() === t.label.toLowerCase();
      return `<button type="button" class="tag-chip ${active ? "active" : ""}" data-tag="${esc(t.label)}">${esc(t.label)} <span>${t.count}</span></button>`;
    }).join("");
    if (resetBtn) resetBtn.hidden = !state.activeTag;
    if (toggleBtn) toggleBtn.textContent = state.showAllTags ? I18N[state.lang].less_tags : I18N[state.lang].more_tags;
  }

  function passesFilters(blob, tags) {
    if (state.activeTag) {
      const needle = state.activeTag.replace(/^#/, "").toLowerCase();
      const hitTag = tags.some(t => t.replace(/^#/, "").toLowerCase().includes(needle));
      if (!hitTag && !blob.toLowerCase().includes(needle)) return false;
    }
    if (state.searchQuery.trim()) {
      if (!blob.toLowerCase().includes(state.searchQuery.trim().toLowerCase())) return false;
    }
    return true;
  }


  function getCardTone(index) {
    const tones = [
      { cls: "tone-green", label: "VERIFIED · STABLE" },
      { cls: "tone-neutral", label: "ARCHITECTURE" },
      { cls: "tone-cyan", label: "DETERMINISTIC" },
      { cls: "tone-green", label: "OPEN SOURCE" },
      { cls: "tone-neutral", label: "LOCAL ENGINE" }
    ];
    return tones[index % tones.length];
  }

  function renderVideos() {
    const grid = document.getElementById("videoGrid");
    const badge = document.getElementById("videoCountBadge");
    if (!grid) return;

    const filtered = videos.filter(v => passesFilters(`${v.title} ${v.description} ${v.description_en || ""} ${(v.tags || []).join(" ")}`, extractHashtags(v.description)));
    if (badge) badge.textContent = `${filtered.length}/${videos.length}`;

    const isFiltering = Boolean(state.activeTag || state.searchQuery.trim());
    const visible = (isFiltering || state.showAllVideos) ? filtered : filtered.slice(0, 6);

    grid.innerHTML = visible.map((v, idx) => {
      const tags = extractHashtags(v.description).slice(0, 3);
      const repo = findMatchingRepo(v);
      const tone = getCardTone(idx);
      return `
        <article class="spotlight-card media-card ${tone.cls}">
          <div class="thumb-box thumb-calm" data-open-video="${esc(v.id)}">
            <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="${esc(v.title)}" loading="lazy" />
            <div class="thumb-calm-tint"></div>
            <span class="thumb-tone-pill">${tone.label}</span>
            <div class="thumb-play">
              <span><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>
            </div>
            <span class="thumb-dur">${esc(v.duration_string || "")}</span>
          </div>
          <div class="card-inner">
            <div class="meta-row">
              <span>${formatDate(v.upload_date)}</span>
              ${repo ? `<span>${esc(repo.name)}</span>` : ""}
            </div>
            <h3 class="card-h3">${esc(v.title)}</h3>
            <p class="card-p">${esc(cleanSummary(videoDesc(v)))}</p>
            <div class="inline-tags">
              ${tags.map(t => `<button type="button" class="inline-tag" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}
            </div>
            <div class="card-actions">
              <button type="button" class="action-primary" data-open-video="${esc(v.id)}">▶ ${I18N[state.lang].watch}</button>
              <div class="action-links">
                ${repo ? `<a href="${esc(repo.html_url)}" target="_blank" rel="noopener" class="ghost-act">Repo ↗</a>` : ""}
                <a href="${esc(v.url)}" target="_blank" rel="noopener" class="ghost-act">YT ↗</a>
                <button type="button" class="ghost-act" data-copy="${esc(v.url)}">${I18N[state.lang].copy}</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    let wrap = document.getElementById("videoMoreWrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "videoMoreWrap";
      wrap.className = "show-more-wrap";
      grid.insertAdjacentElement("afterend", wrap);
    }
    if (!isFiltering && filtered.length > 6) {
      const rest = filtered.length - 6;
      const lbl = state.showAllVideos
        ? I18N[state.lang].show_less_items
        : `${I18N[state.lang].show_more_items} (+${rest})`;
      wrap.innerHTML = `<button type="button" class="btn-sec show-more-btn" id="toggleVideosMoreBtn">${lbl}</button>`;
      wrap.hidden = false;
    } else {
      wrap.innerHTML = "";
      wrap.hidden = true;
    }
  }

  function renderRepos() {
    const grid = document.getElementById("repoGrid");
    const badge = document.getElementById("repoCountBadge");
    if (!grid) return;

    const list = repos.filter(r => {
      if (state.repoLang !== "ALL" && r.language !== state.repoLang) return false;
      const tags = (r.topics || []).map(t => `#${t}`);
      return passesFilters(`${r.name} ${r.description || ""} ${r.language || ""} ${(r.topics || []).join(" ")}`, tags);
    }).sort((a, b) => {
      if (state.repoSort === "name") return a.name.localeCompare(b.name);
      if (state.repoSort === "language") return (a.language || "zzz").localeCompare(b.language || "zzz");
      return String(b.pushed_at || b.updated_at || "").localeCompare(String(a.pushed_at || a.updated_at || ""));
    });

    if (badge) badge.textContent = `${list.length}/${repos.length}`;

    const isFiltering = Boolean(state.activeTag || state.searchQuery.trim() || state.repoLang !== "ALL");
    const visible = (isFiltering || state.showAllRepos) ? list : list.slice(0, 6);

    grid.innerHTML = visible.map(r => {
      const lang = r.language || "Docs / Markdown";
      const color = LANG_COLORS[r.language] || "#94a3b8";
      const topics = (r.topics || []).slice(0, 3);
      return `
        <article class="spotlight-card media-card">
          <div class="card-inner">
            <div class="meta-row">
              <span class="lang-pill"><span class="lang-dot" style="background:${color}"></span>${esc(lang)}</span>
              <span>${formatDate(r.pushed_at || r.updated_at)}</span>
            </div>
            <h3 class="card-h3 repo-h3">${esc(r.name)}</h3>
            <p class="card-p" style="-webkit-line-clamp:3">${esc(r.description || "")}</p>
            <div class="inline-tags">
              ${topics.map(t => `<button type="button" class="inline-tag" data-tag="#${esc(t)}">#${esc(t)}</button>`).join("")}
            </div>
            <div class="card-actions">
              <a href="${esc(r.html_url)}" target="_blank" rel="noopener" class="action-primary">Code ↗</a>
              <div class="action-links">
                <a href="${esc(r.html_url)}/releases" target="_blank" rel="noopener" class="ghost-act">Releases</a>
                ${r.homepage ? `<a href="${esc(r.homepage)}" target="_blank" rel="noopener" class="ghost-act">Demo ↗</a>` : ""}
                <button type="button" class="ghost-act" data-copy="${esc(r.html_url)}">${I18N[state.lang].copy}</button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    let wrap = document.getElementById("repoMoreWrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.id = "repoMoreWrap";
      wrap.className = "show-more-wrap";
      grid.insertAdjacentElement("afterend", wrap);
    }
    if (!isFiltering && list.length > 6) {
      const rest = list.length - 6;
      const lbl = state.showAllRepos
        ? I18N[state.lang].show_less_items
        : `${I18N[state.lang].show_more_items} (+${rest})`;
      wrap.innerHTML = `<button type="button" class="btn-sec show-more-btn" id="toggleReposMoreBtn">${lbl}</button>`;
      wrap.hidden = false;
    } else {
      wrap.innerHTML = "";
      wrap.hidden = true;
    }
  }

  function openVideoModal(videoId) {
    const v = videos.find(item => item.id === videoId);
    if (!v) return;
    state.openVideoId = v.id;
    const modal = document.getElementById("videoModal");
    const iframe = document.getElementById("cinemaIframe");
    const repo = findMatchingRepo(v);
    document.getElementById("modalVideoMeta").textContent = `YOUTUBE · ${formatDate(v.upload_date)} · ${v.duration_string || ""}`;
    document.getElementById("modalVideoTitle").textContent = v.title;
    document.getElementById("modalVideoDesc").textContent = videoDesc(v) || "";
    document.getElementById("modalVideoActions").innerHTML = `
      ${repo ? `<a href="${esc(repo.html_url)}" target="_blank" rel="noopener" class="btn-sec" style="padding:7px 13px;font-size:0.8rem">GitHub: ${esc(repo.name)} ↗</a>` : ""}
      <a href="${esc(v.url)}" target="_blank" rel="noopener" class="btn-main" style="padding:7px 13px;font-size:0.8rem">YouTube ↗</a>
    `;
    document.getElementById("modalVideoTags").innerHTML = extractHashtags(v.description)
      .map(t => `<button type="button" class="tag-chip" data-tag="${esc(t)}" data-close-vid="1">${esc(t)}</button>`)
      .join("");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeVideoModal() {
    const modal = document.getElementById("videoModal");
    const iframe = document.getElementById("cinemaIframe");
    state.openVideoId = null;
    if (modal) modal.hidden = true;
    if (iframe) iframe.src = "";
    document.body.style.overflow = "";
  }

  function openCmdModal() {
    const modal = document.getElementById("cmdModal");
    const input = document.getElementById("cmdInput");
    if (!modal || !input) return;
    modal.hidden = false;
    input.value = "";
    state.cmdSelectedIndex = 0;
    renderCmdResults("");
    setTimeout(() => input.focus(), 20);
  }

  function closeCmdModal() {
    const modal = document.getElementById("cmdModal");
    if (modal) modal.hidden = true;
  }

  function renderCmdResults(query) {
    const box = document.getElementById("cmdResults");
    if (!box) return;
    const q = query.trim().toLowerCase();
    const items = [
      ...videos.map(v => ({
        type: "VIDEO",
        title: v.title,
        sub: `${formatDate(v.upload_date)} · ${v.duration_string || ""}`,
        search: `${v.title} ${v.description} ${v.description_en || ""}`,
        action: () => { closeCmdModal(); openVideoModal(v.id); }
      })),
      ...repos.map(r => ({
        type: "REPO",
        title: r.name,
        sub: `${r.language || "Repository"} · ${r.description || ""}`,
        search: `${r.name} ${r.description || ""} ${(r.topics || []).join(" ")}`,
        action: () => window.open(r.html_url, "_blank", "noopener")
      })),
      ...allTagStats.slice(0, 25).map(t => ({
        type: "TAG",
        title: t.label,
        sub: `${t.count} Treffer`,
        search: t.label,
        action: () => {
          closeCmdModal();
          setTagFilter(t.label);
          document.getElementById("videos")?.scrollIntoView({ behavior: "smooth" });
        }
      }))
    ];
    state.cmdFiltered = q ? items.filter(i => i.search.toLowerCase().includes(q)).slice(0, 12) : items.slice(0, 10);
    if (state.cmdSelectedIndex >= state.cmdFiltered.length) state.cmdSelectedIndex = 0;
    box.innerHTML = state.cmdFiltered.map((it, idx) => `
      <button type="button" class="cmd-item ${idx === state.cmdSelectedIndex ? "selected" : ""}" data-cmd-idx="${idx}">
        <div>
          <div class="cmd-item-title">${esc(it.title)}</div>
          <div class="cmd-item-sub">${esc(it.sub)}</div>
        </div>
        <span class="cmd-type">${it.type}</span>
      </button>
    `).join("") || `<div style="padding:18px;color:var(--muted);font-size:0.86rem">Keine Treffer gefunden.</div>`;
  }

  function setTagFilter(tag) {
    state.activeTag = (state.activeTag && state.activeTag.toLowerCase() === tag.toLowerCase()) ? null : tag;
    renderTagCloud();
    renderVideos();
    renderRepos();
  }
  function applyLang() {
    const dict = I18N[state.lang];
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    renderFeaturedDeck();
    renderTagCloud();
    renderVideos();
    renderRepos();
    if (state.openVideoId) {
      const ov = videos.find(item => item.id === state.openVideoId);
      const descEl = document.getElementById("modalVideoDesc");
      if (ov && descEl) descEl.textContent = videoDesc(ov) || "";
    }
  }

  document.addEventListener("click", e => {
    const moreBtn = e.target.closest("#toggleVideosMoreBtn");
    if (moreBtn) {
      state.showAllVideos = !state.showAllVideos;
      renderVideos();
      return;
    }

    const vid = e.target.closest("[data-open-video]");
    if (vid) { openVideoModal(vid.getAttribute("data-open-video")); return; }

    const tag = e.target.closest("[data-tag]");
    if (tag) {
      if (tag.hasAttribute("data-close-vid")) closeVideoModal();
      setTagFilter(tag.getAttribute("data-tag"));
      return;
    }

    const stepBtn = e.target.closest("[data-step]");
    if (stepBtn) {
      state.archStep = Number(stepBtn.getAttribute("data-step"));
      renderArchStage();
      return;
    }

    const cp = e.target.closest("[data-copy]");
    if (cp) { copyText(cp.getAttribute("data-copy")); return; }

    const cmdIdx = e.target.closest("[data-cmd-idx]");
    if (cmdIdx) {
      const item = state.cmdFiltered[Number(cmdIdx.getAttribute("data-cmd-idx"))];
      if (item) item.action();
      return;
    }

    if (e.target.id === "videoModal") closeVideoModal();
    if (e.target.id === "cmdModal") closeCmdModal();
  });

  document.getElementById("heroPlayLatest")?.addEventListener("click", () => {
    if (videos.length) openVideoModal(videos[0].id);
  });
  document.getElementById("closeVideoModal")?.addEventListener("click", closeVideoModal);
  document.getElementById("openCmdBtn")?.addEventListener("click", openCmdModal);
  document.getElementById("closeCmdModal")?.addEventListener("click", closeCmdModal);
  document.getElementById("langToggle")?.addEventListener("click", () => {
    state.lang = state.lang === "de" ? "en" : "de";
    applyLang();
  });
  document.getElementById("resetFilterBtn")?.addEventListener("click", () => {
    state.activeTag = null;
    state.searchQuery = "";
    const inp = document.getElementById("videoSearchInput");
    if (inp) inp.value = "";
    renderTagCloud();
    renderVideos();
    renderRepos();
  });
  document.getElementById("toggleAllTagsBtn")?.addEventListener("click", () => {
    state.showAllTags = !state.showAllTags;
    renderTagCloud();
  });
  document.getElementById("videoSearchInput")?.addEventListener("input", e => {
    state.searchQuery = e.target.value;
    renderVideos();
    renderRepos();
  });
  document.getElementById("langFilterSelect")?.addEventListener("change", e => {
    state.repoLang = e.target.value;
    renderRepos();
  });
  document.getElementById("repoSortSelect")?.addEventListener("change", e => {
    state.repoSort = e.target.value;
    renderRepos();
  });
  document.getElementById("cmdInput")?.addEventListener("input", e => {
    state.cmdSelectedIndex = 0;
    renderCmdResults(e.target.value);
  });

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmdModal();
      return;
    }
    const cmdOpen = !document.getElementById("cmdModal")?.hidden;
    if (cmdOpen) {
      if (e.key === "Escape") closeCmdModal();
      if (e.key === "ArrowDown") {
        e.preventDefault();
        state.cmdSelectedIndex = (state.cmdSelectedIndex + 1) % Math.max(1, state.cmdFiltered.length);
        renderCmdResults(document.getElementById("cmdInput").value);
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        state.cmdSelectedIndex = (state.cmdSelectedIndex - 1 + Math.max(1, state.cmdFiltered.length)) % Math.max(1, state.cmdFiltered.length);
        renderCmdResults(document.getElementById("cmdInput").value);
      }
      if (e.key === "Enter") {
        e.preventDefault();
        const item = state.cmdFiltered[state.cmdSelectedIndex];
        if (item) item.action();
      }
      return;
    }
    if (e.key === "Escape" && !document.getElementById("videoModal")?.hidden) closeVideoModal();
  });

  const langSel = document.getElementById("langFilterSelect");
  if (langSel) {
    [...new Set(repos.map(r => r.language).filter(Boolean))].sort().forEach(l => {
      const opt = document.createElement("option");
      opt.value = l;
      opt.textContent = l;
      langSel.appendChild(opt);
    });
  }

  document.getElementById("statVideos").textContent = String(videos.length);
  document.getElementById("statRepos").textContent = String(repos.length);
  document.getElementById("statTags").textContent = String(allTagStats.length);

  initPulseGrid();
  renderFeaturedDeck();
  renderArchStage();
  renderBento();
  renderTagCloud();
  renderVideos();
  renderRepos();
})();




/* Exact Logo Random Pin Glints */
(() => {
  const coords = [
    [22, 22], [38, 10], [62, 10], [78, 22],
    [90, 38], [90, 62], [78, 78], [62, 90],
    [38, 90], [22, 78], [10, 62], [10, 38]
  ];
  let idx = 0;
  function pulseGlint() {
    const el = document.querySelector(".exact-pin-glint.g1");
    if (!el) return;
    idx = (idx + 1 + Math.floor(Math.random() * (coords.length - 1))) % coords.length;
    const [x, y] = coords[idx];
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.style.opacity = "0.85";
    setTimeout(() => { el.style.opacity = "0"; }, 260);
    setTimeout(pulseGlint, 700 + Math.floor(Math.random() * 1200));
  }
  setTimeout(pulseGlint, 500);
})();
