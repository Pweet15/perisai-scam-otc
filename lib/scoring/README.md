# lib/scoring/ — penghitung skor risiko

`score.js`: menggabungkan temuan detektor (dan nanti analisis AI Nexus)
menjadi skor 0–100 + level Aman (<30) / Waspada (30–69) / Bahaya (>=70).
Satu temuan kritis menaikkan skor ke minimal 90.
`LEVEL_ADVICE` berisi saran tindakan per level untuk UI.
