// Uji 4 kasus scam nyata (dianonimkan): semuanya harus BAHAYA
// dengan detektor utama yang benar. Jalankan: npm test
import { runDetectors } from "../lib/detectors/index.js";
import { scoreFindings } from "../lib/scoring/score.js";
import { draftReply } from "../lib/replies/templates.js";
import { SAMPLE_CASES } from "../lib/samples.js";

const EXPECTED_TOP = {
  "rodrigo-seed-phrase": "seed-phrase",
  "saleh-fake-usdt": "fake-token",
  "mary-fake-proof": "price-anomaly",
  "coin-dealers-send-first": "send-first",
};

let failures = 0;

for (const sample of SAMPLE_CASES) {
  const findings = runDetectors(sample.chat, {
    referencePrice: sample.referencePrice,
  });
  const { score, level } = scoreFindings(findings);
  const reply = draftReply(findings);
  const top = findings[0]?.id ?? "(tidak ada)";
  const expectedTop = EXPECTED_TOP[sample.id];

  const okLevel = level === "Bahaya";
  const okTop = findings.some((f) => f.id === expectedTop);
  const ok = okLevel && okTop;
  if (!ok) failures += 1;

  console.log(`\n${ok ? "PASS" : "FAIL"}  ${sample.label}`);
  console.log(`  skor ${score} — level ${level} (target: Bahaya)`);
  console.log(`  detektor teratas: ${top} (wajib terdeteksi: ${expectedTop})`);
  for (const f of findings) {
    console.log(`  - [${f.severity}] ${f.title} (bobot ${f.weight})`);
    for (const e of f.evidence) console.log(`      bukti: ${e}`);
  }
  console.log(`  draf balasan (dari: ${reply.basedOn}): ${reply.en.slice(0, 80)}...`);
}

// Kasus kontrol: pembeli wajar tidak boleh ditandai Bahaya.
const legit = `Pembeli: Halo, saya mau beli 5000 ITLG di harga pasar. Saya bayar dulu pakai USDT resmi, atau lewat rekber pilihan kamu. Setelah bayar saya kirim tx hash-nya, silakan cek di explorer sebelum kirim token.`;
const legitFindings = runDetectors(legit, { referencePrice: 0.0025 });
const legitResult = scoreFindings(legitFindings);
const legitOk = legitResult.level === "Aman";
if (!legitOk) failures += 1;
console.log(
  `\n${legitOk ? "PASS" : "FAIL"}  Kontrol — pembeli wajar: skor ${legitResult.score}, level ${legitResult.level} (target: Aman)`
);
for (const f of legitFindings) console.log(`  - [${f.severity}] ${f.title}`);

console.log(
  failures === 0
    ? "\nSemua uji lolos."
    : `\n${failures} uji GAGAL.`
);
process.exit(failures === 0 ? 0 : 1);
