# Product Requirements Document (PRD)
## Website Resmi IKAMUHA

**Status dokumen:** PRD Draft v0.1 - Requirement Belum Final  
**Bahasa:** Indonesia  
**Catatan status:** Dokumen ini memisahkan fakta yang telah diberikan, asumsi kerja, rekomendasi, dan hal yang masih harus dikonfirmasi kepada IKAMUHA.

---

# 1. Document Information

| Item | Value |
|---|---|
| Project name | Website Resmi IKAMUHA |
| Organization | IKAMUHA (Ikatan Keluarga Alumni SMA Muhammadiyah 2 Yogyakarta) |
| School | SMA Muhammadiyah 2 Yogyakarta |
| Document version | v0.1 |
| Date | 19 Agustus 2026 |
| Document status | Draft; requirement belum final |
| Prepared by | Product/System Analysis Draft |
| Reviewed by | [NEEDS CONFIRMATION] - pihak yang ditunjuk IKAMUHA |
| Approved by | [NEEDS CONFIRMATION] - pengambil keputusan resmi IKAMUHA |

---

# 2. Executive Summary

## Problem Statement

[CONFIRMED] IKAMUHA membutuhkan website resmi sebagai pusat informasi organisasi, publikasi kegiatan dan konten alumni, registrasi serta pendataan alumni, dan layanan merchandise/kartu alumni.

[NEEDS CONFIRMATION] Masalah organisasi yang mendorong pembangunan website, kondisi proses saat ini, serta prioritas bisnis yang paling mendesak belum dijelaskan secara resmi. Dokumen ini tidak menyimpulkan bahwa proses saat ini manual, tidak terpusat, atau tidak efektif.

## Proposed Solution

[RECOMMENDATION] Membangun platform web resmi yang terdiri atas area publik, area alumni terautentikasi, dan area administrasi. Platform dirancang agar konten, alumni, event, merchandise, transaksi, keamanan, dan audit dapat dikelola secara bertahap tanpa menganggap seluruh modul harus masuk MVP.

## Nilai Utama

- [CONFIRMED] Identitas dan informasi resmi IKAMUHA tersedia dalam satu platform.
- [CONFIRMED] Alumni memiliki sarana registrasi dan pendataan.
- [CONFIRMED] Kegiatan dan konten alumni dapat dipublikasikan.
- [CONFIRMED] Merchandise dan kartu alumni termasuk kebutuhan yang diidentifikasi.
- [RECOMMENDATION] Pengurus dapat mengelola data dan publikasi melalui dashboard dengan pembagian akses yang jelas.

## Success Criteria

Belum ada KPI kuantitatif resmi. Indikator berikut adalah draft rekomendasi dan harus disahkan:

- [RECOMMENDATION] Website resmi dapat dipelihara dan dikelola oleh IKAMUHA tanpa bergantung pada akun pribadi developer.
- [RECOMMENDATION] Alumni dapat menyelesaikan registrasi, verifikasi, login, dan pengelolaan profil.
- [RECOMMENDATION] Pengurus dapat mengelola data alumni, konten, event, dan order sesuai kewenangan.
- [RECOMMENDATION] Merchandise dapat dikelola dan transaksi dapat diproses dengan aman jika penjualan diaktifkan.
- [RECOMMENDATION] Pengalaman dasar dapat digunakan pada perangkat mobile dan desktop.
- [NEEDS CONFIRMATION] Target jumlah alumni, pengguna aktif, transaksi, traffic, dan tanggal pencapaian.

---

# 3. Background & Problem Statement

IKAMUHA adalah organisasi alumni SMA Muhammadiyah 2 Yogyakarta. Informasi yang tersedia menyatakan bahwa organisasi membutuhkan website resmi jangka panjang dengan konten profil, pengurus, gallery kegiatan, berita/konten, video alumni, alumni story, registrasi alumni, merchandise, dan kartu alumni.

Website direncanakan menyimpan data pribadi alumni, data konten, event, dan kemungkinan transaksi. Karena itu, kebutuhan tidak cukup diperlakukan sebagai website company profile atau prototype UI. Perancangan perlu mempertimbangkan pemisahan akses, privasi, keamanan, backup, pemulihan, audit, maintainability, dan pertumbuhan traffic.

[NEEDS CONFIRMATION] Hal yang belum diketahui:

- masalah operasional yang sedang dialami IKAMUHA;
- proses pendataan alumni saat ini;
- siapa pemilik dan pengelola data;
- proses verifikasi alumni yang diakui;
- tujuan bisnis/organisasi paling prioritas;
- ukuran populasi alumni dan perkiraan pertumbuhan;
- kewajiban internal atau kebijakan sekolah yang berlaku.

---

# 4. Product Vision

[RECOMMENDATION - DRAFT] Menjadi platform digital resmi yang menghubungkan alumni SMA Muhammadiyah 2 Yogyakarta, mendukung aktivitas organisasi, menyebarkan informasi, serta menyediakan layanan alumni secara aman dan berkelanjutan.

[NEEDS CONFIRMATION] Kalimat visi, cakupan hubungan dengan sekolah, dan posisi website terhadap kanal media sosial perlu disetujui IKAMUHA.

---

# 5. Product Goals

| Goal | Status | Indikator draft |
|---|---|---|
| Menyediakan pusat informasi resmi | [CONFIRMED] | Profil, pengurus, berita, event, gallery, dan konten dapat dipublikasikan |
| Meningkatkan kualitas pendataan alumni | [CONFIRMED] sebagai fungsi; ukuran belum ditentukan | Registrasi, verifikasi, pembaruan profil, dan status data tersedia |
| Mendukung komunikasi dan keterlibatan alumni | [RECOMMENDATION] | Event, story, video, dan notifikasi dapat digunakan sesuai persetujuan |
| Mendukung layanan merchandise/kartu alumni | [CONFIRMED] sebagai kebutuhan awal; prioritas belum final | Produk, order, pembayaran, fulfillment, dan kartu dikelola sesuai aturan |
| Menjamin keberlanjutan operasional | [RECOMMENDATION] | Ownership, role, backup, audit, dokumentasi, dan monitoring tersedia |
| Menjadi fondasi pengembangan bertahap | [RECOMMENDATION] | Modul dapat ditambah tanpa migrasi besar yang tidak direncanakan |

Target angka, batas waktu, dan baseline harus diisi setelah disepakati.

---

# 6. Target Users

## Guest/Public

[CONFIRMED] Dapat melihat profil IKAMUHA, pengurus, berita, event, gallery, merchandise, dan konten publik.

[PROTOTYPE FEATURE - NEEDS CONFIRMATION] Dari prototype: pencarian/filter/pagination, detail berita/event/story/produk, sharing, dan navigasi responsive.

## Alumni

[CONFIRMED] Dapat melakukan registrasi dan login; kebutuhan profile, direktori, event, merchandise, transaksi, dan kartu alumni telah diidentifikasi sebagai baseline fitur.

[NEEDS CONFIRMATION] Status alumni yang dapat mengakses direktori, field profil yang boleh terlihat, dan apakah semua alumni boleh membeli kartu/merchandise.

## Admin IKAMUHA

[RECOMMENDATION] Mengelola alumni, verifikasi, content, event, gallery, video, merchandise, order, dan laporan sesuai permission.

[NEEDS CONFIRMATION] Siapa admin resmi, jumlah admin, dan batas kewenangannya.

## Super Admin

[RECOMMENDATION] Role terpisah untuk mengelola admin, role/permission, system settings, dan audit log.

[NEEDS CONFIRMATION] Apakah role ini diperlukan dan siapa pemegangnya.

## Operator Fulfillment/Keuangan

[RECOMMENDATION] Role khusus untuk order, stok, pembayaran, pengiriman, dan laporan agar akses data alumni tidak lebih luas dari kebutuhan kerja.

[NEEDS CONFIRMATION] Apakah fungsi ini dilakukan oleh admin yang sama atau tim berbeda.

---

# 7. Scope

## In Scope Baseline

[CONFIRMED] Profil IKAMUHA, pengurus/struktur organisasi, gallery, berita/artikel/konten, video alumni dan motivasi, alumni story, registrasi/login/profile alumni, direktori dan verifikasi alumni, event dan registrasi event, merchandise/kartu alumni, cart, checkout, pembayaran, riwayat transaksi, pengelolaan order, dashboard admin, dan PWA sebagai kebutuhan yang telah diidentifikasi.

[RECOMMENDATION] Fondasi keamanan, privacy, role/permission, audit log, backup, monitoring, dan dokumentasi operasional termasuk dalam project karena data dan transaksi bersifat jangka panjang.

## Out of Scope Draft

[RECOMMENDATION] Tidak termasuk MVP kecuali dikonfirmasi: aplikasi native iOS/Android, marketplace multi-vendor, social feed real-time, chat pribadi, loyalty/reward, integrasi otomatis semua media sosial, dan fitur offline penuh untuk seluruh aplikasi.

## Future Scope

[RECOMMENDATION] Integrasi sekolah, mobile app native, advanced analytics, alumni networking/job board, donasi, membership berbayar, QR event check-in, push notification, dan otomasi operasional.

[NEEDS CONFIRMATION] Batas scope final dan modul yang harus tersedia saat launch.

---

# 8. Feature Requirements

Format ringkas berikut menggunakan format requirement yang diminta. Detail field final, kebijakan, dan prioritas yang belum disahkan tetap diberi status.

## 8.1 Homepage

**Purpose:** Menjadi pintu masuk informasi resmi IKAMUHA.  
**User:** Guest, Alumni.  
**Description:** Menampilkan identitas organisasi dan tautan ke konten/event/layanan utama.  
**Pre-condition:** Konten yang ditampilkan telah berstatus publish.  
**Main Flow:** 1. User membuka homepage. 2. Sistem menampilkan konten publik terpilih. 3. User memilih informasi atau CTA. 4. Sistem membuka halaman tujuan.  
**Alternative Flow:** Jika konten kosong, sistem menampilkan fallback yang dikelola admin.  
**Business Rules:** Hanya konten publish dan tidak kedaluwarsa yang tampil.  
**Input:** Konfigurasi konten/CTA oleh admin.  
**Output:** Halaman homepage.  
**Validation:** Link valid, media tersedia, metadata dasar terisi.  
**Permission:** Publik membaca; admin mengelola.  
**Data Required:** Organization Profile, Content, Event, Product; field pilihan [NEEDS CONFIRMATION].  
**Acceptance Criteria:** Given user publik membuka website, when homepage tersedia, then identitas IKAMUHA dan navigasi ke informasi utama dapat digunakan.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai kebutuhan; susunan final NEEDS CONFIRMATION.

## 8.2 Profile IKAMUHA

**Purpose:** Menjelaskan identitas, sejarah, visi, misi, dan informasi organisasi.  
**User:** Guest, Alumni.  
**Description:** Halaman informasi resmi yang dikelola pengurus.  
**Pre-condition:** Organization Profile tersedia dan publish.  
**Main Flow:** User membuka halaman; sistem menampilkan konten; user mengikuti tautan terkait.  
**Alternative Flow:** Bagian yang belum disahkan tidak ditampilkan atau diberi status draft.  
**Business Rules:** Informasi publik harus melalui approval yang ditentukan.  
**Input:** Teks, logo, foto, tautan resmi.  
**Output:** Profil publik.  
**Validation:** Format media, panjang teks, status publish.  
**Permission:** Admin content; publik read-only.  
**Data Required:** Organization Profile.  
**Acceptance Criteria:** Given profil telah disetujui, when publik membuka halaman, then informasi yang tampil sama dengan versi yang disetujui.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai fitur.

## 8.3 Pengurus dan Struktur Organisasi

