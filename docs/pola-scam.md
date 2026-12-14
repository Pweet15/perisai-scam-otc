# Pola Scam OTC — bahan fitur deteksi

Dokumen ini merangkum pola penipuan dari kasus nyata yang dihadapi Joki
saat menjual ITLG OTC (Desember 2026). Ini **bahan fitur**, bukan kode final:
saat build (14–20 Des), pola-pola ini diimplementasikan sebagai detektor
rule-based di `lib/detectors/` + prompt analisis AI via Nexus.

Harga acuan: harga executable ITLG saat itu **$0,002–$0,003** per token.
Semua harga di bawah dibandingkan dengan acuan itu.

## 1. Phishing seed phrase ("aktivasi P2P")

- **Kasus:** Rodrigo Iamashita (8 Des 2026).
- **Pola:** pembeli mengirim "panduan aktivasi P2P" lewat situs
  `p2p.interlinkverse.com`; langkah 6 meminta korban memasukkan
  12–24 kata recovery phrase di website.
- **Tanda:** ada link eksternal + instruksi memasukkan seed phrase /
  recovery phrase / private key di mana pun. **Tidak ada alasan sah**
  untuk meminta seed phrase.
- **Respons aman:** tolak, jangan klik, jangan masukkan apa pun.

## 2. Token palsu — USDT homoglyph

- **Kasus:** Saleh Sule (9 Des 2026).
- **Pola:** "membayar" 5.000 ITLG ($250) dengan token bernama "UЅⅮT"
  (huruf Cyrillic yang mirip U-S-D-T), kontrak
  `0xfa2e01c1a953839fe8d63b090131235f6ad98888`, suplai 1 miliar,
  harga $0,00. USDT asli BSC: `0x55d398326f99059fF775485246999027B3197955`.
- **Tanda:** token bayaran bukan dari kontrak resmi; nama token mirip tapi
  ada karakter aneh; suplai/holder tidak wajar; harga token $0.
- **Deteksi:** cek alamat kontrak bayaran lawan daftar kontrak resmi
  (USDT/USDC/BNB) sebelum percaya bukti transfer.

## 3. Bukti bayar palsu

- **Kasus:** Mary | InterLink Global (9 Des 2026).
- **Pola:** menawarkan $3/ITLG (1.000x harga pasar), mengirim screenshot
  bukti pembayaran yang dibuat-buat, lalu memaksa transaksi lewat
  "P2P marketplace".
- **Tanda:** harga jauh di atas pasar + screenshot sebagai satu-satunya
  bukti + desakan pindah ke platform tertentu. Screenshot bisa dibuat
  siapa saja — bukti sah hanya transaksi on-chain yang bisa dicek di
  explorer.
- **Respons aman:** minta tx hash, cek sendiri di explorer, jangan percaya
  screenshot.

## 4. Send-first / test transfer

- **Kasus:** Coin Dealers (9 Des 2026).
- **Pola:** setelah setuju escrow, menuntut Joki kirim dulu test
  1.000 ITLG "untuk verifikasi" (alasan: rugi $30 kemarin).
- **Tanda:** pihak yang seharusnya bayar justru minta dikirimi token dulu,
  dengan alasan apa pun (verifikasi, test, kepercayaan).
- **Aturan keras:** penjual TIDAK PERNAH kirim token sebelum bayaran
  diterima atau escrow terisi.

## 5. Menolak pay-first dan escrow

- **Kasus:** Coin Dealers (9 Des 2026).
- **Pola:** menolak bayar dulu, menolak escrow yang ditunjuk penjual,
  lalu mundur dengan alasan "guild guidelines".
- **Tanda:** pembeli menolak dua-duanya (bayar dulu ATAU escrow) —
  artinya dia tidak berniat membayar sama sekali.
- **Respons aman:** tawarkan hanya dua opsi itu; bila keduanya ditolak,
  akhiri negosiasi.

## 6. Harga jauh di atas pasar

- **Kasus:** Rhys Escobar $1 lalu $0,50/ITLG; Mary $3/ITLG; Saleh $0,05/ITLG.
- **Pola:** tawaran 17x–1.000x harga executable ($0,002–$0,003).
  Harga tinggi dipakai sebagai umpan agar korban mengabaikan tanda lain.
- **Tanda:** harga >5x harga pasar acuan = waspada; >20x = bahaya.
- **Catatan:** tawaran tinggi dari pembeli tak dikenal hampir selalu umpan,
  bukan kemurahan hati.

## 7. P2P marketplace palsu / script yang sama

- **Kasus:** Rodrigo + Rhys Escobar (8 Des 2026).
- **Pola:** pembeli mendorong situs "P2P" yang sama dan memakai naskah
  yang sama (termasuk kalimat "How come?" saat diberitahu wallet tidak
  punya opsi P2P) — indikasi jaringan penipu yang sama.
- **Tanda:** link marketplace yang tidak dikenal + naskah yang kaku dan
  berulang + tidak bisa menjelaskan saat ditanya balik.
- **Deteksi:** domain marketplace dicek lawan daftar resmi; pola kalimat
  yang sama di banyak chat = sinyal jaringan.

## 8. Tekanan & ancaman

- **Kasus:** Saleh Sule (9 Des 2026).
- **Pola:** setelah gagal, menekan dan mengancam akan memposting Joki
  sebagai scammer.
- **Tanda:** ancaman reputasi / desakan "sekarang juga" / ultimatum.
  Pembeli jujur tidak mengancam.

## Ringkasan sinyal → level risiko (draf)

| Sinyal | Bobot |
|---|---|
| Minta seed phrase / private key | BAHAYA langsung |
| Token bayaran kontrak tidak resmi | BAHAYA langsung |
| Minta kirim token dulu | BAHAYA langsung |
| Tolak pay-first DAN escrow | BAHAYA |
| Harga >20x pasar | BAHAYA |
| Bukti hanya screenshot + desakan pindah platform | Waspada tinggi |
| Harga 5–20x pasar | Waspada |
| Tekanan / ancaman / ultimatum | Waspada tinggi |
| Tidak ada sinyal di atas | Aman (tetap pakai escrow/pay-first) |

Aturan penggabungan final (skor 0–100) ditentukan saat build, setelah uji
dengan contoh chat kasus nyata.
