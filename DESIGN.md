# SandGIS, arah desain v6.8z58

Design Read: aplikasi GIS berbasis peta untuk surveyor dan analis tambang, bahasa Indonesia, gaya app shell ribbon. Dial: ENERGY 2 / RHYTHM 1 / MOTION 1.

- Warna: permukaan putih netral (terang) dan grafit netral (gelap). Satu aksen hijau kalem: #2F6B4A (terang), #8FC4A5 (gelap). Aksen dipakai hemat: tombol Generate Peta, garis tab aktif, fokus, pilihan. Alasan: hijau tetap jadi identitas, tetapi tidak mendominasi.
- Token ada di blok `sg-design-z58` (satu sumber kebenaran). Jangan menulis hex hijau di CSS lain, pakai `var(--sg)` dan `rgba(var(--sg-rgb),a)`.
- Teks peringatan dan galat: `--t-warn`, `--t-err`. Lencana GPS memakai latar yang lolos 4.5:1.
- Huruf: Inter UI, tidak ada teks di bawah 11 px.
- Target sentuh: 44 px di layar sentuh, 30 sampai 32 px untuk mouse.
- Fokus: cincin 2 px aksen di semua kontrol (`:focus-visible`).
- Gerak: 0.14 detik, satu kurva, mati bila `prefers-reduced-motion`.
- Warna data layer (palet pengguna) sengaja tidak diubah.
- Bilah atas (v6.8z75): tinggi 48 px, semua kontrol 32 px di satu garis tengah. Urutan: berkas, tab, cari, status, tema, Generate. Tab aktif ditandai garis 2 px di tepi bawah bilah.
- Ikon: satu makna satu ikon. Lembar peta dengan alur sungai = tab peta, halaman = layout dan Generate, bola dunia = peta dasar, folder = project. Garis 1.6 sampai 1.8, sudut membulat, tanpa emoji.
- Tab dokumen: tab aktif menyatu dengan bidang kerja dan ikonnya berwarna aksen.
