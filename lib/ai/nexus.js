// Antarmuka analisis AI via Fireworks Nexus.
//
// STATUS (12 Des 2026, persiapan): STUB. Integrasi asli dikerjakan
// Senin 14 Des 2026 setelah kupon Nexus builder tiba (daftar Nexus
// memakai email yang sama dengan registrasi buildathon).
// Pemakaian Nexus yang terverifikasi adalah syarat kelayakan hadiah,
// jadi semua panggilan AI harus lewat sini — tidak ada provider lain.
//
// Kontrak fungsi ini sudah final supaya UI/API tidak berubah saat
// integrasi asli masuk:
//   analyzeWithNexus({ chat, asset, referencePrice, findings })
//     -> { available: boolean, summary?: string, extraFindings?: Array,
//          replyDraft?: {id, en}, model?: string, reason?: string }

export function nexusConfigured() {
  return Boolean(process.env.NEXUS_API_KEY && process.env.NEXUS_BASE_URL);
}

export async function analyzeWithNexus({ chat, asset, referencePrice, findings }) {
  if (!nexusConfigured()) {
    return {
      available: false,
      reason:
        "Analisis AI via Fireworks Nexus belum aktif (menunggu kupon builder, 14 Des 2026). Hasil di bawah dari detektor pola lokal.",
    };
  }

  // TODO (14 Des 2026): panggil model open weights lewat Nexus.
  // - Endpoint & format request mengikuti dokumentasi Nexus saat akun aktif.
  // - Prompt: nilai chat pembeli OTC, kembalikan JSON
  //   {summary, extraFindings, replyDraft} dalam Bahasa Indonesia.
  // - Simpan bukti pemakaian (redacted, tanpa API key) untuk submission.
  // - Kegagalan AI tidak boleh menggagalkan analisis: fallback ke
  //   hasil detektor lokal dengan available:false.
  void chat;
  void asset;
  void referencePrice;
  void findings;
  return {
    available: false,
    reason: "Integrasi Nexus belum diimplementasikan (jadwal: 14 Des 2026).",
  };
}
