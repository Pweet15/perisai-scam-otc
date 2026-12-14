// Detektor: tuntutan kirim token dulu / test transfer.
// Aturan keras: penjual TIDAK PERNAH kirim sebelum bayaran diterima / escrow terisi.
const PATTERNS = [
  /send\s+(the\s+)?(tokens?|coins?|itlg|it|them)?\s*first/i,
  /you\s+(have\s+to\s+|must\s+|need\s+to\s+)?send\s+first/i,
  /transfer\s+first/i,
  /test\s+(transfer|send|transaction)/i,
  /send\s+[\d.,]+\s*(itlg|tokens?|coins?)?\s*(first|for\s+verification|to\s+verify)/i,
  /kirim\s+(token\s+|dulu|duluan)/i,
  /transfer\s+dulu/i,
  /kirim\s+[\d.,]+\s*(itlg|token)?\s*(dulu|buat\s+verifikasi|untuk\s+verifikasi)/i,
];

export function detectSendFirst(chat) {
  const evidence = [];
  for (const re of PATTERNS) {
    const m = chat.match(re);
    if (m) evidence.push(m[0]);
  }
  if (!evidence.length) return null;
  return {
    id: "send-first",
    title: "Meminta kirim token dulu",
    severity: "critical",
    weight: 100,
    evidence: [...new Set(evidence)],
    explanation:
      "Pihak yang seharusnya membayar justru meminta token dikirim dulu, dengan alasan test atau verifikasi. Dalam OTC, token yang sudah terkirim tidak bisa ditarik kembali — inilah cara paling umum penjual kehilangan tokennya. Syarat aman hanya dua: pembeli bayar dulu, atau dana masuk escrow/rekber dulu.",
  };
}
