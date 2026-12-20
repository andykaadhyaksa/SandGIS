## v6.8z31 — BERKAS ASLI IKUT TERSIMPAN: file .sandgis kini paket ZIP (project.json + manifest.json + assets/) yang membawa semua berkas yang pernah di-upload — SHP (+DBF/PRJ), DXF (biasa & mode besar), KMZ/KML, GPKG, TIF (+CLR) dan foto drone (+world file). DXF mode besar, TIF dan foto drone yang dulu "harus diunggah ulang" kini dimuat ulang otomatis dari berkas tersimpan beserta gaya & urutan layernya. File project lama (JSON) tetap bisa dibuka; bila tidak ada berkas asli, project tetap disimpan sebagai JSON polos. Menu Project › Berkas Terlampir menampilkan & mengunduh berkas asli. Autosave ke file terhubung dibatasi tiap 3 menit bila berkas asli > 30 MB. Batasan: GDB (folder) belum dibundel (fitur tetap tersimpan); layer berat pada peta tambahan (multi-peta) tidak dimuat otomatis.

# Sand GIS (PWA) — v6.8z7

## v6.8z30 — DXF SOLID DI PETA 2D: panel Layer DXF kini punya "Tampilan DXF di peta": Garis (bawaan) · Solid — Realistic (menutupi garis) · Solid + garis (solid di bawah garis DXF), plus transparansi. Memakai pembangun mesh yang sama dengan 3D Medan (3DFACE, polyface, MESH, TIN dari garis bench/kontur, kolam) dan digambar berbayang (cahaya dari barat laut). Otomatis diperbarui saat layer/warna/layer CAD diubah; pilihan ikut tersimpan di .sandgis. Belum ikut dicetak di Generate Peta

## v6.8z29 — NAMA / TEKS PADA DXF: tiap layer DXF kini punya tombol 🔤 (Nama / teks pada DXF). Ketik nama → muncul di TENGAH DXF; bisa digeser langsung di peta (drag), klik nama untuk edit cepat (teks, ukuran, warna, tebal, kembalikan ke tengah, hapus), atau edit lewat panel di daftar layer. Bisa lebih dari satu nama per DXF. Semua langkah bisa Undo/Redo (Ctrl+Z/Ctrl+Y), tersimpan di file .sandgis (DXF mode besar/tile tidak ikut tersimpan, seperti sebelumnya), tampil di Layout dan ikut hasil unduh PNG/PDF

## v6.8z28 — Animasi hujan & genangan 3D benar-benar menempel ke medan: alur aliran, genangan, jejak aliran dan riak kini dirender sebagai layer NATIVE MapLibre (line/fill) yang di-drape ke medan — mekanisme yang sama dengan wireframe/basemap dan solid DXF "menempel" (v6.8z13) — bukan lagi layer WebGL kustom dengan tinggi absolut (yang tidak bisa pas dgn mesh medan; sebab melayangnya). Genangan = poligon sel ber-level; air naik = filter level per genangan (≈4×/dtk). Garis tetesan yang masih jatuh digambar di kanvas 2D (dasar dari map.project()). Analisis hidrologi (arah aliran, cekungan) tidak berubah. Opsi "Genangan" dan "Alur & arah aliran" tetap berfungsi.

## v6.8z7c — DXF + kolam buatan tampil bersamaan: (1) urutan gambar diperbaiki — kolam digambar lebih dulu dengan depth medan (terbenam/tertutup medan dengan benar), baru depth di-clear dan solid DXF digambar "di atas medan"; sebelumnya clear dilakukan lebih dulu sehingga kolam kehilangan depth medan dan tampak melayang utuh; (2) offset otomatis solid DXF direset ke 0 bila relief "Ikut kontur DXF" memuat Z dari DXF, meski ada kolam (sebelumnya aturan ini gugur bila ada kolam sehingga offset ±20 m dari medan global tetap dipakai)

## v6.8z7b — Tampilan solid DXF ala CAD "Realistic": (1) mode "Solid + garis tepi" kini menggambar hanya tepi batas dan tepi lipatan (sudut antar-permukaan > 24°), bukan semua tepi segitiga TIN, sehingga bench/lereng terbaca bersih; (2) pencahayaan memakai cahaya tetap + lampu kepala dari kamera (dua sisi) agar permukaan terbaca dari sudut mana pun; (3) "Rapat terus-menerus" tidak lagi menggeser solid bila relief "Ikut kontur DXF" aktif (medan sudah mengikuti Z mesh; offset otomatis ke medan global menyebabkan solid melayang/terbenam) — offset direset ke 0

## v6.8z7 — Stabilitas kolam 3D saat zoom / geser / putar kamera: (1) depth-bias kolam sepanjang garis pandang (bertambah dgn jarak & sudut landai) sehingga mesh medan yang kasar dan presisi depth-buffer tidak lagi menutupi solid kolam (penyebab kolam "hilang" jadi hanya poligon biru transparan); polygonOffset tidak lagi mendorong kolam menjauh; (2) carve medan konservatif: tile DEM kasar memakai nilai terendah 3×3 sampel dalam ±½ piksel, sehingga bentuk lubang konsisten di semua level zoom; (3) tile DEM yang gagal diunduh dicoba ulang 3× (sebelumnya medan jadi datar 0 m); (4) hasil tile kolam di-cache per grid. Penyetelan cepat dari konsol: `_t3d.pondBiasMul=2` (lebih kuat) atau `0` (mati)


## v6.8z6 — Kolam 3D menyatu dengan medan: DEM 3D kini menggali DAN menimbun di sekitar kolam. Di luar bibir, medan yang lebih rendah dari bidang lereng (1V:kH turun) dinaikkan sampai bidang itu, sehingga sisi hilir tidak lagi melayang dan ujung timbunan bertemu medan tepat di garis temu (dihitung dari DEM yang benar-benar tampil, bukan dari sampel terpisah). Tanggul solid lama dipakai hanya bila relief DXF dimatikan. Kontur dinding 3D dijarangkan (maks ±8 garis antara bibir dan dasar). Margin grid relief 230 m

## v6.8z5 — Kolam 3D: garis kontur interval (bibir, tiap interval kedalaman, dasar) digambar putih di atas dinding solid; status build menampilkan jumlah segmen kolam dan tanggul

## v6.8z4 — Rapatkan kolam memakai medan yang tampil di 3D (Terrarium; atau DEM TIF bila aktif), bukan DEM proyek — menghindari kolam melayang saat kedua DEM berbeda (mis. area tambang yang sudah berubah). Bias potongan medan 1 m

## v6.8z3 — Kolam 3D: tombol "Rapatkan sekarang" kini mengoreksi ELEVASI BIBIR kolam dari DEM (median tepi bibir) dan menggeser seluruh Z kolam sebesar selisihnya, lalu membangun ulang potongan medan, tanggul, dan solid. Status menampilkan elevasi lama → baru. Menangani kolam yang dibuat saat DEM tak terjangkau (elevasi sementara 100 m) sehingga melayang. Jangkauan tanggul diperbesar ke 300 m

## v6.8z2 — Kolam 3D: TANGGUL otomatis. Bila medan alami di luar bibir lebih rendah dari elevasi bibir (sisi hilir/pantai), bidang timbunan dengan kemiringan kolam ditarik keluar sampai menembus medan (DEM online), sehingga kolam tidak lagi melayang. Tombol "Rapatkan sekarang" memberi keterangan bila hanya ada kolam (Z absolut)

## v6.8z — Kolam 3D: (1) solid kolam tidak lagi ikut "Rapatkan"/geser tinggi — kolam memakai Z absolut dan medan dipotong ke Z yang sama, sehingga lantai tidak tenggelam di bawah medan; (2) di luar bibir medan dipotong dengan lereng galian (1V:kH) sampai bertemu medan alami, bukan tebing vertikal bergaris; (3) median Rapatkan hanya dari objek non-kolam

## v6.8y — Kolam 3D rapi: relief medan di sekitar kolam kini dipotong secara analitik (Z = bibir − jarak/kemiringan, dasar datar) dengan tepi halus 6 m, tanpa interpolasi kontur (sumber gerigi/duri di tepi). Medan alami tidak pernah dinaikkan, selalu 0,6 m di bawah mesh solid (tidak tembus). Garis bibir/kontur/dasar kolam disembunyikan saat mode Solid agar tidak ada garis biru/ungu yang menempel di medan. Margin grid relief diperlebar ≥14 m

