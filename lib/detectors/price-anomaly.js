// Detektor: harga tawaran jauh di atas harga pasar acuan.
// Tawaran 17x–1000x harga pasar adalah umpan klasik agar korban
// mengabaikan tanda bahaya lain. >20x = bahaya, 5–20x = waspada.

// Pola harga per token: "$0.05", "0.05 USDT per ITLG", "$3/ITLG", "Rp100 per token" (diabaikan, mata uang beda).
const PRICE_PATTERNS = [
  /\$\s*([0-9]+(?:[.,][0-9]+)?)\s*(?:per|\/)\s*(?:itlg|token|coin)?/gi,
  /([0-9]+(?:[.,][0-9]+)?)\s*(?:usdt|usdc|usd|\$)\s*(?:per|\/)\s*(?:itlg|token|coin)/gi,
  /(?:price|harga|offer|tawaran|pay|bayar)[^0-9$]{0,20}\$\s*([0-9]+(?:[.,][0-9]+)?)/gi,
];

export function extractOfferedPrices(chat) {
  const prices = [];
  for (const re of PRICE_PATTERNS) {
    for (const m of chat.matchAll(re)) {
      const value = parseFloat(m[1].replace(",", "."));
      if (Number.isFinite(value) && value > 0) prices.push(value);
    }
  }
  return prices;
}

export function detectPriceAnomaly(chat, referencePrice) {
  if (!referencePrice || referencePrice <= 0) return null;
  const prices = extractOfferedPrices(chat);
  if (!prices.length) return null;

  const highest = Math.max(...prices);
  const ratio = highest / referencePrice;
  if (ratio < 5) return null;

  const extreme = ratio >= 20;
  return {
    id: "price-anomaly",
    title: extreme
      ? "Harga tawaran jauh di atas pasar"
      : "Harga tawaran di atas pasar",
    severity: extreme ? "high" : "medium",
    weight: extreme ? 70 : 40,
    evidence: [
      `tawaran $${highest} vs harga pasar acuan $${referencePrice} (${ratio.toFixed(0)}x)`,
    ],
    explanation:
      "Pembeli tak dikenal yang menawarkan harga berkali-kali lipat di atas harga pasar hampir selalu memakai harga tinggi sebagai umpan, bukan kemurahan hati. Semakin tidak masuk akal harganya, semakin besar kemungkinan ada jebakan di langkah berikutnya (kirim dulu, token palsu, atau phishing).",
  };
}
