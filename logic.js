/**
 * Logika murni aplikasi "Belajar Tubuh & Diriku" (tanpa akses DOM).
 * Diuji oleh tests/logic.test.js dan dipakai oleh app.js serta cetak-a4.html.
 */
(function (root) {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function validateThemes(themes) {
    const errors = [];
    if (!Array.isArray(themes) || themes.length === 0) {
      return { valid: false, errors: ["Daftar tema harus berupa array tidak kosong."] };
    }
    const seenThemeIds = new Set();
    themes.forEach((theme, ti) => {
      if (!theme || typeof theme !== "object") {
        errors.push(`Tema indeks ${ti} bukan objek valid.`);
        return;
      }
      if (!theme.id || seenThemeIds.has(theme.id)) {
        errors.push(`ID tema kosong atau duplikat pada indeks ${ti}.`);
      } else {
        seenThemeIds.add(theme.id);
      }
      if (theme.tipe !== "hotspot" && theme.tipe !== "kartu") {
        errors.push(`Tipe tema "${theme.id}" harus "hotspot" atau "kartu".`);
      }
      if (!Array.isArray(theme.items) || theme.items.length < 2) {
        errors.push(`Tema "${theme.id}" minimal memiliki 2 item.`);
        return;
      }
      const seenItemIds = new Set();
      theme.items.forEach((item, ii) => {
        if (!item || !item.id || seenItemIds.has(item.id)) {
          errors.push(`Item ID kosong/duplikat pada tema "${theme.id}" indeks ${ii}.`);
        } else {
          seenItemIds.add(item.id);
        }
        if (!item.labelId || !item.labelEn) {
          errors.push(`Item "${item.id}" di tema "${theme.id}" wajib punya labelId dan labelEn.`);
        }
        if (!item.fungsiId || !item.fungsiEn) {
          errors.push(`Item "${item.id}" di tema "${theme.id}" wajib punya fungsiId dan fungsiEn.`);
        }
      });
    });
    return { valid: errors.length === 0, errors };
  }

  function getThemeById(themes, id) {
    if (!Array.isArray(themes) || themes.length === 0) return null;
    return themes.find((t) => t.id === id) || themes[0];
  }

  function formatBilingual(item, langMode) {
    if (!item) {
      return {
        primary: "",
        secondary: "",
        fungsiPrimary: "",
        fungsiSecondary: "",
        speakParts: [],
      };
    }
    const mode = langMode === "en" || langMode === "both" ? langMode : "id";
    if (mode === "en") {
      return {
        primary: item.labelEn,
        secondary: "",
        fungsiPrimary: item.fungsiEn,
        fungsiSecondary: "",
        speakParts: [
          { lang: "en-US", audio: item.audioEn || "", text: `${item.labelEn}. ${item.fungsiEn}` },
        ],
      };
    }
    if (mode === "both") {
      return {
        primary: item.labelId,
        secondary: item.labelEn,
        fungsiPrimary: item.fungsiId,
        fungsiSecondary: item.fungsiEn,
        speakParts: [
          { lang: "id-ID", audio: item.audioId || "", text: `${item.labelId}. ${item.fungsiId}` },
          { lang: "en-US", audio: item.audioEn || "", text: `${item.labelEn}.` },
        ],
      };
    }
    return {
      primary: item.labelId,
      secondary: "",
      fungsiPrimary: item.fungsiId,
      fungsiSecondary: "",
      speakParts: [
        { lang: "id-ID", audio: item.audioId || "", text: `${item.labelId}. ${item.fungsiId}` },
      ],
    };
  }

  function pickIndex(len, rng) {
    const fn = typeof rng === "function" ? rng : Math.random;
    const raw = Math.floor(fn() * len);
    return Math.max(0, Math.min(len - 1, raw));
  }

  function shuffleArray(list, rng) {
    const arr = list.slice();
    const fn = typeof rng === "function" ? rng : Math.random;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(fn() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function createQuizQuestion(theme, previousItemId, rng) {
    if (!theme || !Array.isArray(theme.items) || theme.items.length === 0) return null;
    let pool = theme.items;
    if (previousItemId && theme.items.length > 1) {
      const filtered = theme.items.filter((x) => x.id !== previousItemId);
      if (filtered.length > 0) pool = filtered;
    }
    const target = pool[pickIndex(pool.length, rng)];

    let choices = [];
    if (theme.tipe === "kartu") {
      const distractors = shuffleArray(
        theme.items.filter((x) => x.id !== target.id),
        rng
      ).slice(0, Math.min(2, theme.items.length - 1));
      choices = shuffleArray([target].concat(distractors), rng);
    }

    const promptId =
      target.tanyaId || `${theme.tebakPrefixId || "Coba pilih"} ${target.labelId}!`;
    const promptEn =
      target.tanyaEn || `${theme.tebakPrefixEn || "Tap the"} ${target.labelEn}!`;

    return {
      themeId: theme.id,
      tipe: theme.tipe,
      target,
      choices,
      promptId,
      promptEn,
    };
  }

  function evaluateAnswer(question, selectedId) {
    if (!question || !question.target) {
      return {
        correct: false,
        starsDelta: 0,
        messageId: "Pilih salah satu gambar dulu ya.",
        messageEn: "Pick one picture first.",
      };
    }
    const correct = selectedId === question.target.id;
    if (correct) {
      return {
        correct: true,
        starsDelta: 1,
        messageId: `Hebat! Itu ${question.target.labelId}.`,
        messageEn: `Great job! That is ${question.target.labelEn}.`,
      };
    }
    return {
      correct: false,
      starsDelta: 0,
      messageId: `Belum tepat, coba cari ${question.target.labelId} ya.`,
      messageEn: `Almost! Try finding ${question.target.labelEn}.`,
    };
  }

  function computeStarState(currentStars, delta, maxStars) {
    const cap = typeof maxStars === "number" && maxStars > 0 ? maxStars : 10;
    const base = Number.isFinite(currentStars) ? currentStars : 0;
    const step = Number.isFinite(delta) ? Math.max(0, delta) : 0;
    const next = Math.max(0, base + step);
    return {
      stars: next,
      filled: Math.min(cap, next),
      maxStars: cap,
      fullRound: next > 0 && next % cap === 0,
    };
  }

  function chunkArray(items, size) {
    const n = Math.max(1, Number(size) || 1);
    const out = [];
    const src = Array.isArray(items) ? items : [];
    for (let i = 0; i < src.length; i += n) {
      out.push(src.slice(i, i + n));
    }
    return out;
  }

  const api = {
    escapeHtml,
    validateThemes,
    getThemeById,
    formatBilingual,
    createQuizQuestion,
    evaluateAnswer,
    computeStarState,
    chunkArray,
  };

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.BelajarTubuhLogic = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
