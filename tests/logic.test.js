const assert = require("assert");
const temaData = require("../data/tema.js");
const L = require("../logic.js");
const Art = require("../assets/svg-art.js");

let passed = 0;
function test(name, fn) {
  fn();
  passed += 1;
  console.log(`[PASS] ${name}`);
}

test("Skema data/tema.js valid dan memuat 4 tema wajib", () => {
  const res = L.validateThemes(temaData.themes);
  assert.strictEqual(res.valid, true, res.errors.join("; "));
  assert.deepStrictEqual(
    temaData.themes.map((t) => t.id),
    ["anggota-tubuh", "panca-indra", "sentuhan-aman", "emosi-dasar"]
  );
  assert.strictEqual(temaData.themes[0].items.length, 10);
  assert.strictEqual(temaData.themes[1].items.length, 5);
  assert.strictEqual(temaData.themes[2].items.length, 4);
  assert.strictEqual(temaData.themes[3].items.length, 6);
});

test("validateThemes menolak data rusak / kurang item", () => {
  const bad = L.validateThemes([{ id: "x", tipe: "invalid", items: [{ id: "a" }] }]);
  assert.strictEqual(bad.valid, false);
  assert.ok(bad.errors.length >= 2);
});

test("formatBilingual mendukung mode id, en, dan both", () => {
  const item = temaData.themes[0].items[1]; // mata
  const idOut = L.formatBilingual(item, "id");
  assert.strictEqual(idOut.primary, "Mata");
  assert.strictEqual(idOut.secondary, "");
  assert.strictEqual(idOut.speakParts[0].lang, "id-ID");

  const enOut = L.formatBilingual(item, "en");
  assert.strictEqual(enOut.primary, "Eyes");
  assert.strictEqual(enOut.speakParts[0].lang, "en-US");

  const bothOut = L.formatBilingual(item, "both");
  assert.strictEqual(bothOut.primary, "Mata");
  assert.strictEqual(bothOut.secondary, "Eyes");
  assert.strictEqual(bothOut.speakParts.length, 2);
});

test("createQuizQuestion tidak mengulang soal sebelumnya & menyediakan 3 pilihan kartu", () => {
  const indra = L.getThemeById(temaData.themes, "panca-indra");
  const prevId = indra.items[0].id;
  const q = L.createQuizQuestion(indra, prevId, () => 0.15);
  assert.ok(q);
  assert.notStrictEqual(q.target.id, prevId);
  assert.strictEqual(q.choices.length, 3);
  assert.ok(q.choices.some((c) => c.id === q.target.id));
});

test("evaluateAnswer tidak pernah mengurangi bintang", () => {
  const emosi = L.getThemeById(temaData.themes, "emosi-dasar");
  const q = L.createQuizQuestion(emosi, null, () => 0);
  const ok = L.evaluateAnswer(q, q.target.id);
  assert.strictEqual(ok.correct, true);
  assert.strictEqual(ok.starsDelta, 1);

  const wrongId = emosi.items.find((x) => x.id !== q.target.id).id;
  const miss = L.evaluateAnswer(q, wrongId);
  assert.strictEqual(miss.correct, false);
  assert.strictEqual(miss.starsDelta, 0);
});

test("computeStarState dan chunkArray berjalan benar", () => {
  assert.deepStrictEqual(L.computeStarState(9, 1, 10), {
    stars: 10,
    filled: 10,
    maxStars: 10,
    fullRound: true,
  });
  assert.strictEqual(L.computeStarState(4, -5, 10).stars, 4);
  assert.strictEqual(L.chunkArray([1, 2, 3, 4, 5], 2).length, 3);
});

test("escapeHtml dan aset SVG lokal menghasilkan output aman & lengkap", () => {
  assert.strictEqual(L.escapeHtml('<script>"x"</script>'), "&lt;script&gt;&quot;x&quot;&lt;/script&gt;");
  const bodySvg = Art.renderBodyHotspotSvg({ activeId: "mata" });
  temaData.themes[0].items.forEach((it) => {
    assert.ok(bodySvg.includes(`data-part-id="${it.id}"`), `Missing hotspot ${it.id}`);
  });
  temaData.themes.forEach((t) => {
    t.items.forEach((it) => {
      const cardSvg = Art.renderCardIllustration(it.id);
      assert.ok(cardSvg.startsWith("<svg"), `Missing SVG for ${it.id}`);
    });
  });
});

console.log(`\nSeluruh ${passed} unit test lulus.`);
