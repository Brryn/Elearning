/* ==========================================================================
   js/kuis.js
   Kuis 20 soal pilihan ganda dengan pengacakan urutan soal & opsi jawaban,
   skor akhir, pembahasan lengkap per soal, dan tombol ulangi.
   ========================================================================== */

(function () {
  let activeQuestions = [];
  let currentIndex = 0;
  let userAnswers = [];

  // Fisher-Yates shuffle agar pengacakan adil dan tidak bias
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function prepareQuiz() {
    const raw = window.DATA_KUIS || [];
    const shuffledQuestions = shuffleArray(raw);

    activeQuestions = shuffledQuestions.map((q) => {
      const optionObjs = q.opsi.map((text, idx) => ({
        text,
        isCorrect: idx === q.jawabanBenar
      }));
      const shuffledOpts = shuffleArray(optionObjs);
      return {
        id: q.id,
        bab: q.bab,
        soal: q.soal,
        opsi: shuffledOpts,
        pembahasan: q.pembahasan
      };
    });

    currentIndex = 0;
    userAnswers = new Array(activeQuestions.length).fill(null);
  }

  function renderQuizStart() {
    const container = document.getElementById("quiz-container");
    if (!container) return;

    container.innerHTML = `
      <div class="quiz-box" style="text-align: center;">
        <span class="section-badge">Evaluasi Pemahaman</span>
        <h2>Kuis Akhir Sistem Nirkabel</h2>
        <p style="margin: 12px 0 22px;">
          Uji pemahaman Anda melalui <strong>20 soal pilihan ganda</strong> dari Bab 1 sampai Bab 8.
          Urutan soal dan pilihan jawaban akan diacak otomatis setiap kali kuis dimulai.
        </p>
        <div class="grid-3" style="margin-bottom: 26px; text-align: left;">
          <div class="card card-ocean">
            <strong>20 Soal Acak</strong>
            <p style="font-size: 0.9rem;">Mencakup konsep gelombang, modulasi, propagasi, teknologi, dan keamanan.</p>
          </div>
          <div class="card card-ocean">
            <strong>Pembahasan Lengkap</strong>
            <p style="font-size: 0.9rem;">Setiap soal dilengkapi kunci jawaban dan penjelasan teknis setelah selesai.</p>
          </div>
          <div class="card card-ocean">
            <strong>Ulangi Kapan Saja</strong>
            <p style="font-size: 0.9rem;">Anda dapat mengulang kuis dengan susunan acak baru untuk latihan mandiri.</p>
          </div>
        </div>
        <button type="button" class="btn btn-primary" id="btn-start-quiz">Mulai Kuis Sekarang</button>
      </div>
    `;

    document.getElementById("btn-start-quiz").addEventListener("click", () => {
      prepareQuiz();
      renderQuestion();
    });
  }

  function renderQuestion(animate = true) {
    const container = document.getElementById("quiz-container");
    const q = activeQuestions[currentIndex];
    const total = activeQuestions.length;
    const progressPct = Math.round(((currentIndex + 1) / total) * 100);
    const letters = ["A", "B", "C", "D"];

    const optionsHtml = q.opsi
      .map((opt, idx) => {
        const isSelected = userAnswers[currentIndex] === idx;
        return `
          <button type="button" class="quiz-option ${isSelected ? "selected" : ""}" data-opt="${idx}">
            <span class="quiz-opt-letter">${letters[idx]}</span>
            <span>${opt.text}</span>
          </button>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="quiz-box ${animate ? "quiz-popup" : ""}">
        <div class="quiz-header-bar">
          <span class="chapter-num">Soal ${currentIndex + 1} dari ${total} • ${q.bab}</span>
          <span style="font-weight: 800; color: var(--brilliant-blue);">${progressPct}%</span>
        </div>
        <div class="progress-track" style="margin-bottom: 22px;">
          <div class="progress-fill" style="width: ${progressPct}%;"></div>
        </div>
        <h3 style="font-size: 1.25rem; margin-bottom: 10px;">${q.soal}</h3>
        <div class="quiz-options">${optionsHtml}</div>
        <div class="materi-nav-footer">
          <button type="button" class="btn btn-ocean" id="quiz-prev" ${currentIndex === 0 ? "disabled" : ""}>← Sebelumnya</button>
          <div style="display: flex; gap: 10px; flex-wrap: wrap;">
            ${
              currentIndex < total - 1
                ? `<button type="button" class="btn btn-blue" id="quiz-next">Berikutnya →</button>`
                : `<button type="button" class="btn btn-primary" id="quiz-finish">Selesai & Lihat Skor ✓</button>`
            }
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll(".quiz-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        userAnswers[currentIndex] = Number(btn.dataset.opt);
        renderQuestion(false);
      });
    });

    const prevBtn = document.getElementById("quiz-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (currentIndex > 0) {
          currentIndex--;
          renderQuestion();
        }
      });
    }

    const nextBtn = document.getElementById("quiz-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (currentIndex < total - 1) {
          currentIndex++;
          renderQuestion();
        }
      });
    }

    const finishBtn = document.getElementById("quiz-finish");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        const unanswered = userAnswers.filter((a) => a === null).length;
        if (unanswered > 0) {
          const ok = confirm(`Masih ada ${unanswered} soal yang belum dipilih jawabannya. Tetap selesaikan kuis sekarang?`);
          if (!ok) return;
        }
        renderResults();
      });
    }
  }

  function renderResults() {
    const container = document.getElementById("quiz-container");
    let correctCount = 0;

    const reviewHtml = activeQuestions
      .map((q, idx) => {
        const chosenIdx = userAnswers[idx];
        const chosenOpt = chosenIdx !== null ? q.opsi[chosenIdx] : null;
        const rightOpt = q.opsi.find((o) => o.isCorrect);
        const isCorrect = Boolean(chosenOpt && chosenOpt.isCorrect);
        if (isCorrect) correctCount++;

        return `
          <div class="review-item ${isCorrect ? "" : "is-wrong"}">
            <div style="display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 6px;">
              <strong>Soal ${idx + 1} (${q.bab})</strong>
              <span class="chapter-num" style="background-color: ${isCorrect ? "var(--ocean-water)" : "#ffd9cc"};">
                ${isCorrect ? "✓ Benar" : "✗ Kurang Tepat"}
              </span>
            </div>
            <p style="font-weight: 700; margin-bottom: 6px;">${q.soal}</p>
            <p style="font-size: 0.92rem;">Jawaban Anda: <strong>${chosenOpt ? chosenOpt.text : "Tidak dijawab"}</strong></p>
            ${!isCorrect ? `<p style="font-size: 0.92rem; color: var(--brilliant-blue);">Jawaban Benar: <strong>${rightOpt.text}</strong></p>` : ""}
            <p style="font-size: 0.9rem; margin-top: 6px;"><em>Pembahasan:</em> ${q.pembahasan}</p>
          </div>
        `;
      })
      .join("");

    const total = activeQuestions.length;
    const score = Math.round((correctCount / total) * 100);
    let predicate = "Terus Berlatih!";
    if (score >= 85) predicate = "Sangat Baik! Pemahaman Mantap";
    else if (score >= 70) predicate = "Baik! Sudah Menguasai Konsep Utama";
    else if (score >= 55) predicate = "Cukup, Pelajari Ulang Bab Tertentu";

    container.innerHTML = `
      <div class="quiz-box quiz-popup">
        <div class="quiz-score-banner">
          <p style="color: var(--ocean-water); font-weight: 700;">Hasil Kuis Anda</p>
          <div class="quiz-score-num">${score} / 100</div>
          <p style="font-size: 1.15rem; font-weight: 700; margin: 8px 0;">${predicate}</p>
          <p style="color: var(--ocean-water);">Benar: ${correctCount} dari ${total} soal</p>
          <div style="margin-top: 18px; display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary" id="btn-retry-quiz">Ulangi Kuis (Acak Baru)</button>
            <a href="#materi" class="btn btn-outline-light">Kembali ke Materi</a>
          </div>
        </div>
        <h3 style="margin-bottom: 14px;">Pembahasan Setiap Soal</h3>
        <div>${reviewHtml}</div>
      </div>
    `;

    document.getElementById("btn-retry-quiz").addEventListener("click", () => {
      prepareQuiz();
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  window.KuisApp = { init: renderQuizStart };
})();