**Purpose:** Menampilkan pengurus dan struktur organisasi.  
**User:** Guest, Alumni, Admin.  
**Description:** Daftar jabatan, periode, nama, foto, dan informasi publik yang disetujui.  
**Pre-condition:** Data committee/management tersedia.  
**Main Flow:** User membuka halaman; sistem menampilkan struktur/periode; user melihat detail publik.  
**Alternative Flow:** Jika periode belum ditentukan, sistem menampilkan daftar yang telah disetujui tanpa label periode.  
**Business Rules:** Data personal yang tidak disetujui tidak dipublikasikan.  
**Input:** Jabatan, nama, periode, foto, bio.  
**Output:** Struktur publik.  
**Validation:** Periode dan status publish; data sensitif tidak boleh tampil.  
**Permission:** Admin content; publik read-only.  
**Data Required:** Committee/Management, User/Alumni Profile.  
**Acceptance Criteria:** Given data pengurus publish, when user membuka halaman, then jabatan dan nama tampil tanpa membuka data privat.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai fitur; field NEEDS CONFIRMATION.

## 8.4 Alumni Registration

**Purpose:** Membuat akun dan mengumpulkan data alumni yang diperlukan.  
**User:** Alumni.  
**Description:** Form registrasi dengan status awal yang belum terverifikasi.  
**Pre-condition:** User belum memiliki akun aktif pada identifier yang sama.  
**Main Flow:** 1. Alumni mengisi form. 2. Sistem memvalidasi. 3. Sistem membuat akun pending. 4. Sistem mengirim instruksi verifikasi/menampilkan status.  
**Alternative Flow:** Duplikasi, data tidak valid, atau gagal mengirim email ditangani tanpa mengekspos data akun lain.  
**Business Rules:** Registrasi tidak otomatis berarti alumni terverifikasi. Consent privacy wajib sebelum submit.  
**Input:** Nama, email, password, data angkatan dan identitas alumni yang disetujui [NEEDS CONFIRMATION].  
**Output:** Akun pending dan nomor referensi/status.  
**Validation:** Email unik, password policy, required fields, consent, anti-abuse.  
**Permission:** Publik dapat mendaftar; hanya user/admin berwenang melihat data lanjutan.  
**Data Required:** User, Alumni Profile, Verification, Generation.  
**Acceptance Criteria:** Given form valid, when alumni submit, then akun dibuat dengan status Pending Verification dan tidak langsung muncul di direktori publik.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai kebutuhan; metode dan field NEEDS CONFIRMATION.

## 8.5 Alumni Verification

**Purpose:** Memastikan akun yang mengaku alumni melewati proses verifikasi yang ditetapkan.  
**User:** Alumni, Admin Verifier.  
**Description:** Workflow pending, review, approved, rejected, atau perlu perbaikan.  
**Pre-condition:** Registrasi telah dibuat.  
**Main Flow:** Alumni mengirim data/bukti; admin meninjau; admin menyetujui/menolak/meminta perbaikan; sistem mencatat keputusan dan memberitahu alumni.  
**Alternative Flow:** Data tidak cukup, duplikat, atau konflik data dieskalasikan sesuai kebijakan.  
**Business Rules:** Hanya verifier berwenang yang dapat mengubah status; alasan keputusan dicatat.  
**Input:** Data alumni dan bukti [NEEDS CONFIRMATION].  
**Output:** Status verifikasi dan audit trail.  
**Validation:** Bukti, duplikat, status, dan alasan keputusan.  
**Permission:** Alumni mengirim/melihat status sendiri; verifier review; super admin mengawasi.  
**Data Required:** Alumni Verification, Audit Log, User, Alumni Profile.  
**Acceptance Criteria:** Given pending record, when verifier approves, then status menjadi Verified, timestamp dan actor tercatat, serta akses sesuai kebijakan diberikan.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai kebutuhan; metode NEEDS CONFIRMATION.

## 8.6 Login dan Forgot Password

**Purpose:** Mengautentikasi alumni dan admin secara aman.  
**User:** Alumni, Admin.  
**Description:** Login, logout, reset password, dan pengendalian sesi.  
**Pre-condition:** Akun ada dan status mengizinkan login.  
**Main Flow:** User memasukkan credential; sistem memvalidasi; sistem membuat sesi; user diarahkan ke area sesuai role.  
**Alternative Flow:** Credential salah, akun pending/blocked, token reset kedaluwarsa, atau rate limit tercapai.  
**Business Rules:** Pesan error tidak mengungkap keberadaan email; reset token sekali pakai.  
**Input:** Email/identifier dan password; token reset.  
**Output:** Sesi atau instruksi reset.  
**Validation:** Credential, expiry, rate limit, password policy.  
**Permission:** Role-based.  
**Data Required:** User, Role, Session/Token [field NEEDS CONFIRMATION].  
**Acceptance Criteria:** Given credential valid, when user login, then hanya halaman yang diizinkan role tersebut yang dapat diakses.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai kebutuhan; metode autentikasi NEEDS CONFIRMATION.

## 8.7 Alumni Profile

**Purpose:** Memungkinkan alumni melihat dan mengubah data pribadi yang diizinkan.  
**User:** Alumni, Admin terbatas.  
**Description:** Profil, visibility setting, status verifikasi, dan riwayat perubahan.  
**Pre-condition:** User login.  
**Main Flow:** Alumni membuka profil; sistem menampilkan data; alumni mengubah field; sistem memvalidasi dan menyimpan perubahan.  
**Alternative Flow:** Field sensitif perlu review atau tidak dapat diubah langsung.  
**Business Rules:** User hanya mengubah data sendiri; perubahan penting dapat memicu reverifikasi.  
**Input:** Field profile yang disetujui, foto, privacy setting.  
**Output:** Profil tersimpan dan audit perubahan.  
**Validation:** Format, ukuran file, visibility, consent.  
**Permission:** Owner; admin sesuai least privilege.  
**Data Required:** Alumni Profile, User, Verification, Media.  
**Acceptance Criteria:** Given alumni login, when field valid diubah, then data tersimpan dan aturan visibilitas diterapkan.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai kebutuhan; field NEEDS CONFIRMATION.

## 8.8 Alumni Directory

**Purpose:** Menemukan alumni yang memilih untuk tampil.  
**User:** Alumni; publik jika disetujui.  
**Description:** Daftar profil dengan data minimum sesuai privacy setting.  
**Pre-condition:** Directory diaktifkan dan profil publish/visible.  
**Main Flow:** User membuka direktori; sistem menampilkan profil visible; user membuka detail yang diizinkan.  
**Alternative Flow:** Tidak ada hasil atau user belum berhak melihat direktori.  
**Business Rules:** Default privacy sebaiknya private sampai alumni memilih visibility [RECOMMENDATION].  
**Input:** Filter dan query.  
**Output:** Daftar profil terbatas.  
**Validation:** Query length, pagination, authorization.  
**Permission:** Ditentukan IKAMUHA [NEEDS CONFIRMATION].  
**Data Required:** Alumni Profile, Generation, privacy flags.  
**Acceptance Criteria:** Given profil private, when directory dicari, then data profil tersebut tidak tampil.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai baseline; akses NEEDS CONFIRMATION.

## 8.9 Search/Filter Alumni

**Purpose:** Mempersempit hasil direktori.  
**User:** User berhak.  
**Description:** Pencarian berdasarkan field yang disetujui, angkatan, lokasi, pekerjaan, atau kategori lain.  
**Pre-condition:** Directory tersedia.  
**Main Flow:** User memasukkan query/filter; sistem memvalidasi dan mengembalikan hasil visible.  
**Alternative Flow:** Filter invalid atau hasil kosong.  
**Business Rules:** Field sensitif tidak boleh menjadi filter publik tanpa persetujuan.  
**Input:** Query/filter/page.  
**Output:** Hasil terotorisasi.  
**Validation:** Sanitization, pagination, rate limit.  
**Permission:** Sama dengan directory.  
**Data Required:** Alumni Profile, Generation.  
**Acceptance Criteria:** Given filter angkatan, when dijalankan, then hanya profil visible pada angkatan tersebut tampil.  
**Priority:** Phase 2.  
**Status:** [PROTOTYPE FEATURE - NEEDS CONFIRMATION].

## 8.10 News/Article/Content

**Purpose:** Mempublikasikan berita dan artikel resmi.  
**User:** Guest, Alumni, Admin.  
**Description:** Listing, detail, kategori, tag, media, draft, publish, unpublish.  
**Pre-condition:** Content dibuat dan melewati approval jika diwajibkan.  
**Main Flow:** Admin membuat draft; editor meninjau; publisher menerbitkan; publik membaca.  
**Alternative Flow:** Revisi, unpublish, scheduled publishing jika diaktifkan.  
**Business Rules:** Hanya publish yang tampil; author dan timestamp tercatat.  
**Input:** Judul, slug, body, cover, category, tag, status.  
**Output:** Halaman konten dan metadata.  
**Validation:** Required field, slug unik, media, sanitization.  
**Permission:** Content role.  
**Data Required:** News, Category, Media, User.  
**Acceptance Criteria:** Given content publish, when publik membuka URL, then artikel tampil dengan status dan metadata yang benar.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai kebutuhan; workflow approval NEEDS CONFIRMATION.

## 8.11 Gallery

**Purpose:** Menampilkan dokumentasi kegiatan/event.  
**User:** Guest, Alumni, Admin.  
**Description:** Album dan gallery item foto/video dengan caption.  
**Pre-condition:** Media telah ditinjau dan memiliki izin publikasi.  
**Main Flow:** Admin membuat album; mengunggah item; publish; user melihat album/detail.  
**Alternative Flow:** Media ditolak, dihapus, atau disembunyikan.  
**Business Rules:** Hak publikasi dan informasi identitas peserta harus diperhatikan.  
**Input:** Album, media, caption, event reference.  
**Output:** Gallery publik.  
**Validation:** MIME, ukuran, malware scan, alt text, permission.  
**Permission:** Content/media role.  
**Data Required:** Gallery, Gallery Item, Event, Media.  
**Acceptance Criteria:** Given album publish, when user membuka album, then item yang sah tampil responsive dan tidak membocorkan media private.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai kebutuhan; aturan consent NEEDS CONFIRMATION.

## 8.12 Video dan Video Motivasi

**Purpose:** Menyediakan konten video alumni.  
**User:** Guest, Alumni, Admin.  
**Description:** Video alumni dan motivational content dapat memiliki kategori berbeda.  
**Pre-condition:** Video dan izin publikasi tersedia.  
**Main Flow:** Admin memasukkan media/embed; sistem memvalidasi; content publish; user menonton.  
**Alternative Flow:** Provider gagal, video private, atau video di-unpublish.  
**Business Rules:** Sumber, hak penggunaan, dan moderasi dicatat.  
**Input:** Judul, deskripsi, URL/provider atau file, thumbnail, category.  
**Output:** Halaman/listing video.  
**Validation:** URL/provider allowlist, media, status.  
**Permission:** Content role.  
**Data Required:** Video, Media, Category.  
**Acceptance Criteria:** Given video publish dan sumber tersedia, when user membuka detail, then video dapat diputar atau link resmi terbuka.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai baseline; sumber video NEEDS CONFIRMATION.

## 8.13 Alumni Story

**Purpose:** Publikasi kisah alumni.  
**User:** Alumni, Guest, Admin.  
**Description:** Story dengan profil penulis, isi, media, dan status editorial.  
**Pre-condition:** Alumni atau admin mengirim content; consent publikasi tersedia.  
**Main Flow:** Submit; review; edit; publish; user membaca/share jika disetujui.  
**Alternative Flow:** Revisi, penolakan, takedown.  
**Business Rules:** Tidak semua data profil penulis otomatis dipublikasikan.  
**Input:** Story, author display name, media, consent.  
**Output:** Story publik.  
**Validation:** Moderation, consent, sanitization.  
**Permission:** Submitter dan content role.  
**Data Required:** Alumni Story, User, Media, Consent.  
**Acceptance Criteria:** Given story belum disetujui, when publik mencari konten, then story tidak tampil.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai kebutuhan; submission workflow NEEDS CONFIRMATION.