## v6.8x — BUAT KOLAM (tab Edit → Kolam → Buat Kolam): pilih / klik di peta / gambar tapak atas (garis, poligon, persegi, lingkaran), isi kedalaman + kemiringan (H:V, derajat, atau %), elevasi bibir otomatis dari DEM. Sistem membuat layer bergaya DXF (bibir, kontur lereng, dasar ber-Z) + volume galian, dan di 3D Solid tampil sebagai mesh eksak (lereng planar + lantai). Kedalaman maksimum dihitung otomatis bila tapak terlalu sempit

## v6.8w — Solid: ATAP DITUTUP OTOMATIS seperti surface Civil 3D. Segitiga yang dulu dibuang (terlalu panjang / memotong garis / sliver) kini dipakai kembali bila berada di dalam batas luar: lubang terkurung ditutup, dan seluruh area di dalam garis batas terluar terisi. Opsi baru "Tutup atap" (Otomatis / Penuh / Mati) di panel Lapisan. Lantai & lubang kolam (zig-zag) tetap eksak

## v6.8v — Solid: serpihan segitiga terpisah (garis lepas di luar area utama) dibuang otomatis

## v6.8u — Solid: celah lebar antara garis atas dan pita bench ikut terisi (segitiga tanpa persilangan garis boleh sampai 600 m)

## v6.8t — Solid: area atas/celah lebar tidak lagi bolong; segitiga panjang dibuang hanya bila sisinya memotong garis bench lain (kipas), bukan sekadar karena panjang

## v6.8s — Solid: ambang panjang sisi TIN berbasis median jarak antar-garis (kipas segitiga panjang dari satu titik tidak lagi lolos) dan filter sliver lebih ketat

## v6.8r — Solid: garis tertutup yang tidak datar / berisi bench lain TIDAK lagi ditutup sebagai "pelat" (earcut); hanya lantai datar sejati yang diisi. Segitiga sliver, jembatan se-garis, dan segitiga di luar garis batas terluar dibuang

## v6.8q — Segitiga pembatas miring di lantai dihilangkan: lantai hanya diisi segitiga yang datar (selisih Z <= 0.8 m); bagian miring (ramp/lereng) memakai TIN

## v6.8p — Perbaikan segitiga salah (bidang miring) di sekat bawah: lubang lantai yang tumpang-tindih / keluar dari lantai diabaikan (earcut valid), pita lereng dipadatkan 2.5 m

## v6.8o — Lereng kolam (bibir → dasar) dibuat sebagai pita segitiga eksak (loft), sekat/baffle kolam zig-zag tampil rapi sampai sekat paling bawah

## v6.8n — Perbaikan: POLYLINE 3D tertutup (flag 70&1) kini terbaca sebagai garis tertutup (lantai & dasar kolam); isian lantai/dasar kolam eksak, TIN yang menimpanya dibuang sehingga zig-zag kolam terlihat

## v6.8m — Lantai: kolam + seluruh isinya (sekat zig-zag) tidak lagi ikut tertutup; cincin bench bersarang tidak dianggap lantai

## v6.8l — Lantai dasar diisi dengan kolam/saluran kecil di atasnya sebagai lubang (struktur zig-zag tetap terlihat)

## v6.8k — TIN dari garis: lantai/dasar (garis tertutup terdalam) otomatis ditutup (earcut)

## v6.8j — TIN dari garis bench kini juga untuk DXF besar (mode tile): POLYLINE 3D / 2D beralamat Z dan LWPOLYLINE (elevation) dibaca langsung dari berkas

## v6.8i — Solid: bila DXF tidak punya mesh tetapi berisi garis bench/kontur ber-Z, permukaan TIN dibentuk otomatis (Delaunay, jembatan antar area dibuang)

## v6.8h — Solid: urutan layer dijaga otomatis (selalu setelah layer raster/garis/area) sehingga tidak tertimpa medan saat overlay/basemap diubah

## v6.8g — Solid: rapat ke medan hanya SEKALI (bawaan) agar tidak bergoyang; "Rapat terus-menerus" jadi opsi

## v6.8f — Solid: opsi "Tampil di atas medan" (default aktif) agar bagian di bawah tanah asli tidak terkubur

## v6.8e — Solid: "Rapat otomatis ke medan" (default aktif) agar objek tidak bergeser/melayang saat kamera diputar

## v6.8d — Solid: slider "Geser tinggi solid" + tombol "Rapatkan ke medan"; relief "Ikut kontur DXF" kini ikut membaca tepi mesh 3DFACE/polyface/MESH

## v6.8c — Mode Solid juga untuk DXF besar (mode tile): mesh 3DFACE / polyface / MESH dibaca langsung dari berkas

## v6.8b — Mode Solid juga membaca polyface mesh (POLYLINE bermesh) dan menampilkan jenis objek bila tidak ada permukaan

## v6.8 — Tampilan DXF 3D "Realistic" (3D Medan)
- Panel **Lapisan → Data aplikasi → Tampilan DXF 3D**: *Garis (wireframe)* / *Solid — Realistic* / *Solid + garis tepi*.
- Permukaan 3DFACE (TIN/mesh) digambar solid dengan pencahayaan seperti visual style Realistic di CAD; mengikuti eksagerasi relief.
- Pilihan **Warna solid** (atau *Otomatis* = warna layer).
- Hanya untuk layer DXF kecil yang berisi 3DFACE (maks ±300 ribu segitiga); DXF besar/polyline tidak berubah.

## v6.7 / v6.7b (2026-12-12)
- Kontur TIF dipercepat: ringkas raster ke ~2,5 jt sel, Web Worker + progres, garis disederhanakan, digambar via Canvas. Pilihan "Detail" (Cepat/Normal/Tinggi) di panel kontur.
- Skema warna baru "Hipsometrik (cyan–hijau–kuning–oranye)"; Hillshade 2D lebih cepat dan memakai blend multiply.
- Dukungan palet ArcGIS `.clr`: pilih `Lidar.tif` + `Lidar.tif.clr` sekaligus di panel TIF → tampil dengan warna asli palet (indeks tertinggi berwarna putih = transparan). Raster tematik dibaca mode "terdekat" agar kelas tidak tercampur.
- v6.7c: file .clr kini juga diterima oleh drag & drop global (seret TIF + CLR sekaligus ke jendela mana pun).
- Catatan: raster tematik berpalet bukan DEM — kontur dari layer ini tidak bermakna; pakai DEM elevasi untuk kontur.


