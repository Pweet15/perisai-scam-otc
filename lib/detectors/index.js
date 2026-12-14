// Titik masuk detektor pola rule-based.
// Setiap detektor mengembalikan temuan {id, title, severity, weight,
// evidence, explanation} atau null bila polanya tidak ditemukan.
import { detectSeedPhrase } from "./seed-phrase.js";
import { detectFakeToken } from "./fake-token.js";
import { detectSendFirst } from "./send-first.js";
import { detectEscrowRefusal } from "./escrow-refusal.js";
import { detectPriceAnomaly } from "./price-anomaly.js";
import { detectFakeMarketplace } from "./fake-marketplace.js";
import { detectFakeProof } from "./fake-proof.js";
import { detectPressure } from "./pressure.js";

/**
 * @param {string} chat teks percakapan pembeli
 * @param {{referencePrice?: number}} options harga pasar acuan per token (USD)
 * @returns {Array} daftar temuan, terurut dari paling berat
 */
export function runDetectors(chat, options = {}) {
  const findings = [
    detectSeedPhrase(chat),
    detectFakeToken(chat),
    detectSendFirst(chat),
    detectFakeMarketplace(chat),
    detectEscrowRefusal(chat),
    detectPriceAnomaly(chat, options.referencePrice),
    detectFakeProof(chat),
    detectPressure(chat),
  ].filter(Boolean);

  return findings.sort((a, b) => b.weight - a.weight);
}