## 8.14 Event

**Purpose:** Mempublikasikan dan mengelola kegiatan IKAMUHA.  
**User:** Guest, Alumni, Admin.  
**Description:** Listing/detail event dengan jadwal, lokasi, kapasitas, biaya, dan status.  
**Pre-condition:** Event dibuat admin.  
**Main Flow:** Admin membuat draft; publish; user melihat detail; registrasi jika dibuka.  
**Alternative Flow:** Event penuh, dibatalkan, ditutup, atau jadwal berubah.  
**Business Rules:** Waktu, kapasitas, biaya, dan status harus konsisten.  
**Input:** Nama, deskripsi, waktu, lokasi, capacity, biaya, media.  
**Output:** Event publik.  
**Validation:** Waktu valid, capacity non-negatif, status transition.  
**Permission:** Event role; publik read.  
**Data Required:** Event, Media, User.  
**Acceptance Criteria:** Given event publish, when user membuka detail, then status pendaftaran dan informasi penting terlihat.  
**Priority:** MVP.  
**Status:** CONFIRMED sebagai kebutuhan; paid/free rules NEEDS CONFIRMATION.

## 8.15 Event Registration

**Purpose:** Mencatat peserta event.  
**User:** Alumni; Guest jika diizinkan.  
**Description:** Registrasi free/paid sesuai aturan event.  
**Pre-condition:** Event publish dan registration open.  
**Main Flow:** User memilih event; mengisi data; sistem mengecek kapasitas; sistem membuat registration; sistem mengirim konfirmasi.  
**Alternative Flow:** Penuh, user sudah terdaftar, pembayaran gagal, registrasi ditutup.  
**Business Rules:** Satu peserta tidak boleh memiliki pendaftaran aktif duplikat; kapasitas dihitung atomik.  
**Input:** Event, participant data, consent, payment data jika berbayar.  
**Output:** Registration status/ticket bila disetujui.  
**Validation:** Capacity, required fields, deadline, payment.  
**Permission:** Participant melihat miliknya; admin mengelola.  
**Data Required:** Event Registration, Event, Payment, User.  
**Acceptance Criteria:** Given kapasitas tersedia, when alumni submit valid registration, then satu registration tercatat dan kapasitas diperbarui sesuai aturan.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai baseline; guest/paid/check-in NEEDS CONFIRMATION.

## 8.16 Merchandise

**Purpose:** Menampilkan dan menjual produk resmi.  
**User:** Guest, Alumni, Admin.  
**Description:** Catalog produk, harga, status aktif, dan stok.  
**Pre-condition:** Produk disetujui dan stok/pricing tersedia.  
**Main Flow:** User melihat catalog; memilih product; membuka detail; menambahkan ke cart.  
**Alternative Flow:** Produk habis, nonaktif, atau harga berubah sebelum checkout.  
**Business Rules:** Harga dan stock yang dipakai order harus disnapshot.  
**Input:** Product, variant, price, stock, image.  
**Output:** Catalog dan cart item.  
**Validation:** Price non-negative, SKU unik, stock valid, media.  
**Permission:** Publik read; merchandise role manage.  
**Data Required:** Product, Variant, Inventory, Media.  
**Acceptance Criteria:** Given product aktif dan stok tersedia, when user memilih variant, then harga dan ketersediaan variant yang benar tampil.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai kebutuhan; aturan penjualan NEEDS CONFIRMATION.

## 8.17 Product Detail

**Purpose:** Memberikan informasi lengkap sebelum pembelian.  
**User:** Guest, Alumni.  
**Description:** Foto, deskripsi, varian, harga, stock indicator, dan instruksi.  
**Pre-condition:** Product aktif.  
**Main Flow:** User membuka detail; memilih variant/quantity; sistem memvalidasi; user add to cart.  
**Alternative Flow:** Variant invalid atau stock berubah.  
**Business Rules:** Tidak menjamin stock sampai reservation/order sesuai kebijakan.  
**Input:** Product, Variant, quantity.  
**Output:** Cart line candidate.  
**Validation:** Quantity integer dan dalam batas stock/kebijakan.  
**Permission:** Publik read.  
**Data Required:** Product, Product Variant, Inventory.  
**Acceptance Criteria:** Given variant aktif, when quantity valid dipilih, then item dapat ditambahkan dengan harga snapshot sementara.  
**Priority:** Phase 2.  
**Status:** [PROTOTYPE FEATURE - NEEDS CONFIRMATION] sebagai halaman terpisah.

## 8.18 Cart

**Purpose:** Menampung produk sebelum checkout.  
**User:** Guest, Alumni.  
**Description:** Cart dapat anonymous atau terhubung user; prototype memakai localStorage.  
**Pre-condition:** Product tersedia.  
**Main Flow:** Add item; view cart; change quantity/remove; proceed checkout.  
**Alternative Flow:** Cart local hilang, product inactive, stock berubah.  
**Business Rules:** Server harus menjadi sumber kebenaran untuk harga/stok saat checkout.  
**Input:** Product variant, quantity.  
**Output:** Cart subtotal dan item.  
**Validation:** Revalidate product, quantity, price.  
**Permission:** Owner/anonymous; admin tidak mengubah cart user.  
**Data Required:** Cart, Cart Item, Product, Inventory.  
**Acceptance Criteria:** Given cart item valid, when quantity diubah, then subtotal dihitung ulang dan item invalid diberi status jelas.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai baseline; localStorage adalah PROTOTYPE FEATURE - NEEDS CONFIRMATION untuk production.

## 8.19 Checkout

**Purpose:** Mengumpulkan detail order, alamat, shipping, dan pilihan pembayaran.  
**User:** Alumni/Guest sesuai kebijakan.  
**Description:** Membentuk draft order dari cart.  
**Pre-condition:** Cart tidak kosong dan item revalidated.  
**Main Flow:** User mengisi customer/shipping; sistem menghitung total; user menyetujui; sistem membuat pending order dan payment instruction.  
**Alternative Flow:** Stock tidak cukup, alamat tidak valid, biaya shipping gagal dihitung, user batal.  
**Business Rules:** Total terdiri dari item, discount jika ada, shipping, fee, tax bila berlaku [NEEDS CONFIRMATION].  
**Input:** Contact, address, shipping method, voucher jika diaktifkan, payment method.  
**Output:** Order pending dan payment reference.  
**Validation:** Required fields, totals server-side, idempotency.  
**Permission:** Customer; operator melihat sesuai role.  
**Data Required:** Order, Order Item, Shipment, Payment, Cart.  
**Acceptance Criteria:** Given cart valid, when checkout disubmit, then order memiliki total yang dapat diaudit dan tidak dibuat duplikat karena retry.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai kebutuhan; policy detail NEEDS CONFIRMATION.

## 8.20 Payment

**Purpose:** Menerima dan mengonfirmasi pembayaran dengan aman.  
**User:** Customer, Finance/Order Admin, Payment Provider.  
**Description:** Payment initiation, pending, success, failed, expired, refund.  
**Pre-condition:** Order pending.  
**Main Flow:** Sistem membuat payment; customer membayar di provider; provider mengirim callback/webhook; sistem memverifikasi; order diperbarui.  
**Alternative Flow:** Timeout, callback duplikat, nominal mismatch, payment expired, refund.  
**Business Rules:** Status payment tidak boleh hanya ditentukan dari redirect client; webhook harus diverifikasi dan idempotent.  
**Input:** Order total, method, provider reference.  
**Output:** Payment status dan receipt/invoice bila diwajibkan.  
**Validation:** Signature, amount, currency, order reference, status transition.  
**Permission:** Customer miliknya; finance/operator sesuai role.  
**Data Required:** Payment, Order, Audit Log.  
**Acceptance Criteria:** Given webhook valid, when payment sukses, then payment dan order berubah sekali ke status yang sesuai serta event tercatat.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai kebutuhan; gateway/metode NEEDS CONFIRMATION.

## 8.21 Order dan Riwayat Transaksi

**Purpose:** Menyimpan siklus order dan menyediakan riwayat.  
**User:** Alumni, Admin/Operator.  
**Description:** Order dibuat, paid, processing, shipped, completed, cancelled/refunded sesuai workflow.  
**Pre-condition:** Checkout atau order manual yang diizinkan.  
**Main Flow:** Customer melihat history; operator mengubah status; sistem mencatat timestamp/actor; customer menerima informasi.  
**Alternative Flow:** Cancel, partial fulfillment, refund, dispute.  
**Business Rules:** Status transition terkontrol; order item dan harga tidak berubah setelah order dikonfirmasi.  
**Input:** Order, status update, tracking.  
**Output:** Detail order, history, report.  
**Validation:** Authorization, transition, stock, payment relation.  
**Permission:** Customer own orders; operator order role.  
**Data Required:** Order, Order Item, Payment, Shipment, Audit Log.  
**Acceptance Criteria:** Given customer login, when membuka history, then hanya order miliknya tampil dengan status terkini.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai kebutuhan; refund/cancel rules NEEDS CONFIRMATION.

## 8.22 Alumni Card

**Purpose:** Menyediakan identitas alumni fisik/digital jika disahkan.  
**User:** Alumni, Card Admin, verifier publik terbatas.  
**Description:** Issuance, alumni ID, QR, status, replacement, dan expiry bila ada.  
**Pre-condition:** Alumni verified dan aturan kartu aktif.  
**Main Flow:** Alumni mengajukan/mendapat kartu; admin menyetujui; sistem menerbitkan record; user melihat/download/ menerima kartu sesuai jenis.  
**Alternative Flow:** Ditolak, hilang, diganti, suspended, expired.  
**Business Rules:** QR tidak boleh membuka data privat berlebihan; status dapat dicabut.  
**Input:** Alumni ID, foto, request, delivery data.  
**Output:** Digital/physical card record dan status.  
**Validation:** Verified status, uniqueness, QR validation, photo consent.  
**Permission:** Owner dan card admin; verifier hanya data minimum.  
**Data Required:** Alumni Card, Alumni Profile, User, Order/Shipment bila berbayar.  
**Acceptance Criteria:** Given alumni verified dan jenis kartu aktif, when kartu diterbitkan, then ID unik, status, issuer, dan audit tercatat.  
**Priority:** Phase 2/Future.  
**Status:** CONFIRMED sebagai kebutuhan; bentuk kartu, biaya, masa berlaku NEEDS CONFIRMATION.

## 8.23 Notification

**Purpose:** Menyampaikan status penting.  
**User:** Alumni, Admin.  
**Description:** Notifikasi in-app/email dan push bila disetujui.  
**Pre-condition:** Event yang memicu notifikasi terjadi.  
**Main Flow:** Sistem membuat notification; mengirim via channel aktif; user melihat status read/unread.  
**Alternative Flow:** Provider gagal; sistem retry dan mencatat kegagalan.  
**Business Rules:** User dapat mengatur channel yang diizinkan; pesan tidak memuat data sensitif berlebihan.  
**Input:** Event, recipient, template, channel.  
**Output:** Notification status.  
**Validation:** Consent, template, retry, rate limit.  
**Permission:** User own notifications; admin aggregate sesuai role.  
**Data Required:** Notification, User, Delivery Log.  
**Acceptance Criteria:** Given verifikasi/order berubah, when event diproses, then notifikasi dibuat dan status delivery dapat ditelusuri.  
**Priority:** Phase 2.  
**Status:** NEEDS CONFIRMATION; email/in-app direkomendasikan, push optional.

## 8.24 Admin Dashboard

