// Detektor: tekanan, ultimatum, ancaman reputasi.
// Pembeli jujur tidak mengancam dan tidak memaksa "sekarang juga".
const PATTERNS = [
  /report\s+you\s+as\s+(a\s+)?scammer/i,
  /post\s+you\s+(as|in)/i,
  /i'?ll\s+(expose|report|post)/i,
  /last\s+chance/i,
  /now\s+or\s+(never|i\s+walk|the\s+deal\s+is\s+off)/i,
  /hurry\s+up/i,
  /sekarang\s+juga/i,
  /laporkan\s+kamu/i,
  /posting\s+kamu\s+sebagai\s+penipu/i,
  /kesempatan\s+terakhir/i,
  /cepat(an)?\s*,?\s*(atau|kalau\s+tidak)/i,
];

export function detectPressure(chat) {
  const evidence = [];
  for (const re of PATTERNS) {
    const m = chat.match(re);
    if (m) evidence.push(m[0]);
  }
  if (!evidence.length) return null;
  return {
    id: "pressure",
    title: "Tekanan / ultimatum / ancaman",
    severity: "medium",
    weight: 35,
    evidence: [...new Set(evidence)],
    explanation:
      "Ada desakan waktu, ultimatum, atau ancaman reputasi. Tekanan dipakai agar kamu memutuskan sebelum sempat memeriksa. Pembeli jujur memberi waktu untuk verifikasi — perlambat, jangan percepat.",
  };
}