## v6.5 (2026-12-11): Luas DXF + batas Thiessen dari DXF
- **Luas DXF** (ribbon Analisis > Terrain & KMZ > "Luas DXF", atau tombol 📐 di kartu layer DXF): panel samping (peta tetap bisa dipakai) yang membaca luas semua poligon tertutup di DXF: polyline tertutup (termasuk yang ujungnya bertemu), CIRCLE, ELLIPSE, SPLINE tertutup, SOLID/3DFACE, dan HATCH (lubang dikurangkan).
- Berfungsi juga untuk DXF **mode tile / file besar**: berkas asli dibaca ulang hanya saat dibutuhkan.
- Luas elipsoid WGS84 (eksak), luas bidang UTM (sepadan perintah AREA AutoCAD), luas permukaan 3D untuk 3DFACE, keliling. Lingkaran/elips dihitung eksak (πr², πab).
- Ringkasan per layer CAD × jenis (centang untuk menyertakan), tabel poligon terurut dari terbesar, klik baris untuk zoom, **Klik di peta** untuk membaca luas poligon di titik klik, salin ke Excel, ekspor .xlsx, dan "Jadikan poligon gambar".
- **Thiessen**: pilihan batas kini mencakup layer DXF (juga mode tile). Pilih layer CAD (mis. BATAS_DAS) dan poligonnya: terbesar, semua, atau satu poligon tertentu.
- **Thiessen, banyak objek batas**: tombol "＋ Tambahkan ke daftar batas" memungkinkan beberapa batas sekaligus (campur layer DXF/SHP/poligon gambar, beberapa layer CAD atau poligon dari satu DXF). Daftar kosong = memakai satu pilihan seperti sebelumnya. Poligon batas yang tumpang-tindih dihitung ganda.
- Sistem koordinat DXF kini tersimpan bersama proyek (`dxfCrs`).
- **Peta 3D Medan, antarmuka dirapikan**: panel samping dibagi empat tab (Peta, Lapisan, Kamera, Ukur) dengan daftar satu kolom, sakelar, dan ikon garis; tanpa emoji. Bilah status menampilkan koordinat, elevasi, zoom, kemiringan, arah, ketinggian kamera.
- **Peta dasar hillshade / relief (baru)**, dihitung langsung dari DEM: Hillshade abu-abu (multi-arah, seperti peta relief CAD/GIS), Hillshade abu-abu + kontur, Relief kertas, Hillshade gelap, Hipsometrik (warna ketinggian), Hipsometrik + kontur, Kemiringan lereng. Interval kontur (otomatis atau 1–500 m) dan eksagerasi bayangan bisa diatur. Bila "Ikut DEM (TIF)" atau "Ikut kontur DXF" aktif, bayangan dan kontur memakai DEM itu (bukan DEM global), sampai zoom 17.
- Overlay baru: Bayangan relief multi-arah dan Kontur dari DEM (transparan, bisa ditumpuk di atas citra satelit), plus Hillshade Esri, jalan, label, OpenSeaMap, Blue Marble.
- **Peta dasar total 38 pilihan** (satelit, jalan, gelap/minimal, topografi, relief, laut), kolom cari, pilihan terakhir diingat, kecerahan/saturasi/kontras.
- **Kamera**: slider kemiringan/arah, preset, orbit. **Tangkap** ke PNG. **Ukur** jarak (datar, permukaan, tanjakan/turunan, profil) dan luas. Grid koordinat. Elevasi kursor kini dibagi eksagerasi.
- Catatan: layanan peta pihak ketiga (Google, CARTO, OpenTopoMap, dll.) memerlukan internet dan tunduk pada ketentuan penyedianya.
- Catatan: luas sel Thiessen dan poligon gambar masih memakai rumus datar lama (selisih ± +0,6% dari luas elipsoid di dekat ekuator). Garis-garis LINE terpisah tidak dirangkai otomatis menjadi poligon.
- Kode baru: blok `sg-v65-dxfarea-css` dan `sg-v65-dxfarea` di akhir `index.html`. sw.js VERSION `sandgis-v6.5-20261211`.

## v6.4 (2026-12-08): konversi DXF → SHP diperbaiki
Masalah di v6.3: SHP hasil menu Data > Konversi Format File tidak terbaca seperti DXF aslinya. Penyebabnya:
- dialog konversi memakai pembaca DXF sederhana sendiri (bukan pembaca yang dipakai peta): CIRCLE, ARC, ELLIPSE, POLYLINE lama, blok (INSERT) tidak terbaca, nilai header ikut jadi titik, teks jadi garis nol;
- poligon ditulis rusak (koordinat NaN), sehingga seluruh file poligon gagal dimuat;
- koordinat UTM (meter) ditulis dengan .prj WGS84 (derajat), jadi gambar jatuh di tempat yang salah;
- tidak ada file .shx (QGIS/ArcGIS menolak), kolom DBF semua teks 20 karakter.

Perbaikan:
- Dialog konversi DXF kini memakai pembaca yang sama dengan peta (blok, DIMENSION ikut), ditambah HATCH sebagai poligon (termasuk lubang).
- Panel "Pengaturan DXF" di dialog: sistem koordinat terdeteksi otomatis (UTM/WGS84/lokal) dan bisa diganti, zona UTM, koordinat SHP keluaran (WGS84 atau tetap UTM dengan .prj UTM yang benar), pilihan HATCH, teks, polyline tertutup tetap garis (kontur), pisah file per layer CAD. Ringkasan jumlah entitas per tipe dan entitas yang dilewati.
- Penulis SHP baru: .shp + .shx + .dbf + .prj + .cpg, poligon/multipoligon dengan lubang dan orientasi cincin sesuai spesifikasi ESRI, PolyLineZ/PolygonZ bila ada elevasi, kolom angka sebagai angka, teks UTF-8, nama kolom unik. Berlaku juga untuk GeoJSON/KML/CSV → SHP.
- Pembaca DXF (juga untuk peta): busur di polyline (bulge) digambar sebagai busur, SPLINE sebagai kurva, ARC/LWPOLYLINE cermin (extrusion -Z) di posisi benar, TEXT kini tampil, 3DFACE dan SOLID terbaca, entitas paper space (kop/layout) dilewati.
- Tombol format output tampil (nonaktif) sebelum file dipilih, tidak lagi kosong.
- Kode baru: blok `sg-v64-cv-css` dan `sg-v64-cv` di akhir `index.html`. Fitur lain tidak diubah. sw.js VERSION `sandgis-v6.4-20261208`.

Belum didukung: entitas 3D solid/region/mesh ACIS (3DSOLID, REGION, BODY, SURFACE, MESH), LEADER/MLEADER, gambar raster (IMAGE), atribut blok (ATTRIB) belum jadi kolom, HATCH di dalam blok, bobot SPLINE rasional (dibaca sebagai non-rasional). HATCH di tampilan peta biasa tetap butuh "Mode detail penuh (tile)".

## v6.2 (2026-12-05): perbaikan dialog Profil & Penampang Sungai
- Dialog Profil elevasi / Penampang melintang tampil rusak (grafik profil hilang, keterangan melebar ke samping, penampang terlalu besar, tombol bawah bertumpuk). Penyebab: nama kelas dialog (.sgp-b, .sgp-f, .sgp-h, .sgp-t, .sgp-note, .sgp-in) sama dengan gaya tombol/form popup lain, sehingga badan dialog ikut bergaya tombol setinggi 34 px. Gaya dialog kini dikunci di bawah #sgp-modal. Perhitungan tidak berubah.

## Yang baru di v6.1 (2026-12-05): ekspor Segmentasi Sungai ke RiverLoad
- Panel **Segmentasi Sungai** punya kartu baru **Ekspor ke RiverLoad** (muncul setelah Hitung Segmentasi). Tombol **Simpan file .riverseg** menyimpan satu file JSON berisi:
  - garis tengah hulu→hilir (lng, lat, jarak dari hulu, elevasi DEM),
  - segmen (jarak dari–sampai, panjang, elevasi ujung, kemiringan dari profil DEM yang dihaluskan),
  - penampang melintang DEM tiap segmen (di tengah segmen; offset dari as, + = kanan menghadap hilir; elevasi; thalweg),
  - titik/marker dalam jarak tertentu dari as sungai (jarak dari hulu, tepi kiri/kanan menghadap hilir, jarak dari as).
- Penomoran segmen di file selalu dari hulu, apa pun arah tampilan di panel.
- Tanpa DEM file tetap bisa dibuat (garis tengah, segmen, titik), hanya tanpa penampang dan elevasi.
- Catatan: DEM hanya merekam permukaan di atas air saat perekaman. Dasar sungai di bawah muka air diestimasi di RiverLoad (Manning), bukan oleh SandGIS.
- Kode baru: blok `sg-v61-riverseg` di akhir `index.html` dan satu baris `window.__sgpApi` di blok Profil & Penampang. Fitur lama tidak diubah.

## Yang baru di v6 (2026-12-04)
**Tampilan profesional**
- Satu set ikon garis (monokrom, ±80 ikon) menggantikan emoji di seluruh tombol, judul panel, pesan, dan popup. Teks di peta, Layout, dan file ekspor tidak diubah.
- Ribbon: ikon lebih besar (22 px) tanpa chip warna-warni; warna aksen hijau hanya saat disorot/aktif. Tombol hapus memakai ikon merah, teks normal.
- Warna "neon" lama (biru muda, ungu, pink, kuning) di panel diseragamkan ke palet aplikasi. Warna data (jenis titik, layer, legenda) tidak disentuh.
- Notifikasi baru: ikon per jenis (berhasil/peringatan/gagal), maksimal 4 bertumpuk, pesan sama tidak diulang, pesan gagal bisa ditutup dan tampil lebih lama.
- Fokus keyboard terlihat jelas, tombol nonaktif seragam, scrollbar tipis, layar pembuka lebih cepat (0,7 dtk).