**Purpose:** Menjadi pusat operasional dan monitoring.  
**User:** Admin, Super Admin, Operator.  
**Description:** Ringkasan modul dan pekerjaan yang membutuhkan tindakan.  
**Pre-condition:** Admin login dan memiliki permission.  
**Main Flow:** Admin login; sistem menampilkan KPI yang diizinkan; admin membuka queue/modul; aktivitas dicatat.  
**Alternative Flow:** Data kosong, permission terbatas, service tidak tersedia.  
**Business Rules:** Dashboard tidak menampilkan data lebih luas dari role.  
**Input:** Filter periode/status.  
**Output:** Summary, queue, report link.  
**Validation:** Authorization dan query terkontrol.  
**Permission:** Admin roles.  
**Data Required:** Semua agregat modul, Audit Log.  
**Acceptance Criteria:** Given admin role, when dashboard dibuka, then hanya widget dan action sesuai permission tampil.  
**Priority:** MVP untuk operasional inti.  
**Status:** CONFIRMED sebagai kebutuhan; KPI NEEDS CONFIRMATION.

## 8.25 User Management, Role & Permission

**Purpose:** Mengelola akses dan lifecycle akun.  
**User:** Super Admin/authorized admin.  
**Description:** Aktivasi, suspend, reset, role assignment, permission review.  
**Pre-condition:** Admin berwenang login.  
**Main Flow:** Admin mencari user; melihat status; melakukan action; sistem meminta konfirmasi dan mencatat audit.  
**Alternative Flow:** Mencegah admin mencabut akses dirinya sendiri atau menghapus last super admin.  
**Business Rules:** Least privilege, separation of duties, deny by default.  
**Input:** User ID, role, status, reason.  
**Output:** Updated access state dan audit event.  
**Validation:** Permission, reason, protected roles.  
**Permission:** Super Admin untuk role; admin terbatas untuk user support.  
**Data Required:** User, Role, Permission, Audit Log.  
**Acceptance Criteria:** Given admin tidak memiliki permission, when mencoba action terlarang, then server menolak dan action tercatat.  
**Priority:** MVP untuk role dasar.  
**Status:** RECOMMENDATION; kebutuhan role dasar CONFIRMED secara implisit dari konteks admin.

## 8.26 Content Management

**Purpose:** Mengelola profile, news, gallery, video, story, kategori, tag, media, draft, publish, unpublish.  
**User:** Content Admin, Editor, Publisher, Super Admin.  
**Description:** CMS dengan workflow status dan media management.  
**Pre-condition:** User punya permission.  
**Main Flow:** Create draft; validate; review; publish/unpublish; audit.  
**Alternative Flow:** Revisi, scheduled publish, takedown.  
**Business Rules:** Status transition dan approval harus eksplisit.  
**Input:** Content and media.  
**Output:** Published content or draft.  
**Validation:** Sanitization, media security, SEO fields, consent.  
**Permission:** Role-based.  
**Data Required:** Content entities, Media, User, Audit Log.  
**Acceptance Criteria:** Given editor tanpa publish permission, when menekan publish, then sistem menyimpan draft/menolak sesuai workflow.  
**Priority:** MVP untuk profile/news/gallery; sisanya Phase 2.  
**Status:** CONFIRMED sebagai kebutuhan; workflow NEEDS CONFIRMATION.

## 8.27 Event Management

**Purpose:** Mengelola event, kapasitas, peserta, status, dan dokumentasi.  
**User:** Event Admin, Operator.  
**Description:** CRUD event, registration control, participant export sesuai policy, check-in bila diaktifkan.  
**Pre-condition:** Event admin login.  
**Main Flow:** Buat draft; publish; buka/tutup registrasi; monitor peserta; dokumentasikan; tutup event.  
**Alternative Flow:** Cancel/reschedule/refund.  
**Business Rules:** Peserta dan pembayaran tidak boleh diubah tanpa audit.  
**Input:** Event data, capacity, status.  
**Output:** Event, participant list, reports.  
**Validation:** Dates, capacity, authorization.  
**Permission:** Event role.  
**Data Required:** Event, Registration, Payment, Gallery.  
**Acceptance Criteria:** Given event penuh, when participant baru submit, then registration ditolak atau masuk waitlist hanya jika fitur itu disetujui.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai baseline; waitlist/check-in NEEDS CONFIRMATION.

## 8.28 Merchandise Management

**Purpose:** Mengelola catalog, variant, harga, stok, dan status produk.  
**User:** Merchandise Admin, Inventory Operator.  
**Description:** Product lifecycle dan stock adjustment dengan audit.  
**Pre-condition:** Role berwenang.  
**Main Flow:** Buat product; tambah variant; set price/stock; publish; monitor; nonaktifkan.  
**Alternative Flow:** Stock discrepancy, product archived, price change.  
**Business Rules:** Adjustment harus beralasan; order memakai snapshot.  
**Input:** Product, variant, SKU, price, stock, media.  
**Output:** Catalog and inventory state.  
**Validation:** Uniqueness, numeric values, concurrency.  
**Permission:** Merchandise role.  
**Data Required:** Product, Variant, Inventory, Audit Log.  
**Acceptance Criteria:** Given stock adjustment, when operator menyimpan alasan dan jumlah valid, then saldo dan audit movement berubah konsisten.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai kebutuhan; model stok NEEDS CONFIRMATION.

## 8.29 Order Management

**Purpose:** Mengelola order, payment, fulfillment, shipment, cancel, refund, dan laporan.  
**User:** Order Operator, Finance, Admin.  
**Description:** Queue order dengan status transition terkontrol.  
**Pre-condition:** Order tercatat.  
**Main Flow:** Operator melihat order; memverifikasi payment; memproses; memasukkan shipment; menyelesaikan; audit.  
**Alternative Flow:** Failed payment, cancel, refund, partial fulfillment.  
**Business Rules:** Tidak boleh menandai paid tanpa bukti/provider confirmation.  
**Input:** Status, tracking, notes, refund data.  
**Output:** Fulfillment status and report.  
**Validation:** Role, transition, amount, idempotency.  
**Permission:** Least privilege.  
**Data Required:** Order, Payment, Shipment, Inventory, Audit Log.  
**Acceptance Criteria:** Given order paid, when operator fulfill, then stock, shipment, status, actor, and timestamp dapat ditelusuri.  
**Priority:** Phase 2.  
**Status:** CONFIRMED sebagai kebutuhan; SOP NEEDS CONFIRMATION.

## 8.30 PWA

**Purpose:** Menyediakan pengalaman installable dan responsive yang dapat berkembang.  
**User:** Guest, Alumni, Admin sesuai area.  
**Description:** Manifest, service worker, caching terbatas, responsive UI; offline/push dipisah sesuai prioritas.  
**Pre-condition:** Browser mendukung kemampuan PWA.  
**Main Flow:** User membuka situs; browser memenuhi kriteria install; user memasang; sistem menyediakan shell/cache yang aman.  
**Alternative Flow:** Browser tidak mendukung, cache stale, offline pada halaman transactional.  
**Business Rules:** Data transaksi dan data privat tidak boleh disimpan offline sembarangan.  
**Input:** Manifest, asset, caching rules.  
**Output:** Install prompt/experience dan fallback offline.  
**Validation:** Lighthouse/manual device tests, cache invalidation, secure context.  
**Permission:** Publik menggunakan; developer/admin mengonfigurasi.  
**Data Required:** Manifest, cache metadata, push subscription jika dipakai.  
**Acceptance Criteria:** Given browser kompatibel dan HTTPS, when user memasang aplikasi, then icon, name, start URL, dan responsive shell tersedia; checkout offline tidak dijanjikan.  
**Priority:** Phase 2; baseline responsive MVP.  
**Status:** CONFIRMED sebagai arah; offline/push NEEDS CONFIRMATION.

---

# 9. Detailed User Flow

## A. Guest

Guest -> membuka website -> sistem menampilkan konten publik -> guest membaca profil/news/event/gallery/video/merchandise -> guest login, register, atau melanjutkan ke layanan yang diizinkan.

## B. Alumni Registration

Alumni -> memilih Register -> sistem menampilkan form dan consent -> alumni submit data valid -> sistem membuat akun Pending Verification -> alumni menerima status/instruksi -> menunggu verifikasi.

## C. Alumni Verification

Alumni -> mengirim data/bukti yang diminta -> sistem menyimpan pending record -> verifier membuka queue -> verifier approve/reject/request revision -> sistem mencatat audit dan mengirim status -> alumni melanjutkan sesuai status.

## D. Alumni Login

Alumni -> memasukkan credential -> sistem memvalidasi status dan password -> sistem membuat sesi -> alumni masuk ke area akun; akun pending/blocked mengikuti kebijakan.

## E. Alumni Profile

Alumni -> membuka profile -> sistem menampilkan field sesuai hak akses -> alumni mengubah data/privacy -> sistem validasi dan menyimpan -> perubahan sensitif memicu review bila ditentukan.

## F. Alumni Directory

Alumni berhak -> membuka directory -> sistem menerapkan privacy/authorization -> alumni mencari/filter -> sistem menampilkan hasil terbatas -> alumni membuka detail visible.

## G. Event Registration

Alumni/guest yang diizinkan -> membuka event detail -> sistem menampilkan status dan kapasitas -> user mengisi registrasi -> sistem mengecek kapasitas/payment -> registration dibuat -> konfirmasi/ticket dikirim bila disetujui.

## H. Merchandise Purchase

Customer -> membuka merchandise -> sistem menampilkan product/variant/stock -> customer memilih item -> sistem menambah cart -> customer review cart -> lanjut checkout.

## I. Payment

Customer -> submit checkout -> sistem membuat pending order -> sistem mengarahkan ke payment provider/metode yang disetujui -> provider memproses -> webhook terverifikasi -> sistem memperbarui payment/order -> customer melihat status.

## J. Order Fulfillment

Operator -> membuka paid orders -> sistem menampilkan item dan alamat sesuai permission -> operator menyiapkan order -> sistem mengurangi/mengunci stok sesuai aturan -> operator memasukkan shipment/tracking -> customer menerima update -> order completed.

## K. Admin Verification

Verifier -> login -> sistem menampilkan queue sesuai scope -> verifier membuka record/bukti -> verifier approve/reject/request revision dengan alasan -> sistem audit -> user diberi tahu.

## L. Admin Content Management

Content admin -> login -> sistem memeriksa permission -> admin membuat draft -> editor meninjau -> publisher publish -> sistem menampilkan konten publik dan metadata -> admin dapat unpublish/takedown dengan audit.

---

# 10. Data Requirements

Field di bawah adalah kandidat penting, bukan schema final. Field sensitif harus diminimalkan dan dikonfirmasi.

