// Detektor: token bayaran palsu (kontrak tidak resmi / nama homoglyph).
// Kasus nyata: "USDT" palsu berhuruf Cyrillic dari kontrak acak, harga $0.

// Kontrak stablecoin resmi yang dikenal (huruf kecil untuk perbandingan).
export const OFFICIAL_CONTRACTS = {
  "0x55d398326f99059ff775485246999027b3197955": "USDT (BSC)",
  "0x8ac76a51cc950d9822d68b83fe1ad97b32cd580d": "USDC (BSC)",
  "0xdac17f958d2ee523a2206206994597c13d831ec7": "USDT (Ethereum)",
  "0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48": "USDC (Ethereum)",
  "0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9": "USDT (Arbitrum)",
  "0xaf88d065e77c8cC2239327C5EDb3A432268e5831": "USDC (Arbitrum)",
  "0x833589fcd6edb6e08f4c7c32d4f71b54bda02913": "USDC (Base)",
};

const ADDRESS_RE = /0x[0-9a-fA-F]{40}/g;
// Huruf Cyrillic / karakter mirip Latin yang sering dipakai memalsukan nama token.
const HOMOGLYPH_RE = /[Ѐ-ӿ]/;

export function detectFakeToken(chat) {
  const evidence = [];
  const lower = chat.toLowerCase();

  // Nama token mengandung huruf Cyrillic (mis. "UЅⅮT").
  for (const token of chat.split(/\s+/)) {
    if (HOMOGLYPH_RE.test(token) && token.length <= 12) {
      evidence.push(`nama token mencurigakan: ${token}`);
    }
  }

  // Alamat kontrak disebut bersama klaim pembayaran stablecoin,
  // tapi bukan kontrak resmi mana pun.
  const mentionsStable = /\b(usdt|usdc|tether)\b/i.test(chat) || HOMOGLYPH_RE.test(chat);
  const addresses = chat.match(ADDRESS_RE) || [];
  const unknown = addresses.filter(
    (a) => !OFFICIAL_CONTRACTS[a.toLowerCase()]
  );
  if (mentionsStable && unknown.length) {
    evidence.push(...unknown.map((a) => `kontrak tidak dikenal: ${a}`));
  }

  if (!evidence.length) return null;
  return {
    id: "fake-token",
    title: "Token bayaran diduga palsu",
    severity: "critical",
    weight: 100,
    evidence: [...new Set(evidence)],
    explanation:
      "Pembayaran diklaim dalam USDT/USDC, tetapi alamat kontraknya bukan kontrak resmi, atau nama tokennya memakai huruf tiruan (homoglyph). Token seperti ini bisa dibuat siapa saja dengan suplai berapa pun dan harganya nol — terlihat seperti sudah dibayar, padahal tidak bernilai. Cek kontrak di explorer sebelum percaya bukti transfer apa pun.",
  };
}
