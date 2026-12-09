/**
 * Main Application Logic — Neo-Pixel Modern Portfolio (Zachrie Rizki Chandra)
 */
(function () {
  const data = window.PORTFOLIO_DATA;
  const art = window.PIXEL_ART;
  if (!data || !art) return;

  // ================= 8-BIT WEB AUDIO SYNTH =================
  let sfxEnabled = false;
  let audioCtx = null;

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  }

  function playBeep(freq, duration, type = "square", volume = 0.05) {
    if (!sfxEnabled) return;
    ensureAudio();
    if (!audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  }

  function playCoin() {
    if (!sfxEnabled) return;
    playBeep(987.77, 0.08, "square", 0.045);
    setTimeout(() => playBeep(1318.51, 0.14, "square", 0.045), 75);
  }

  function playLevelUp() {
    if (!sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => playBeep(n, 0.11, "square", 0.05), idx * 80);
    });
  }

  function playClick() {
    playBeep(620, 0.045, "square", 0.03);
  }

  // ================= TOAST HELPER =================
  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2400);
  }

  // ================= RENDER PROFILE & HERO =================
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.brand} — ${p.name}`;

    const brandText = document.querySelector(".brand-text");
    const brandIcon = document.querySelector(".brand-icon");
    if (brandText) brandText.textContent = p.brand;
    if (brandIcon) brandIcon.innerHTML = art.brandLogo();

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    setText("hero-status", p.status);
    setText("hero-name", p.name.toUpperCase());
    setText("hero-headline-start", p.headlineStart);
    setText("hero-headline-highlight", p.headlineHighlight);
    setText("hero-bio", p.bio);
    setText("card-level-badge", `LVL ${p.level}`);
    setText("card-class", p.playerClass);
    setText("card-location", p.location);
    setText("card-stack", p.mainStack);
    setText("card-mood", p.mood);
    setText("contact-email", p.email);
    setText("footer-brand", p.brand);
    setText("footer-owner", p.name);
    setText("current-year", String(new Date().getFullYear()));

    // Render Foto Profil Zachrie di dalam PLAYER_CARD.EXE
    const avatarEl = document.getElementById("pixel-avatar-container");
    if (avatarEl && p.photo) {
      avatarEl.innerHTML = `<img src="${escapeAttr(p.photo)}" alt="Foto ${escapeHtml(p.name)}" class="profile-photo" />`;
    }

    const statsEl = document.getElementById("hero-stats");
    if (statsEl) {
      statsEl.innerHTML = p.stats
        .map(
          (s) => `
          <div class="stat-card">
            <span class="stat-value">${escapeHtml(s.value)}</span>
            <span class="stat-label">${escapeHtml(s.label)}</span>
          </div>
        `
        )
        .join("");
    }
  }

  // ================= RENDER PROJECTS & FILTER (TANPA BUTTON CODE) =================
  let currentFilter = "all";

  function renderProjects(filter = "all") {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;

    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((item) => item.category === filter);

    grid.innerHTML = list
      .map(
        (proj) => `
        <article class="project-card" style="--card-accent: ${proj.accent}">
          <div class="project-thumb" data-open-project="${proj.id}" tabindex="0" role="button" aria-label="Lihat detail ${escapeHtml(proj.title)}">
            <img src="${escapeAttr(proj.image)}" alt="Halaman depan ${escapeHtml(proj.title)}" loading="lazy" />
          </div>

          <div class="project-content">
            <div class="project-meta-row">
              <span class="project-badge-inline">${escapeHtml(proj.categoryLabel)}</span>
              <span class="project-year-inline">${escapeHtml(proj.year)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.shortDesc)}</p>

            <div class="tech-pills">
              ${proj.tech.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
            </div>

            <div class="project-actions">
              <button type="button" class="px-btn px-btn-secondary px-btn-sm" data-open-project="${proj.id}">
                DETAIL
              </button>
              <div class="project-links">
                <a href="${escapeAttr(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="text-link">LIVE ↗</a>
              </div>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  function setupProjectFilters() {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;

    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const filter = btn.dataset.filter;
      if (!filter || filter === currentFilter) return;

      currentFilter = filter;
      playClick();

      filterBar.querySelectorAll(".filter-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      renderProjects(currentFilter);
    });
  }

  // ================= PROJECT MODAL (TANPA BUTTON CODE) =================
  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    const modal = document.getElementById("project-modal");
    const body = document.getElementById("modal-body");
    const winTitle = document.getElementById("modal-window-title");
    if (!proj || !modal || !body) return;

    playClick();
    if (winTitle) winTitle.textContent = `${proj.id.toUpperCase()}.EXE`;

    body.innerHTML = `
      <div class="modal-art">
        <img src="${escapeAttr(proj.image)}" alt="Screenshot halaman depan ${escapeHtml(proj.title)}" />
      </div>
      <div class="modal-meta-row">
        <span class="window-badge">${escapeHtml(proj.categoryLabel)}</span>
        <span class="mono-label">${escapeHtml(proj.year)}</span>
      </div>
      <h3 class="modal-title" id="modal-title">${escapeHtml(proj.title)}</h3>
      <p class="modal-desc">${escapeHtml(proj.fullDesc)}</p>

      <h4 class="modal-highlights-title">HIGHLIGHT UTAMA</h4>
      <ul class="modal-highlights">
        ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      <div class="tech-pills">
        ${proj.tech.map((t) => `<span class="tech-pill">${escapeHtml(t)}</span>`).join("")}
      </div>

      <div class="modal-cta-row">
        <a href="${escapeAttr(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="px-btn px-btn-primary px-btn-sm">
          KUNJUNGI WEBSITE ↗
        </a>
      </div>
    `;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    playClick();
  }

  function setupModalEvents() {
    const grid = document.getElementById("projects-grid");
    const modal = document.getElementById("project-modal");
    const closeBtn = document.getElementById("modal-close-btn");

    if (grid) {
      grid.addEventListener("click", (e) => {
        const trigger = e.target.closest("[data-open-project]");
        if (trigger) openProjectModal(trigger.dataset.openProject);
      });
      grid.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const trigger = e.target.closest("[data-open-project]");
          if (trigger) {
            e.preventDefault();
            openProjectModal(trigger.dataset.openProject);
          }
        }
      });
    }

    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeProjectModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  // ================= RENDER TECH INVENTORY (1 CARD LOGO-LOGO) =================
  function renderTechInventory() {
    const grid = document.getElementById("tech-logo-grid");
    const badge = document.getElementById("tech-count-badge");
    if (!grid || !Array.isArray(data.techStack)) return;

    if (badge) badge.textContent = `${data.techStack.length} ITEMS`;

    grid.innerHTML = data.techStack
      .map(
        (tech) => `
        <div class="tech-tile" title="${escapeHtml(tech.name)}">
          <div class="tech-tile-icon">${art.techLogo(tech.id)}</div>
          <span class="tech-tile-name">${escapeHtml(tech.name)}</span>
        </div>
      `
      )
      .join("");
  }

  // ================= RENDER QUEST LOG / EXPERIENCE =================
  function renderExperience() {
    const container = document.getElementById("quest-timeline");
    if (!container) return;

    container.innerHTML = data.experience
      .map(
        (item) => `
        <article class="quest-item">
          <span class="quest-node" aria-hidden="true"></span>
          <div class="quest-top">
            <span class="quest-period">${escapeHtml(item.period)}</span>
            <span class="quest-badge">${escapeHtml(item.badge)}</span>
          </div>
          <h3 class="quest-role">${escapeHtml(item.role)}</h3>
          <p class="quest-company">${escapeHtml(item.company)}</p>
          <p class="quest-desc">${escapeHtml(item.description)}</p>
        </article>
      `
      )
      .join("");
  }

  // ================= RENDER SOCIALS =================
  function renderSocials() {
    const grid = document.getElementById("social-grid");
    if (!grid) return;

    grid.innerHTML = data.socials
      .map(
        (soc) => `
        <a href="${escapeAttr(soc.url)}" target="_blank" rel="noopener noreferrer" class="social-card">
          <span class="social-icon">${art.socialIcon(soc.icon)}</span>
          <span>
            <span class="social-name">${escapeHtml(soc.name)}</span>
            <span class="social-handle">${escapeHtml(soc.handle)}</span>
          </span>
        </a>
      `
      )
      .join("");
  }

  // ================= INTERACTIVE KUDOS / XP SYSTEM =================
  function setupKudos() {
    let level = data.profile.level || 25;
    let xp = 725;
    const maxXp = 1000;

    const btn = document.getElementById("kudos-btn");
    const xpText = document.getElementById("xp-text");
    const xpFill = document.getElementById("xp-fill");
    const xpTrack = document.getElementById("xp-bar-track");
    const lvlBadge = document.getElementById("card-level-badge");
    const floaterLayer = document.getElementById("xp-floater-layer");

    function updateUi() {
      const pct = Math.min(100, Math.round((xp / maxXp) * 100));
      if (xpText) xpText.textContent = `${xp} / ${maxXp} XP`;
      if (xpFill) xpFill.style.width = `${pct}%`;
      if (xpTrack) xpTrack.setAttribute("aria-valuenow", String(xp));
      if (lvlBadge) lvlBadge.textContent = `LVL ${level}`;
    }

    updateUi();

    if (!btn) return;
    btn.addEventListener("click", () => {
      xp += 25;
      let leveledUp = false;
      if (xp >= maxXp) {
        xp -= maxXp;
        level += 1;
        leveledUp = true;
        playLevelUp();
        showToast(`★ LEVEL UP! SEKARANG LVL ${level} ★`);
      } else {
        playCoin();
      }
      updateUi();

      if (floaterLayer) {
        const tag = document.createElement("span");
        tag.className = "xp-floater";
        tag.textContent = leveledUp ? "LEVEL UP!" : "+25 XP";
        tag.style.left = `${35 + Math.random() * 30}%`;
        tag.style.top = `${42 + Math.random() * 14}%`;
        floaterLayer.appendChild(tag);
        setTimeout(() => tag.remove(), 950);
      }
    });
  }

  // ================= THEME, SFX & MOBILE MENU =================
  function setupControls() {
    const html = document.documentElement;
    const themeBtn = document.getElementById("theme-toggle");
    const themeIconWrap = themeBtn ? themeBtn.querySelector(".theme-icon") : null;

    const savedTheme = localStorage.getItem("pixel-portfolio-theme") || "dark";
    html.setAttribute("data-theme", savedTheme);

    function refreshThemeIcon() {
      const isLight = html.getAttribute("data-theme") === "light";
      if (themeIconWrap) themeIconWrap.innerHTML = art.themeIcon(isLight);
    }
    refreshThemeIcon();

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("pixel-portfolio-theme", next);
        refreshThemeIcon();
        playClick();
        showToast(next === "light" ? "TEMA: DAYLIGHT PAPER" : "TEMA: MIDNIGHT ARCADE");
      });
    }

    // SFX Toggle
    const sfxBtn = document.getElementById("sfx-toggle");
    const sfxIconWrap = sfxBtn ? sfxBtn.querySelector(".sfx-icon") : null;
    function refreshSfxIcon() {
      if (sfxIconWrap) sfxIconWrap.innerHTML = art.soundIcon(sfxEnabled);
      if (sfxBtn) {
        sfxBtn.classList.toggle("is-on", sfxEnabled);
        sfxBtn.title = sfxEnabled ? "Suara 8-bit (ON)" : "Suara 8-bit (OFF)";
      }
    }
    refreshSfxIcon();

    if (sfxBtn) {
      sfxBtn.addEventListener("click", () => {
        sfxEnabled = !sfxEnabled;
        refreshSfxIcon();
        if (sfxEnabled) {
          playCoin();
          showToast("SFX 8-BIT AKTIF");
        } else {
          showToast("SFX 8-BIT NONAKTIF");
        }
      });
    }

    // Mobile Menu
    const menuBtn = document.getElementById("mobile-menu-toggle");
    const menuBars = menuBtn ? menuBtn.querySelector(".menu-bars") : null;
    const mobileNav = document.getElementById("mobile-nav");
    let menuOpen = false;

    function updateMenu() {
      if (menuBars) menuBars.innerHTML = art.menuIcon(menuOpen);
      if (mobileNav) mobileNav.hidden = !menuOpen;
      if (menuBtn) menuBtn.setAttribute("aria-expanded", String(menuOpen));
    }
    updateMenu();

    if (menuBtn) {
      menuBtn.addEventListener("click", () => {
        menuOpen = !menuOpen;
        updateMenu();
        playClick();
      });
    }

    if (mobileNav) {
      mobileNav.addEventListener("click", (e) => {
        if (e.target.closest("a")) {
          menuOpen = false;
          updateMenu();
        }
      });
    }
  }

  // ================= COPY EMAIL & CONTACT FORM =================
  function setupContact() {
    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = data.profile.email;
        try {
          await navigator.clipboard.writeText(email);
          playCoin();
          showToast("EMAIL DISALIN KE CLIPBOARD!");
        } catch {
          showToast(`EMAIL: ${email}`);
        }
      });
    }

    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    const submitBtn = document.getElementById("submit-btn");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      playClick();

      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();

      if (submitBtn) submitBtn.disabled = true;

      let sentToServer = false;
      if (window.location.protocol.startsWith("http")) {
        try {
          const res = await fetch("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString()
          });
          if (res.ok) sentToServer = true;
        } catch {
          sentToServer = false;
        }
      }

      if (submitBtn) submitBtn.disabled = false;
      playLevelUp();

      if (feedback) {
        feedback.hidden = false;
        feedback.textContent = sentToServer
          ? `✓ Terima kasih ${name || "teman"}! Pesan kamu sudah terkirim.`
          : `✓ Mode Preview: Pesan dari ${name || "kamu"} siap terkirim otomatis setelah di-hosting ke Netlify (Netlify Forms aktif).`;
      }

      form.reset();
      showToast("PESAN TERKIRIM!");
    });
  }

  // ================= SUBTLE PIXEL STARFIELD CANVAS =================
  function setupPixelCanvas() {
    const canvas = document.getElementById("pixel-bg");
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let pixels = [];
    const palette = ["#34f5c5", "#ffb84d", "#5ce1e6", "#ff5e7e"];

    function resize() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(36, Math.max(16, Math.floor(width / 42)));
      pixels = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() > 0.6 ? 4 : 3,
        speed: 0.12 + Math.random() * 0.28,
        color: palette[Math.floor(Math.random() * palette.length)],
        phase: Math.random() * Math.PI * 2
      }));
    }

    resize();
    window.addEventListener("resize", resize);

    let tick = 0;
    function draw() {
      tick += 0.025;
      ctx.clearRect(0, 0, width, height);

      for (const p of pixels) {
        p.y -= p.speed;
        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        const alpha = 0.14 + (Math.sin(tick + p.phase) + 1) * 0.16;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
      }

      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }

    draw();
  }

  // ================= UTILITIES =================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(str) {
    const val = String(str || "").trim();
    if (/^(https?:|mailto:|#|assets\/)/i.test(val)) return escapeHtml(val);
    return "#";
  }

  // ================= BOOT =================
  renderProfile();
  renderProjects("all");
  renderTechInventory();
  renderExperience();
  renderSocials();
  setupProjectFilters();
  setupModalEvents();
  setupKudos();
  setupControls();
  setupContact();
  setupPixelCanvas();
})();