| Entity | Purpose | Important fields (draft) | Relationship | Sensitive data | Retention consideration |
|---|---|---|---|---|---|
| User | Akun dan status akses | id, email/identifier, password hash, status, timestamps | memiliki profile, role, session | email, credential metadata | Selama akun dan periode kebijakan |
| Alumni Profile | Data alumni | user_id, nama, angkatan, kontak, pekerjaan, foto, visibility | User, Generation, Verification | hampir seluruh field | [NEEDS CONFIRMATION] |
| Alumni Verification | Bukti dan keputusan | status, submitted_at, reviewed_at, reviewer, reason, evidence ref | User/Profile, Audit | bukti identitas | Batasi sesuai kebutuhan verifikasi |
| Generation/Angkatan | Referensi angkatan | label/year, display status | banyak profile/event | tidak selalu | Dipertahankan sebagai referensi |
| Admin | Profil operator | user_id, scope, status | User, Role | data akses | Selama kewenangan dan audit |
| Role | Kelompok akses | name, description | User melalui assignment, Permission | tidak langsung | Simpan untuk audit historis |
| Permission | Aksi/resource | resource, action | Role | tidak langsung | Versioning disarankan |
| Organization Profile | Identitas organisasi | name, description, history, logo, contacts, social links | content/public pages | kontak organisasi | Version/publish history |
| Committee/Management | Struktur pengurus | person ref, title, period, bio, display status | Profile/User, Organization | foto/bio | Simpan periode historis sesuai kebijakan |
| News/Article | Konten berita | title, slug, body, author, status, publish_at | Category, Media | data author bila privat | Retention konten dan revision |
| Category | Klasifikasi | name, slug, type | News/Video/Story | tidak | Dipertahankan jika direferensikan |
| Gallery | Album kegiatan | title, event ref, status, cover | Gallery Item, Event | konteks foto | Consent/takedown policy |
| Gallery Item | Media album | media ref, caption, order, alt text | Gallery, Media | wajah/lokasi | Sesuai izin publikasi |
| Video | Metadata video | title, source ref, category, status | Media/Category | data narasumber | Retain link and consent |
| Alumni Story | Kisah alumni | author, title, body, status, consent ref | Profile, Media | cerita pribadi | Takedown/retention policy |
| Event | Kegiatan | title, schedule, location, capacity, price, status | Registration, Gallery | lokasi/event details | Simpan history event |
| Event Registration | Peserta | event, user/contact, status, registered_at | Event, User, Payment | contact/attendance | [NEEDS CONFIRMATION] |
| Product | Produk | name, description, status, category | Variant, Media | tidak/operasional | Simpan untuk order history |
| Product Variant | Varian/SKU | sku, attributes, price, status | Product, Inventory, Order Item | tidak | Jangan hapus bila direferensikan |
| Inventory | Stok dan movement | variant, on_hand/reserved, movement, reason | Variant, Order | operasional | Audit stock movement |
| Cart | Keranjang | owner/session, status, timestamps | Cart Item, User | mungkin session | Expiry untuk anonymous cart |
| Order | Transaksi | number, customer, totals, status, addresses snapshot | Items, Payment, Shipment | contact/address | Retain sesuai kebijakan bisnis/legal |
| Order Item | Snapshot item | order, sku/name snapshot, qty, unit price | Order, Variant | tidak | Tidak boleh berubah setelah final |
| Payment | Pembayaran | provider ref, amount, currency, status, timestamps | Order, Event Registration | reference/payment metadata | Jangan simpan data kartu sensitif |
| Shipment | Pengiriman | address snapshot, method, tracking, status | Order | alamat/telepon | Sesuai kebijakan order |
| Alumni Card | Identitas kartu | alumni, card number, type, QR ref, status, issued/expiry | Profile, Order/Shipment | ID/foto/QR | Revocation dan replacement history |
| Notification | Pesan status | recipient, type, channel, payload ref, delivery status | User, domain event | dapat memuat data privat | Expiry dan retention policy |
| Audit Log | Jejak aksi penting | actor, action, resource, before/after summary, timestamp, request ref | seluruh modul | bisa memuat data sensitif | Tidak boleh mudah diubah; retention ditetapkan |
| Media | File/asset | storage ref, MIME, size, checksum, owner, visibility | content/gallery/profile | foto/dokumen | Takedown, orphan cleanup, backup |
| Consent | Persetujuan | subject, purpose, version, timestamp, withdrawal | User/content/profile | bukti persetujuan | Retain sebagai bukti sesuai policy |

[NEEDS CONFIRMATION] Nama field, identifier alumni, source data angkatan, apakah alamat lengkap disimpan, dan kebijakan penghapusan/anonimisasi.

---

# 11. Privacy & Personal Data

- [RECOMMENDATION] Terapkan data minimization: hanya kumpulkan field yang punya tujuan bisnis jelas.
- [RECOMMENDATION] Jelaskan tujuan penggunaan data sebelum registrasi dan sebelum publikasi profile/story/foto.
- [NEEDS CONFIRMATION] Pihak yang menjadi data owner/controller, kebijakan privasi, dasar consent, dan prosedur withdrawal.
- [RECOMMENDATION] Default profil alumni private; alumni memilih field dan audience yang visible.
- [RECOMMENDATION] Email, telepon, alamat, lokasi, pekerjaan, foto, social media, dan alumni ID dipisahkan antara private, restricted, dan public.
- [RECOMMENDATION] Admin mengakses data berdasarkan least privilege; akses ke data sensitif dicatat.
- [RECOMMENDATION] Sediakan mekanisme koreksi data, permintaan penghapusan, dan export setelah policy disahkan.
- [RECOMMENDATION] Perubahan dan publikasi data penting memiliki audit trail.
- [NEEDS CONFIRMATION] Retention period untuk akun inactive, bukti verifikasi, order, foto, dan audit log.
- [RECOMMENDATION] Backup dienkripsi, akses dibatasi, dan backup tidak dianggap sebagai alasan untuk menyimpan data tanpa batas.
- [RECOMMENDATION] Buat prosedur incident response: deteksi, containment, assessment, komunikasi, dan pemulihan.
- [NEEDS CONFIRMATION] Kebutuhan review legal dan pihak yang menyetujui privacy/data policy.

---

# 12. Security Requirements

- **Authentication:** password di-hash dengan algoritma modern; email verification/reset token aman; session expiry dan logout tersedia.
- **Authorization:** server-side role/permission check pada setiap resource dan action; deny by default.
- **Password:** policy minimum, breach-aware checking bila tersedia, tidak pernah disimpan plaintext atau dikirim melalui log.
- **Session:** cookie aman, HttpOnly, Secure, SameSite sesuai kebutuhan; invalidasi setelah logout/reset.
- **CSRF:** perlindungan untuk state-changing request bila menggunakan cookie session.
- **XSS:** output encoding, sanitization rich text, Content Security Policy secara bertahap.
- **SQL injection:** parameterized query/ORM yang aman; validasi input bukan pengganti query parameterization.
- **Upload:** allowlist MIME/extension, ukuran maksimal, malware scanning, storage di luar executable path, authorization dan image processing.
- **Rate limiting:** login, reset password, registrasi, search, upload, checkout, dan webhook endpoint.
- **Admin security:** admin account terpisah, MFA/2FA direkomendasikan [RECOMMENDATION], approval untuk tindakan kritis.
- **Payment:** redirect/provider tokenization; jangan menyimpan data kartu; verifikasi webhook signature, amount, currency, dan idempotency.
- **Secrets:** secret manager/environment secret; ownership organisasi, rotasi, dan akses offboarding.
- **HTTPS:** seluruh environment yang menerima data sensitif wajib HTTPS.
- **Logging:** log security event tanpa password/token/PII berlebihan; alert untuk pola mencurigakan.
- **Audit:** perubahan role, verification, content publish, order/payment/refund, export, deletion, dan settings dicatat.
- **Backup/recovery:** backup terenkripsi dan restore test berkala.

[NEEDS CONFIRMATION] Apakah 2FA diwajibkan untuk seluruh admin, SLA incident, dan siapa security owner.

---

# 13. E-Commerce Requirements

Alur bisnis yang direkomendasikan:

`Product -> Variant -> Cart -> Checkout -> Payment -> Order -> Fulfillment -> Shipment -> Completed`

- Product dapat memiliki banyak variant; setiap variant memiliki identifier/SKU dan harga.
- Stok harus memiliki on-hand, reservation, adjustment, dan movement history bila diperlukan.
- Harga, nama, dan SKU item disnapshot pada Order Item.
- Voucher/discount, pajak, biaya layanan, dan pembulatan adalah [NEEDS CONFIRMATION].
- Alamat shipping dan metode pengiriman perlu ditentukan; alamat disnapshot pada order.
- Payment status minimal: pending, paid, failed, expired, refunded/partially refunded bila diperlukan.
- Order status minimal: pending payment, paid, processing, shipped, completed, cancelled; daftar final NEEDS CONFIRMATION.
- Cancellation/refund, batas waktu pembayaran, dan biaya pengembalian harus memiliki SOP tertulis.
- Invoice/receipt dan nomor transaksi perlu diputuskan oleh IKAMUHA.
- Riwayat transaksi hanya dapat diakses customer terkait dan role operator yang berwenang.
- Payment gateway dan metode pembayaran belum ditentukan [NEEDS CONFIRMATION].
- [RECOMMENDATION] Cart boleh anonymous untuk browsing, tetapi checkout sebaiknya membutuhkan identitas/contact yang dapat dipertanggungjawabkan.
- [RECOMMENDATION] Server menjadi sumber kebenaran harga dan stok; localStorage prototype tidak menjadi sumber kebenaran production.

---

# 14. Alumni Card

Jenis kartu yang mungkin:

- **Physical card:** membutuhkan pencetakan, biaya, alamat, fulfillment, replacement, dan kemungkinan expiry.
- **Digital card:** membutuhkan halaman aman, download/display, revocation, dan validasi QR.
- **Alumni ID:** format, uniqueness, issuer, dan apakah sama dengan nomor kartu perlu disahkan.
- **QR code:** sebaiknya mengarah ke endpoint verifikasi minimum, bukan membuka profil privat.
- **Card status:** draft, requested, issued, active, suspended, lost, replaced, expired, revoked; daftar final NEEDS CONFIRMATION.
- **Issuance:** hanya alumni verified atau aturan lain [NEEDS CONFIRMATION].
- **Replacement:** alasan, biaya, invalidasi kartu lama, dan audit [NEEDS CONFIRMATION].
- **Expiration:** apakah ada dan berapa lama [NEEDS CONFIRMATION].

Kartu belum boleh dimasukkan sebagai mandatory MVP sebelum bentuk kartu, pemilik proses, biaya, dan aturan verifikasi disetujui.

---

# 15. Event Management

- Listing publik menampilkan status, jadwal, lokasi, biaya, kapasitas, dan CTA.
- Detail event menampilkan informasi yang telah disetujui dan kontak resmi.
- Registration harus memiliki status dan pencegahan duplikasi.
- Capacity, waitlist, deadline, paid/free, refund, dan guest registration [NEEDS CONFIRMATION].
- Admin dapat melihat participant management sesuai privacy policy.
- Check-in manual direkomendasikan untuk MVP event bila dibutuhkan; QR ticket adalah optional [RECOMMENDATION].
- Payment event dapat memakai payment flow merchandise atau dipisahkan [NEEDS CONFIRMATION].
- Gallery dan dokumentasi event dapat direferensikan setelah event selesai.
- Participant history hanya dapat dilihat alumni sendiri dan admin yang berwenang.

---

# 16. Content Management

CMS perlu mendukung:

- profile/organization page;
- news dan article;
- gallery dan gallery item;
- video dan motivational content;
- alumni story;
- category dan tag;
- draft, review, publish, unpublish, archive;
- scheduled publishing bila diperlukan [RECOMMENDATION];
- media upload dengan metadata, alt text, consent, dan status visibility;
- revision history dan audit untuk perubahan penting;
- moderation/takedown untuk content alumni.

[NEEDS CONFIRMATION] Siapa author, editor, approver, publisher; apakah scheduled publishing wajib; dan proses koreksi/takedown konten.

---

# 17. Admin Dashboard

Modul yang direkomendasikan:

1. Dashboard overview: pending verification, content queue, event, stock, order, payment, dan error summary sesuai role.
2. Alumni management.
3. Verification queue.
4. Content/news/article.
5. Event.
6. Gallery.
7. Video/story.
8. Merchandise/product.
9. Inventory.
10. Order.
11. Payment/refund.
12. Reports/export dengan privacy control.
13. Notifications.
14. Admin management.
15. Role & permission.
16. Audit log.
17. Settings.

[NEEDS CONFIRMATION] KPI dashboard, export format, approval hierarchy, dan laporan yang benar-benar diperlukan.

---

# 18. PWA Requirements

## REQUIRED

- Responsive UI mobile-first.
- Valid web manifest dengan nama, start URL, display mode, theme, dan icon yang disetujui.
- HTTPS pada production.
- Service worker yang tidak merusak update aplikasi.
- Cache asset publik yang aman.
- Fallback offline yang tidak mengklaim transaksi berhasil.

## RECOMMENDED

- Cache-first untuk asset statis dan network-first untuk konten yang mudah berubah.
- Versioning dan invalidasi cache.
- Offline page untuk halaman publik terbatas.
- Installability testing pada browser/perangkat target.
- Push notification untuk event/status hanya setelah consent dan kebutuhan disetujui.

## OPTIONAL

- Offline draft konten/admin.
- Offline event ticket.
- Background sync untuk data non-kritis.

