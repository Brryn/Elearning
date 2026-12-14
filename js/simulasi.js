/* ==========================================================================
   js/simulasi.js
   Logika untuk 3 simulasi interaktif:
   1. Visualisasi Gelombang (Frekuensi, Amplitudo, λ = c / f)
   2. Visualisasi Modulasi (AM, FM, ASK, FSK, PSK)
   3. Kalkulator Free Space Path Loss (FSPL)
   ========================================================================== */

(function () {
  const SPEED_OF_LIGHT = 3e8; // c = 3 × 10^8 m/s
  let waveAnimPhase = 0;
  let modAnimPhase = 0;
  let animFrameId = null;

  // State simulasi
  const state = {
    activeTab: "gelombang",
    freqMHz: 2400,
    ampPercent: 70,
    modType: "AM",
    modBits: "10110010",
    modCarrierRate: 4,
    fsplDistKm: 0.05,
    fsplFreqMHz: 2400
  };

  function initSimulasi() {
    bindTabs();
    bindWaveControls();
    bindModControls();
    bindFsplControls();
    updateWaveReadout();
    updateModDescription();
    calculateFspl();
    startAnimationLoop();
  }

  let simTabTimer = null;

  function bindTabs() {
    const tabBtns = document.querySelectorAll(".sim-tab-btn");
    const panels = document.querySelectorAll(".sim-panel");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        if (e.detail > 0) btn.blur();
        const target = btn.dataset.sim;
        if (target === state.activeTab) return;

        const oldPanel = document.getElementById(`sim-${state.activeTab}`);
        const nextPanel = document.getElementById(`sim-${target}`);
        state.activeTab = target;

        tabBtns.forEach((b) => b.classList.toggle("active", b === btn));

        if (simTabTimer) {
          clearTimeout(simTabTimer);
          simTabTimer = null;
        }

        panels.forEach((p) => {
          p.classList.remove("panel-leaving", "panel-entering");
          if (p !== oldPanel) p.classList.remove("active");
        });

        if (oldPanel) {
          oldPanel.classList.add("panel-leaving");
        }

        simTabTimer = setTimeout(() => {
          if (oldPanel) {
            oldPanel.classList.remove("active", "panel-leaving");
          }
          if (nextPanel) {
            nextPanel.classList.add("active", "panel-entering");
          }
        }, 125);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Simulasi 1: Visualisasi Gelombang
     ------------------------------------------------------------------------ */
  function bindWaveControls() {
    const freqSlider = document.getElementById("sim-freq-slider");
    const ampSlider = document.getElementById("sim-amp-slider");
    const presetBtns = document.querySelectorAll(".wave-preset-btn");

    if (freqSlider) {
      freqSlider.addEventListener("input", () => {
        state.freqMHz = Number(freqSlider.value);
        updateWaveReadout();
      });
    }

    if (ampSlider) {
      ampSlider.addEventListener("input", () => {
        state.ampPercent = Number(ampSlider.value);
        updateWaveReadout();
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const f = Number(btn.dataset.freq);
        state.freqMHz = f;
        if (freqSlider) freqSlider.value = f;
        updateWaveReadout();
      });
    });
  }

  function updateWaveReadout() {
    const freqLabel = document.getElementById("sim-freq-val");
    const ampLabel = document.getElementById("sim-amp-val");
    const outFreq = document.getElementById("out-wave-freq");
    const outLambda = document.getElementById("out-wave-lambda");
    const outAmp = document.getElementById("out-wave-amp");

    const freqHz = state.freqMHz * 1e6;
    const lambdaMeters = SPEED_OF_LIGHT / freqHz;

    const freqText = state.freqMHz >= 1000
      ? `${(state.freqMHz / 1000).toFixed(2).replace(".", ",")} GHz`
      : `${state.freqMHz} MHz`;

    const lambdaText = lambdaMeters >= 1
      ? `${lambdaMeters.toFixed(2).replace(".", ",")} m`
      : `${(lambdaMeters * 100).toFixed(2).replace(".", ",")} cm`;

    if (freqLabel) freqLabel.textContent = freqText;
    if (ampLabel) ampLabel.textContent = `${state.ampPercent}%`;
    if (outFreq) outFreq.textContent = freqText;
    if (outLambda) outLambda.textContent = lambdaText;
    if (outAmp) outAmp.textContent = `${state.ampPercent}%`;
  }

  function drawWaveCanvas() {
    const canvas = document.getElementById("wave-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const midY = h / 2;

    ctx.clearRect(0, 0, w, h);

    // Latar belakang grid halus
    ctx.strokeStyle = "rgba(196, 231, 229, 0.14)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= w; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Garis tengah sumbu waktu
    ctx.strokeStyle = "rgba(196, 231, 229, 0.45)";
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(0, midY);
    ctx.lineTo(w, midY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Peta frekuensi ke jumlah siklus visual (skala log/proporsional agar enak dilihat)
    const cycles = 1.5 + ((state.freqMHz - 100) / 5900) * 10.5;
    const ampPx = (state.ampPercent / 100) * (h * 0.38);

    // Gelombang sinus utama
    ctx.strokeStyle = "#f59a1e";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    for (let x = 0; x <= w; x++) {
      const t = x / w;
      const y = midY - Math.sin(t * cycles * Math.PI * 2 - waveAnimPhase) * ampPx;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Penanda satu panjang gelombang visual
    const oneLambdaPx = w / cycles;
    if (oneLambdaPx <= w - 40) {
      const startX = 40;
      const endX = startX + oneLambdaPx;
      const markerY = 26;
      ctx.strokeStyle = "#c4e7e5";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(startX, markerY);
      ctx.lineTo(endX, markerY);
      ctx.moveTo(startX, markerY - 6);
      ctx.lineTo(startX, markerY + 6);
      ctx.moveTo(endX, markerY - 6);
      ctx.lineTo(endX, markerY + 6);
      ctx.stroke();

      ctx.fillStyle = "#c4e7e5";
      ctx.font = "bold 13px Nunito, sans-serif";
      ctx.fillText("1 Panjang Gelombang (λ)", startX + 6, markerY - 8);
    }
  }

  /* ------------------------------------------------------------------------
     Simulasi 2: Visualisasi Modulasi (AM, FM, ASK, FSK, PSK)
     ------------------------------------------------------------------------ */
  function bindModControls() {
    const modBtns = document.querySelectorAll(".mod-btn");
    const bitsInput = document.getElementById("sim-mod-bits");
    const carrierSlider = document.getElementById("sim-mod-carrier");

    modBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.modType = btn.dataset.mod;
        modBtns.forEach((b) => b.classList.toggle("active", b === btn));
        updateModDescription();
      });
    });

    if (bitsInput) {
      bitsInput.addEventListener("input", () => {
        // Hanya izinkan karakter 0 dan 1
        const cleaned = bitsInput.value.replace(/[^01]/g, "").slice(0, 12);
        bitsInput.value = cleaned;
        state.modBits = cleaned.length > 0 ? cleaned : "10110010";
      });
    }

    if (carrierSlider) {
      carrierSlider.addEventListener("input", () => {
        state.modCarrierRate = Number(carrierSlider.value);
        const label = document.getElementById("sim-carrier-val");
        if (label) label.textContent = `${state.modCarrierRate}x`;
      });
    }
  }

  function updateModDescription() {
    const descEl = document.getElementById("mod-explanation");
    const bitsGroup = document.getElementById("mod-bits-group");
    const isDigital = ["ASK", "FSK", "PSK"].includes(state.modType);

    if (bitsGroup) {
      bitsGroup.style.display = isDigital ? "block" : "none";
    }

    const texts = {
      AM: "AM (Amplitude Modulation): Amplitudo gelombang pembawa berubah mengikuti gelombang suara/informasi analog, sedangkan frekuensinya tetap.",
      FM: "FM (Frequency Modulation): Frekuensi gelombang pembawa merapat saat sinyal informasi tinggi dan merenggang saat rendah; amplitudonya tetap konstan.",
      ASK: "ASK (Amplitude Shift Keying): Data digital bit '1' dipancarkan dengan amplitudo tinggi, sedangkan bit '0' menggunakan amplitudo sangat rendah.",
      FSK: "FSK (Frequency Shift Keying): Bit '1' menggunakan frekuensi carrier lebih tinggi (rapat), sedangkan bit '0' memakai frekuensi lebih rendah (renggang).",
      PSK: "PSK (Phase Shift Keying): Bit '1' dan bit '0' memiliki amplitudo dan frekuensi sama, tetapi fasanya bergeser 180° setiap kali bit berubah."
    };

    if (descEl) descEl.textContent = texts[state.modType] || "";
  }

  function drawModulationCanvas() {
    const canvas = document.getElementById("mod-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // 3 baris: Sinyal Informasi, Carrier, Sinyal Termodulasi
    const rowY = [58, 152, 254];
    const rowLabels = [
      ["AM", "FM"].includes(state.modType) ? "1. Sinyal Informasi (Analog)" : `1. Data Digital (${state.modBits})`,
      "2. Gelombang Pembawa (Carrier)",
      `3. Hasil Modulasi ${state.modType}`
    ];

    ctx.font = "bold 13px Nunito, sans-serif";
    rowY.forEach((cy, idx) => {
      ctx.strokeStyle = "rgba(196, 231, 229, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, cy);
      ctx.lineTo(w, cy);
      ctx.stroke();

      ctx.fillStyle = "#c4e7e5";
      ctx.fillText(rowLabels[idx], 12, cy - 34);
    });

    const bits = state.modBits;
    const bitLen = bits.length;
    const carrierCycles = state.modCarrierRate * 6;
    const isAnalog = ["AM", "FM"].includes(state.modType);

    // 1. Gambar Sinyal Informasi
    ctx.strokeStyle = "#c4e7e5";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    if (isAnalog) {
      for (let x = 0; x <= w; x++) {
        const t = x / w;
        const y = rowY[0] - Math.sin(t * 2 * Math.PI * 2 - modAnimPhase * 0.5) * 24;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    } else {
      for (let x = 0; x <= w; x++) {
        const bitIdx = Math.min(bitLen - 1, Math.floor((x / w) * bitLen));
        const val = bits[bitIdx] === "1" ? -22 : 22;
        const y = rowY[0] + val;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    // 2. Gambar Carrier
    ctx.strokeStyle = "#f59a1e";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 0; x <= w; x++) {
      const t = x / w;
      const y = rowY[1] - Math.sin(t * carrierCycles * Math.PI * 2 - modAnimPhase) * 22;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // 3. Gambar Hasil Modulasi
    ctx.strokeStyle = "#f36b2e";
    ctx.lineWidth = 3;
    ctx.beginPath();
    let fmPhaseAccum = 0;
    for (let x = 0; x <= w; x++) {
      const t = x / w;
      let y = rowY[2];

      if (state.modType === "AM") {
        const msg = Math.sin(t * 2 * Math.PI * 2 - modAnimPhase * 0.5);
        const env = 0.55 + 0.45 * msg;
        y -= env * Math.sin(t * carrierCycles * Math.PI * 2 - modAnimPhase) * 34;
      } else if (state.modType === "FM") {
        const msg = Math.sin(t * 2 * Math.PI * 2 - modAnimPhase * 0.5);
        fmPhaseAccum += (carrierCycles * 0.012) * (1 + 0.65 * msg);
        y -= Math.sin(fmPhaseAccum - modAnimPhase) * 28;
      } else {
        const bitIdx = Math.min(bitLen - 1, Math.floor(t * bitLen));
        const bit = bits[bitIdx];
        if (state.modType === "ASK") {
          const amp = bit === "1" ? 30 : 6;
          y -= Math.sin(t * carrierCycles * Math.PI * 2 - modAnimPhase) * amp;
        } else if (state.modType === "FSK") {
          const freqMult = bit === "1" ? 1.55 : 0.65;
          fmPhaseAccum += (carrierCycles * 0.012) * freqMult;
          y -= Math.sin(fmPhaseAccum - modAnimPhase) * 28;
        } else if (state.modType === "PSK") {
          const phaseShift = bit === "1" ? 0 : Math.PI;
          y -= Math.sin(t * carrierCycles * Math.PI * 2 - modAnimPhase + phaseShift) * 28;
        }
      }

      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  /* ------------------------------------------------------------------------
     Simulasi 3: Kalkulator Free Space Path Loss (FSPL)
     Rumus: FSPL (dB) = 20 log10(d dalam km) + 20 log10(f dalam MHz) + 32,44
     ------------------------------------------------------------------------ */
  function bindFsplControls() {
    const distInput = document.getElementById("fspl-dist");
    const freqInput = document.getElementById("fspl-freq");
    const presetBtns = document.querySelectorAll(".fspl-preset-btn");

    if (distInput) {
      distInput.addEventListener("input", () => {
        const val = parseFloat(distInput.value);
        state.fsplDistKm = isNaN(val) || val <= 0 ? 0.001 : val;
        calculateFspl();
      });
    }

    if (freqInput) {
      freqInput.addEventListener("input", () => {
        const val = parseFloat(freqInput.value);
        state.fsplFreqMHz = isNaN(val) || val <= 0 ? 1 : val;
        calculateFspl();
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.fsplDistKm = Number(btn.dataset.dist);
        state.fsplFreqMHz = Number(btn.dataset.freq);
        if (distInput) distInput.value = state.fsplDistKm;
        if (freqInput) freqInput.value = state.fsplFreqMHz;
        calculateFspl();
      });
    });
  }

  function computeFspl(dKm, fMHz) {
    return 20 * Math.log10(dKm) + 20 * Math.log10(fMHz) + 32.44;
  }

  function calculateFspl() {
    const fspl = computeFspl(state.fsplDistKm, state.fsplFreqMHz);
    const outFspl = document.getElementById("out-fspl-db");
    const outMeters = document.getElementById("out-fspl-meters");
    const outStatus = document.getElementById("out-fspl-status");
    const formulaDetail = document.getElementById("fspl-formula-detail");

    if (outFspl) outFspl.textContent = `${fspl.toFixed(2).replace(".", ",")} dB`;
    if (outMeters) {
      const meters = state.fsplDistKm * 1000;
      outMeters.textContent = meters >= 1000
        ? `${state.fsplDistKm.toFixed(2).replace(".", ",")} km`
        : `${meters.toFixed(0)} m`;
    }

    let statusText = "Redaman Ringan";
    if (fspl > 110) statusText = "Redaman Sangat Tinggi (Butuh Antena Gain Tinggi)";
    else if (fspl > 85) statusText = "Redaman Sedang–Tinggi";
    else if (fspl > 65) statusText = "Redaman Sedang (Khas Wi-Fi Ruangan)";

    if (outStatus) outStatus.textContent = statusText;
    if (formulaDetail) {
      const t1 = (20 * Math.log10(state.fsplDistKm)).toFixed(2);
      const t2 = (20 * Math.log10(state.fsplFreqMHz)).toFixed(2);
      formulaDetail.textContent = `FSPL = 20·log10(${state.fsplDistKm}) [${t1}] + 20·log10(${state.fsplFreqMHz}) [${t2}] + 32,44 = ${fspl.toFixed(2)} dB`;
    }
  }

  function startAnimationLoop() {
    if (animFrameId) cancelAnimationFrame(animFrameId);
    function tick() {
      waveAnimPhase += 0.06;
      modAnimPhase += 0.05;
      if (state.activeTab === "gelombang") drawWaveCanvas();
      if (state.activeTab === "modulasi") drawModulationCanvas();
      animFrameId = requestAnimationFrame(tick);
    }
    tick();
  }

  window.SimulasiApp = { init: initSimulasi };
})();
