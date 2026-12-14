// Detektor: permintaan seed phrase / recovery phrase / private key.
// Tidak ada alasan sah untuk meminta ini — sinyal BAHAYA langsung.
const PATTERNS = [
  /seed\s*phrase/i,
  /recovery\s*phrase/i,
  /mnemonic/i,
  /private\s*key/i,
  /12\s*[-–—]?\s*24\s*(words?|kata)/i,
  /(frasa|kata)\s*pemulihan/i,
  /enter\s+your\s+(seed|recovery|mnemonic)/i,
  /masukkan\s+(seed|frasa|kata\s*pemulihan)/i,
];

export function detectSeedPhrase(chat) {
  const evidence = [];
  for (const re of PATTERNS) {
    const m = chat.match(re);
    if (m) evidence.push(m[0]);
  }
  if (!evidence.length) return null;
  return {
    id: "seed-phrase",
    title: "Meminta seed phrase / private key",
    severity: "critical",
    weight: 100,
    evidence: [...new Set(evidence)],
    explanation:
      "Pembeli meminta seed phrase, recovery phrase, atau private key. Tidak ada layanan P2P atau marketplace resmi yang meminta ini — siapa pun yang memegang seed phrase memegang seluruh isi wallet. Jangan klik link-nya, jangan masukkan apa pun.",
  };
}