Data transaksi, payment, dashboard admin, dan data alumni privat tidak boleh dianggap tersedia offline tanpa threat model dan persetujuan.

---

# 19. Non-Functional Requirements

| Area | Draft requirement | Status |
|---|---|---|
| Performance | Halaman publik utama memiliki waktu respons dan render yang dapat diterima pada koneksi mobile; target angka perlu benchmark | RECOMMENDATION / NEEDS CONFIRMATION |
| Security | Baseline pada bagian 12 diterapkan sebelum production | RECOMMENDATION |
| Scalability | Database, storage, dan aplikasi dapat ditingkatkan tanpa perubahan domain besar | RECOMMENDATION |
| Availability | Target uptime dan maintenance window ditentukan | NEEDS CONFIRMATION |
| Maintainability | Repository, credential, dokumentasi, deployment, dan backup dimiliki organisasi | RECOMMENDATION |
| Accessibility | Semantic HTML, keyboard access, label form, contrast, alt text, focus state | RECOMMENDATION |
| Responsiveness | Mobile-first dan diuji pada ukuran perangkat yang disepakati | CONFIRMED direction; target device NEEDS CONFIRMATION |
| SEO | Metadata, sitemap, robots, Open Graph, URL readable, structured data bila relevan | RECOMMENDATION |
| Backup | Database dan file dibackup terjadwal; restore diuji | RECOMMENDATION |
| Recovery | RTO/RPO ditentukan; prosedur recovery terdokumentasi | NEEDS CONFIRMATION |
| Monitoring | Health, error, resource, payment webhook, backup, dan security event dimonitor | RECOMMENDATION |
| Logging | Log terstruktur, terproteksi, tidak memuat secret/PII berlebihan | RECOMMENDATION |

Target angka seperti response percentile, uptime, RTO, RPO, concurrent users, dan storage growth belum boleh dianggap disetujui.

---

# 20. Technical Architecture Recommendation

Keputusan teknologi bukan requirement yang telah dikonfirmasi. Arsitektur utama yang direkomendasikan:

- **Frontend:** aplikasi web responsive dengan server/client rendering sesuai kebutuhan SEO dan interaksi. Prototype static dapat menjadi referensi UI, bukan kontrak backend.
- **Backend:** modular web application/API dengan domain terpisah untuk identity, alumni, content, event, commerce, notification, dan administration.
- **Database:** relational database untuk user, alumni, event, order, payment reference, role, dan audit karena integritas relasi dan transaksi penting.
- **Storage:** object/file storage terpisah untuk gambar, video reference, dokumen verifikasi, dan backup; akses private/public dibedakan.
- **Cache:** hanya setelah kebutuhan terukur; gunakan untuk konten publik/query yang aman, bukan sebagai sumber kebenaran payment/stock.
- **Queue:** direkomendasikan untuk email, image processing, notification, report, dan webhook retry.
- **Payment gateway:** provider berizin/reputable yang mendukung webhook dan reconciliation; pilihan NEEDS CONFIRMATION.
- **Email:** transactional email dengan domain organisasi; provider dan ownership NEEDS CONFIRMATION.
- **Notification:** in-app/email MVP; push optional.
- **Hosting:** managed hosting/cloud/VPS yang menyediakan HTTPS, database backup, observability, dan akses organisasi; vendor NEEDS CONFIRMATION.
- **CDN:** direkomendasikan untuk asset publik/media saat traffic meningkat.
- **Monitoring:** error tracking, uptime, resource, backup, dan webhook monitoring.
- **Backup:** database, object storage, dan konfigurasi penting; lokasi dan retention ditentukan.
- **CI/CD:** repository organisasi, protected branches, automated test, staging deployment, approval production.

**Alternatif:** monolith modular adalah pilihan awal yang lebih mudah dipelihara daripada microservices. Microservices hanya dipertimbangkan saat ada skala, ownership tim, dan kebutuhan operasional yang membenarkan kompleksitas.

[RECOMMENDATION] Jangan mengunci framework, provider, atau vendor sebelum kebutuhan biaya, skill tim, data residency, dan ownership dikonfirmasi.

---

# 21. Environment

- **Development:** eksperimen dan implementasi developer; memakai data dummy, secret terpisah, dan tidak memakai data alumni production.
- **Staging:** lingkungan yang menyerupai production untuk QA, UAT, migration rehearsal, payment sandbox, PWA, dan approval.
- **Production:** data resmi, akses terbatas, monitoring, backup, incident procedure, dan deployment terkontrol.

Staging diperlukan agar perubahan dapat diuji tanpa memengaruhi data resmi dan transaksi nyata. Data production tidak boleh disalin ke staging tanpa masking dan persetujuan.

---

# 22. Deployment & Infrastructure

```text
Developer -> Git Repository milik organisasi -> Development -> Staging -> Testing/UAT -> Approval -> Production
```

- Domain, DNS, SSL, hosting, database, storage, email, payment account, analytics, dan monitoring sebaiknya dimiliki oleh akun organisasi, bukan akun pribadi developer.
- Production database tidak boleh diakses bebas oleh semua developer.
- Deployment harus dapat diulang, memiliki migration strategy, rollback plan, dan release notes.
- [NEEDS CONFIRMATION] Domain resmi, registrar, hosting owner, billing owner, approver, dan SLA operasional.

---

# 23. Backup & Disaster Recovery

[RECOMMENDATION - target awal, perlu disahkan]

- Database backup otomatis harian; frekuensi lebih sering dipertimbangkan bila transaksi meningkat.
- File/object backup atau versioning untuk media dan dokumen penting.
- Backup terenkripsi, akses terbatas, dan terpisah dari environment utama.
- Retention berlapis, misalnya harian/mingguan/bulanan, dengan angka final NEEDS CONFIRMATION.
- Restore test berkala, minimal sebelum launch dan setelah perubahan besar.
- Dokumentasikan siapa yang melakukan restore, cara validasi integritas, dan komunikasi incident.
- Tentukan RPO (batas kehilangan data yang dapat diterima) dan RTO (target waktu pulih) bersama IKAMUHA.
- Payment/order reconciliation dilakukan setelah recovery untuk mencegah status tidak konsisten.

---

# 24. Third-Party Integrations

| Integration | Classification | Notes |
|---|---|---|
| Instagram sekolah/IKAMUHA | Optional / Future | Referensi branding sudah diberikan; integrasi feed/API belum disetujui |
| YouTube/video provider | Optional / Phase 2 | Dipakai bila sumber video eksternal disepakati |
| Payment gateway | Required only if payment launch | Provider/metode NEEDS CONFIRMATION |
| Email | Recommended for auth/status | Domain dan provider NEEDS CONFIRMATION |
| WhatsApp | Optional | Link/contact manual lebih sederhana; API automation perlu persetujuan dan biaya |
| Maps | Optional | Hanya bila event membutuhkan peta/lokasi |
| Analytics | Recommended with privacy | Tool dan consent NEEDS CONFIRMATION |
| Cloud/object storage | Recommended | Media dan backup; vendor NEEDS CONFIRMATION |
| CDN | Optional/Recommended at scale | Berdasarkan traffic/media |
| Monitoring | Recommended before production | Uptime/error/backup/payment |

Media sosial hanya referensi identitas, branding, aktivitas, dan jenis konten; bukan sumber requirement yang otomatis disetujui.

---

# 25. Analytics

[RECOMMENDATION] Pantau secara agregat dan privacy-aware:

- visitor dan page view;
- registered, verified, dan active alumni;
- event view dan registration;
- product view, cart, checkout, sales, dan conversion;
- traffic source;
- popular content;
- error rate, payment failure, dan notification delivery.

[NEEDS CONFIRMATION] Tujuan analytics, siapa yang boleh melihat, retention, consent/cookie policy, dan apakah data individual diperlukan. Jangan mengumpulkan field identitas hanya untuk analytics jika agregat cukup.

---

# 26. SEO

- Metadata title/description per halaman publish.
- Canonical URL dan slug readable.
- Sitemap untuk halaman publik yang boleh diindeks.
- Robots policy yang tidak membuka area akun/admin.
- Open Graph/Twitter card atau equivalent metadata.
- Structured data untuk Organization, Article, Event, dan Product bila valid.
- Optimasi image, loading, Core Web Vitals, dan URL stabil.
- Takedown/private content harus tidak terindeks.

[RECOMMENDATION] SEO hanya berlaku untuk data publik; directory alumni tidak boleh otomatis diindeks sebelum policy privacy disahkan.

---

# 27. Accessibility & Responsive Design

- Mobile-first dan responsive.
- Semantic HTML, heading order, landmark, keyboard navigation, visible focus.
- Label dan error form yang jelas; tidak hanya mengandalkan warna.
- Contrast dan ukuran target sentuh yang memadai.
- Alt text untuk image informatif; image dekoratif ditandai sesuai.
- Captions/transcript untuk video bila diwajibkan organisasi.
- Status loading, empty, error, success, dan disabled harus dapat dipahami.
- Uji screen reader dasar, keyboard, zoom, dan beberapa viewport.

[NEEDS CONFIRMATION] Target accessibility formal dan perangkat/browser minimum.

---

# 28. UI/UX Sitemap

```text
Home
├── About IKAMUHA
│   ├── Profile
│   ├── Visi/Misi [NEEDS CONFIRMATION]
│   └── Struktur/Pengurus
├── Alumni
│   ├── Registration
│   ├── Login
│   ├── Directory [PHASE 2 / NEEDS CONFIRMATION]
│   └── Alumni Detail [PRIVACY CONTROL]
├── News & Article
│   ├── Listing
│   └── Detail
├── Event
│   ├── Listing
│   ├── Detail
│   ├── Registration
│   └── Ticket/Check-in [OPTIONAL]
├── Gallery
│   └── Album/Detail
├── Video
│   ├── Alumni Video
│   └── Motivational Video
├── Alumni Story
│   ├── Listing
│   └── Detail
├── Merchandise
│   ├── Catalog
│   ├── Product Detail
│   ├── Cart
│   └── Checkout/Payment
├── Account
│   ├── Profile
│   ├── Verification Status
│   ├── Events
│   ├── Orders
│   ├── Alumni Card [NEEDS CONFIRMATION]
│   ├── Notifications
│   └── Settings/Privacy
├── Auth
│   ├── Login
│   ├── Register
│   └── Forgot Password
└── Admin
    ├── Dashboard
    ├── Alumni/Verification
    ├── Content/Media
    ├── Events/Participants
    ├── Merchandise/Inventory
    ├── Orders/Payments
    ├── Reports/Notifications
    ├── Users/Roles
    ├── Audit Log
    └── Settings
```

Halaman prototype yang sudah tersedia menjadi referensi sitemap, tetapi setiap item bertanda prototype perlu validasi bisnis.

---

# 29. UI Screen List

| Area | Screen | Purpose / components / CTA / data / responsive |
|---|---|---|
| Public | Home | Identitas, featured content/event/product; CTA lihat informasi/daftar/login; mobile-first |
| Public | About/Profile | Profil, visi/misi bila disahkan, sejarah, media; CTA navigasi terkait |
| Public | Pengurus | Card/list struktur; CTA detail publik; hindari data privat |
| Public | News listing/detail | Search/category, cover, article; CTA baca/share [prototype] |
| Public | Gallery | Album grid, detail media, caption, alt text |
| Public | Video | Thumbnail, category, player/embed, transcript bila ada |
| Public | Story listing/detail | Story card, detail, author display, consent |
| Public | Events listing/detail | Filter/status, date/location/capacity, CTA register |
| Public | Merchandise/catalog/detail | Product/variant/price/stock, CTA add to cart |
| Public | Cart/checkout | Items, totals, address, shipping, payment; error/stock states |
| Public/Alumni | Login/register/reset | Auth form, validation, consent, status messaging |
| Alumni | Account/profile | Profile, privacy, verification, edit, notifications |
| Alumni | Directory/detail | Authorized search/filter and minimum public fields |
| Alumni | Event history/registration | Own registration/status/ticket if approved |
| Alumni | Orders | Own order list/detail/status/invoice |
| Alumni | Alumni card | Status, QR/display/download; only if approved |
| Admin | Dashboard | KPI/queue by role; no unauthorized PII |
| Admin | Alumni/verification | Search, review, decision, reason, audit |
| Admin | CMS/media | Draft, editor, publish, upload, consent, revision |
| Admin | Event/participant | CRUD, capacity, registration, participant actions |
| Admin | Merchandise/inventory | Product, variant, price, stock movement |
| Admin | Order/payment | Status, reconciliation, shipment, refund action |
| Admin | User/role/audit/settings | Access, policy/config, audit; super admin only where needed |