**Stabilitas**
- Offline penuh: service worker kini ikut menyimpan semua pustaka CDN (Leaflet, SHP, Excel, 3D, dll.). Setelah sekali dibuka online, aplikasi bisa dibuka dan dipakai tanpa internet.
- Perbaikan service worker: halaman dengan parameter (`?survey=1`, `?shared=1`) kini tetap terbuka saat offline; cadangan fallback halaman sebelumnya tidak pernah dipakai (bug).
- Catatan error: semua error dicatat (50 terakhir) dan dijelaskan dengan bahasa jelas, tanpa membanjiri layar. Pustaka yang gagal dimuat dikenali dan disebut namanya.
- Bila pustaka peta gagal dimuat (pertama kali dibuka tanpa internet) tampil layar pemulihan dengan tombol Muat ulang, bukan aplikasi kosong.
- localStorage aman: tidak crash bila diblokir browser; peringatan sekali bila penyimpanan penuh.
- Browser diminta menyimpan data secara permanen (agar autosave tidak dihapus saat ruang disk menipis).
- **Riwayat Cadangan** (Proyek → Pemulihan): salinan project otomatis tiap 10 menit, 5 terakhir, terpisah dari autosave. Bisa dipulihkan atau diunduh sebagai `.sandgis`.
- **Diagnostik** (Setting → Sistem): versi, status offline, pustaka, ruang penyimpanan, catatan error, unduh laporan, cek pembaruan.
- Indikator **Offline** di bar atas.
- Peringatan saat menutup tab bila autosave sedang menyimpan atau gagal.

Kode v6 ada di tiga blok terpisah di `index.html`: `sg-v6-guard` (paling awal di `<head>`), `sg-v6-pro` (CSS) dan `sg-v6-ui` (paling akhir). Fitur lama tidak diubah.
Setelah deploy: buka aplikasi sekali saat online agar service worker v6 mengunduh pustaka, lalu tutup dan buka lagi.

---


Aplikasi web satu-file. Folder ini siap di-upload ke GitHub dan dipublikasikan lewat **GitHub Pages**.

## Isi
- `index.html` — aplikasi
- `sw.js` — service worker (offline + update otomatis)
- `manifest-v5.webmanifest` — pengaturan install (ikon, nama)
- `icons/` — ikon logo baru (`icon-v5-*`, `maskable`, `favicon-v5-*`)
- `.nojekyll` — agar GitHub Pages menyajikan file apa adanya

## Publikasi di GitHub Pages
1. Buat repository baru, upload **semua isi folder ini** (termasuk folder `icons` dan file `.nojekyll`) ke root repository.
2. Settings → Pages → Source: *Deploy from a branch* → Branch `main` / folder `/ (root)` → Save.
3. Buka `https://<username>.github.io/<nama-repo>/`.

## Install ke laptop
Buka alamat di atas dengan Chrome/Edge → klik ikon **Install** di kanan address bar → Install.

