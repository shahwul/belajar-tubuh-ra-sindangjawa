/**
 * Aset ilustrasi vektor SVG lokal (100% offline, tanpa emoji, tanpa ketergantungan luar).
 * - Karakter anak RA sopan berpakaian tertutup/lengkap dengan 10 area ketuk presisi.
 * - Ilustrasi kartu 2D untuk 10 bagian tubuh, 5 panca indra, 4 sentuhan aman, dan 6 emosi dasar.
 * - Mendukung mode garis hitam-putih (`outlineOnly` / `bw`) untuk lembar mewarnai & menjodohkan A4.
 */
(function (root) {
  "use strict";

  function renderUiIcon(name) {
    const icons = {
      volume:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>',
      "volume-off":
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
      fullscreen:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>',
      "exit-fullscreen":
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/></svg>',
      shuffle:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
      printer:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>',
      star:
        '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5"/></svg>',
      "star-empty":
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2.5 15.09 8.76 22 9.77 17 14.64 18.18 21.52 12 18.27 5.82 21.52 7 14.64 2 9.77 8.91 8.76 12 2.5"/></svg>',
      check:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
      reset:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><polyline points="3 3 3 8 8 8"/></svg>',
      shield:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      book:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      "arrow-left":
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    };
    return icons[name] || "";
  }

  function renderBodyHotspotSvg(opts) {
    const o = opts || {};
    const bw = !!o.outlineOnly;
    const activeId = o.activeId || "";
    const foundIds = Array.isArray(o.foundIds) ? o.foundIds : [];
    const ink = "#1B2733";
    const skin = bw ? "#FFFFFF" : "#F3C69F";
    const skinShade = bw ? "#FFFFFF" : "#E5B187";
    const hair = bw ? "#FFFFFF" : "#3B281E";
    const tunic = bw ? "#FFFFFF" : "#2D8A5B";
    const tunicAccent = bw ? "#FFFFFF" : "#F5A623";
    const pants = bw ? "#FFFFFF" : "#235789";
    const shoe = bw ? "#FFFFFF" : "#6B4226";
    const cheek = bw ? "none" : "#F2A59E";
    const sw = bw ? "3" : "3.2";

    const partClass = (id) => {
      const cls = ["hotspot-part"];
      if (id === activeId) cls.push("is-active");
      if (foundIds.indexOf(id) !== -1) cls.push("is-found");
      return cls.join(" ");
    };

    const labels = bw
      ? `
      <g class="coloring-guides" stroke="#1B2733" stroke-width="1.6" stroke-dasharray="4 3" fill="none">
        <line x1="180" y1="42" x2="72" y2="42"/><rect x="8" y="28" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="158" y1="92" x2="72" y2="88"/><rect x="8" y="74" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="142" y1="120" x2="72" y2="132"/><rect x="8" y="118" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="118" y1="168" x2="72" y2="180"/><rect x="8" y="166" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="90" y1="246" x2="72" y2="246"/><rect x="8" y="232" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="202" y1="96" x2="288" y2="66"/><rect x="288" y="52" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="184" y1="104" x2="288" y2="112"/><rect x="288" y="98" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="186" y1="122" x2="288" y2="158"/><rect x="288" y="144" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="205" y1="242" x2="288" y2="236"/><rect x="288" y="222" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="206" y1="336" x2="288" y2="330"/><rect x="288" y="316" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
        <line x1="212" y1="398" x2="288" y2="394"/><rect x="288" y="380" width="64" height="26" rx="4" fill="#FFFFFF" stroke-dasharray="none"/>
      </g>`
      : "";

    const baseCircle = bw
      ? ""
      : `<ellipse cx="180" cy="412" rx="88" ry="15" fill="#DCE9D5"/>`;

    return `
      <svg viewBox="0 0 360 440" class="body-hotspot-svg${bw ? " is-outline" : ""}" role="${bw ? "img" : "group"}" aria-label="${bw ? "Gambar garis anggota tubuh anak RA untuk diwarnai" : "Karakter anak RA interaktif untuk memilih anggota tubuh"}">
        ${baseCircle}

        <!-- Leher & Badan dasar (pakaian tertutup sopan RA) -->
        <rect x="164" y="140" width="32" height="24" rx="10" fill="${skinShade}" stroke="${ink}" stroke-width="${sw}"/>

        <!-- Lengan kiri & kanan (lengan panjang sopan) -->
        <path d="M126 170 Q100 184 92 246 L116 250 Q124 210 136 196 Z" fill="${tunic}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M234 170 Q260 184 268 246 L244 250 Q236 210 224 196 Z" fill="${tunic}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>

        <!-- Celana panjang sopan -->
        <rect x="132" y="276" width="44" height="114" rx="16" fill="${pants}" stroke="${ink}" stroke-width="${sw}"/>
        <rect x="184" y="276" width="44" height="114" rx="16" fill="${pants}" stroke="${ink}" stroke-width="${sw}"/>

        <!-- Baju tunik sopan -->
        <path d="M128 164 Q180 150 232 164 L240 284 Q180 296 120 284 Z" fill="${tunic}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
        <path d="M158 158 Q180 176 202 158" fill="none" stroke="${tunicAccent}" stroke-width="${bw ? "2.4" : "6"}" stroke-linecap="round"/>

        <!-- 1. BAHU -->
        <g class="${partClass("bahu")}" data-part-id="bahu" role="button" tabindex="0" aria-label="Bahu / Shoulders">
          <path d="M122 168 Q138 156 154 162" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>
          <path d="M206 162 Q222 156 238 168" fill="none" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>
          <ellipse class="hotspot-ring" cx="128" cy="172" rx="22" ry="15"/>
          <ellipse class="hotspot-ring" cx="232" cy="172" rx="22" ry="15"/>
          <circle class="hit-area" cx="128" cy="172" r="24"/>
          <circle class="hit-area" cx="232" cy="172" r="24"/>
        </g>

        <!-- 2. PERUT -->
        <g class="${partClass("perut")}" data-part-id="perut" role="button" tabindex="0" aria-label="Perut / Stomach">
          <rect x="148" y="216" width="64" height="48" rx="18" fill="${bw ? "transparent" : "rgba(255,253,247,0.18)"}" stroke="${bw ? "#1B2733" : "none"}" stroke-dasharray="${bw ? "4 3" : "none"}" stroke-width="1.5"/>
          <circle class="hotspot-ring" cx="180" cy="240" r="30"/>
          <rect class="hit-area" x="142" y="208" width="76" height="62" rx="20"/>
        </g>

        <!-- 3. TANGAN -->
        <g class="${partClass("tangan")}" data-part-id="tangan" role="button" tabindex="0" aria-label="Tangan / Hands">
          <circle cx="96" cy="260" r="16" fill="${skin}" stroke="${ink}" stroke-width="${sw}"/>
          <circle cx="84" cy="252" r="5" fill="${skin}" stroke="${ink}" stroke-width="2.2"/>
          <circle cx="264" cy="260" r="16" fill="${skin}" stroke="${ink}" stroke-width="${sw}"/>
          <circle cx="276" cy="252" r="5" fill="${skin}" stroke="${ink}" stroke-width="2.2"/>
          <circle class="hotspot-ring" cx="96" cy="260" r="25"/>
          <circle class="hotspot-ring" cx="264" cy="260" r="25"/>
          <circle class="hit-area" cx="96" cy="260" r="28"/>
          <circle class="hit-area" cx="264" cy="260" r="28"/>
        </g>

        <!-- 4. LUTUT -->
        <g class="${partClass("lutut")}" data-part-id="lutut" role="button" tabindex="0" aria-label="Lutut / Knees">
          <path d="M142 332 Q154 326 166 332" fill="none" stroke="${bw ? "#1B2733" : "#163B5C"}" stroke-width="2.8" stroke-linecap="round"/>
          <path d="M194 332 Q206 326 218 332" fill="none" stroke="${bw ? "#1B2733" : "#163B5C"}" stroke-width="2.8" stroke-linecap="round"/>
          <circle class="hotspot-ring" cx="154" cy="332" r="22"/>
          <circle class="hotspot-ring" cx="206" cy="332" r="22"/>
          <circle class="hit-area" cx="154" cy="332" r="24"/>
          <circle class="hit-area" cx="206" cy="332" r="24"/>
        </g>

        <!-- 5. KAKI -->
        <g class="${partClass("kaki")}" data-part-id="kaki" role="button" tabindex="0" aria-label="Kaki / Feet">
          <ellipse cx="148" cy="398" rx="28" ry="14" fill="${shoe}" stroke="${ink}" stroke-width="${sw}"/>
          <ellipse cx="212" cy="398" rx="28" ry="14" fill="${shoe}" stroke="${ink}" stroke-width="${sw}"/>
          <ellipse class="hotspot-ring" cx="148" cy="398" rx="34" ry="20"/>
          <ellipse class="hotspot-ring" cx="212" cy="398" rx="34" ry="20"/>
          <rect class="hit-area" x="114" y="376" width="132" height="44" rx="18"/>
        </g>

        <!-- 6. TELINGA (sebelum kepala agar pas di sisi) -->
        <g class="${partClass("telinga")}" data-part-id="telinga" role="button" tabindex="0" aria-label="Telinga / Ears">
          <circle cx="122" cy="96" r="14" fill="${skin}" stroke="${ink}" stroke-width="${sw}"/>
          <circle cx="238" cy="96" r="14" fill="${skin}" stroke="${ink}" stroke-width="${sw}"/>
          <circle cx="123" cy="96" r="6" fill="none" stroke="${bw ? "#1B2733" : "#C5895F"}" stroke-width="2.2"/>
          <circle cx="237" cy="96" r="6" fill="none" stroke="${bw ? "#1B2733" : "#C5895F"}" stroke-width="2.2"/>
          <circle class="hotspot-ring" cx="122" cy="96" r="21"/>
          <circle class="hotspot-ring" cx="238" cy="96" r="21"/>
          <circle class="hit-area" cx="122" cy="96" r="24"/>
          <circle class="hit-area" cx="238" cy="96" r="24"/>
        </g>

        <!-- Wajah dasar -->
        <ellipse cx="180" cy="94" rx="56" ry="54" fill="${skin}" stroke="${ink}" stroke-width="${sw}"/>
        <circle cx="148" cy="108" r="8" fill="${cheek}" opacity="0.65"/>
        <circle cx="212" cy="108" r="8" fill="${cheek}" opacity="0.65"/>

        <!-- 7. KEPALA & RAMBUT -->
        <g class="${partClass("kepala")}" data-part-id="kepala" role="button" tabindex="0" aria-label="Kepala &amp; Rambut / Head &amp; Hair">
          <path d="M123 86 Q126 30 180 28 Q234 30 237 86 Q216 62 180 62 Q144 62 123 86 Z" fill="${hair}" stroke="${ink}" stroke-width="${sw}" stroke-linejoin="round"/>
          <path d="M168 30 Q180 18 194 31" fill="${hair}" stroke="${ink}" stroke-width="${sw}" stroke-linecap="round"/>
          <ellipse class="hotspot-ring" cx="180" cy="48" rx="56" ry="26"/>
          <rect class="hit-area" x="118" y="16" width="124" height="54" rx="22"/>
        </g>

        <!-- 8. MATA -->
        <g class="${partClass("mata")}" data-part-id="mata" role="button" tabindex="0" aria-label="Mata / Eyes">
          <ellipse cx="158" cy="92" rx="10" ry="11" fill="#FFFFFF" stroke="${ink}" stroke-width="2.4"/>
          <circle cx="159" cy="93" r="5" fill="${ink}"/>
          <circle cx="161" cy="90" r="1.8" fill="#FFFFFF"/>
          <ellipse cx="202" cy="92" rx="10" ry="11" fill="#FFFFFF" stroke="${ink}" stroke-width="2.4"/>
          <circle cx="201" cy="93" r="5" fill="${ink}"/>
          <circle cx="203" cy="90" r="1.8" fill="#FFFFFF"/>
          <path d="M148 77 Q158 72 168 77" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
          <path d="M192 77 Q202 72 212 77" fill="none" stroke="${ink}" stroke-width="2.6" stroke-linecap="round"/>
          <rect class="hotspot-ring" x="140" y="72" width="80" height="36" rx="18"/>
          <rect class="hit-area" x="138" y="70" width="84" height="36" rx="18"/>
        </g>

        <!-- 9. HIDUNG -->
        <g class="${partClass("hidung")}" data-part-id="hidung" role="button" tabindex="0" aria-label="Hidung / Nose">
          <path d="M180 98 Q186 108 178 112 Q174 113 173 111" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>
          <circle class="hotspot-ring" cx="180" cy="106" r="14"/>
          <circle class="hit-area" cx="180" cy="106" r="16"/>
        </g>

        <!-- 10. MULUT -->
        <g class="${partClass("mulut")}" data-part-id="mulut" role="button" tabindex="0" aria-label="Mulut / Mouth">
          <path d="M164 123 Q180 137 196 123" fill="none" stroke="${bw ? ink : "#B5453A"}" stroke-width="3.6" stroke-linecap="round"/>
          <ellipse class="hotspot-ring" cx="180" cy="127" rx="22" ry="13"/>
          <rect class="hit-area" x="152" y="114" width="56" height="26" rx="12"/>
        </g>

        ${labels}
      </svg>
    `;
  }

  function renderCardIllustration(itemId, opts) {
    const bw = !!(opts && opts.bw);
    const ink = "#1B2733";
    const fill = (c) => (bw ? "#FFFFFF" : c);
    const map = {
      // 10 bagian tubuh (untuk flashcard A4)
      kepala: `<circle cx="60" cy="64" r="34" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5"/><path d="M26 60 Q28 24 60 22 Q92 24 94 60 Q78 44 60 44 Q42 44 26 60 Z" fill="${fill("#3B281E")}" stroke="${ink}" stroke-width="3.5"/>`,
      mata: `<ellipse cx="60" cy="60" rx="44" ry="26" fill="${fill("#FFFFFF")}" stroke="${ink}" stroke-width="3.5"/><circle cx="60" cy="60" r="16" fill="${fill("#235789")}" stroke="${ink}" stroke-width="3"/><circle cx="60" cy="60" r="8" fill="${ink}"/><circle cx="65" cy="54" r="3.5" fill="#FFFFFF"/>`,
      telinga: `<path d="M68 24 C42 22 30 42 32 64 C34 86 48 98 66 96 C78 94 84 82 78 72 C72 62 76 52 80 42 C84 32 78 24 68 24 Z" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5"/><path d="M62 40 C50 40 46 54 48 68 C50 78 58 82 64 78" fill="none" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>`,
      hidung: `<path d="M58 24 L46 72 Q44 86 58 88 Q74 90 74 76 Q74 66 64 62" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="54" cy="78" r="3" fill="${ink}"/><circle cx="66" cy="78" r="3" fill="${ink}"/>`,
      mulut: `<path d="M22 52 Q60 42 98 52 Q92 92 60 92 Q28 92 22 52 Z" fill="${fill("#D95B50")}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><path d="M26 54 Q60 66 94 54" fill="none" stroke="${ink}" stroke-width="3"/><path d="M40 80 Q60 70 80 80" fill="${fill("#F29288")}" stroke="${ink}" stroke-width="2.5"/>`,
      bahu: `<circle cx="60" cy="34" r="18" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5"/><path d="M18 96 Q24 58 60 56 Q96 58 102 96 Z" fill="${fill("#2D8A5B")}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="30" cy="68" r="8" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="2.5"/><circle cx="90" cy="68" r="8" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="2.5"/>`,
      tangan: `<path d="M36 66 L36 38 A6 6 0 0 1 48 38 L48 56 L48 28 A6 6 0 0 1 60 28 L60 54 L60 32 A6 6 0 0 1 72 32 L72 58 L72 40 A6 6 0 0 1 84 40 L84 72 C84 90 72 98 58 98 C44 98 34 88 28 74 L22 62 A6 6 0 0 1 32 56 Z" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/>`,
      perut: `<rect x="26" y="22" width="68" height="76" rx="28" fill="${fill("#2D8A5B")}" stroke="${ink}" stroke-width="3.5"/><circle cx="60" cy="62" r="22" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="3" stroke-dasharray="5 3"/><circle cx="60" cy="62" r="4" fill="${ink}"/>`,
      lutut: `<path d="M40 20 L40 98 M76 20 L76 98" stroke="${fill("#235789")}" stroke-width="24" stroke-linecap="round"/><path d="M40 20 L40 98 M76 20 L76 98" stroke="${ink}" stroke-width="3.5" stroke-linecap="round" opacity="0.25"/><circle cx="40" cy="60" r="14" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="3"/><circle cx="76" cy="60" r="14" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="3"/>`,
      kaki: `<path d="M36 24 L56 24 L58 72 L92 78 Q100 80 100 90 Q100 98 86 98 L34 98 Q26 98 28 84 Z" fill="${fill("#6B4226")}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><rect x="34" y="24" width="22" height="20" fill="${fill("#FFFFFF")}" stroke="${ink}" stroke-width="3"/>`,

      // 5 panca indra
      melihat: `<ellipse cx="60" cy="60" rx="44" ry="26" fill="${fill("#FFFFFF")}" stroke="${ink}" stroke-width="3.5"/><circle cx="60" cy="60" r="16" fill="${fill("#1D6FA5")}" stroke="${ink}" stroke-width="3"/><circle cx="60" cy="60" r="8" fill="${ink}"/><circle cx="65" cy="54" r="3.5" fill="#FFFFFF"/><path d="M22 36 L14 26 M60 26 L60 14 M98 36 L106 26" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/>`,
      mendengar: `<path d="M62 24 C36 22 26 42 28 64 C30 86 44 98 60 96 C72 94 78 82 72 72 C66 62 70 52 74 42 C78 32 72 24 62 24 Z" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5"/><path d="M84 44 Q96 60 84 76" fill="none" stroke="${fill("#1D6FA5")}" stroke-width="4" stroke-linecap="round"/><path d="M96 34 Q112 60 96 86" fill="none" stroke="${fill("#1D6FA5")}" stroke-width="4" stroke-linecap="round"/>`,
      mencium: `<path d="M48 26 L38 68 Q36 82 48 84 Q62 86 62 74 Q62 66 54 62" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="88" cy="48" r="7" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="2.5"/><circle cx="80" cy="38" r="6" fill="${fill("#F29288")}" stroke="${ink}" stroke-width="2.5"/><circle cx="96" cy="38" r="6" fill="${fill("#F29288")}" stroke="${ink}" stroke-width="2.5"/><circle cx="88" cy="28" r="6" fill="${fill("#F29288")}" stroke="${ink}" stroke-width="2.5"/><path d="M88 56 L88 92" stroke="${fill("#1A5E3A")}" stroke-width="4" stroke-linecap="round"/>`,
      mengecap: `<path d="M24 44 Q60 36 96 44 Q94 76 60 76 Q26 76 24 44 Z" fill="${fill("#FFFFFF")}" stroke="${ink}" stroke-width="3.5"/><path d="M42 58 Q60 102 78 58 Z" fill="${fill("#E05A5A")}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><line x1="60" y1="60" x2="60" y2="82" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>`,
      meraba: `<path d="M34 68 L34 38 A6 6 0 0 1 46 38 L46 56 L46 28 A6 6 0 0 1 58 28 L58 54 L58 32 A6 6 0 0 1 70 32 L70 58 L70 40 A6 6 0 0 1 82 40 L82 72 C82 90 70 98 56 98 C42 98 32 88 26 74 L20 62 A6 6 0 0 1 30 56 Z" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5" stroke-linejoin="round"/><path d="M88 22 Q98 30 88 38 M96 18 Q110 30 96 42" fill="none" stroke="${fill("#F5A623")}" stroke-width="3.5" stroke-linecap="round"/>`,

      // 4 sentuhan aman
      "area-aman": `<circle cx="60" cy="60" r="44" fill="${fill("#E4F3EA")}" stroke="${fill("#1A5E3A")}" stroke-width="4"/><path d="M38 62 L52 76 L84 44" fill="none" stroke="${fill("#1A5E3A")}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
      "area-pribadi": `<path d="M60 16 L96 30 L96 58 Q96 86 60 104 Q24 86 24 58 L24 30 Z" fill="${fill("#FDECEA")}" stroke="${fill("#A52820")}" stroke-width="4" stroke-linejoin="round"/><line x1="44" y1="46" x2="76" y2="78" stroke="${fill("#A52820")}" stroke-width="7" stroke-linecap="round"/><line x1="76" y1="46" x2="44" y2="78" stroke="${fill("#A52820")}" stroke-width="7" stroke-linecap="round"/>`,
      "bilang-tidak": `<path d="M38 66 L38 36 A6 6 0 0 1 50 36 L50 54 L50 26 A6 6 0 0 1 62 26 L62 52 L62 30 A6 6 0 0 1 74 30 L74 56 L74 40 A6 6 0 0 1 86 40 L86 72 C86 90 74 100 58 100 C44 100 32 90 26 76 L20 62 A6 6 0 0 1 30 56 Z" fill="${fill("#FDECEA")}" stroke="${fill("#A52820")}" stroke-width="4" stroke-linejoin="round"/>`,
      "cerita-dewasa": `<circle cx="42" cy="40" r="16" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5"/><path d="M18 96 Q18 62 42 62 Q66 62 66 96 Z" fill="${fill("#1D6FA5")}" stroke="${ink}" stroke-width="3.5"/><circle cx="80" cy="54" r="12" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.5"/><path d="M64 96 Q64 72 80 72 Q96 72 96 96 Z" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="3.5"/>`,

      // 6 emosi dasar
      senang: `<circle cx="60" cy="60" r="44" fill="${fill("#FDE68A")}" stroke="${ink}" stroke-width="3.5"/><circle cx="44" cy="48" r="5" fill="${ink}"/><circle cx="76" cy="48" r="5" fill="${ink}"/><circle cx="36" cy="62" r="6" fill="${bw ? "none" : "#F59E9E"}" opacity="0.7"/><circle cx="84" cy="62" r="6" fill="${bw ? "none" : "#F59E9E"}" opacity="0.7"/><path d="M38 66 Q60 92 82 66" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`,
      sedih: `<circle cx="60" cy="60" r="44" fill="${fill("#CBE7FA")}" stroke="${ink}" stroke-width="3.5"/><circle cx="44" cy="50" r="5" fill="${ink}"/><circle cx="76" cy="50" r="5" fill="${ink}"/><path d="M40 82 Q60 64 80 82" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><path d="M78 58 Q84 68 78 72 Q72 68 78 58 Z" fill="${fill("#1D6FA5")}" stroke="${ink}" stroke-width="2"/>`,
      marah: `<circle cx="60" cy="60" r="44" fill="${fill("#FBCACA")}" stroke="${ink}" stroke-width="3.5"/><path d="M34 38 L52 46 M86 38 L68 46" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><circle cx="44" cy="52" r="5" fill="${ink}"/><circle cx="76" cy="52" r="5" fill="${ink}"/><path d="M42 82 Q60 68 78 82" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/>`,
      takut: `<circle cx="60" cy="60" r="44" fill="${fill("#E4DFF5")}" stroke="${ink}" stroke-width="3.5"/><path d="M34 40 Q44 34 52 38 M68 38 Q76 34 86 40" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/><circle cx="44" cy="52" r="6" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5"/><circle cx="44" cy="52" r="2.8" fill="${ink}"/><circle cx="76" cy="52" r="6" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5"/><circle cx="76" cy="52" r="2.8" fill="${ink}"/><ellipse cx="60" cy="78" rx="14" ry="8" fill="#FFFFFF" stroke="${ink}" stroke-width="3.5"/>`,
      kaget: `<circle cx="60" cy="60" r="44" fill="${fill("#FFE0B2")}" stroke="${ink}" stroke-width="3.5"/><path d="M34 36 Q44 28 54 36 M66 36 Q76 28 86 36" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/><circle cx="44" cy="50" r="6" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5"/><circle cx="44" cy="50" r="3" fill="${ink}"/><circle cx="76" cy="50" r="6" fill="#FFFFFF" stroke="${ink}" stroke-width="2.5"/><circle cx="76" cy="50" r="3" fill="${ink}"/><circle cx="60" cy="78" r="10" fill="${fill("#D95B50")}" stroke="${ink}" stroke-width="3.5"/>`,
      tenang: `<circle cx="60" cy="60" r="44" fill="${fill("#D9F2E3")}" stroke="${ink}" stroke-width="3.5"/><path d="M36 52 Q44 46 52 52 M68 52 Q76 46 84 52" fill="none" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/><path d="M44 72 Q60 80 76 72" fill="none" stroke="${ink}" stroke-width="3.8" stroke-linecap="round"/>`,

      // 8 menjaga kebersihan tubuh (warna & mode hitam-putih, sopan tanpa teks)
      "bersih-tangan": `<path d="M38 72 L38 46 A5 5 0 0 1 48 46 L48 62 L48 36 A5 5 0 0 1 58 36 L58 60 L58 40 A5 5 0 0 1 68 40 L68 62 L68 48 A5 5 0 0 1 78 48 L78 76 C78 91 68 98 56 98 C44 98 35 90 30 78 L25 68 A5 5 0 0 1 34 63 Z" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.2" stroke-linejoin="round"/><rect x="74" y="64" width="26" height="16" rx="7" fill="${fill("#FDE68A")}" stroke="${ink}" stroke-width="3"/><circle cx="32" cy="34" r="9" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.6"/><circle cx="48" cy="22" r="6" fill="${fill("#FFFFFF")}" stroke="${fill("#1D6FA5")}" stroke-width="2.4"/><circle cx="88" cy="38" r="10" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.6"/><circle cx="98" cy="22" r="5" fill="${fill("#FFFFFF")}" stroke="${fill("#1D6FA5")}" stroke-width="2.4"/>`,
      "bersih-gigi": `<path d="M34 32 C26 32 22 42 26 56 L31 82 C33 90 42 90 44 82 L47 68 C48 64 52 64 53 68 L56 82 C58 90 67 90 69 82 L74 56 C78 42 74 32 66 32 C59 32 55 36 50 36 C45 36 41 32 34 32 Z" fill="${fill("#FFFFFF")}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/><path d="M38 44 Q44 40 50 44" fill="none" stroke="${fill("#CBE7FA")}" stroke-width="3" stroke-linecap="round"/><rect x="52" y="64" width="52" height="10" rx="5" transform="rotate(-24 78 69)" fill="${fill("#1D6FA5")}" stroke="${ink}" stroke-width="2.8"/><rect x="52" y="48" width="22" height="12" rx="3" transform="rotate(-24 63 54)" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="2.6"/><path d="M90 22 L90 34 M84 28 L96 28" stroke="${fill("#1A5E3A")}" stroke-width="3" stroke-linecap="round"/>`,
      "bersih-wajah": `<circle cx="60" cy="58" r="34" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.4"/><path d="M27 52 Q31 22 60 22 Q89 22 93 52 Q76 38 60 38 Q44 38 27 52 Z" fill="${fill("#3B281E")}" stroke="${ink}" stroke-width="3.2" stroke-linejoin="round"/><circle cx="47" cy="56" r="4" fill="${ink}"/><circle cx="73" cy="56" r="4" fill="${ink}"/><path d="M50 72 Q60 80 70 72" fill="none" stroke="${ink}" stroke-width="3.2" stroke-linecap="round"/><path d="M24 62 Q18 74 24 78 Q30 74 24 62 Z" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.6"/><path d="M96 58 Q90 70 96 74 Q102 70 96 58 Z" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.6"/><path d="M36 90 Q30 100 36 104 Q42 100 36 90 Z" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.4"/><path d="M84 90 Q78 100 84 104 Q90 100 84 90 Z" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.4"/>`,
      "bersih-rambut": `<rect x="28" y="34" width="38" height="62" rx="12" fill="${fill("#2D8A5B")}" stroke="${ink}" stroke-width="3.4"/><rect x="38" y="22" width="18" height="12" rx="4" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="3"/><line x1="47" y1="22" x2="47" y2="15" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/><line x1="47" y1="15" x2="60" y2="15" stroke="${ink}" stroke-width="3.5" stroke-linecap="round"/><rect x="35" y="50" width="24" height="22" rx="5" fill="${fill("#FFFFFF")}" stroke="${ink}" stroke-width="2.2"/><rect x="78" y="28" width="18" height="68" rx="7" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="3.2"/><line x1="78" y1="40" x2="90" y2="40" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="52" x2="90" y2="52" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="64" x2="90" y2="64" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><line x1="78" y1="76" x2="90" y2="76" stroke="${ink}" stroke-width="3" stroke-linecap="round"/><circle cx="70" cy="24" r="6" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.4"/>`,
      "bersih-telinga": `<path d="M56 24 C32 22 22 40 24 62 C26 84 38 96 54 94 C66 92 70 80 65 70 C60 60 64 52 67 42 C70 32 65 24 56 24 Z" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.4"/><path d="M50 40 C40 40 37 54 39 66 C41 76 48 80 54 76" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/><rect x="74" y="42" width="28" height="44" rx="10" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="3.2"/><path d="M80 52 L96 52 M80 62 L96 62 M80 72 L96 72" stroke="${fill("#FFFFFF")}" stroke-width="3" stroke-linecap="round"/><path d="M74 30 Q68 38 66 44" fill="none" stroke="${fill("#1A5E3A")}" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 3"/>`,
      "bersih-kaki": `<path d="M36 22 L56 22 L58 64 L88 69 Q96 71 96 80 Q96 88 82 88 L34 88 Q26 88 28 74 Z" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.4" stroke-linejoin="round"/><ellipse cx="60" cy="96" rx="40" ry="12" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="3"/><path d="M20 40 Q15 50 20 54 Q25 50 20 40 Z" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.5"/><path d="M86 30 Q80 42 86 46 Q92 42 86 30 Z" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.5"/><circle cx="72" cy="54" r="6" fill="${fill("#FFFFFF")}" stroke="${fill("#1D6FA5")}" stroke-width="2.4"/>`,
      "bersih-kuku": `<rect x="26" y="40" width="32" height="58" rx="16" fill="${fill("#F3C69F")}" stroke="${ink}" stroke-width="3.4"/><rect x="33" y="46" width="18" height="20" rx="8" fill="${fill("#FFFDF7")}" stroke="${ink}" stroke-width="2.6"/><path d="M36 53 Q42 49 48 53" fill="none" stroke="${fill("#F5A623")}" stroke-width="2.6" stroke-linecap="round"/><path d="M68 38 L100 28 L104 42 L72 52 Z" fill="${fill("#1D6FA5")}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><path d="M68 54 L96 66 L92 78 L66 64 Z" fill="${fill("#CBE7FA")}" stroke="${ink}" stroke-width="3" stroke-linejoin="round"/><circle cx="74" cy="52" r="4" fill="${ink}"/><path d="M42 20 L42 32 M36 26 L48 26" stroke="${fill("#1A5E3A")}" stroke-width="3" stroke-linecap="round"/>`,
      "bersih-tubuh": `<path d="M24 38 L44 26 L56 34 L68 26 L88 38 L98 54 L84 62 L78 52 L78 90 L34 90 L34 52 L28 62 L14 54 Z" fill="${fill("#2D8A5B")}" stroke="${ink}" stroke-width="3.2" stroke-linejoin="round"/><path d="M44 26 Q56 42 68 26" fill="none" stroke="${fill("#F5A623")}" stroke-width="3.5" stroke-linecap="round"/><rect x="64" y="76" width="38" height="22" rx="10" fill="${fill("#FDE68A")}" stroke="${ink}" stroke-width="3.2"/><path d="M74 87 L92 87" stroke="${fill("#F5A623")}" stroke-width="3" stroke-linecap="round"/><circle cx="94" cy="30" r="8" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.5"/><circle cx="104" cy="46" r="5" fill="${fill("#FFFFFF")}" stroke="${fill("#1D6FA5")}" stroke-width="2.2"/><circle cx="24" cy="24" r="6" fill="${fill("#CBE7FA")}" stroke="${fill("#1D6FA5")}" stroke-width="2.4"/>`,
    };
    const body =
      map[itemId] ||
      `<circle cx="60" cy="60" r="42" fill="${fill("#CBE7FA")}" stroke="${ink}" stroke-width="3.5"/><circle cx="60" cy="60" r="14" fill="${fill("#F5A623")}" stroke="${ink}" stroke-width="3"/>`;
    return `<svg viewBox="0 0 120 120" class="card-illus-svg" aria-hidden="true">${body}</svg>`;
  }

  function renderSafeTouchBodySvg(opts) {
    const o = opts || {};
    const side = o.side === "back" ? "back" : "front";
    const bw = !!o.bw;
    const ink = "#1B2733";
    const skin = bw ? "#FFFFFF" : "#F3C69F";
    const hair = bw ? "#FFFFFF" : "#3B281E";
    const shirt = bw ? "#FFFFFF" : "#F4F6F4";
    const shorts = bw ? "#FFFFFF" : "#E6EFF6";
    const shoe = bw ? "#FFFFFF" : "#6B4226";
    const safeFill = bw ? "#FFFFFF" : "#1A5E3A";
    const safeStroke = bw ? ink : "#FFFFFF";
    const safeMark = bw ? ink : "#FFFFFF";
    const privFill = bw ? "#EAEAEA" : "rgba(165, 40, 32, 0.22)";
    const privStroke = bw ? ink : "#A52820";
    const privBadge = bw ? ink : "#A52820";

    const safeCircle = (cx, cy) => `
      <g>
        <circle cx="${cx}" cy="${cy}" r="10.5" fill="${safeFill}" stroke="${safeStroke}" stroke-width="2.2"/>
        <path d="M${cx - 4.5} ${cy + 0.5} L${cx - 1.2} ${cy + 3.8} L${cx + 4.8} ${cy - 3.2}" fill="none" stroke="${safeMark}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;

    const privSquare = (cx, cy, num) => `
      <g data-private-zone="${num}">
        <rect x="${cx - 11}" y="${cy - 11}" width="22" height="22" rx="5" fill="${privBadge}" stroke="#FFFFFF" stroke-width="2.2"/>
        <text x="${cx}" y="${cy + 4.5}" text-anchor="middle" font-family="Fredoka, Nunito, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">${num}</text>
      </g>`;

    const headDetails =
      side === "front"
        ? `
          <circle cx="80" cy="60" r="7" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
          <circle cx="140" cy="60" r="7" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
          <ellipse cx="110" cy="59" rx="30" ry="29" fill="${skin}" stroke="${ink}" stroke-width="2.6"/>
          <path d="M80 54 Q82 28 110 28 Q138 28 140 54 Q128 42 110 42 Q92 42 80 54 Z" fill="${hair}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="99" cy="57" r="3" fill="${ink}"/>
          <circle cx="121" cy="57" r="3" fill="${ink}"/>
          <path d="M102 72 Q110 79 118 72" fill="none" stroke="${ink}" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Zona 1: Mulut -->
          <ellipse cx="110" cy="74" rx="13" ry="7.5" fill="${privFill}" stroke="${privStroke}" stroke-width="2.2" stroke-dasharray="3.5 2.5"/>
          <line x1="123" y1="74" x2="156" y2="74" stroke="${privStroke}" stroke-width="2"/>
          ${privSquare(168, 74, "1")}
        `
        : `
          <circle cx="80" cy="60" r="7" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
          <circle cx="140" cy="60" r="7" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
          <ellipse cx="110" cy="59" rx="30" ry="29" fill="${hair}" stroke="${ink}" stroke-width="2.6"/>
          <path d="M92 76 Q110 83 128 76" fill="none" stroke="${bw ? ink : "#2A1B13"}" stroke-width="2" stroke-linecap="round"/>
        `;

    const torsoZones =
      side === "front"
        ? `
          <!-- Zona 2: Dada -->
          <rect x="84" y="110" width="52" height="38" rx="10" fill="${privFill}" stroke="${privStroke}" stroke-width="2.4" stroke-dasharray="4.5 3"/>
          ${privSquare(110, 129, "2")}
          <!-- Zona 3: Area kemaluan (tertutup celana dalam) -->
          <path d="M80 176 L140 176 L138 194 Q125 210 110 210 Q95 210 82 194 Z" fill="${privFill}" stroke="${privStroke}" stroke-width="2.4" stroke-dasharray="4.5 3"/>
          ${privSquare(110, 191, "3")}
        `
        : `
          <!-- Zona 4: Pantat (tertutup celana dalam) -->
          <rect x="79" y="176" width="62" height="35" rx="11" fill="${privFill}" stroke="${privStroke}" stroke-width="2.4" stroke-dasharray="4.5 3"/>
          ${privSquare(110, 193, "4")}
        `;

    return `
      <svg viewBox="0 0 220 296" class="safe-body-svg" role="img" aria-label="${side === "front" ? "Peta tubuh tampak depan: bagian aman bertanda centang, area pribadi nomor 1 mulut, 2 dada, 3 area kemaluan" : "Peta tubuh tampak belakang: bagian aman bertanda centang, area pribadi nomor 4 pantat"}">
        <!-- Lengan & tangan -->
        <path d="M76 106 L46 168 L60 175 L82 128 Z" fill="${skin}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M144 106 L174 168 L160 175 L138 128 Z" fill="${skin}" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/>
        <circle cx="49" cy="176" r="10.5" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
        <circle cx="171" cy="176" r="10.5" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>

        <!-- Kaki -->
        <rect x="81" y="212" width="24" height="58" rx="9" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
        <rect x="115" y="212" width="24" height="58" rx="9" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
        <ellipse cx="90" cy="276" rx="18" ry="10" fill="${shoe}" stroke="${ink}" stroke-width="2.4"/>
        <ellipse cx="130" cy="276" rx="18" ry="10" fill="${shoe}" stroke="${ink}" stroke-width="2.4"/>

        <!-- Celana pendek sopan -->
        <path d="M77 174 L143 174 L144 222 Q128 225 113 222 L110 214 L107 222 Q92 225 76 222 Z" fill="${shorts}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>

        <!-- Kaos tertutup sopan -->
        <rect x="100" y="85" width="20" height="19" rx="6" fill="${skin}" stroke="${ink}" stroke-width="2.4"/>
        <path d="M76 102 L144 102 L166 130 L150 144 L140 128 L143 174 L77 174 L80 128 L70 144 L54 130 Z" fill="${shirt}" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>

        ${headDetails}
        ${torsoZones}

        <!-- Area aman (centang hijau bulat) -->
        ${safeCircle(110, 26)}
        ${safeCircle(67, 114)}
        ${safeCircle(153, 114)}
        ${safeCircle(49, 176)}
        ${safeCircle(171, 176)}
        ${safeCircle(93, 240)}
        ${safeCircle(127, 240)}
      </svg>
    `;
  }

  const api = {
    renderUiIcon,
    renderBodyHotspotSvg,
    renderSafeTouchBodySvg,
    renderCardIllustration,
  };

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.BelajarSvgArt = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