---

# 30. Acceptance Criteria

- **Registration:** Given alumni mengisi form valid, when submit, then akun Pending Verification dibuat dan consent tersimpan.
- **Verification:** Given record pending, when verifier menyetujui, then status, actor, timestamp, dan alasan tercatat.
- **Login:** Given credential valid dan status mengizinkan, when login, then user hanya memperoleh akses sesuai role.
- **Privacy:** Given profil diset private, when directory diakses user lain, then profil tidak ditampilkan.
- **Content:** Given artikel belum publish, when publik membuka listing, then artikel tidak tampil.
- **Event:** Given registration closed/full, when user mendaftar, then sistem menolak dengan status yang jelas tanpa mengurangi kapasitas.
- **Cart:** Given harga/stok berubah, when checkout dimulai, then server menghitung ulang dan meminta user mengonfirmasi perubahan.
- **Payment:** Given webhook valid dan nominal sesuai, when diterima, then payment/order diperbarui satu kali dan tercatat.
- **Order:** Given order paid, when operator mengirim, then shipment/tracking/status tercatat dan customer dapat melihatnya.
- **Card:** Given kartu diaktifkan dan alumni memenuhi syarat, when diterbitkan, then ID unik dan status verifikasi dapat dicek tanpa mengekspos data privat.
- **Admin:** Given admin tanpa permission, when action dilakukan, then request ditolak server-side dan audit security tercatat.
- **PWA:** Given browser mendukung dan HTTPS aktif, when install dilakukan, then manifest/icon/start URL valid; offline tidak menandai transaksi berhasil.
- **Security:** Given input berbahaya atau file tidak diizinkan, when dikirim, then sistem menolak/sanitasi dan tidak mengeksekusi payload.
- **Backup:** Given restore drill dijalankan, when backup dipulihkan, then integritas data dan prosedur hasilnya dapat diverifikasi.

---

# 31. Testing Requirements

- Unit test untuk validasi, status transition, permission, pricing, capacity, stock, dan privacy filter.
- Feature test untuk registration, verification, login/reset, content workflow, event, cart, checkout, payment callback, order, dan card.
- Integration test untuk database, storage, email, payment sandbox, queue, dan notification.
- Black-box test untuk user flow tanpa bergantung pada implementasi internal.
- Security test untuk auth bypass, IDOR, injection, XSS, CSRF, upload, rate limit, secrets, webhook, dan privilege escalation.
- Responsive test pada viewport mobile/desktop, keyboard, zoom, dan perangkat target.
- PWA test untuk manifest, install, service worker update, cache invalidation, offline fallback, dan no false success.
- Payment test untuk success, fail, timeout, duplicate webhook, amount mismatch, expiry, refund, dan reconciliation.
- UAT dengan perwakilan IKAMUHA untuk data, content approval, verification, event, order, dan acceptance.
- Restore/backup drill sebelum production dan berkala.

---

# 32. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Data alumni tidak valid | Direktori dan laporan tidak dapat dipercaya | Verifikasi, field minimum, duplicate review, correction flow |
| Duplicate alumni | Akun dan statistik ganda | Unique rule, matching review, merge policy |
| Privacy issue | Hilangnya kepercayaan dan exposure data | Default private, consent, least privilege, audit, takedown |
| Unauthorized access | Data/operasi disalahgunakan | RBAC, secure session, MFA admin, security test |
| Payment failure | Order dan keuangan tidak konsisten | Provider webhook, idempotency, reconciliation, manual SOP |
| Stock inconsistency | Overselling/keluhan | Server-side reservation, transaction, movement audit |
| High traffic event | Situs lambat/tidak tersedia | Performance baseline, caching public, CDN/queue, load test |
| Data loss | Gangguan operasional | Backup, offsite/versioning, restore drill, RPO/RTO |
| Third-party dependency | Fitur gagal atau biaya berubah | Adapter, fallback, monitoring, ownership contract |
| Content moderation | Konten tidak sesuai/bermasalah | Review, consent, takedown, role approval |
| Admin turnover | Tidak ada pengelola efektif | Account organisasi, dokumentasi, role handover, no personal ownership |
| Developer dependency | Maintenance terhambat | Repository/infra milik organisasi, runbook, standard deployment |

---

# 33. Open Questions

1. Apa masalah organisasi paling prioritas yang ingin diselesaikan website?
2. Siapa pengambil keputusan dan approver resmi untuk data, konten, transaksi, dan privacy?
3. Siapa data owner dan siapa yang boleh mengakses data alumni?
4. Metode verifikasi alumni apa yang diakui, dan bukti apa yang boleh diminta?
5. Field alumni apa yang wajib, opsional, private, restricted, dan public?
6. Apakah direktori hanya untuk alumni verified, atau untuk publik juga?
7. Apakah registrasi alumni memerlukan approval manual, email verification, atau metode lain?
8. Apakah kartu alumni fisik, digital, atau keduanya? Berbayar atau gratis? Ada expiry?
9. Produk merchandise apa yang dijual, siapa pemilik stok, dan bagaimana fulfillment/return/refund?
10. Payment gateway dan metode pembayaran apa yang disetujui?
11. Apakah event free/paid, guest registration, capacity, waitlist, ticket, dan check-in diperlukan?
12. Siapa yang menulis, meninjau, menyetujui, menerbitkan, dan menarik konten?
13. Apakah story/video/foto memerlukan consent khusus dan prosedur takedown?
14. Apakah push notification, WhatsApp, Instagram feed, YouTube, Maps, dan analytics diperlukan?
15. Target launch, anggaran pembangunan, biaya operasional, dan tim pengelola berapa?
16. Domain, repository, hosting, payment, email, storage, dan analytics akan dimiliki akun organisasi siapa?
17. Target jumlah alumni, traffic, transaksi, uptime, RTO, dan RPO berapa?
18. Berapa lama data akun, verifikasi, order, media, dan audit log disimpan?
19. Apakah ada kebijakan internal sekolah/IKAMUHA atau review legal yang harus diikuti?
20. Modul mana yang wajib launch dan mana yang dapat ditunda?

---

# 34. MVP Definition

## MUST HAVE

- Homepage dan profile IKAMUHA.
- Pengurus/struktur organisasi versi publik.
- News/article dasar dan gallery dasar.
- Registrasi alumni dengan consent dan status pending.
- Login, logout, forgot password, dan role dasar.
- Alumni profile minimum dengan privacy setting dasar.
- Verification workflow manual atau metode yang disahkan.
- Admin dashboard untuk alumni, verification, profile, news, dan gallery.
- Baseline security, audit aksi kritis, backup, logging, dan environment separation.
- Responsive mobile-first UI.

Status: [RECOMMENDATION] berdasarkan kebutuhan yang paling jelas; persetujuan IKAMUHA diperlukan.

## SHOULD HAVE

- Event listing/detail dan registrasi event.
- Video dan alumni story dengan moderation.
- Directory verified alumni dengan privacy policy.
- Notification email/in-app untuk status penting.
- PWA installability, manifest, service worker, dan offline fallback publik terbatas.

Status: [RECOMMENDATION / NEEDS CONFIRMATION].

## COULD HAVE

- Merchandise catalog, cart, checkout, payment, order, shipment.
- Kartu alumni digital/fisik.
- QR event ticket/check-in.
- Advanced reports, scheduled publishing, push notification, social integration.

Status: [RECOMMENDATION]; commerce dapat naik ke MVP hanya jika aturan bisnis, payment, stok, fulfillment, dan owner sudah siap.

## NOT NOW

- Native mobile application.
- Offline penuh untuk transaksi/admin.
- Marketplace multi-vendor, chat, social feed real-time, loyalty, dan job board.

Status: [RECOMMENDATION], dapat berubah berdasarkan keputusan organisasi.

---

# 35. Development Roadmap

1. **Phase 0 - Requirement & Planning:** konfirmasi business rules, data, privacy, ownership, MVP, dan acceptance.
2. **Phase 1 - UI/UX:** validasi prototype, sitemap, content model, responsive/accessibility, user testing.
3. **Phase 2 - Core System:** environment, identity, roles, organization profile, CMS dasar, audit, backup, monitoring.
4. **Phase 3 - Alumni:** registration, verification, profile, privacy, directory sesuai keputusan.
5. **Phase 4 - Content & Event:** news, gallery, video/story, event, registration, participant workflow.
6. **Phase 5 - Merchandise & Payment:** product/variant, inventory, cart, checkout, gateway, order, fulfillment, reconciliation.
7. **Phase 6 - PWA:** installability, service worker, cache policy, offline fallback, push bila disetujui.
8. **Phase 7 - Testing:** functional, integration, security, performance, responsive, PWA, payment, UAT, restore drill.
9. **Phase 8 - Deployment:** staging approval, migration, production deployment, monitoring, runbook, handover.
10. **Phase 9 - Maintenance:** patching, backup/restore test, content operations, analytics review, roadmap refinement.

Urutan dapat berubah setelah MVP dan dependency disetujui.

---

# 36. Final Requirement Matrix

| ID | Requirement | Priority | User | Status | Dependency | Acceptance Criteria |
|---|---|---|---|---|---|---|
| AUTH-001 | Registrasi alumni | MVP | Alumni | CONFIRMED / detail NEEDS CONFIRMATION | Privacy, Verification | Akun valid dibuat pending |
| AUTH-002 | Login/reset/session | MVP | Alumni/Admin | CONFIRMED / detail NEEDS CONFIRMATION | User, Role | Akses sesuai status/role |
| ALUM-001 | Alumni profile dan privacy | MVP | Alumni | CONFIRMED / field NEEDS CONFIRMATION | Auth, Consent | Owner dapat mengubah field yang diizinkan |
| ALUM-002 | Verification workflow | MVP | Verifier | CONFIRMED / method NEEDS CONFIRMATION | Evidence, Audit | Keputusan dan actor tercatat |
| ALUM-003 | Directory/search/filter | Phase 2 | Alumni | NEEDS CONFIRMATION / prototype | Privacy, indexed data | Hanya profile visible tampil |
| CONTENT-001 | Profile organisasi/pengurus | MVP | Public/Admin | CONFIRMED | CMS, approval | Konten publish tampil |
| CONTENT-002 | News/article | MVP | Public/Admin | CONFIRMED | CMS, media | Draft tidak tampil publik |
| CONTENT-003 | Gallery | MVP | Public/Admin | CONFIRMED | Media, consent | Album publish tampil aman |
| CONTENT-004 | Video/story | Phase 2 | Public/Admin | CONFIRMED / workflow NEEDS CONFIRMATION | Media, consent | Hanya konten approved tampil |
| EVENT-001 | Event listing/detail | Phase 2 | Public/Admin | CONFIRMED | CMS | Status/jadwal tampil benar |
| EVENT-002 | Event registration | Phase 2 | Alumni/Guest | CONFIRMED / rules NEEDS CONFIRMATION | Capacity, payment | Tidak ada duplicate/oversubscribe |
| SHOP-001 | Product/variant/catalog | Phase 2 | Public/Admin | CONFIRMED | Inventory | Harga/variant/stock benar |
| SHOP-002 | Cart/checkout | Phase 2 | Customer | CONFIRMED / production model NEEDS CONFIRMATION | Product, order | Total server-side dan no duplicate |
| PAY-001 | Payment integration | Phase 2 | Customer/Finance | NEEDS CONFIRMATION | Gateway, order | Webhook valid mengubah status sekali |
| SHOP-003 | Order/fulfillment/shipment | Phase 2 | Customer/Operator | CONFIRMED / SOP NEEDS CONFIRMATION | Payment, inventory | Status dan tracking auditable |
| CARD-001 | Alumni card | Future/Phase 2 | Alumni/Admin | NEEDS CONFIRMATION | Verified alumni, policy | ID/status/QR tervalidasi |
| ADMIN-001 | Dashboard | MVP | Admin | CONFIRMED / KPI NEEDS CONFIRMATION | All core modules | Widget mengikuti role |
| ADMIN-002 | Role/permission/user | MVP | Super Admin | RECOMMENDATION | Auth, audit | Unauthorized action ditolak |
| ADMIN-003 | CMS management | MVP | Content Admin | CONFIRMED | Content, media | Workflow publish berjalan |
| SEC-001 | Security baseline | MVP | All | RECOMMENDATION | Architecture | Security tests pass |
| SEC-002 | Backup/recovery/audit | MVP | Admin/Owner | RECOMMENDATION | Infrastructure | Restore drill berhasil |
| PWA-001 | Manifest/service worker | Phase 2 | All | CONFIRMED / detail NEEDS CONFIRMATION | HTTPS, frontend | Install dan fallback valid |
| PWA-002 | Push notification | Future | Alumni | NEEDS CONFIRMATION | Consent, provider | Hanya user opt-in menerima |
| SEO-001 | Metadata/sitemap/robots | MVP public | Public | RECOMMENDATION | CMS, privacy | Public pages dapat diindeks sesuai policy |

