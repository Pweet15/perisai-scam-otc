// Detektor: link P2P / marketplace tidak dikenal.
// Jaringan penipu mendorong korban ke situs "P2P" buatan mereka sendiri.
const KNOWN_BAD_DOMAINS = ["p2p.interlinkverse.com"];
const TRUSTED_DOMAINS = [
  "binance.com",
  "okx.com",
  "bybit.com",
  "coinbase.com",
  "kraken.com",
  "tokocrypto.com",
  "indodax.com",
  "pintu.co.id",
  "etherscan.io",
  "bscscan.com",
  "arbiscan.io",
  "basescan.org",
];

const URL_RE = /(?:https?:\/\/)?(?:www\.)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)(?:\/[^\s]*)?/gi;

export function detectFakeMarketplace(chat) {
  const evidence = [];
  let knownBad = false;

  for (const m of chat.matchAll(URL_RE)) {
    const domain = m[1].toLowerCase();
    if (KNOWN_BAD_DOMAINS.some((d) => domain === d || domain.endsWith("." + d))) {
      knownBad = true;
      evidence.push(`domain penipu dikenal: ${domain}`);
      continue;
    }
    const looksLikeMarketplace = /(p2p|market|escrow|rekber|trade|exchange|otc)/.test(domain);
    const trusted = TRUSTED_DOMAINS.some(
      (d) => domain === d || domain.endsWith("." + d)
    );
    if (looksLikeMarketplace && !trusted) {
      evidence.push(`link marketplace tidak dikenal: ${domain}`);
    }
  }

  if (!evidence.length) return null;
  return {
    id: "fake-marketplace",
    title: knownBad
      ? "Link situs P2P penipu yang dikenal"
      : "Link marketplace/P2P tidak dikenal",
    severity: knownBad ? "critical" : "high",
    weight: knownBad ? 100 : 60,
    evidence: [...new Set(evidence)],
    explanation:
      "Pembeli mendorong transaksi lewat situs P2P/marketplace yang tidak dikenal. Situs seperti ini dibuat penipu sendiri: tampilannya meyakinkan, tetapi saldo dan 'escrow' di dalamnya fiktif, dan sering berujung permintaan seed phrase. Transaksi hanya lewat platform resmi yang kamu kenal, atau escrow/rekber pilihanmu sendiri.",
  };
}
