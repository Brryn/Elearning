/* ==========================================================================
   js/app.js
   Pengatur utama aplikasi: routing halaman (#hash), menu mobile,
   progress belajar di localStorage, render Materi, Tugas, Glosarium,
   serta animasi elemen saat di-scroll (IntersectionObserver).
   ========================================================================== */

(function () {
  const STORAGE_COMPLETED_KEY = "sistemNirkabel_completedChapters";
  const STORAGE_ACTIVE_KEY = "sistemNirkabel_activeChapter";

  const VALID_PAGES = [
    "beranda",
    "tujuan",
    "materi",
    "tugas",
    "simulasi",
    "kuis",
    "glosarium",
    "tentang"
  ];

  let activeChapterId = loadActiveChapter();
  let completedChapters = loadCompletedChapters();
  let revealObserver = null;
  let currentPageId = null;
  let navTransitionTimer = null;
  let barResetTimer = null;
  let chapterTransitionTimer = null;

  document.addEventListener("DOMContentLoaded", () => {
    setupNavigation();
    setupRevealObserver();
    renderHomeChapters();
    renderHomeVideos();
    renderVideoReferences();
    renderMateriSidebar();
    renderActiveChapter();
    renderTugasPage();
    renderGlosarium();
    updateProgressUI();

    if (window.SimulasiApp) window.SimulasiApp.init();
    if (window.KuisApp) window.KuisApp.init();

    // Tampilkan halaman sesuai hash URL saat pertama kali dibuka
    const initialHash = window.location.hash.replace("#", "");
    navigateTo(VALID_PAGES.includes(initialHash) ? initialHash : "beranda", false);
  });

  /* ------------------------------------------------------------------------
     Penyimpanan Progress di localStorage
     ------------------------------------------------------------------------ */
  function loadCompletedChapters() {
    try {
      const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function saveCompletedChapters() {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedChapters));
    } catch (err) {
      // Abaikan jika browser memblokir storage
    }
  }

  function loadActiveChapter() {
    try {
      const saved = Number(localStorage.getItem(STORAGE_ACTIVE_KEY));
      return saved >= 1 && saved <= (window.DATA_MATERI || []).length ? saved : 1;
    } catch (err) {
      return 1;
    }
  }

  function saveActiveChapter(id) {
    try {
      localStorage.setItem(STORAGE_ACTIVE_KEY, String(id));
    } catch (err) {
      // Abaikan
    }
  }

  /* ------------------------------------------------------------------------
     Navigasi & Hash Routing
     ------------------------------------------------------------------------ */
  function setupNavigation() {
    const navToggle = document.getElementById("nav-toggle");
    const navLinks = document.getElementById("nav-links");

    // Bedakan navigasi keyboard (Tab) vs klik mouse agar focus ring tidak muncul saat diklik
    document.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        document.body.classList.add("using-keyboard");
      }
    });
    document.addEventListener("mousedown", () => {
      document.body.classList.remove("using-keyboard");
    });

    if (navToggle && navLinks) {
      navToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", String(isOpen));
      });
    }

    // Tutup menu mobile setelah link diklik dan lepas fokus mouse
    document.querySelectorAll(".nav-link, .footer-nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.detail > 0) link.blur();
        if (navLinks) navLinks.classList.remove("open");
        if (navToggle) navToggle.setAttribute("aria-expanded", "false");
      });
    });

    window.addEventListener("hashchange", () => {
      const target = window.location.hash.replace("#", "");
      if (VALID_PAGES.includes(target)) {
        navigateTo(target, false);
      }
    });
  }

  function clearPageTransitionClasses(sec) {
    sec.classList.remove("entering-popup", "leaving-popup");
  }

  function triggerTransitionBar() {
    const bar = document.getElementById("page-transition-bar");
    if (!bar) return;
    if (barResetTimer) clearTimeout(barResetTimer);
    bar.classList.remove("running", "fading");
    void bar.offsetWidth;
    bar.classList.add("running");
    barResetTimer = setTimeout(() => {
      bar.classList.add("fading");
      setTimeout(() => {
        bar.classList.remove("running", "fading");
      }, 240);
    }, 360);
  }

  function navigateTo(pageId, updateHash = true) {
    if (!VALID_PAGES.includes(pageId)) pageId = "beranda";
    if (updateHash) {
      window.location.hash = pageId;
    }

    // Update menu navbar aktif segera agar terasa responsif
    document.querySelectorAll(".nav-link").forEach((link) => {
      const hrefPage = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", hrefPage === pageId);
    });

    const nextSection = document.getElementById(`page-${pageId}`);
    if (!nextSection) return;

    // Jika halaman sama atau baru pertama kali dibuka
    if (!currentPageId || currentPageId === pageId) {
      document.querySelectorAll(".page-section").forEach((sec) => {
        clearPageTransitionClasses(sec);
        sec.classList.toggle("active", sec === nextSection);
      });
      nextSection.classList.add("entering-popup");
      currentPageId = pageId;
      observeRevealsInActivePage();
      return;
    }

    const oldSection = document.getElementById(`page-${currentPageId}`);

    if (navTransitionTimer) {
      clearTimeout(navTransitionTimer);
      navTransitionTimer = null;
    }

    // Bersihkan seluruh state animasi sisa jika user mengklik cepat
    document.querySelectorAll(".page-section").forEach((sec) => {
      clearPageTransitionClasses(sec);
      if (sec !== oldSection) sec.classList.remove("active");
    });

    triggerTransitionBar();

    if (oldSection) {
      oldSection.classList.add("leaving-popup");
    }

    currentPageId = pageId;

    navTransitionTimer = setTimeout(() => {
      if (oldSection) {
        clearPageTransitionClasses(oldSection);
        oldSection.classList.remove("active");
      }

      window.scrollTo({ top: 0, behavior: "instant" });

      clearPageTransitionClasses(nextSection);
      nextSection.classList.add("active", "entering-popup");
      observeRevealsInActivePage();
    }, 145);
  }

  /* ------------------------------------------------------------------------
     Animasi Muncul Saat Scroll (IntersectionObserver)
     ------------------------------------------------------------------------ */
  function setupRevealObserver() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }

  function observeRevealsInActivePage() {
    const activePage = document.querySelector(".page-section.active");
    if (!activePage) return;
    const targets = activePage.querySelectorAll(".reveal");
    targets.forEach((el) => {
      if (revealObserver) {
        revealObserver.observe(el);
      } else {
        el.classList.add("visible");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Beranda: Daftar Bab & Progress Belajar
     ------------------------------------------------------------------------ */
  function renderHomeChapters() {
    const grid = document.getElementById("home-chapters-grid");
    if (!grid) return;

    const chapters = window.DATA_MATERI || [];
    grid.innerHTML = chapters
      .map((bab, idx) => {
        const isDone = completedChapters.includes(bab.id);
        const delayClass = idx % 3 === 1 ? "reveal-delay-1" : idx % 3 === 2 ? "reveal-delay-2" : "";
        return `
          <article class="card chapter-card reveal ${delayClass} ${isDone ? "is-done" : ""}" data-open-bab="${bab.id}" tabindex="0" role="button" aria-label="Buka Bab ${bab.id}: ${bab.judul}">
            <div>
              <div class="chapter-card-top">
                <span class="chapter-num">Bab ${bab.id} • ${bab.estimasi}</span>
                ${isDone ? `<span class="badge-done">✓ Selesai</span>` : ""}
              </div>
              <h3 style="margin: 12px 0 8px;">${bab.judul}</h3>
              <p style="font-size: 0.94rem;">${bab.ringkasanSingkat}</p>
            </div>
            <span style="font-weight: 800; color: var(--brilliant-blue); font-size: 0.92rem;">Pelajari Bab →</span>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-open-bab]").forEach((card) => {
      const openBab = () => {
        activeChapterId = Number(card.dataset.openBab);
        saveActiveChapter(activeChapterId);
        renderMateriSidebar();
        renderActiveChapter();
        navigateTo("materi");
      };
      card.addEventListener("click", openBab);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openBab();
        }
      });
    });

    observeRevealsInActivePage();
  }

  function updateProgressUI() {
    const total = (window.DATA_MATERI || []).length || 8;
    const doneCount = completedChapters.length;
    const pct = Math.round((doneCount / total) * 100);

    document.querySelectorAll(".js-progress-fill").forEach((bar) => {
      bar.style.width = `${pct}%`;
    });

    document.querySelectorAll(".js-progress-text").forEach((el) => {
      el.textContent = `${doneCount} dari ${total} bab selesai (${pct}%)`;
    });
  }

  /* ------------------------------------------------------------------------
     Halaman Materi: Sidebar, Konten Bab, Latihan Singkat, & Navigasi Bab
     ------------------------------------------------------------------------ */
  function renderMateriSidebar() {
    const list = document.getElementById("materi-sidebar-list");
    if (!list) return;

    const chapters = window.DATA_MATERI || [];
    list.innerHTML = chapters
      .map((bab) => {
        const isActive = bab.id === activeChapterId;
        const isDone = completedChapters.includes(bab.id);
        return `
          <li>
            <button type="button" class="sidebar-btn ${isActive ? "active" : ""} ${isDone ? "done" : ""}" data-bab-id="${bab.id}">
              <span>Bab ${bab.id}. ${bab.judul}</span>
              <span class="sidebar-status">${isDone ? "✓" : bab.id}</span>
            </button>
          </li>
        `;
      })
      .join("");

    list.querySelectorAll(".sidebar-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.detail > 0) btn.blur();
        const nextId = Number(btn.dataset.babId);
        switchChapter(nextId);
      });
    });
  }

  function switchChapter(nextId) {
    if (nextId === activeChapterId) return;
    const box = document.getElementById("materi-content-box");

    activeChapterId = nextId;
    saveActiveChapter(activeChapterId);
    renderMateriSidebar();

    if (!box) {
      renderActiveChapter();
      return;
    }

    if (chapterTransitionTimer) {
      clearTimeout(chapterTransitionTimer);
      chapterTransitionTimer = null;
    }

    box.classList.remove("chapter-entering", "chapter-leaving");
    void box.offsetWidth;
    box.classList.add("chapter-leaving");

    chapterTransitionTimer = setTimeout(() => {
      renderActiveChapter();
      box.classList.remove("chapter-leaving", "chapter-entering");
      void box.offsetWidth;
      box.classList.add("chapter-entering");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 135);
  }

  function renderActiveChapter() {
    const box = document.getElementById("materi-content-box");
    if (!box) return;

    const chapters = window.DATA_MATERI || [];
    const bab = chapters.find((c) => c.id === activeChapterId) || chapters[0];
    if (!bab) return;

    const isDone = completedChapters.includes(bab.id);
    const total = chapters.length;
    const letters = ["A", "B", "C", "D"];

    const latihanHtml = (bab.latihan || [])
      .map((item, qIdx) => {
        const optsHtml = item.opsi
          .map(
            (op, oIdx) => `
              <button type="button" class="practice-opt-btn" data-q="${qIdx}" data-o="${oIdx}">
                ${letters[oIdx]}. ${op}
              </button>
            `
          )
          .join("");
        return `
          <div class="practice-item" data-practice-idx="${qIdx}">
            <p style="font-weight: 800;">${qIdx + 1}. ${item.tanya}</p>
            <div class="practice-options">${optsHtml}</div>
            <div class="practice-feedback" id="practice-fb-${bab.id}-${qIdx}" style="display: none;"></div>
          </div>
        `;
      })
      .join("");

    box.innerHTML = `
      <div class="materi-meta">
        <div>
          <span class="chapter-num">Bab ${bab.id} dari ${total} • Estimasi ${bab.estimasi}</span>
          <h2 style="margin-top: 10px;">${bab.judul}</h2>
        </div>
        <button type="button" class="btn btn-sm ${isDone ? "btn-mango" : "btn-ocean"}" id="btn-toggle-done">
          ${isDone ? "✓ Sudah Selesai" : "Tandai Bab Selesai"}
        </button>
      </div>

      <div class="materi-body">
        ${bab.kontenHtml}
      </div>

      ${renderChapterVideosSection(bab.id)}

      <section class="practice-box" aria-label="Latihan singkat bab">
        <h3>Latihan Singkat Bab ${bab.id} (3 Soal)</h3>
        <p style="font-size: 0.94rem;">Klik salah satu jawaban untuk langsung mengecek pemahaman Anda.</p>
        ${latihanHtml}
      </section>

      <div class="materi-nav-footer">
        <button type="button" class="btn btn-ocean" id="btn-prev-bab" ${bab.id === 1 ? "disabled" : ""}>
          ← Bab Sebelumnya
        </button>
        ${
          bab.id < total
            ? `<button type="button" class="btn btn-primary" id="btn-next-bab">Bab Berikutnya →</button>`
            : `<a href="#tugas" class="btn btn-primary">Lanjut ke Halaman Tugas →</a>`
        }
      </div>
    `;

    // Tombol putar video YouTube di dalam bab materi
    bindVideoPlayers(box);

    // Interaksi tombol selesai
    document.getElementById("btn-toggle-done").addEventListener("click", () => {
      toggleChapterDone(bab.id);
    });

    // Interaksi soal latihan singkat
    box.querySelectorAll(".practice-opt-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = Number(btn.dataset.q);
        const oIdx = Number(btn.dataset.o);
        const item = bab.latihan[qIdx];
        const parent = btn.closest(".practice-item");
        const allBtns = parent.querySelectorAll(".practice-opt-btn");
        const fb = document.getElementById(`practice-fb-${bab.id}-${qIdx}`);

        allBtns.forEach((b, i) => {
          b.disabled = true;
          if (i === item.benar) b.classList.add("correct");
          else if (i === oIdx) b.classList.add("wrong");
        });

        const isCorrect = oIdx === item.benar;
        fb.style.display = "block";
        fb.className = `practice-feedback ${isCorrect ? "ok" : "err"}`;
        fb.textContent = isCorrect
          ? `Benar! ${item.bahas}`
          : `Belum tepat. ${item.bahas}`;
      });
    });

    // Tombol sebelumnya / berikutnya
    const prevBtn = document.getElementById("btn-prev-bab");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (activeChapterId > 1) {
          switchChapter(activeChapterId - 1);
        }
      });
    }

    const nextBtn = document.getElementById("btn-next-bab");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        // Otomatis tandai selesai saat lanjut ke bab berikutnya jika belum
        if (!completedChapters.includes(bab.id)) {
          completedChapters.push(bab.id);
          saveCompletedChapters();
          updateProgressUI();
          renderHomeChapters();
        }
        if (activeChapterId < total) {
          switchChapter(activeChapterId + 1);
        }
      });
    }
  }

  function toggleChapterDone(id) {
    if (completedChapters.includes(id)) {
      completedChapters = completedChapters.filter((item) => item !== id);
    } else {
      completedChapters.push(id);
    }
    saveCompletedChapters();
    updateProgressUI();
    renderHomeChapters();
    renderHomeVideos();
    renderVideoReferences();
    renderMateriSidebar();
    renderActiveChapter();
  }

  /* ------------------------------------------------------------------------
     Halaman Tugas (Mengambil link Google Form & tenggat dari js/config.js)
     ------------------------------------------------------------------------ */
  function renderTugasPage() {
    const grid = document.getElementById("tugas-grid");
    if (!grid) return;

    const tasks = window.DATA_TUGAS || [];
    const cfg = (window.APP_CONFIG && window.APP_CONFIG.assignments) || {};

    grid.innerHTML = tasks
      .map((t, idx) => {
        const taskCfg = cfg[t.id] || {
          deadline: "Lihat pengumuman dosen",
          formUrl: "#"
        };
        const isPlaceholder =
          !taskCfg.formUrl ||
          taskCfg.formUrl === "#" ||
          taskCfg.formUrl.includes("CONTOH-LINK");
        const delayClass = idx % 2 === 1 ? "reveal-delay-1" : "";

        return `
          <article class="task-card reveal ${delayClass}">
            <div class="task-header">
              <span class="task-bab-badge">${t.kode} • ${t.cakupanBab}</span>
              <span class="task-deadline">Tenggat: ${taskCfg.deadline}</span>
            </div>

            <div>
              <h3>${t.judul}</h3>
              <p style="margin-top: 6px; font-size: 0.96rem;"><strong>Tujuan:</strong> ${t.tujuan}</p>
            </div>

            <div class="task-detail-block">
              <h4>Petunjuk Pengerjaan</h4>
              <ul>
                ${t.petunjuk.map((p) => `<li>${p}</li>`).join("")}
              </ul>
            </div>

            <div class="task-detail-block">
              <h4>Kriteria Penilaian</h4>
              <ul>
                ${t.kriteria.map((k) => `<li>${k}</li>`).join("")}
              </ul>
            </div>

            <div class="task-footer">
              <span class="task-format">Format: ${t.formatFile}</span>
              <a
                href="${taskCfg.formUrl}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-kumpulkan"
                data-task-name="${t.kode}"
                data-placeholder="${isPlaceholder}"
              >
                Kumpulkan Tugas ↗
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    grid.querySelectorAll(".btn-kumpulkan").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (btn.dataset.placeholder === "true") {
          e.preventDefault();
          alert(
            `Link pengumpulan untuk ${btn.dataset.taskName} belum diisi (masih memakai link contoh).\n\nSilakan buka file js/config.js dan ganti bagian formUrl dengan link Google Form / Google Drive Anda.`
          );
        }
      });
    });

    observeRevealsInActivePage();
  }

  /* ------------------------------------------------------------------------
     Halaman Glosarium dengan Pencarian Real-Time & Filter Kategori
     ------------------------------------------------------------------------ */
  let activeGlossaryCat = "Semua";

  function renderGlossaryFilters() {
    const filterWrap = document.getElementById("glosarium-filters");
    if (!filterWrap || filterWrap.dataset.bound) return;
    filterWrap.dataset.bound = "true";

    const allItems = window.DATA_GLOSARIUM || [];
    const categories = ["Semua", ...Array.from(new Set(allItems.map((i) => i.kategori)))];

    filterWrap.innerHTML = categories
      .map(
        (cat) => `
          <button type="button" class="filter-pill ${cat === activeGlossaryCat ? "active" : ""}" data-cat="${cat}">
            ${cat}
          </button>
        `
      )
      .join("");

    filterWrap.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.detail > 0) btn.blur();
        activeGlossaryCat = btn.dataset.cat;
        filterWrap.querySelectorAll(".filter-pill").forEach((b) => {
          b.classList.toggle("active", b === btn);
        });
        const searchInput = document.getElementById("glosarium-search");
        renderGlosarium(searchInput ? searchInput.value : "");
      });
    });
  }

  function renderGlosarium(filterText = "") {
    const grid = document.getElementById("glosarium-grid");
    const searchInput = document.getElementById("glosarium-search");
    if (!grid) return;

    renderGlossaryFilters();

    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = "true";
      searchInput.addEventListener("input", (e) => {
        renderGlosarium(e.target.value);
      });
    }

    const q = filterText.trim().toLowerCase();
    const items = (window.DATA_GLOSARIUM || []).filter((item) => {
      const matchesCat = activeGlossaryCat === "Semua" || item.kategori === activeGlossaryCat;
      const matchesQuery =
        item.istilah.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q) ||
        item.definisi.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (items.length === 0) {
      grid.innerHTML = `
        <div class="card card-ocean" style="grid-column: 1 / -1; text-align: center;">
          <h3>Istilah tidak ditemukan</h3>
          <p>Coba kata kunci lain atau pilih kategori <strong>Semua</strong>.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = items
      .map(
        (item) => `
          <article class="card">
            <span class="glossary-cat">${item.kategori}</span>
            <h3 class="glossary-term">${item.istilah}</h3>
            <p style="font-size: 0.95rem;">${item.definisi}</p>
          </article>
        `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Galeri Video Pembelajaran YouTube (Beranda & Per Bab di Materi)
     ------------------------------------------------------------------------ */
  let activeVideoLang = "Semua";

  function createVideoCardHtml(v) {
    const babLabel = v.bab && v.bab.length ? `Bab ${v.bab.join(", ")}` : "Umum";
    return `
      <article class="card video-card">
        <div class="video-frame-wrap" data-video-id="${v.id}" data-video-title="${v.judul}">
          <button type="button" class="video-thumb-btn" aria-label="Putar video ${v.judul}">
            <img src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt="Thumbnail ${v.judul}" loading="lazy" />
            <span class="video-play-badge">
              <span class="video-play-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor">
                  <polygon points="8,5 20,12 8,19" />
                </svg>
              </span>
            </span>
          </button>
        </div>

        <div class="video-badges">
          <span class="chapter-num">${babLabel}</span>
          <span class="video-lang-badge">${v.bahasa}</span>
        </div>

        <h3 style="font-size: 1.06rem;">${v.judul}</h3>
        <p style="font-size: 0.9rem;">${v.deskripsi}</p>

        <div class="video-card-footer">
          <span class="video-channel">Channel: ${v.channel}</span>
          <a
            href="https://www.youtube.com/watch?v=${v.id}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-sm btn-ocean"
          >
            Buka di YouTube ↗
          </a>
        </div>
      </article>
    `;
  }

  function bindVideoPlayers(rootEl) {
    if (!rootEl) return;
    rootEl.querySelectorAll(".video-frame-wrap").forEach((wrap) => {
      const btn = wrap.querySelector(".video-thumb-btn");
      if (!btn || btn.dataset.bound) return;
      btn.dataset.bound = "true";

      btn.addEventListener("click", () => {
        const vid = wrap.dataset.videoId;
        const title = wrap.dataset.videoTitle || "Video Pembelajaran";
        wrap.innerHTML = `
          <iframe
            src="https://www.youtube.com/embed/${vid}?autoplay=1&rel=0"
            title="${title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowfullscreen
          ></iframe>
        `;
      });
    });
  }

  function renderChapterVideosSection(babId) {
    const allVideos = (window.APP_CONFIG && window.APP_CONFIG.videos) || [];
    const matched = allVideos.filter((v) => Array.isArray(v.bab) && v.bab.includes(babId));
    if (matched.length === 0) return "";

    return `
      <section class="materi-videos-box" aria-label="Video YouTube terkait Bab ${babId}">
        <h3>Video Pembelajaran Terkait (Bab ${babId})</h3>
        <p style="font-size: 0.92rem; margin-bottom: 14px;">
          Klik tombol putar untuk menonton langsung di halaman ini, atau gunakan <em>Buka di YouTube</em> jika dibuka dari file lokal (<code>file://</code>).
        </p>
        <div class="grid-2">
          ${matched.map(createVideoCardHtml).join("")}
        </div>
      </section>
    `;
  }

  function renderHomeVideos() {
    const grid = document.getElementById("home-videos-grid");
    const filterWrap = document.getElementById("home-video-filters");
    if (!grid) return;

    if (filterWrap && !filterWrap.dataset.bound) {
      filterWrap.dataset.bound = "true";
      filterWrap.querySelectorAll(".filter-pill").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          if (e.detail > 0) btn.blur();
          activeVideoLang = btn.dataset.lang || "Semua";
          filterWrap.querySelectorAll(".filter-pill").forEach((b) => {
            b.classList.toggle("active", b === btn);
          });
          renderHomeVideos();
        });
      });
    }

    const allVideos = (window.APP_CONFIG && window.APP_CONFIG.videos) || [];
    const filtered = allVideos.filter(
      (v) => activeVideoLang === "Semua" || v.bahasa === activeVideoLang
    );

    grid.innerHTML = filtered.map(createVideoCardHtml).join("");
    bindVideoPlayers(grid);
  }

  function renderVideoReferences() {
    const list = document.getElementById("video-references-list");
    if (!list) return;

    const allVideos = (window.APP_CONFIG && window.APP_CONFIG.videos) || [];
    list.innerHTML = allVideos
      .map((v) => {
        const url = `https://www.youtube.com/watch?v=${v.id}`;
        return `
          <li>
            ${v.channel}. <em>${v.judul}</em> [Video YouTube, ${v.bahasa}].
            (<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>)
          </li>
        `;
      })
      .join("");
  }
})();
