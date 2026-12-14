import "./globals.css";

export const metadata = {
  title: "Perisai Scam OTC — Cek Chat Pembeli Sebelum Kirim Token",
  description:
    "Tempel chat pembeli OTC, dapatkan skor risiko scam, alasan yang jelas, dan draf balasan aman. Fireworks Ultra-fast Buildathon 2026.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1220",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
