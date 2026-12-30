/**
 * Interaksi utama "Belajar Tubuh & Diriku".
 * 100% offline-ready: mendukung file MP3 lokal opsional, fallback Web Speech API (id-ID / en-US),
 * dan bunyi ceria sintetis Web Audio API tanpa dependency luar.
 */
(function () {
  "use strict";

  const DATA = window.BELAJAR_TEMA_DATA;
  const ART = window.BelajarSvgArt;
  const L = window.BelajarTubuhLogic;

  if (!DATA || !ART || !L) return;

  const state = {
    themeId: DATA.themes[0].id,
    mode: "kenali", // "kenali" | "tebak"
    langMode: "both", // "id" | "en" | "both"
    soundOn: true,
    activeItemId: null,
    foundIds: [],
    stars: 0,
    question: null,
    lastQuestionItemId: null,
    feedback: null, // { correct, messageId, messageEn }
  };

  let audioCtx = null;
  let activeAudio = null;

  function ensureAudioContext() {
    if (!state.soundOn) return null;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return audioCtx;
    } catch (_) {
      return null;
    }
  }

  function playTone(freq, startOffset, duration, type, gainPeak) {
    const ctx = ensureAudioContext();
    if (!ctx) return;
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
      gain.gain.exponentialRampToValueAtTime(gainPeak || 0.12, ctx.currentTime + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + startOffset);
      osc.stop(ctx.currentTime + startOffset + duration + 0.02);
    } catch (_) {
      // Abaikan jika browser memblokir audio otomatis
    }
  }

  function playTapPop() {
    playTone(520, 0, 0.09, "sine", 0.08);
  }

  function playHappyChime() {
    playTone(523.25, 0, 0.14, "triangle", 0.12);
    playTone(659.25, 0.1, 0.16, "triangle", 0.12);
    playTone(783.99, 0.2, 0.24, "triangle", 0.14);
  }

  function playGentleNudge() {
    playTone(320, 0, 0.14, "sine", 0.09);
    playTone(270, 0.12, 0.18, "sine", 0.07);
  }

  function stopSpeech() {
    if (activeAudio) {
      try {
        activeAudio.pause();
        activeAudio.currentTime = 0;
      } catch (_) {}
      activeAudio = null;
    }
    if (typeof window.speechSynthesis !== "undefined") {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  function speakQueue(parts, index) {
    if (!state.soundOn || !Array.isArray(parts) || index >= parts.length) return;
    const part = parts[index];
    if (!part) return;

    const next = () => speakQueue(parts, index + 1);

    if (part.audio) {
      try {
        const audio = new Audio(part.audio);
        activeAudio = audio;
        audio.onended = next;
        audio.onerror = () => speakWithTts(part, next);
        audio.play().catch(() => speakWithTts(part, next));
        return;
      } catch (_) {
        speakWithTts(part, next);
        return;
      }
    }
    speakWithTts(part, next);
  }

  function speakWithTts(part, onDone) {
    if (typeof window.speechSynthesis === "undefined" || typeof SpeechSynthesisUtterance === "undefined") {
      return;
    }
    try {
      const utter = new SpeechSynthesisUtterance(part.text);
      utter.lang = part.lang || "id-ID";
      utter.rate = 0.9;
      utter.pitch = 1.05;
      utter.onend = onDone;
      utter.onerror = onDone;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Aman di browser tanpa TTS
    }
  }

  function speakItem(item) {
    if (!item || !state.soundOn) return;
    stopSpeech();
    const formatted = L.formatBilingual(item, state.langMode);
    speakQueue(formatted.speakParts, 0);
  }

  function speakQuizPrompt(question) {
    if (!question || !state.soundOn) return;
    stopSpeech();
    const parts = [];
    if (state.langMode === "id" || state.langMode === "both") {
      parts.push({ lang: "id-ID", audio: "", text: question.promptId });
    }
    if (state.langMode === "en" || state.langMode === "both") {
      parts.push({ lang: "en-US", audio: "", text: question.promptEn });
    }
    speakQueue(parts, 0);
  }

  function getActiveTheme() {
    return L.getThemeById(DATA.themes, state.themeId);
  }

  function renderStaticIcons() {
    document.querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = ART.renderUiIcon(el.dataset.icon);
    });
  }

  function renderTabs() {
    const nav = document.getElementById("theme-tabs");
    if (!nav) return;
    nav.innerHTML = DATA.themes
      .map((theme) => {
        const active = theme.id === state.themeId;
        return `
          <button
            type="button"
            role="tab"
            class="ribbon-tab${active ? " is-active" : ""}"
            aria-selected="${active ? "true" : "false"}"
            data-theme-id="${L.escapeHtml(theme.id)}"
          >${L.escapeHtml(theme.tabLabel || theme.judulId)}</button>
        `;
      })
      .join("");

    nav.querySelectorAll("[data-theme-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTapPop();
        switchTheme(btn.dataset.themeId);
      });
    });
  }

  function renderStars() {
    const row = document.getElementById("stars-row");
    const count = document.getElementById("stars-count");
    const st = L.computeStarState(state.stars, 0, 10);
    if (row) {
      let html = "";
      for (let i = 0; i < st.maxStars; i++) {
        const filled = i < st.filled;
        html += `<span class="star-slot${filled ? " is-filled" : ""}" aria-hidden="true">${ART.renderUiIcon(filled ? "star" : "star-empty")}</span>`;
      }
      row.innerHTML = html;
    }
    if (count) {
      count.textContent =
        state.langMode === "en"
          ? `${st.stars} star${st.stars === 1 ? "" : "s"}`
          : `${st.stars} bintang`;
    }
  }

  function renderHeaderAndLinks() {
    const theme = getActiveTheme();
    const titleEl = document.getElementById("theme-title");
    const subEl = document.getElementById("theme-title-sub");
    const noteEl = document.getElementById("teacher-note-text");
    const safetyEl = document.getElementById("safety-banner");
    const sId = document.getElementById("safety-text-id");
    const sEn = document.getElementById("safety-text-en");

    if (titleEl && theme) {
      titleEl.textContent = state.langMode === "en" ? theme.judulEn : theme.judulId;
    }
    if (subEl && theme) {
      subEl.hidden = state.langMode !== "both";
      subEl.textContent = theme.judulEn;
    }
    if (noteEl && theme) {
      noteEl.textContent =
        state.langMode === "en" ? theme.instruksiGuruEn : theme.instruksiGuruId;
    }
    if (safetyEl && sId && sEn) {
      const show = !!(theme && theme.showSafetyStrip);
      safetyEl.hidden = !show;
      if (show) {
        sId.textContent =
          state.langMode === "en" ? DATA.safetyMessage.en : DATA.safetyMessage.id;
        sEn.hidden = state.langMode !== "both";
        sEn.textContent = DATA.safetyMessage.en;
      }
    }

    const printHref = `cetak-a4.html?tema=${encodeURIComponent(state.themeId)}`;
    ["link-submenu-print", "link-bottom-print"].forEach((id) => {
      const a = document.getElementById(id);
      if (a) a.href = printHref;
    });

    document.getElementById("btn-mode-kenali")?.classList.toggle("is-active", state.mode === "kenali");
    document.getElementById("btn-mode-tebak")?.classList.toggle("is-active", state.mode === "tebak");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === state.langMode);
    });
  }

  function renderQuizBar() {
    const bar = document.getElementById("quiz-prompt-bar");
    const kicker = document.getElementById("quiz-kicker");
    const pText = document.getElementById("quiz-prompt-text");
    const pSub = document.getElementById("quiz-prompt-sub");
    if (!bar) return;

    const show = state.mode === "tebak" && !!state.question;
    bar.hidden = !show;
    if (!show) return;

    if (kicker) kicker.textContent = state.langMode === "en" ? "Let's Guess" : "Ayo Tebak";
    if (pText) {
      pText.textContent =
        state.langMode === "en" ? state.question.promptEn : state.question.promptId;
    }
    if (pSub) {
      pSub.hidden = state.langMode !== "both";
      pSub.textContent = state.question.promptEn;
    }
  }

  function renderChalkInfo() {
    const theme = getActiveTheme();
    const primary = document.getElementById("info-primary");
    const secondary = document.getElementById("info-secondary");
    const fungsi = document.getElementById("info-fungsi");
    const fungsiEn = document.getElementById("info-fungsi-en");
    const fb = document.getElementById("feedback-pill");
    const speakBtn = document.getElementById("btn-speak-card");

    if (fb) {
      if (state.feedback) {
        fb.hidden = false;
        fb.classList.toggle("is-try", !state.feedback.correct);
        fb.textContent =
          state.langMode === "en" ? state.feedback.messageEn : state.feedback.messageId;
      } else {
        fb.hidden = true;
      }
    }

    const activeItem =
      theme && state.activeItemId
        ? theme.items.find((it) => it.id === state.activeItemId)
        : null;

    if (!activeItem) {
      if (primary) primary.textContent = state.langMode === "en" ? "Tap a Picture" : "Ketuk Gambar";
      if (secondary) secondary.textContent = "";
      if (fungsi) {
        fungsi.textContent =
          state.mode === "tebak"
            ? state.langMode === "en"
              ? "Listen to the clue and choose the matching picture."
              : "Dengarkan pertanyaannya lalu ketuk gambar yang cocok."
            : state.langMode === "en"
            ? "Choose a body part or card to hear its name and meaning."
            : "Ketuk bagian tubuh atau kartu di samping untuk mendengar penjelasannya.";
      }
      if (fungsiEn) fungsiEn.hidden = true;
      if (speakBtn) speakBtn.disabled = state.mode !== "tebak";
      return;
    }

    const fmt = L.formatBilingual(activeItem, state.langMode);
    if (primary) primary.textContent = fmt.primary;
    if (secondary) {
      secondary.textContent = fmt.secondary;
      secondary.hidden = !fmt.secondary;
    }
    if (fungsi) fungsi.textContent = fmt.fungsiPrimary;
    if (fungsiEn) {
      fungsiEn.textContent = fmt.fungsiSecondary;
      fungsiEn.hidden = !fmt.fungsiSecondary;
    }
    if (speakBtn) speakBtn.disabled = false;
  }

  function renderStage() {
    const host = document.getElementById("stage-host");
    const theme = getActiveTheme();
    if (!host || !theme) return;

    if (theme.tipe === "hotspot") {
      const isQuiz = state.mode === "tebak" && !!state.question;
      const svgHtml = ART.renderBodyHotspotSvg({
        activeId: state.activeItemId || "",
        foundIds: state.foundIds,
      });
      const pillsHtml = isQuiz
        ? ""
        : theme.items
            .map((item) => {
              const fmt = L.formatBilingual(item, state.langMode);
              const isActive = item.id === state.activeItemId;
              return `
                <button type="button" class="part-pill${isActive ? " is-active" : ""}" data-select-id="${L.escapeHtml(item.id)}">
                  <span>${L.escapeHtml(fmt.primary)}</span>
                  ${fmt.secondary ? `<span class="part-pill-sub">${L.escapeHtml(fmt.secondary)}</span>` : ""}
                </button>
              `;
            })
            .join("");

      host.innerHTML = `
        <div class="hotspot-layout${isQuiz ? " is-quiz" : ""}">
          <div class="body-stage-box">${svgHtml}</div>
          ${isQuiz ? "" : `<div class="parts-pill-grid" role="group" aria-label="Daftar bagian tubuh">${pillsHtml}</div>`}
        </div>
      `;

      host.querySelectorAll(".hotspot-part").forEach((part) => {
        const select = () => handleItemChoice(part.dataset.partId);
        part.addEventListener("click", select);
        part.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            select();
          }
        });
      });
      host.querySelectorAll("[data-select-id]").forEach((btn) => {
        btn.addEventListener("click", () => handleItemChoice(btn.dataset.selectId));
      });
      return;
    }

    // Tipe "kartu"
    const isQuiz = state.mode === "tebak" && state.question;
    const list = isQuiz ? state.question.choices : theme.items;
    const gridClass =
      list.length === 4
        ? "card-grid is-cols-2"
        : list.length === 8
        ? "card-grid is-cols-4"
        : "card-grid";
    const hideQuizLabels = isQuiz && !!theme.hideQuizLabels;
    const safeMapHtml =
      theme.showSafeBodyMap && !isQuiz ? renderSafeTouchMapHtml(state.langMode) : "";

    host.innerHTML = `
      ${safeMapHtml}
      <div class="${gridClass}" role="group" aria-label="${L.escapeHtml(theme.judulId)}">
        ${list
          .map((item, idx) => {
            const fmt = L.formatBilingual(item, state.langMode);
            const active = item.id === state.activeItemId;
            const correctMark = isQuiz && state.feedback && state.feedback.correct && item.id === state.question.target.id;
            const showLabel = !hideQuizLabels || correctMark;
            const ariaLabel = showLabel
              ? `${fmt.primary}${fmt.secondary ? " / " + fmt.secondary : ""}`
              : state.langMode === "en"
              ? `Picture choice ${idx + 1}`
              : `Pilihan gambar ${idx + 1}`;
            return `
              <button
                type="button"
                class="learn-card${isQuiz ? " is-quiz-choice" : ""}${!showLabel ? " is-picture-only" : ""}${active ? " is-active" : ""}${correctMark ? " is-correct" : ""}"
                data-select-id="${L.escapeHtml(item.id)}"
                aria-label="${L.escapeHtml(ariaLabel)}"
              >
                ${ART.renderCardIllustration(item.id)}
                ${showLabel ? `<span class="card-label-primary">${L.escapeHtml(fmt.primary)}</span>` : ""}
                ${showLabel && fmt.secondary ? `<span class="card-label-secondary">${L.escapeHtml(fmt.secondary)}</span>` : ""}
              </button>
            `;
          })
          .join("")}
      </div>
    `;

    host.querySelectorAll("[data-select-id]").forEach((btn) => {
      btn.addEventListener("click", () => handleItemChoice(btn.dataset.selectId));
    });
  }

  function renderSafeTouchMapHtml(langMode) {
    const isEn = langMode === "en";
    const isBoth = langMode === "both";
    const frontTitle = isEn ? "Front" : isBoth ? "Tampak Depan · Front" : "Tampak Depan";
    const backTitle = isEn ? "Back" : isBoth ? "Tampak Belakang · Back" : "Tampak Belakang";
    const safeHead = isEn
      ? "Safe With Permission"
      : isBoth
      ? "Boleh dengan Izin · Safe"
      : "Boleh dengan Izin";
    const safeParts = isEn
      ? "Head, shoulders, hands, knees, and feet (e.g. polite handshake or gentle pat)."
      : isBoth
      ? "Kepala, bahu, tangan, lutut, kaki (Head, shoulders, hands, knees, feet)."
      : "Kepala, bahu, tangan, lutut, dan kaki (mis. salaman sopan atau tepukan lembut).";
    const privHead = isEn
      ? "Private Areas — Do Not Touch"
      : isBoth
      ? "Area Pribadi · Do Not Touch"
      : "Area Pribadi — Tidak Boleh";
    const privList = isEn
      ? [
          "1. Mouth",
          "2. Chest",
          "3. Private area (covered by underwear)",
          "4. Bottom (covered by underwear)",
        ]
      : isBoth
      ? [
          "1. Mulut (Mouth)",
          "2. Dada (Chest)",
          "3. Area kemaluan / celana dalam (Private area)",
          "4. Pantat (Bottom)",
        ]
      : [
          "1. Mulut",
          "2. Dada",
          "3. Area kemaluan (tertutup celana dalam)",
          "4. Pantat (tertutup celana dalam)",
        ];
    const privNote = isEn
      ? "Only you, or a parent / doctor with a parent beside you, may help clean or check these areas."
      : "Kecuali dibantu orang tua atau dokter yang ditemani orang tua.";

    return `
      <section class="safe-map-panel" aria-label="${isEn ? "Safe and private body parts guide" : "Panduan bagian tubuh aman dan area pribadi"}">
        <div class="safe-figures-grid">
          <figure class="safe-figure">
            ${ART.renderSafeTouchBodySvg({ side: "front" })}
            <figcaption>${L.escapeHtml(frontTitle)}</figcaption>
          </figure>
          <figure class="safe-figure">
            ${ART.renderSafeTouchBodySvg({ side: "back" })}
            <figcaption>${L.escapeHtml(backTitle)}</figcaption>
          </figure>
        </div>
        <div class="safe-legend-stack">
          <div class="safe-legend-box is-safe">
            <p class="safe-legend-title"><span class="legend-badge is-safe" aria-hidden="true">${ART.renderUiIcon("check")}</span><span>${L.escapeHtml(safeHead)}</span></p>
            <p class="safe-legend-body">${L.escapeHtml(safeParts)}</p>
          </div>
          <div class="safe-legend-box is-private">
            <p class="safe-legend-title"><span class="legend-badge is-private" aria-hidden="true">×</span><span>${L.escapeHtml(privHead)}</span></p>
            <ul class="safe-private-list">
              ${privList.map((txt) => `<li>${L.escapeHtml(txt)}</li>`).join("")}
            </ul>
            <p class="safe-legend-note">${L.escapeHtml(privNote)}</p>
          </div>
        </div>
      </section>
    `;
  }

  function renderAll() {
    renderTabs();
    renderHeaderAndLinks();
    renderQuizBar();
    renderStage();
    renderStars();
    renderChalkInfo();
  }

  function handleItemChoice(itemId) {
    const theme = getActiveTheme();
    if (!theme) return;
    const item = theme.items.find((x) => x.id === itemId);
    if (!item) return;

    if (state.mode === "tebak" && state.question) {
      const result = L.evaluateAnswer(state.question, itemId);
      state.feedback = result;
      state.activeItemId = itemId;
      if (result.correct) {
        playHappyChime();
        const starRes = L.computeStarState(state.stars, result.starsDelta, 10);
        state.stars = starRes.stars;
        if (state.foundIds.indexOf(itemId) === -1) state.foundIds.push(itemId);
        state.lastQuestionItemId = state.question.target.id;
        renderAll();
        speakQueue(
          [
            {
              lang: state.langMode === "en" ? "en-US" : "id-ID",
              audio: "",
              text: state.langMode === "en" ? result.messageEn : result.messageId,
            },
          ],
          0
        );
        window.setTimeout(() => {
          if (state.mode === "tebak" && state.themeId === theme.id) {
            startQuizQuestion(false);
          }
        }, 1600);
      } else {
        playGentleNudge();
        renderAll();
        speakQueue(
          [
            {
              lang: state.langMode === "en" ? "en-US" : "id-ID",
              audio: "",
              text: state.langMode === "en" ? result.messageEn : result.messageId,
            },
          ],
          0
        );
      }
      return;
    }

    playTapPop();
    state.feedback = null;
    state.activeItemId = itemId;
    renderAll();
    speakItem(item);
  }

  function startQuizQuestion(shouldSpeak) {
    const theme = getActiveTheme();
    if (!theme) return;
    state.question = L.createQuizQuestion(theme, state.lastQuestionItemId);
    state.activeItemId = null;
    state.feedback = null;
    renderAll();
    if (shouldSpeak !== false) speakQuizPrompt(state.question);
  }

  function switchTheme(themeId) {
    state.themeId = themeId;
    state.activeItemId = null;
    state.foundIds = [];
    state.feedback = null;
    stopSpeech();
    if (state.mode === "tebak") {
      startQuizQuestion(true);
    } else {
      state.question = null;
      renderAll();
    }
  }

  function switchMode(mode) {
    state.mode = mode === "tebak" ? "tebak" : "kenali";
    state.feedback = null;
    state.activeItemId = null;
    stopSpeech();
    if (state.mode === "tebak") {
      startQuizQuestion(true);
    } else {
      state.question = null;
      renderAll();
    }
  }

  function bindControls() {
    document.getElementById("btn-mode-kenali")?.addEventListener("click", () => {
      playTapPop();
      switchMode("kenali");
    });
    document.getElementById("btn-mode-tebak")?.addEventListener("click", () => {
      playTapPop();
      switchMode("tebak");
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        playTapPop();
        state.langMode = btn.dataset.lang;
        renderAll();
      });
    });

    document.getElementById("btn-reset-stars")?.addEventListener("click", () => {
      playTapPop();
      state.stars = 0;
      state.foundIds = [];
      state.feedback = null;
      renderAll();
    });

    document.getElementById("btn-quiz-replay")?.addEventListener("click", () => {
      if (state.question) speakQuizPrompt(state.question);
    });

    document.getElementById("btn-speak-card")?.addEventListener("click", () => {
      if (state.mode === "tebak" && state.question) {
        speakQuizPrompt(state.question);
        return;
      }
      const theme = getActiveTheme();
      const item = theme && theme.items.find((x) => x.id === state.activeItemId);
      if (item) speakItem(item);
    });

    const soundBtn = document.getElementById("btn-sound-toggle");
    const soundIcon = document.getElementById("sound-icon-slot");
    const soundLbl = document.getElementById("sound-btn-label");
    soundBtn?.addEventListener("click", () => {
      state.soundOn = !state.soundOn;
      if (!state.soundOn) stopSpeech();
      soundBtn.setAttribute("aria-pressed", state.soundOn ? "true" : "false");
      soundBtn.classList.toggle("is-muted", !state.soundOn);
      if (soundIcon) soundIcon.innerHTML = ART.renderUiIcon(state.soundOn ? "volume" : "volume-off");
      if (soundLbl) soundLbl.textContent = state.soundOn ? "SUARA" : "BISU";
    });

    const fsBtn = document.getElementById("btn-fullscreen");
    const fsIcon = document.getElementById("fs-icon-slot");
    const fsLbl = document.getElementById("fs-btn-label");
    fsBtn?.addEventListener("click", () => {
      try {
        if (!document.fullscreenElement) {
          document.documentElement.requestFullscreen?.();
        } else {
          document.exitFullscreen?.();
        }
      } catch (_) {}
    });
    document.addEventListener("fullscreenchange", () => {
      const isFs = !!document.fullscreenElement;
      if (fsIcon) fsIcon.innerHTML = ART.renderUiIcon(isFs ? "exit-fullscreen" : "fullscreen");
      if (fsLbl) fsLbl.textContent = isFs ? "KELUAR" : "LAYAR PENUH";
    });

    document.getElementById("btn-shuffle")?.addEventListener("click", () => {
      playTapPop();
      if (state.mode === "tebak") {
        startQuizQuestion(true);
        return;
      }
      const theme = getActiveTheme();
      if (!theme) return;
      const pool = theme.items.filter((x) => x.id !== state.activeItemId);
      const picked = pool[Math.floor(Math.random() * pool.length)] || theme.items[0];
      handleItemChoice(picked.id);
    });
  }

  function init() {
    const check = L.validateThemes(DATA.themes);
    if (!check.valid) {
      console.error("Validasi data/tema.js gagal:", check.errors);
    }
    renderStaticIcons();
    bindControls();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
