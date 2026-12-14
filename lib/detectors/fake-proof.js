// Detektor: bukti bayar hanya screenshot.
// Screenshot bisa dibuat siapa saja — bukti sah hanya tx on-chain di explorer.
const PATTERNS = [
  /(screenshot|ss|bukti\s+(bayar|transfer|pembayaran))[^.!?\n]{0,40}(paid|sudah\s+(bayar|transfer)|payment)/i,
  /(paid|already\s+paid|sudah\s+(bayar|transfer))[^.!?\n]{0,40}(screenshot|proof|bukti)/i,
  /here'?s\s+(the\s+)?(proof|screenshot)/i,
  /ini\s+bukti\s+(bayar|transfer|pembayaran)/i,
  /check\s+(the\s+)?screenshot/i,
];

export function detectFakeProof(chat) {
  const evidence = [];
  for (const re of PATTERNS) {
    const m = chat.match(re);
    if (m) evidence.push(m[0].trim());
  }
  if (!evidence.length) return null;
  return {
    id: "fake-proof",
    title: "Bukti bayar hanya screenshot",
    severity: "medium",
    weight: 40,
    evidence: [...new Set(evidence)],
    explanation:
      "Pembayaran dibuktikan hanya dengan screenshot. Screenshot transfer bisa dibuat siapa saja dalam semenit. Bukti yang sah hanya transaksi on-chain: minta tx hash, lalu cek sendiri di explorer bahwa token resmi benar-benar masuk ke alamatmu.",
  };
}