---

# 37. Decision Log

| Decision | Date | Decision Maker | Status | Notes |
|---|---|---|---|---|
| Website menjadi platform resmi IKAMUHA | Belum dicatat | IKAMUHA [perlu nama/mandat] | CONFIRMED dari brief | Perlu dokumentasi keputusan formal |
| Prototype bukan requirement final | 19 Agustus 2026 | Project stakeholder | CONFIRMED dari brief | Fitur prototype diberi label khusus |
| PRD v0.1 menggunakan status uncertainty | 19 Agustus 2026 | Project stakeholder | CONFIRMED | Requirement final belum disahkan |
| MVP final | Belum ditentukan | IKAMUHA | NEEDS CONFIRMATION | Draft tersedia pada bagian 34 |
| Payment gateway/metode | Belum ditentukan | IKAMUHA | NEEDS CONFIRMATION | Diperlukan sebelum commerce production |
| Bentuk kartu alumni | Belum ditentukan | IKAMUHA | NEEDS CONFIRMATION | Fisik/digital/keduanya |
| Target KPI, SLA, RTO/RPO | Belum ditentukan | IKAMUHA | NEEDS CONFIRMATION | Diperlukan untuk sizing dan operasi |
| Framework/vendor | Belum ditentukan | Developer + IKAMUHA | NEEDS CONFIRMATION | Developer dapat merekomendasikan setelah scope |

---

# 38. Final Summary

## Scope yang sudah jelas

- Website adalah platform resmi IKAMUHA jangka panjang.
- Informasi organisasi, pengurus, konten, event, alumni, merchandise, dan kartu alumni merupakan baseline kebutuhan.
- Authentication, admin dashboard, transaksi potensial, PWA, security, privacy, backup, scalability, dan maintainability harus dipertimbangkan.
- Prototype hanya menjadi referensi visual/struktur.

## Scope yang masih belum jelas

- Prioritas MVP, business problem, KPI, target scale, ownership, budget, launch date.
- Metode verifikasi, privacy policy, directory visibility, field alumni.
- Event rules, commerce rules, payment, fulfillment, card type.
- Content approval, moderation, notification, integrations, retention, support model.

## Requirement paling berisiko

Data pribadi alumni, verifikasi, hak akses admin, payment/order consistency, stok, kartu alumni, consent media, backup/recovery, dan ownership akun infrastruktur.

## Requirement yang harus dikonfirmasi

Lihat [Open Questions](#33-open-questions), terutama 10 pertanyaan prioritas di bawah.

## Rekomendasi MVP

Mulai dari platform resmi publik + core alumni + admin content/verification + baseline security/operations. Tunda commerce dan kartu sampai aturan bisnis dan ownership siap; event dan directory dapat masuk tahap berikutnya setelah privacy dan workflow disahkan.

## Rekomendasi langkah berikutnya sebelum coding

Validasi scope dengan IKAMUHA, tunjuk decision maker/data owner, sahkan MVP dan privacy rules, inventarisasi data awal, lalu turunkan PRD menjadi user story, wireframe, data dictionary, threat model, dan backlog.

---

# REQUIREMENTS THAT ARE ALREADY CLEAR

1. Identitas organisasi dan sekolah.
2. Website harus menjadi platform resmi, bukan sekadar prototype.
3. Profil IKAMUHA, pengurus, gallery, konten/video, alumni registration/data, merchandise, dan kartu alumni adalah baseline kebutuhan.
4. Platform perlu mengantisipasi authentication, admin dashboard, event, transaksi, PWA, privacy, security, backup, audit, dan scalability.
5. Prototype frontend-only tidak boleh dianggap requirement final.
6. Dokumen harus menjadi dasar UI/UX, database, flow, backlog, testing, dan handover.

# REQUIREMENTS THAT ARE STILL UNCLEAR

1. Masalah utama dan prioritas organisasi.
2. KPI dan target tanggal/scale.
3. Decision maker, data owner, admin owner, dan operator.
4. Field dan visibility data alumni.
5. Metode verifikasi dan policy duplicate.
6. Bentuk, biaya, dan lifecycle kartu alumni.
7. Product, stock, shipping, payment, refund, dan invoice.
8. Event participation, capacity, payment, ticket, check-in.
9. Content approval, consent, moderation, dan takedown.
10. Ownership domain, hosting, repository, payment, email, storage.
11. Retention, RPO/RTO, uptime, incident response.
12. Integrasi pihak ketiga dan analytics/privacy consent.
13. Batas MVP versus Phase 2/Future.

# TOP 10 QUESTIONS FOR IKAMUHA

1. Apa tujuan organisasi paling penting yang harus dicapai website dalam 12 bulan pertama?
2. Fitur mana yang wajib tersedia saat launch: alumni, event, merchandise, kartu, atau kombinasi tertentu?
3. Siapa pemilik resmi data alumni dan siapa yang berwenang menyetujui akses/publikasi?
4. Bagaimana alumni diverifikasi dan bukti apa yang boleh diminta/disimpan?
5. Data alumni apa yang wajib dikumpulkan dan field apa yang boleh dilihat publik/alumni/admin?
6. Apakah direktori alumni diperlukan saat launch, dan siapa yang boleh mengaksesnya?
7. Bagaimana aturan kartu alumni: fisik/digital, biaya, penerbitan, QR, replacement, dan expiry?
8. Bagaimana aturan merchandise: product awal, stok, harga, pengiriman, pembayaran, pembatalan, refund?
9. Siapa yang menyetujui konten, event, transaksi, dan perubahan data; apakah perlu role terpisah?
10. Siapa pemilik domain, hosting, repository, payment, email, media storage, dan biaya operasional?

# RECOMMENDED MVP

MVP yang direkomendasikan adalah:

- public homepage, profile, pengurus, news, gallery, dan event information;
- alumni registration, login, profile minimum, privacy, dan verification;
- admin dashboard untuk verification dan core content;
- role/permission dasar, audit aksi kritis, backup, logging, monitoring dasar;
- responsive mobile-first UI dan PWA installability dasar;
- event registration atau merchandise hanya apabila aturan operasionalnya telah disahkan.

Commerce penuh, payment, shipping, dan kartu alumni sebaiknya menjadi Phase 2 kecuali IKAMUHA mengonfirmasi kebutuhan launch dan menunjuk owner operasional.

# TECHNICAL DECISIONS THAT CAN BE MADE BY DEVELOPER

Dengan tetap mendokumentasikan alasan dan dampaknya, developer dapat merekomendasikan/memutuskan:

- struktur modular aplikasi;
- penggunaan relational database untuk data transaksional;
- API contract dan internal service boundary;
- validation, error handling, logging, testing strategy;
- secure password/session implementation;
- migration, indexing, pagination, caching, queue;
- storage abstraction dan media processing;
- CI/CD pipeline dan branch protection teknis;
- observability implementation;
- responsive component implementation dan accessibility details;
- framework/library teknis, selama tidak bertentangan dengan constraint yang disahkan.

Keputusan tersebut tetap perlu dicatat dan dapat ditinjau IKAMUHA bila berdampak pada biaya, vendor, data, atau operasi.

# TECHNICAL/BUSINESS DECISIONS THAT REQUIRE IKAMUHA APPROVAL

- Scope MVP dan prioritas fase.
- Business problem, KPI, target, dan SLA organisasi.
- Data owner, admin owner, decision maker, dan approval hierarchy.
- Field alumni, visibility, consent, retention, deletion, export, dan privacy policy.
- Metode verifikasi dan status alumni.
- Content ownership, moderation, media consent, dan takedown.
- Event rules, participant access, payment, check-in, refund.
- Product, pricing, stock, shipping, payment gateway, refund, invoice.
- Bentuk dan lifecycle kartu alumni.
- Domain, hosting, repository, vendor account, budget, dan operational ownership.
- RPO/RTO, uptime target, incident communication, dan support hours.
- Integrasi social media, WhatsApp, YouTube, Maps, analytics, push notification.

# NEXT STEPS BEFORE DEVELOPMENT

- [ ] Requirement dikonfirmasi IKAMUHA
- [ ] Scope MVP disetujui
- [ ] Data alumni tersedia dan sumbernya disahkan
- [ ] Ownership domain ditentukan
- [ ] Ownership hosting ditentukan
- [ ] Ownership repository ditentukan
- [ ] Payment gateway ditentukan atau commerce ditunda
- [ ] Aturan merchandise ditentukan
- [ ] Aturan kartu alumni ditentukan
- [ ] Metode verifikasi alumni ditentukan
- [ ] Privacy/data policy ditentukan
- [ ] Role admin ditentukan
- [ ] User flow disetujui
- [ ] Sitemap disetujui
- [ ] UI/UX disetujui berdasarkan prototype
- [ ] Technical architecture disetujui
- [ ] Data dictionary dan acceptance criteria disetujui
- [ ] Backup, recovery, monitoring, dan incident owner ditentukan
- [ ] Development dapat dimulai

---

# TOP 10 QUESTIONS THAT MUST BE ANSWERED BEFORE PRODUCTION DEVELOPMENT

1. Siapa decision maker resmi yang menyetujui requirement dan perubahan scope?
2. Apa definisi MVP dan fitur wajib launch?
3. Siapa data owner dan bagaimana metode verifikasi alumni?
4. Data apa yang disimpan, siapa yang dapat melihatnya, dan bagaimana consent/retention dilakukan?
5. Apakah direktori alumni dan kartu alumni akan diaktifkan, serta dengan aturan apa?
6. Apakah merchandise/payment masuk production launch; jika ya, siapa owner stok, pembayaran, fulfillment, dan refund?
7. Bagaimana workflow approval content, event, profile, dan media alumni?
8. Siapa pemilik akun domain, repository, hosting, email, storage, payment, dan monitoring?
9. Berapa target pengguna/traffic, availability, RPO, dan RTO yang harus didukung?
10. Apakah PRD, sitemap, user flow, privacy policy, architecture, dan acceptance criteria telah disetujui?

**Dokumen ini siap digunakan sebagai bahan workshop requirement dengan IKAMUHA. Dokumen belum menjadi persetujuan implementasi production sampai status NEEDS CONFIRMATION ditutup oleh pihak yang berwenang.**
