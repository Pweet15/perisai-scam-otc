// Penghitung skor risiko: menggabungkan temuan detektor rule-based
// (dan, mulai Senin 14 Des, analisis AI via Fireworks Nexus)
// menjadi skor 0–100 + level Aman / Waspada / Bahaya.
//
// Aturan:
// - Satu temuan "critical" (seed phrase, token palsu, kirim dulu,
//   situs P2P penipu dikenal) langsung menaikkan skor ke minimal 90.
// - Selain itu skor adalah jumlah bobot temuan, dibatasi 100.
// - Level: <30 Aman, 30–69 Waspada, >=70 Bahaya.

export function scoreFindings(findings) {
  if (!findings.length) {
    return { score: 0, level: "Aman" };
  }
  const hasCritical = findings.some((f) => f.severity === "critical");
  const sum = findings.reduce((acc, f) => acc + f.weight, 0);
  let score = Math.min(100, sum);
  if (hasCritical) score = Math.max(score, 90);

  const level = score >= 70 ? "Bahaya" : score >= 30 ? "Waspada" : "Aman";
  return { score, level };
}

export const LEVEL_ADVICE = {
  Aman: "Tidak ada pola scam yang terdeteksi. Tetap pakai syarat aman: pembeli bayar dulu atau lewat escrow/rekber, dan verifikasi pembayaran on-chain sebelum kirim token.",
  Waspada:
    "Ada tanda yang perlu diwaspadai. Jangan kirim token dulu. Minta bukti on-chain (tx hash), tawarkan hanya bayar dulu atau escrow/rekber, dan berhenti bila pembeli menolak keduanya.",
  Bahaya:
    "Jangan lanjutkan transaksi ini. Pola yang terdeteksi adalah pola penipuan yang sudah terbukti merugikan penjual OTC. Akhiri negosiasi dengan balasan aman di bawah, atau blokir pembelinya.",
};