## Memperbarui versi lama yang sudah terinstal
1. Timpa file lama di repository dengan file baru (semua file, ikon lama `icon-v3-* / icon-v4-*` boleh dihapus).
2. Tunggu 1–2 menit sampai GitHub Pages selesai deploy.
3. Buka aplikasi terinstal (perlu internet) — update terunduh otomatis; tutup lalu buka lagi aplikasinya satu kali.
4. Bila ikon di taskbar/desktop masih lama: uninstall aplikasi (chrome://apps atau edge://apps), lalu install ulang.

Setiap rilis berikutnya: ubah `VERSION` di `sw.js` (mis. `sandgis-v5-YYYYMMDD`) agar cache lama terganti.

## Menyimpan project
- **Simpan (Ctrl+S):** pertama kali memilih lokasi & nama file `.sandgis`; selanjutnya menimpa file yang sama tanpa dialog.
- **Buka:** file yang dibuka langsung terhubung — Simpan memperbarui file aslinya.
- **Simpan sebagai (Ctrl+Shift+S):** membuat file baru; setelah itu Simpan dan Autosave menulis ke file baru tersebut.
- **Autosave** (lampu di bar atas) otomatis menulis ke file yang terhubung, selain cadangan di browser.
- Perlu Chrome/Edge (desktop). Di browser lain, Simpan mengunduh file seperti biasa.
- Setelah aplikasi ditutup lalu dibuka lagi, browser meminta izin menulis ulang — klik **Simpan** sekali.

## Edit geometri SHP
Mengubah bentuk fitur dari layer SHP yang sudah di-upload (titik, garis, poligon, multi-part, lubang poligon).
- **Mulai:** klik ✏️ pada baris layer (tab Layer atau daftar SHP), atau ribbon **Edit → Edit SHP → Edit Geometri**.
- **Pilih fitur:** klik fitur di peta. Tampil handle: ■ titik (vertex), ◦ titik tengah, ✥ geser seluruh fitur.
- **Geser titik:** seret ■. **Tambah titik:** ketuk ◦. **Hapus titik:** pilih ■ lalu ⌫ / Delete / klik kanan / klik ganda. **Hapus fitur:** tombol 🗑.
- **Snap:** menempel ke titik layer lain yang terlihat (toleransi 12 px, 18 px di layar sentuh).
- **Undo/Redo:** Ctrl+Z / Ctrl+Y atau tombol ↶ ↷ (satu riwayat dengan fitur lain). **Esc:** batal pilih.
- Poligon minimal 3 titik, garis minimal 2 titik. Fitur dengan >1.500 titik: zoom in dulu agar handle muncul.
- Luas/panjang fitur terpilih ditampilkan (ellipsoid WGS84). Kolom `_LUAS_M2/_LUAS_HA` fitur yang diedit ikut dihitung ulang.
- Hasil edit tersimpan di file `.sandgis`. **Ekspor:** tombol ⤓ → Shapefile (.zip, WGS84 atau UTM) atau GeoJSON. Nilai Z tidak ikut di SHP.
- Belum ada: menambah fitur baru, edit Z per titik.

## Vercel
Upload semua isi folder ini ke ROOT project (bukan di dalam subfolder). `vercel.json` memastikan `sw.js` & manifest tidak ter-cache dan bertipe benar.
Cek setelah deploy: buka `/manifest-v5.webmanifest` (harus tampil JSON berisi `icon-v5-*`) dan `/icons/icon-v5-512.png` (harus tampil gambar).

## Ikon masih lama setelah install?
Itu berarti file manifest/ikon lama yang tersaji. Pastikan SEMUA file di zip ter-upload (bukan hanya `index.html`):
`index.html`, `sw.js`, `manifest-v5.webmanifest`, `vercel.json`, folder `icons/` (isi `icon-v5-*`).
Buka `/manifest-v5.webmanifest` di browser — harus ada `icon-v5-*`. Lalu uninstall aplikasi, Clear site data (F12 → Application → Storage), muat ulang Ctrl+Shift+R, install ulang.

## Hidrogeologi (menu Analisis → Air Tanah)
- Layer Produktivitas / Litologi Akuifer dari BIG Satu Peta (ArcGIS REST), tampil di peta dengan opasitas & legenda dari server.
- **Identifikasi klik**: klik peta → kelas akuifer, keterusan, debit di titik itu.
- **Analisis luas**: pilih tapak (SHP/DXF poligon atau poligon/persegi gambar) → luas & persen tiap kelas akuifer di dalam tapak (metode grid), ekspor Excel dan GeoJSON.
- Butuh internet. Alamat layanan bisa diganti di panel (bagian *Alamat layanan*).

### Arah aliran air tanah (tab kedua panel Hidrogeologi)
- Masukkan titik sumur/piezometer (nama, koordinat desimal/DMS, elevasi muka air tanah m dpl): ketik, tempel dari Excel, atau klik di peta. Minimal 3 titik tidak segaris.
- Hasil: arah aliran (azimut), gradien hidrolik, panah aliran, kontur muka air tanah; opsional kecepatan Darcy & rembesan bila K dan porositas diisi. Ekspor Excel & GeoJSON.
- Layer akuifer kini dipotong sesuai batas tapak (opsi *Potong sesuai batas tapak*), dan panel bisa digeser/dikecilkan.

### Gaya tampilan: Halus atau Kotak (grid sel)
Di tab *Arah Aliran Air Tanah* → grup **Tampilan di peta** → **Gaya tampilan**:
- **Halus** (bawaan): gradasi warna muka air tanah + panah tersebar + kontur.
- **Kotak (grid sel)**: peta dibagi kotak-kotak; tiap sel berwarna dan memuat satu panah arah aliran, seperti raster *Flow Direction* (kode D8: E=1, SE=2, S=4, SW=8, W=16, NW=32, N=64, NE=128). Hanya sel di dalam tapak yang digambar.
  - *Jumlah sel* (20–150 pada sisi terpanjang), *Warna sel*: kelas arah (D8) / elevasi-muka air (gradasi) / tanpa warna, *Panah di tiap sel*, *Garis tepi kotak*, warna panah, dan transparansi.
  - *Sumber arah tiap sel* (mode C, topografi): **langsung dari DEM tiap sel** (cekungan diisi, lalu lereng terjal ke 8 arah — arah bervariasi mengikuti relief) atau dari model bidang/IDW (arah seragam bila bidang).
  - Saat beralih ke Kotak, kontur, panah besar, dan kotak label dimatikan agar mirip contoh peta; beralih kembali ke Halus memulihkan pengaturan sebelumnya.
  - Ikut tampil di Layout / Generate Peta (legenda kelas otomatis), tersimpan di file `.sandgis`, dan bisa diekspor sebagai **GeoJSON kotak (sel)** dengan atribut `kode_d8`, `arah`, `elevasi_m`.

### Mode C (topografi): skala analisis
Arah aliran dari topografi **bergantung pada skala**: lereng lokal di dalam tapak bisa berlawanan dengan tren regional di sekelilingnya.
- Kisi DEM 61×61 mencakup 4× lebar tapak. Pilih **Skala analisis**: *Tapak saja* (lokal), *2×*, atau *4× (regional)*.
- Hasil menampilkan **tabel arah untuk ketiga skala** (azimut + R²) dan peringatan bila selisihnya >45°.
- Metode IDW di mode ini diganti **permukaan DEM (bilinear)**: tidak ada pola "bull's-eye" di tiap titik sampel, dan ada ukuran *Konsistensi arah* (100% = semua panah searah).
- Untuk arah yang sahih secara hidrogeologi tetap perlu muka air tanah terukur (mode A/B, ≥3 sumur/piezometer).
- Bila layer DEM proyek (TIF/DEMNAS) tidak mencakup skala yang lebih lebar, skala itu ditandai *di luar cakupan DEM terpilih* di tabel dan tidak menghentikan perhitungan; hanya skala yang dipilih wajib tercakup penuh.

## Tema hijau (selaras logo)
- Warna aksen utama diganti dari karat/oranye ke hijau logo SandGIS: `#1a7f3c` (terang) dan `#4cc06a` (gelap), aksen kedua hijau-limau.
- Latar, panel, dan garis tepi ikut condong kehijauan tipis. Mode terang/gelap tetap lewat tombol bulan di bilah atas.
- Warna data (pin survei, ikon alat gambar, palet layer SHP) sengaja tidak diubah agar tetap bisa dibedakan.
- Warna bilah browser (`theme-color`) dan manifest PWA ikut hijau; setelah deploy, hapus cache sekali agar versi baru termuat.

## Tab awal
- Saat app dibuka, ribbon langsung menampilkan tab **Data** (unggah SHP/DXF/TIF dll.), bukan Edit.

## Track GPS → layer garis
- Survey → **Mulai Tracking** merekam jalur (Kalman, jeda, perhentian). Saat **Selesai**, jalur otomatis menjadi **layer garis** di panel Layer (bisa dimatikan di Survey → Atur → "Otomatis jadikan layer garis").
- Atribut layer: Nama, Mulai, Selesai, Jarak_m, Durasi_mnt, KecKmJam, Moda, JmlTitik, ElevMin, ElevMax. Garis putus sinyal disimpan sebagai MultiLineString.
- Layer ikut tersimpan di file `.sandgis`, bisa diberi label/gaya, dipakai di Layout, dan diekspor seperti layer SHP lainnya.
- Jalur lama: Survey → Linimasa → **Jadikan layer**, atau tombol **Jalur → Layer** di ribbon Survey (semua perjalanan selesai sekaligus). Tidak menggandakan layer yang sudah ada.

## Segmentasi Sungai: profil elevasi & penampang melintang (butuh DEM)
- Setelah **Hitung Segmentasi** dan ada DEM (TIF/DEMNAS atau kontur DXF berelevasi), kartu **Profil & Penampang (DEM)** muncul di panel. Bisa juga klik garis tengah sungai (profil), baris tabel segmen, atau garis kuning batas segmen (penampang) di peta.
- **Profil elevasi:** elevasi sepanjang sungai dari hulu, batas segmen, kemiringan tiap segmen (m/km), hover sinkron dengan titik di peta, ekspor PNG/CSV.
- **Penampang melintang tiap segmen:** potongan DEM tegak lurus sungai (posisi sisi hulu/tengah/sisi hilir, lebar bisa diatur), muka air dari kedalaman manual atau dari debit (Manning), hasil lebar muka air, luas/keliling basah, jari-jari hidrolis, kecepatan, debit, Froude. Ekspor PNG, CSV penampang, dan CSV hidrolika semua segmen.
- Catatan: DEM tidak merekam dasar sungai di bawah muka air, jadi kedalaman dan luas basah bersifat indikatif. Untuk desain atau Qual2Kw, ganti dengan data ukur lapangan.

## Peta dasar: citra tambahan & riwayat citra (waktu mundur)
- Tab **Peta dasar** → grup **Riwayat Citra**: Esri Wayback, Sentinel-2 Tahunan, NASA VIIRS/MODIS Harian. Saat salah satunya aktif, kontrol waktu muncul di kiri bawah peta (pilih tanggal/tahun, tombol ◀ ▶, slider).
- **Esri Wayback** (rilis 2014→kini): daftar rilis diunduh saat dipakai (butuh internet) lalu di-cache di browser. Tanggal = tanggal rilis Esri, bukan tanggal pemotretan.
- **Sentinel-2 cloudless** (EOX) 2016–2025: mosaik tahunan ±10 m. Lisensi 2018+ CC BY-NC-SA (non-komersial).
- **NASA GIBS** harian: resolusi kasar (±250–375 m), untuk awan/asap/banjir besar.
- Citra baru lain: Esri Clarity, Esri Firefly.
- **Citra Google tidak punya parameter tanggal** pada tile-nya, jadi selalu versi terbaru. Saat peta dasar Google aktif, kontrol waktu menawarkan pindah ke sumber berarsip di atas.
- Waktu terpilih ikut tersimpan di file proyek dan terbawa ke Generate Peta.

## SHP titik → Titik SandGIS
Layer SHP bertipe titik kini punya tombol **📍 Jadikan Titik** di daftar layer: titik dikonversi jadi Titik SandGIS (jenis baru atau yang sudah ada, nama dari kolom atribut), sehingga terbaca di Layout, legenda, dan tabel titik.

## Input koordinat UTM
Bar koordinat (mode tambah titik) kini punya format **UTM (Easting / Northing)** dengan pilihan zona 46–54 dan belahan N/S. Titik dan koma desimal sama-sama dikenali.

## Tampilan: font & form titik
- Font antarmuka diganti ke **Inter** (variabel, tertanam di `index.html`, jadi tetap tampil offline; lisensi SIL OFL 1.1). Ukuran teks kecil dinaikkan ±1px. Teks di dalam peta/Layout/ekspor tetap Arial agar hasil cetak tidak berubah.
- Form tambah titik dirapikan: kartu dengan kolom Nama, pilihan format koordinat (DD/DMS/DMM/UTM) berbentuk tombol segmen, kolom koordinat bersusun, pratinjau, dan tombol "Tambahkan Titik" selebar form.

## Bar atas & ribbon: ukuran tetap
Tinggi ribbon sama di semua tab (66 px), label satu baris, tab selalu tampil penuh; bila layar sempit, ribbon digeser dengan roda mouse. Tombol Simpan sebagai / teks Autosave / teks Generate Peta berubah jadi ikon saat jendela sempit. Item Riwayat Citra digabung jadi satu dropdown di Peta dasar.

## Popup & form edit baru
- Popup titik/garis/poligon: kartu bersih (ikon berwarna, koordinat DD/DMS/UTM dengan tombol salin, tombol Edit/Hapus jelas), terbaca di mode terang & gelap.
- Tombol **Edit** membuka form modal: titik (nama, jenis, koordinat + UTM langsung, catatan) dan objek (nama, warna garis/isi, tebal, transparansi, label).
- Ikon ribbon diberi chip berwarna; titik di ribbon memakai ikon pin.
- Popup tambah titik, picker warna, dan picker bentuk didesain ulang agar konsisten (kartu rapi, grid warna dengan tanda centang, bentuk dengan ikon vektor). Status autosave: "Belum tersimpan" (tanpa titik-titik).
- Ribbon versi Inggris: label dipersingkat, ribbon otomatis memadat jika tidak muat dan memberi fade di tepi bila masih bisa digulir. Bar atas HP: satu baris ringkas (ikon saja + tombol Generate).
- Klik kanan di peta kini membuka menu khusus: di area kosong (salin koordinat DD/UTM, tambah titik per jenis, pusatkan, zoom, Google Maps), di titik (edit, bentuk, warna, salin, zoom, hapus), di garis/poligon (edit properti, edit titik sudut, profil elevasi, zoom, hapus). Esc / klik di luar menutup menu.
- Tombol salin koordinat di popup diperbaiki (fallback bila Clipboard API ditolak); teks koordinat bisa diblok dan diklik untuk menyalin.
- Popup atribut layer SHP didesain ulang (kartu rapi, daftar atribut bisa digulir). Area klik garis SHP diperlebar ±8 px agar mudah diklik.
- Poligon dengan isi transparan (0%) tidak lagi menelan klik — hanya garis tepinya yang bisa diklik, sehingga garis/titik di bawahnya mudah dipilih. Area klik garis digambar diperlebar (±13 px).
- Klik kanan tab Peta/Layout → Duplikat (salinan persis semua data: titik, garis, poligon, SHP, TIF, DXF, peta dasar, tampilan), Ubah nama, Hapus. Salinan berdiri sendiri; mengubah salah satu tidak memengaruhi yang lain.
- Pemilih garis: klik dalam ±14 px dari garis gambar manual selalu membuka popup garis tersebut, walau tertutup poligon/layer lain.
- Koordinat & boundary fitur SHP: tombol "Lihat koordinat & boundary" di popup fitur, ikon di toolbar tabel atribut (fitur terpilih/semua), dan klik kanan fitur. Menampilkan semua titik (DD/DMS/UTM), luas/keliling/panjang, titik tengah, bounding box; Salin tabel (Excel), Unduh CSV, WKT, GeoJSON.

### Layout mandiri (v5-20261123b)
Setiap tab Layout kini menyimpan sendiri basemap, posisi/zoom, simbologi titik, skala pratinjau & pengaturan Generate Peta. Pindah ke tab Peta/Layout lain atau menduplikat Layout tidak mengubahnya; tersimpan juga di file project.

### Opsi "Tanpa simbol" (v5-20261123c)
Bentuk titik kini punya pilihan "∅ Tanpa simbol": di Layout/ekspor titik tidak digambar (label & koordinat tetap), di peta utama tampil lingkaran putus-putus tipis agar masih bisa diklik.

### Perbaikan Layout baru tidak menampilkan SHP (v5-20261124a)
Layout baru kini memakai tampilan peta yang sedang dilihat saat tombol + ditekan (sebelumnya memakai posisi lama yang basi sehingga SHP/garis berada di luar bingkai).

### Anti "Aw, Snap! Out of Memory" di Layout (v5-20261124b)
Layer SHP/DXF berat (>1.500 fitur atau >25.000 vertex) di peta Layout kini digambar dengan Canvas (bukan ribuan node SVG), dan area-klik garis tidak lagi diduplikasi di Layout.


## v6.3 (5 Desember 2026)
- Segmentasi Sungai: hasil, titik hulu/hilir dan pengaturan tetap ada saat pindah menu; setelah halaman dimuat ulang, segmentasi terakhir dipulihkan saat panel dibuka (tombol Reset untuk mulai dari awal).
- Saat memilih hulu/hilir, klik pada titik/marker atau fitur lain dipakai sebagai lokasi hulu/hilir (tidak membuka popup atau aksi titik).

## v6.8z8
- Solid DXF: posisi vertikal kini dicocokkan lewat BIBIR mesh (tepi luar = temu dengan tanah asli), bukan median seluruh titik (salah untuk galian/pit → melayang/terbenam).
- "Ikut kontur DXF": Z relief DXF digeser Δ bibir agar menyambung ke medan sekitar; solid ikut digeser Δ yang sama.

## v6.8z9
- Perbaikan solid "ikut menjauh/melayang" saat zoom out: offset "Rapatkan/Rapat terus-menerus" kini dihitung dari DEM global zoom tetap (z13) pada bibir mesh dan di-cache, bukan dari terrain yang sedang dirender (berubah tiap level zoom).

## v6.8z10
- Solid DXF: koreksi vertikal per-titik. Selisih (medan global z13 − Z DXF) diukur di banyak titik bibir lalu diinterpolasi ke seluruh footprint; dipakai pada vertex solid DAN relief "Ikut kontur DXF". Bibir solid menempel ke tanah di semua sisi, stabil saat zoom.

## v6.8z11
- Solid DXF: saat kamera dekat (zoom ≥ 15.2) aplikasi mengukur medan yang benar-benar tergambar di bibir solid dan mengunci sisa selisih sebagai offset (stabil saat zoom out). Status menampilkan ringkasan koreksi bibir.

## v6.8z12
- "Rapat terus-menerus" dihapus. Diganti pilihan **Posisi solid**: (1) *Menempel ke medan (seperti wireframe)* — bawaan; tiap titik solid mengambil tinggi dari medan yang sedang tergambar, segitiga panjang dipecah ≤12 m, diperbarui otomatis saat zoom/medan berubah; (2) *Sesuai tinggi desain (Z asli)* — mode lama dengan koreksi bibir.

## v6.8z13
- Mode "Menempel ke medan": badan solid kini layer *fill* MapLibre yang di-drape ke medan (mekanisme sama dengan wireframe & basemap), pewarnaan CAD dari normal desain, garis tepi lipatan ter-drape. Menempel di semua zoom tanpa hitung ulang. Kolam buatan tetap lewat layer custom.

## v6.8z14
- Download DXF Garis & Poligon: bawaan kini **UTM (meter)** (zona otomatis dari lokasi data) agar OFFSET/jarak/luas di CAD bermakna; pilihan WGS84 (derajat) tetap ada. $INSUNITS menyesuaikan (6=meter, 0=derajat; sebelumnya header menyatakan meter padahal koordinat derajat).
- Polyline tertutup tidak lagi mengulang titik pertama di akhir (segmen panjang-nol yang mengganggu OFFSET/TRIM).

## v6.8z15
- 3D Medan: tombol "Unduh permukaan (DXF 3DFACE)" — mesh solid (TIN/loft dari kontur-bench, 3DFACE, kolam) disimpan sebagai DXF R2000 berisi 3DFACE di layer PERMUKAAN, UTM meter, Z = elevasi desain. Saat ekspor, elevasi 0 yang tertulis dianggap Z asli (parser membuang Z=0).

## v6.8z16
- Perbaikan: membuat kolam ("Buat Kolam") tidak lagi merusak tampilan 3D solid DXF lain. Penyebab: penggambar kolam memakai indeks segitiga sebagai indeks vertex (kurang ×3) → sebagian solid DXF lain ikut tergambar acak (serpihan/bergerigi).
- Relief DXF: filter-minimum konservatif tile kini hanya di sel yang terkena pemotongan kolam (sebelumnya mengikis seluruh relief DXF lain); koreksi datum (corr) tetap dipakai saat ada kolam; relief hasil interpolasi jauh (>40 m) dari data kontur asli di sekitar kolam dikosongkan.
- Kolam: elevasi bibir yang terisi otomatis dari kolam sebelumnya tidak dipakai ulang untuk tapak lain; mode Menempel merapatkan kolam baru ke medan 3D otomatis sekali.

## v6.8z17
- Perbaikan "solid melayang" pada DXF berisi garis kontur 3D tanpa 3DFACE (hasil TIN dari garis): segitiga TIN keliru dihitung sebagai "kolam" (tinggi mutlak) sehingga tidak menempel ke medan. Kini TIN diurutkan sebelum item kolam.

## v6.8z18
- DXF berisi garis kontur 3D (tanpa 3DFACE) kini tetap dibuat permukaannya (TIN) walau ada DXF lain yang punya 3DFACE di proyek yang sama; sebelumnya hilang.

## v6.8z19
- File project (.sandgis) kini juga menyimpan pengaturan 3D Medan (gaya solid, warna, eksagerasi, relief DXF, posisi solid, tutup atap, geser tinggi) dan penanda kolam (isPond); dipulihkan otomatis saat 3D Medan dibuka.
- DXF mode besar tetap tidak disimpan di file (terlalu besar); saat file dibuka muncul pemberitahuan agar diunggah ulang.

## v6.8z20
- Akar masalah "kolam/solid melayang": map.queryTerrainElevation() (MapLibre 4.x) mengembalikan elevasi RELATIF terhadap titik tengah layar, bukan absolut. Semua pembacaan medan (status kolam, cursor "Elevasi", rapatkan solid, ukur) kini memakai helper _t3dTq() yang menambahkan transform.elevation → nilai absolut.

## v6.8z21
- Mode "Menempel ke medan": kolam kini digambar draped di atas medan (seperti solid DXF lain), bukan mesh dengan tinggi mutlak → tidak bisa melayang. Garis kontur kolam ikut menempel.
- Diagnosa kolam menampilkan juga medan ALAMI (Terrarium) di bibir dan tampil 60 detik.

## v6.8z22
- Panel "Buat Kolam": tombol "Unduh DXF" → DXF kolam (UTM meter, R2000): layer KOLAM_PERMUKAAN (3DFACE dinding + lantai), KOLAM_BIBIR, KOLAM_KONTUR, KOLAM_DASAR (LWPOLYLINE tertutup ber-elevasi). Terverifikasi ezdxf (audit 0 error).

## v6.8z23
- 3D Medan: ANIMASI HUJAN untuk melihat arah aliran air. Tab Kamera → Animasi → "Animasi hujan" (atau ikon awan hujan di bilah atas) + slider tunggal "Curah hujan" (Gerimis → Sangat deras: jumlah tetesan, panjang goresan, tebal jejak).
- Tetesan jatuh lalu mengalir ke arah lereng menurun (steepest descent) di atas relief yang SEDANG TAMPIL — DEM global, "Ikut kontur DXF" (termasuk kolam/galian), atau "Ikut DEM (TIF)". Grid medan dibaca dari map.queryTerrainElevation, dihaluskan, dan dihitung ulang otomatis saat kamera berhenti, zoom berubah, atau relief diganti. Air berhenti/menggenang di cekungan lalu hilang.
- Digambar sebagai layer custom WebGL (instanced) paling atas dengan depth test medan + depth-bias garis pandang. Minimal zoom 10,5. Konsol: `_t3dRain.I = 1..100`.

## v6.8z24
- 3D Medan → Animasi hujan DITULIS ULANG berbasis hidrologi:
  1. **Membaca kontur DXF / DEM TIF langsung** dari grid relief (`_t3dDem`, resolusi asli, kisi analisis 256×256 di sekitar kamera) termasuk kolam/galian; sebelumnya hanya dari mesh medan yang tampil (kisi 144×144, ±18 m/sel, di-blur). Di luar area DXF dipakai DEM global. Bila ada layer DXF tetapi relief belum mengikuti DXF, panel menampilkan tombol "Hujan ikut kontur DXF".
  2. **Genangan (air menumpuk)**: priority-flood mengisi cekungan sampai titik limpas; selisihnya = kedalaman genangan (ambang 15 cm untuk DXF, ≥ 50 cm untuk DEM global; laut = titik buang, bukan genangan). Air digambar sebagai permukaan datar yang NAIK terhadap waktu dengan garis pantai tepat di perpotongan dengan medan, bayangan biru tipis = area potensial genangan, riak saat hujan jatuh, nomor biru di lokasi genangan. Panel menampilkan per genangan: luas, kedalaman maksimum, dan tinggi hujan (mm) yang dibutuhkan untuk penuh (volume ÷ luas tangkapan) + total luas & volume.
  3. **Arah aliran jelas**: akumulasi aliran D8 → jaringan alur (garis makin terang ke hilir + panah) yang makin tebal di alur besar; tetes mengalir mengikuti gradien lereng (area datar: mengikuti jalur D8 menuju titik limpas), jejak berbasis jarak sehingga panjang & konsisten, hilang saat masuk genangan / laut / keluar area. Tetesan jatuh miring (angin ringan).
  4. Opsi baru di panel: "Genangan (air menumpuk)" dan "Alur & arah aliran". Konsol: `_t3dRain.grid.ponds` (daftar genangan), `_t3dRain.I = 1..100`.

## v6.8z35 — Perbaikan lag
- Animasi hujan 3D dibatasi ±30 fps (sebelumnya memaksa render ulang seluruh peta tiap frame); pembaruan jejak aliran diperlambat.
- DXF solid di peta 2D: ikut-geser langsung hanya untuk mesh ≤ 12.000 segitiga (sebelumnya 60.000); garis tepi segitiga hanya untuk mesh < 40.000.
- Autosave: jeda minimum 30 dtk (sebelumnya 12 dtk) dan tunda 6 dtk setelah perubahan; cadangan berkala tiap 15 menit.

## v6.8z36 — Lag banyak layer DXF/SHP
- Penyebab utama: tiap layer ≤ 5000 fitur digambar sebagai SVG (1 elemen DOM per fitur). Beberapa layer DXF berarti puluhan ribu elemen → zoom/geser sangat lag (pada uji 22.000 elemen halaman bahkan mogok saat zoom).
- Sekarang layer memakai Canvas bila > 1500 fitur ATAU total fitur layer SVG > 5000. Uji 5 layer × 4.400 segitiga: zoom lancar, tanpa mogok.

## v6.8z37 — Layout: urutan kontur TIF vs DXF solid sama dengan Peta 1
- Layout (Generate Peta) memaksa pane kontur TIF di z 480 (di atas DXF solid) walau di Peta 1 kontur diset "di bawah SHP/DXF". Sekarang pane kontur Layout memakai pane & z yang sama dengan Peta 1 (210 bila di bawah, 480 bila di atas).
- Ekspor PNG/PDF Layout: kontur "di atas" kini digambar setelah layer vektor & solid; kontur "di bawah" tetap di bawah.

## v6.8z38 — Label kontur TIF ikut aturan garis kontur
- Label nilai kontur (Peta 1 & Layout) kini memakai pane per-layer TIF: bila "Sembunyikan GARIS kontur di bawah SHP/DXF" aktif, label ikut di bawah DXF solid (z 211); bila tidak, tetap di atas (z 490).

## v6.8z39 — Layout: bentuk simbol legenda bebas diubah
- Edit Legend: tiap item (titik, garis, poligon, layer SHP/DXF) punya pilihan "Tipe Simbol Legenda" / "Bentuk di Legenda": Otomatis (default), titik/lingkaran, lingkaran outline, kotak, persegi panjang, segitiga, belah ketupat, bintang, plus, bendera, pin, tanpa simbol, serta gaya garis (solid, putus-putus, panah, dst).
- Warna isi, warna batas, tebal batas, dan opasitas tetap bisa diatur; "Otomatis" mengembalikan ke bentuk bawaan.

## v6.8z40 — Warna solid per objek DXF
- Panel "Tampilan DXF di peta" (mode Solid): daftar "Warna solid per objek DXF" — pemilih warna untuk tiap layer DXF + tombol reset. Berlaku di peta 2D, Layout, dan 3D Medan (solid dibangun ulang otomatis).
- Warna solid terpisah dari warna garis layer; tersimpan di file project (`solidColor`).
- Solid TIN (dari garis kontur) kini juga berwarna per layer asal garis.

## v6.8z41 — Warna solid benar-benar per objek
- Layer DXF "mode besar" tanpa 3DFACE (solid dari garis kontur/TIN) sebelumnya semua memakai warna layer pertama; sekarang tiap layer memakai warna solidnya sendiri.

## v6.8z42 — Warna dasar/lantai solid per layer
- Lantai (dasar datar) dan penutup solid dari garis kini memakai warna solid layernya sendiri; sebelumnya memakai warna layer pertama sehingga dasar Candrian pond ikut warna West Pond.

## v6.8z43 — Penyimpanan project lebih lengkap
- Pengaturan TIF yang sebelumnya TIDAK tersimpan kini ikut: kontur "di bawah SHP/DXF", sembunyikan label di bawah polygon, label mengikuti arah garis, latar belakang label, detail kontur, geser label.
- DXF besar (mode tile): gaya isi/garis per atribut, label multi-kolom, fitur tersembunyi kini ikut dipulihkan.
- Simbol legenda Layout milik layer berat (DXF besar/TIF) tidak lagi hilang setelah project dibuka (id layer baru dipetakan ulang).

## v6.8z44 — Urutan layer vs solid DXF 2D
- Solid DXF 2D tidak lagi menutupi semua layer: solid kini duduk tepat di atas layer DXF teratas. Garis gambar, SHP, dsb. yang urutannya di atas DXF tampil di atas solid.
- z-index pane layer kini berselang 2 (220 + 2·n) agar solid bisa disisipkan.

## v6.8z45 — Jarak panah (garis panah berulang)
- Garis tipe "Panah Berulang" / "Panah Berulang Rapat" punya slider baru **Jarak panah** (0–2000 m). 0 = Auto (jumlah panah tetap seperti sebelumnya); >0 = jarak antar panah tetap dalam meter, jadi garis panjang & pendek sama rapatnya.
- Berlaku di Peta 1 dan di Layout (PNG/PDF), tersimpan di proyek.

## v6.8z46 — Skala garis & panah ikut zoom
- Garis gambar punya opsi **Skala ikut zoom**: ketebalan dan ukuran panah mengecil saat zoom-out dan membesar saat zoom-in, relatif terhadap zoom saat ukuran diatur (batas 0.2×–3×). Garis baru otomatis aktif; garis lama dicentang manual. Tersimpan di proyek.

## v6.8z47 — Nama/teks DXF tampil di PNG/PDF Layout
- Teks DXF sebelumnya digambar sebelum solid DXF lalu tertutup solid saat ekspor. Kini teks digambar setelah solid (dan layer lain), jadi muncul di PNG/PDF.

## v6.8z48 — Garis di atas DXF tampil di PNG/PDF Layout
- Ekspor Layout kini menyisipkan solid DXF tepat di atas layer DXF teratas (sama seperti peta 2D), bukan di atas semua layer. Garis/poligon yang urutannya di atas DXF tidak lagi tertutup.

## v6.8z49 — Penyempurnaan UI/UX (CSS saja)
- Lapisan CSS akhir `sg-polish-z49`: scrollbar tipis, cincin fokus keyboard konsisten, transisi halus (tanpa animasi layout), tab/ribbon/kartu/input/kontrol peta/popup/toast lebih rapi, status disabled jelas, dan `prefers-reduced-motion` dihormati.
- Tidak mengubah struktur, ID, ukuran tata letak, atau logika.

## v6.8z50 — Desain ulang visual (CSS saja)
- Palet baru hasil design-system (Minimalism & Swiss, App Shell): netral slate bersih + satu aksen teal (terang `#0F766E`, gelap `#2DD4BF`), aksen oranye hanya untuk mode alat aktif.
- Tab ribbon bergaya pill, panel ribbon putih bersih, ikon slate → teal saat disorot, tab dokumen & tab panel kiri dengan penanda aktif jelas, judul grup huruf kapital kecil, angka rata (tabular).
- Struktur, ID, dan logika tidak diubah.

## v6.8z51 — Finishing antislop-ui (CSS saja)
- Kontras: teks sekunder tema terang diperkuat (≥4.5:1 di semua latar), placeholder terbaca.
- Penanda aktif seragam (garis datum teal 2px) di tab ribbon, tab dokumen, tab panel, baris layer; oranye hanya untuk alat gambar aktif.
- Kursor pointer/not-allowed, status tekan & nonaktif, cincin fokus keyboard di ribbon dan tab; bayangan hanya untuk menu/popup.
- Layar sempit (≤520px): tombol "Generate Peta" tidak lagi terpotong (ikon saja); nama layer panjang dipotong rapi.

## v6.8z52 — Aliran Air Hujan (Edit → Aliran → "Aliran Air")
- Dari permukaan layer DXF yang tampil (3DFACE/mesh/TIN garis ber-Z) dibuat model tinggi, lalu garis aliran dilacak ke arah turun lereng.
- Kerapatan: "Jarak antar garis" (m) — penempatan merata, garis berhenti/menyatu saat mendekati garis lain. Opsi: panjang minimum, kemiringan minimum, lompati bidang datar (berm), detail permukaan, maks. jumlah garis.
- Hasil = garis biasa (bertanda `flowGen`): edit titik, warna/gaya/panah per garis, hapus, ikut Layout & tersimpan di proyek. Mengubah kerapatan/pengaturan otomatis mengganti hasil sebelumnya (bisa dimatikan); gaya diterapkan ke semua garis aliran secara langsung.

## v6.8z53 — Rapikan panel & daftar Aliran Air
- Panel Aliran Air Hujan ditata ulang: kotak info tidak lagi menyusut/menimpa judul, bagian bergaris pemisah (Kerapatan · Pelacakan · Gaya), label sejajar, tombol Generate/Hapus menempel di bawah dan selalu terlihat walau jendela pendek.
- Daftar layer: puluhan garis aliran dikelompokkan jadi satu baris "Aliran air hujan (N)" dengan kotak tampil/sembunyi untuk semuanya; panah ▸ membuka rincian per garis.

## v6.8z54 - Drainase perimeter
- Panel Edit > Aliran > Aliran Air punya tab baru "Drainase perimeter".
- Membuat garis saluran menyusuri batas luar tiap objek DXF (batas dihitung dari raster permukaan, lubang di dalam objek dilewati).
- Arah: Otomatis (turun dari titik tertinggi ke titik keluar, dua cabang), searah / berlawanan jarum jam, atau titik keluar dipilih manual di peta.
- Opsi: geser dari tepi (m), penyederhanaan, warna, ketebalan, jarak panah. "Balik arah" semua, atau per garis lewat popup garis. Hasil berupa garis biasa yang bisa diedit dan ikut tersimpan.

## v6.8z55 - Rute pipa gravitasi A ke B
- Tab baru "Rute pipa" di panel Aliran Air. Pilih titik A (hulu) dan B (hilir) di peta.
- Rute dicari di atas data elevasi (TIF/DEM, atau DXF kontur) dengan prioritas: menurun (gravitasi), sedikit belokan, baru terpendek. Bagian menanjak sangat dihindari.
- Hasil: panjang, jumlah belokan, elevasi A dan B, kemiringan. Jika air harus naik, tanjakan ditandai garis merah dengan tinggi naiknya, dan B yang lebih tinggi dari A dilaporkan sebagai kebutuhan pompa (tinggi angkat minimal).
- Kriteria: kemiringan minimum (%), tingkat hindari belokan, ketelitian. Tombol Tukar A/B dan Profil (membuka profil elevasi rute).
- Rute berupa garis biasa (bisa diedit, ikut tersimpan).

## v6.8z56 - Animasi hujan 3D Medan: gaya, atmosfer, kualitas otomatis
- Lima gaya siap pakai: Gerimis, Alami, Deras, Badai, Analisis (tanpa efek udara, hanya tetes permukaan, alur, genangan). Menggeser slider mana pun menandai gaya sebagai Kustom. Pilihan disimpan per browser.
- Slider baru: Angin (kemiringan jatuh + hembusan) dan Atmosfer (kabut hujan + peredupan tepi). Saklar "Hujan di udara" (visual saja, tidak memengaruhi hitungan aliran).
- Garis hujan di depan kamera dengan tiga lapis kedalaman; tetes permukaan ikut miring sesuai angin dan lebih panjang di bagian layar yang dekat; percikan kecil saat tetes mendarat di tanah.
- Tombol Jeda animasi (membekukan untuk memeriksa atau tangkap layar).
- Kualitas otomatis: efek disederhanakan bila peta tersendat, naik lagi bila lancar; muncul catatan bila aktif.
- Panel hujan ditata ulang (gaya, deskripsi, slider, saklar, jeda).

## v6.8z57 - Rute pipa: kemiringan maks dan opsi terjun lurus
- Rute pipa: input "Kemiringan maks (%)" (bawaan 25). Bagian yang lebih curam dihindari, dan jika tetap dilalui ditandai garis ungu dengan tinggi turunnya.
- Opsi (default mati) "Izinkan terjun lurus": kemiringan curam tidak lagi dihindari (sumur terjun / pipa curam). Bila garis lurus A ke B menurun terus tanpa tanjakan, garis lurus itu dipakai langsung.
