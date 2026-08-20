const MOCK_DATA = {
  statistics: [
    { label: "Alumni Terdaftar", value: "2,847", icon: "users" },
    { label: "Angkatan", value: "45+", icon: "academic" },
    { label: "Kota di Indonesia", value: "120+", icon: "map" },
    { label: "Event Tahun Ini", value: "18", icon: "calendar" },
  ],

  generations: [
    "1980","1981","1982","1983","1984","1985","1986","1987","1988","1989",
    "1990","1991","1992","1993","1994","1995","1996","1997","1998","1999",
    "2000","2001","2002","2003","2004","2005","2006","2007","2008","2009",
    "2010","2011","2012","2013","2014","2015","2016","2017","2018","2019",
    "2020","2021","2022","2023","2024","2025"
  ],

  professions: [
    "Dokter","Guru","Insinyur","Software Engineer","Entrepreneur",
    "Akademisi","Akuntan","Advokat","Arsitek","Desainer",
    "Jurnalis","Perawat","Farmasis","Psikolog","Wiraswasta"
  ],

  cities: [
    "Yogyakarta","Jakarta","Surabaya","Bandung","Semarang",
    "Malang","Solo","Denpasar","Medan","Makassar",
    "Palembang","Balikpapan","Manado","Pontianak","Banjarmasin"
  ],

  alumni: [
    { id:1, name:"Dr. Ahmad Fauzi, M.Kes", generation:"1998", profession:"Dokter Spesialis", location:"Yogyakarta", avatar:"AF", color:"bg-emerald-600", bio:"Praktisi kesehatan yang aktif dalam program pengobatan gratis untuk masyarakat kurang mampu. Mengabdikan diri di RSUD Dr. Sardjito selama lebih dari 15 tahun.", education:"Fakultas Kedokteran Universitas Gadjah Mada", career:"Dokter Spesialis Penyakit Dalam di RSUD Dr. Sardjito", social:{ facebook:"#", instagram:"#", linkedin:"#" } },
    { id:2, name:"Siti Nurhaliza, S.T., M.T.", generation:"2002", profession:"Software Engineer", location:"Jakarta", avatar:"SN", color:"bg-sky-600", bio:"Senior engineer di perusahaan teknologi nasional, mentor untuk generasi muda di bidang teknologi. Memimpin tim pengembang dengan 30+ engineer.", education:"Teknik Informatika Institut Teknologi Bandung", career:"Senior Software Engineer di Gojek", social:{ instagram:"#", linkedin:"#" } },
    { id:3, name:"Budi Santoso, S.Pd.", generation:"2000", profession:"Guru & Pendiri Yayasan", location:"Surabaya", avatar:"BS", color:"bg-amber-600", bio:"Mendirikan yayasan pendidikan untuk anak-anak di pedesaan Jawa Timur. Telah membantu lebih dari 500 anak mendapatkan pendidikan berkualitas.", education:"Pendidikan Bahasa Indonesia Universitas Negeri Surabaya", career:"Guru SMA & Pendiri Yayasan Pendidikan Harapan", social:{ facebook:"#", instagram:"#" } },
    { id:4, name:"Rina Wulandari, S.E., M.M.", generation:"2001", profession:"Entrepreneur", location:"Yogyakarta", avatar:"RW", color:"bg-violet-600", bio:"Pendiri UMKM lokal yang mengekspor produk kerajinan tangan ke mancanegara. Omzet tahunan mencapai Rp 15 miliar.", education:"Manajemen Universitas Pembangunan Nasional", career:"CEO Batik Nusantara Collection", social:{ instagram:"#", facebook:"#" } },
    { id:5, name:"Andi Prasetyo, S.Kom.", generation:"2004", profession:"Software Engineer", location:"Jakarta", avatar:"AP", color:"bg-indigo-600", bio:"Full-stack developer yang berkontribusi pada proyek open source internasional. Aktif sebagai mentor编程di komunitas developer.", education:"Ilmu Komputer Universitas Indonesia", career:"Tech Lead di Tokopedia", social:{ linkedin:"#", instagram:"#" } },
    { id:6, name:"Dewi Kartika, S.Psi., M.Psi.", generation:"1999", profession:"Psikolog", location:"Bandung", avatar:"DK", color:"bg-rose-600", bio:"Psikolog klinis yang fokus pada kesehatan mental remaja. Mendirikan klinik psikologi gratis di beberapa daerah.", education:"Psikologi Universitas Padjadjaran", career:"Psikolog Klinis & Pendiri Rumah Psikologi Bandung", social:{ instagram:"#", facebook:"#" } },
    { id:7, name:"Hendra Wijaya, S.IP., M.A.", generation:"2001", profession:"Akademisi", location:"Yogyakarta", avatar:"HW", color:"bg-teal-600", bio:"Aktivis lingkungan yang program restorasi mangrovenya diakui PBB. Menjadi dosen sekaligus peneliti di UGM.", education:"Ilmu Hubungan Internasional UGM", career:"Dosen & Peneliti di Fisipol UGM", social:{ linkedin:"#", instagram:"#" } },
    { id:8, name:"Maya Anggraeni, S.Psi.", generation:"2007", profession:"Psikolog", location:"Surabaya", avatar:"MA", color:"bg-pink-600", bio:"Mendirikan klinik psikologi yang melayani anak-anak korban kekerasan secara gratis. Telah menangani lebih dari 200 kasus.", education:"Psikologi Universitas Airlangga", career:"Psikolog Anak & Remaja", social:{ instagram:"#", facebook:"#" } },
    { id:9, name:"Fajar Pratama, S.Kom.", generation:"2003", profession:"Entrepreneur", location:"Jakarta", avatar:"FP", color:"bg-emerald-600", bio:"CEO tech company dengan 200+ karyawan. Perusahaan nya mengembangkan solusi edukasi digital untuk sekolah-sekolah di Indonesia.", education:"Teknik Informatika ITB", career:"CEO EduTech Indonesia", social:{ linkedin:"#", instagram:"#" } },
    { id:10, name:"Putri Anindhita, S.Ak.", generation:"2005", profession:"Akuntan", location:"Semarang", avatar:"PA", color:"bg-orange-600", bio:"Partner muda di firma akuntansi Big Four. Aktif memberikan konsultasi keuangan gratis untuk UMKM.", education:"Akuntansi Universitas Diponegoro", career:"Senior Associate di PwC Indonesia", social:{ linkedin:"#", instagram:"#" } },
    { id:11, name:"Rizky Aditya, S.T.", generation:"2006", profession:"Insinyur", location:"Surabaya", avatar:"RA", color:"bg-cyan-600", bio:"Insinyur sipil yang memimpin proyek infrastruktur strategis nasional. Berkontribusi pada pembangunan jalan tol trans Jawa.", education:"Teknik Sipil ITS", career:"Project Manager di Waskita Karya", social:{ linkedin:"#" } },
    { id:12, name:"Lestari Wulandari, S.H.", generation:"2004", profession:"Advokat", location:"Yogyakarta", avatar:"LW", color:"bg-lime-600", bio:"Advokat yang fokus pada kasus HAM dan perlindungan anak. Memberikan bantuan hukum gratis untuk masyarakat tidak mampu.", education:"Fakultas Hukum UGM", career:"Advokat di LBH Yogyakarta", social:{ instagram:"#", facebook:"#" } },
    { id:13, name:"Dimas Kurniawan, S.Ds.", generation:"2008", profession:"Desainer", location:"Bandung", avatar:"DK2", color:"bg-fuchsia-600", bio:"Desainer grafis yang karyanya telah digunakan oleh brand internasional. Pendiri studio desain kreatif di Bandung.", education:"Desain Komunikasi Visual ITB", career:"Creative Director di Kreatif Studio", social:{ instagram:"#", linkedin:"#" } },
    { id:14, name:"Sari Melati, S.Farm.", generation:"2002", profession:"Farmasis", location:"Makassar", avatar:"SM", color:"bg-teal-600", bio:"Farmasis yang mengembangkan obat herbal tradisional berbasis riset. Produknya telah terdaftar di BPOM.", education:"Farmasi Universitas Hasanuddin", career:"Direktur PT Herbal Nusantara", social:{ instagram:"#", linkedin:"#" } },
    { id:15, name:"Arif Rahman, S.I.Kom.", generation:"2009", profession:"Jurnalis", location:"Jakarta", avatar:"AR", color:"bg-sky-600", bio:"Jurnalis investigatif yang telah memenangkan penghargaan nasional. Fokus pada liputan korupsi dan lingkungan hidup.", education:"Ilmu Komunikasi UI", career:"Senior Reporter di Kompas", social:{ instagram:"#", facebook:"#" } },
    { id:16, name:"Nina Salsabila, S.Ked.", generation:"2010", profession:"Dokter", location:"Malang", avatar:"NS", color:"bg-emerald-600", bio:"Dokter umum yang mendedikasikan diri untuk pelayanan kesehatan di daerah terpencil Jawa Timur.", education:"Kedokteran Universitas Brawijaya", career:"Dokter Puskesmas di Kabupaten Malang", social:{ instagram:"#" } },
    { id:17, name:"Bambang Setiawan, S.E.", generation:"1995", profession:"Wiraswasta", location:"Solo", avatar:"BS2", color:"bg-amber-600", bio:"Pengusaha kuliner yang mengembangkan warung tradisional menjadi franchise nasional dengan 50+ outlet.", education:"Ekonomi Universitas Sebelas Maret", career:"Founder & CEO Nasi Goreng Nusantara", social:{ facebook:"#", instagram:"#" } },
    { id:18, name:"Khairunnisa, S.Pd.", generation:"2011", profession:"Guru", location:"Denpasar", avatar:"KN", color:"bg-rose-600", bio:"Guru teladan tingkat nasional yang mengembangkan metode pembelajaran inovatif berbasis teknologi untuk sekolah pedalaman.", education:"Pendidikan Matematika Universitas Pendidikan Ganesha", career:"Guru SMA Negeri 1 Denpasar", social:{ instagram:"#" } },
    { id:19, name:"Reza Firmansyah, S.T., M.Eng.", generation:"2000", profession:"Insinyur", location:"Balikpapan", avatar:"RF", color:"bg-indigo-600", bio:"Insinyur mesin yang bekerja di industri minyak dan gas. Aktif dalam program pengembangan energi terbarukan.", education:"Teknik Mesin ITS & Masters di NUS Singapore", career:"Senior Engineer di Pertamina", social:{ linkedin:"#", instagram:"#" } },
    { id:20, name:"Ayu Lestari, S.Sn.", generation:"2006", profession:"Desainer", location:"Yogyakarta", avatar:"AL", color:"bg-violet-600", bio:"Desainer fashion yang mengangkat batik kontemporer ke panggung internasional. Karyanya dipamerkan di Paris dan Milan.", education:"Desain Fashion Institut Seni Indonesia", career:"Founder Batik Modern ID", social:{ instagram:"#", facebook:"#" } },
  ],

  alumniDetail: {
    id: 1,
    name: "Dr. Ahmad Fauzi, M.Kes",
    generation: "1998",
    profession: "Dokter Spesialis",
    location: "Yogyakarta",
    avatar: "AF",
    color: "bg-emerald-600",
    bio: "Lulusan SMA Muhammadiyah 2 Yogyakarta angkatan 1998 ini mengabdikan diri sebagai dokter spesialis penyakit dalam di RSUD Dr. Sardjito. Sejak kecil memiliki tekad kuat untuk menjadi dokter dan mewujudkannya melalui ketekunan belajar. Selain mengabdi di rumah sakit, dr. Ahmad juga aktif dalam program pengobatan gratis untuk masyarakat kurang mampu di daerah terpencil Gunung Kidul.",
    education: "Fakultas Kedokteran Universitas Gadjah Mada (2004)",
    career: "Dokter Spesialis Penyakit Dalam di RSUD Dr. Sardjito (2010-sekarang)",
    achievements: [
      "Tenaga Kesehatan Teladan Provinsi DIY 2019",
      "Juara 1 Lomba Paper Nasional tentang Penyakit Tropis 2017",
      "Relawan Kesehatan Terbaik PMI DIY 2020"
    ],
    social: { facebook: "#", instagram: "#", linkedin: "#" }
  },

  featuredAlumni: [
    { id:1, name:"Dr. Ahmad Fauzi, M.Kes", generation:"1998", profession:"Dokter Spesialis", location:"Yogyakarta", avatar:"AF", color:"bg-emerald-600", bio:"Praktisi kesehatan yang aktif dalam program pengobatan gratis untuk masyarakat kurang mampu." },
    { id:2, name:"Siti Nurhaliza, S.T., M.T.", generation:"2002", profession:"Software Engineer", location:"Jakarta", avatar:"SN", color:"bg-sky-600", bio:"Senior engineer di perusahaan teknologi nasional, mentor untuk generasi muda di bidang teknologi." },
    { id:3, name:"Budi Santoso, S.Pd.", generation:"2000", profession:"Guru & Pendiri Yayasan", location:"Surabaya", avatar:"BS", color:"bg-amber-600", bio:"Mendirikan yayasan pendidikan untuk anak-anak di pedesaan Jawa Timur." },
    { id:4, name:"Rina Wulandari, S.E., M.M.", generation:"2001", profession:"Entrepreneur", location:"Yogyakarta", avatar:"RW", color:"bg-violet-600", bio:"Pendiri UMKM lokal yang mengekspor produk kerajinan tangan ke mancanegara." },
  ],

  events: [
    { id:1, title:"Reuni Akbar Angkatan 2000-2005", date:"15 September 2026", time:"09:00 - 15:00 WIB", location:"Gedung Serbaguna SMA Muhammadiyah 2 Yogyakarta", attendees:156, maxAttendees:200, category:"Reuni", status:"open", description:"Kembali kenang masa-masa indah bersama teman seangkatan. Acara diisi dengan sesi foto bareng, makan siang bersama, dan hiburan musik akustik.", agenda:["09:00 Registrasi & Coffee Break","10:00 Sambutan Ketua Panitia","10:30 Kenangan Masa Sekolah","11:30 Makan Siang Bersama","13:00 Sesi Foto Angkatan","14:00 Hiburan Musik Akustik","14:45 Penutupan & Foto Bersama"], speakers:[] },
    { id:2, title:"Seminar Karier & Networking", date:"28 September 2026", time:"13:00 - 17:00 WIB", location:"Auditorium Utama SMA Muhammadiyah 2 Yogyakarta", attendees:89, maxAttendees:150, category:"Seminar", status:"open", description:"Tips membangun karier, memperluas jaringan profesional, dan berbagi pengalaman dari alumni yang sukses di berbagai bidang.", agenda:["13:00 Registrasi","13:30 Opening Remarks","14:00 Panel Discussion: Memulai Karier","15:00 Break","15:15 Workshop: Personal Branding","16:30 Networking Session","17:00 Closing"], speakers:[{ name:"Dr. Ahmad Fauzi", role:"Dokter Spesialis", topic:"Karier di Bidang Kesehatan" },{ name:"Siti Nurhaliza", role:"Software Engineer", topic:"Karier di Bidang Teknologi" },{ name:"Rina Wulandari", role:"Entrepreneur", topic:"Memulai Bisnis dari Nol" }] },
    { id:3, title:"Bakti Sosial & Pengabdian Masyarakat", date:"12 Oktober 2026", time:"07:00 - 12:00 WIB", location:"Kecamatan Kotagede, Yogyakarta", attendees:67, maxAttendees:100, category:"Bakti Sosial", status:"open", description:"Program bakti sosial meliputi pengobatan gratis, pembagian sembako, dan renovasi fasilitas umum.", agenda:["07:00 Berkumpul di Sekolah","07:30 Perjalanan ke Lokasi","08:30 Pembukaan","09:00 Pengobatan Gratis & Pembagian Sembako","11:00 Renovasi Fasilitas Umum","12:00 Selesai & Kembali"], speakers:[] },
    { id:4, title:"Workshop Kewirausahaan Alumni", date:"25 Oktober 2026", time:"09:00 - 16:00 WIB", location:"Ruang Multimedia SMA Muhammadiyah 2 Yogyakarta", attendees:45, maxAttendees:50, category:"Workshop", status:"almost_full", description:"Workshop intensif tentang memulai dan mengembangkan bisnis UKM. Dipandu oleh alumni yang sukses sebagai entrepreneur.", agenda:["09:00 Registrasi","09:30 Materi: Ide Bisnis","11:00 Break","11:15 Praktek: Business Model Canvas","12:30 Makan Siang","13:30 Materi: Digital Marketing","15:00 Break","15:15 Presentasi & Feedback","16:00 Closing"], speakers:[{ name:"Rina Wulandari", role:"CEO Batik Nusantara", topic:"Membangun Bisnis Berkelanjutan" },{ name:"Bambang Setiawan", role:"Founder Nasi Goreng Nusantara", topic:"Scaling Bisnis F&B" }] },
    { id:5, title:"Halal Bihalal Alumni 1448 H", date:"5 April 2026", time:"10:00 - 14:00 WIB", location:"Aula Utama SMA Muhammadiyah 2 Yogyakarta", attendees:312, maxAttendees:400, category:"Keagamaan", status:"completed", description:"Silaturahmi dan halal bihalal seluruh alumni SMA Muhammadiyah 2 Yogyakarta dalam rangka Idul Fitri 1448 H.", agenda:["10:00 Pembukaan & Tilawah","10:30 Ceramah Agama","11:30 Sholat Dzuhur Berjamaah","12:00 Makan Siang Bersama","13:00 Sesi Foto & Silaturahmi","14:00 Penutupan"], speakers:[] },
    { id:6, title:"Reuni Mini Angkatan 2010", date:"20 Juli 2026", time:"18:00 - 22:00 WIB", location:"Cafe Taman Sari, Yogyakarta", attendees:34, maxAttendees:40, category:"Reuni", status:"completed", description:"Kumpul santai alumni angkatan 2010 untuk melepas rindu dan berbagi cerita setelah 16 tahun berpisah.", agenda:["18:00 Gathering & Free Talk","19:30 Makan Malam Bersama","20:30 Sharing Session","21:30 Foto Bersama & Closing"], speakers:[] },
  ],

  news: [
    { id:1, title:"Alumni 2005 Sukses Dirikan Startup Edukasi Bernilai Miliaran Rupiah", excerpt:"Startup edukasi yang didirikan tiga alumni angkatan 2005 berhasil mendapatkan pendanaan seri A senilai Rp 50 miliar.", content:"Tiga alumni SMA Muhammadiyah 2 Yogyakarta angkatan 2005, yaitu Fajar Pratama, Andi Prasetyo, dan Putri Anindhita, telah membuktikan bahwa lulusan sekolah menengah kejuruan bisa bersaing di industri teknologi global.\n\nMereka mendirikan EduTech Indonesia pada tahun 2019 dengan visi menyediakan akses pendidikan berkualitas untuk semua anak Indonesia. Platform yang mereka kembangkan kini telah digunakan oleh lebih dari 2.000 sekolah di 34 provinsi.\n\n\"Kami dibesarkan di lingkungan yang mengajarkan pentingnya ilmu dan gotong royong. Itu yang menjadi fondasi kami membangun perusahaan ini,\" ujar Fajar Pratama selaku CEO.\n\nDengan pendanaan seri A yang baru saja ditutup, ketiganya berencana memperluas jangkauan platform ke daerah terpencil dan mengembangkan fitur artificial intelligence untuk personalisasi pembelajaran.", date:"5 Agustus 2026", author:"Admin Alumni", category:"Prestasi", readTime:"4 menit", image:"news-edukasi" },
    { id:2, title:"Pembangunan Gedung Baru Alumni Center Dimulai", excerpt:"Pembangunan gedung alumni center yang berlokasi di area sekolah dijadwalkan selesai pada akhir tahun 2027.", content:"Setelah melalui proses perencanaan selama dua tahun, pembangunan gedung Alumni Center SMAMDA resmi dimulai pada bulan Juli 2026. Gedung berlantai tiga ini akan menjadi pusat kegiatan seluruh alumni.\n\nDana pembangunan bersumber dari donasi alumni yang terkumpul sebesar Rp 8,5 miliar. Gedung ini akan menempati lahan seluas 500 meter persegi di area belakang sekolah.\n\nFasilitas yang akan tersedia antara lain ruang pertemuan berkapasitas 200 orang, coworking space, perpustakaan mini, galeri prestasi alumni, dan kantor sekretariat komunitas.\n\n\"Ini adalah mimpi yang menjadi kenyataan. Gedung ini akan menjadi rumah bagi seluruh alumni,\" ungkap ketua panitia pembangunan.", date:"1 Agustus 2026", author:"Admin Alumni", category:"Pengumuman", readTime:"3 menit", image:"news-gedung" },
    { id:3, title:"Donasi Alumni untuk Beasiswa Siswa Berprestasi Terkumpul Rp 2.5 Miliar", excerpt:"Program beasiswa yang digagas komunitas alumni berhasil mengumpulkan dana untuk 125 siswa berprestasi kurang mampu.", content:"Program Beasiswa Cerah SMAMDA yang diluncurkan awal tahun 2026 telah berhasil mengumpulkan dana sebesar Rp 2,5 miliar dari 847 alumni yang berdonasi.\n\nDana tersebut akan digunakan untuk memberikan beasiswa penuh kepada 125 siswa berprestasi dari keluarga kurang mampu. Setiap penerima beasiswa mendapatkan bantuan biaya pendidikan, buku, seragam, dan tunjangan harian.\n\n\"Pendidikan adalah hak setiap anak. Melalui beasiswa ini, kami ingin memastikan tidak ada siswa berprestasi yang putus sekolah karena kendala biaya,\" kata koordinator program.\n\nPenerima beasiswa dipilih melalui seleksi ketat yang meliputi aspek akademik, ekonomi, dan komitmen belajar.", date:"28 Juli 2026", author:"Admin Alumni", category:"Donasi", readTime:"5 menit", image:"news-donasi" },
    { id:4, title:"Tim Robotika SMAMDA Juara 2 Kompetisi Nasional", excerpt:"Tim robotika sekolah meraih juara 2 dalam Kompetisi Robot Indonesia tingkat nasional yang diselenggarakan di Jakarta.", content:"Tim robotika SMA Muhammadiyah 2 Yogyakarta berhasil meraih juara 2 dalam Kompetisi Robot Indonesia (KRI) 2026 kategori SMA. Prestasi ini membanggakan mengingat tim bersaing dengan 150 sekolah dari seluruh Indonesia.\n\nRobot yang diberi nama \"SMAMDA Fighter\" mampu menyelesaikan seluruh tantangan dengan akurasi dan kecepatan tinggi. Kesuksesan ini tidak lepas dari bimbingan para alumni yang berkarier di bidang teknologi.\n\nBeberapa alumni yang turut membimbing antara lain Siti Nurhaliza dari Gojek dan Andi Prasetyo dari Tokopedia yang rutin memberikan mentoring jarak jauh.", date:"20 Juli 2026", author:"Admin Alumni", category:"Prestasi", readTime:"3 menit", image:"news-robotika" },
    { id:5, title:"Sharing Session: Sukses Berkarier di Bidang Kesehatan", excerpt:"Alumni dokter berbagi pengalaman dan tips membangun karier di bidang kesehatan dalam sesi sharing online.", content:"Komunitas alumni mengadakan sharing session online bertema \"Sukses Berkarier di Bidang Kesehatan\" yang dihadiri oleh lebih dari 200 peserta.\n\nDr. Ahmad Fauzi dan Nina Salsabila berbagi pengalaman tentang tantangan dan peluang di dunia kesehatan. Mereka juga memberikan tips bagi siswa yang bercita-cita menjadi tenaga kesehatan.\n\nAcara ini merupakan bagian dari program Career Talk yang rutin diadakan setiap bulan oleh komunitas alumni.", date:"15 Juli 2026", author:"Admin Alumni", category:"Kegiatan", readTime:"2 menit", image:"news-sharing" },
    { id:6, title:"Alumni Berhasil Raih Beasiswa S2 ke Luar Negeri", excerpt:"Dua alumni SMAMDA berhasil meraih beasiswa penuh untuk program magister di universitas ternama dunia.", content:"Dua alumni SMA Muhammadiyah 2 Yogyakarta berhasil meraih beasiswa penuh untuk program S2 di luar negeri. Khairunnisa dari angkatan 2011 mendapatkan beasiswa Chevening ke University of Edinburgh, sementara Arif Rahman dari angkatan 2009 mendapatkan Fulbright ke Columbia University.\n\nPrestasi ini menunjukkan bahwa lulusan SMAMDA mampu bersaing di tingkat internasional.", date:"10 Juli 2026", author:"Admin Alumni", category:"Prestasi", readTime:"3 menit", image:"news-beasiswa" },
    { id:7, title:"Program Mentor Alumni untuk Siswa SMA Mendapat Respon Positif", excerpt:"Program mentoring yang menghubungkan alumni dengan siswa aktif mendapat sambutan luar biasa dari kedua pihak.", content:"Program \"Alumni Mentor\" yang diluncurkan bulan lalu telah mempasangkan 50 alumni sebagai mentor dengan siswa SMA yang sesuai bidang minat.\n\nProgram ini bertujuan membantu siswa memahami dunia kerja dan pendidikan tinggi langsung dari pengalaman alumni. Setiap pasangan mentor-mentee bertemu secara virtual dua kali sebulan.\n\nRespon dari alumni dan siswa sangat positif. Banyak siswa yang merasa lebih termotivasi setelah berinteraksi dengan senior mereka.", date:"5 Juli 2026", author:"Admin Alumni", category:"Kegiatan", readTime:"3 menit", image:"news-mentor" },
    { id:8, title:"Renovasi Mushola Sekolah Selesai, Dana Bersumber dari Donasi Alumni", excerpt:"Mushola utama sekolah telah selesai direnovasi dengan dana donasi dari alumni senilai Rp 350 juta.", content:"Mushola utama SMA Muhammadiyah 2 Yogyakarta telah selesai direnovasi setelah dua bulan pengerjaan. Renovasi mencakup perluasan area, pemasangan keramik baru, AC, dan sound system.\n\nDana sebesar Rp 350 juta bersumber dari donasi 127 alumni. Mushola ini kini mampu menampung hingga 200 jamaah sholat.", date:"1 Juli 2026", author:"Admin Alumni", category:"Informasi", readTime:"2 menit", image:"news-mushola" },
  ],

  newsCategories: ["Semua","Kegiatan Alumni","Sekolah","Prestasi","Komunitas","Informasi","Pengumuman","Donasi"],

  alumniStories: [
    { id:1, name:"Fajar Pratama, S.Kom.", generation:"2003", profession:"CEO EduTech Indonesia", title:"Dari Siswa Pendiam hingga CEO Tech Company", excerpt:"Perjalanan saya dari siswa yang lebih suka diam di pojokan kelas hingga memimpin perusahaan teknologi dengan 200+ karyawan tidaklah mudah.", avatar:"FP", color:"bg-emerald-600", content:"Saya dulu dikenal sebagai siswa yang pendiam dan lebih suka menghabiskan waktu di perpustakaan. Tapi justru di situlah saya menemukan passion saya di dunia teknologi.\n\nSetelah lulus dari SMAMDA tahun 2003, saya melanjutkan studi Teknik Informatika di ITB. Di sana, saya mulai belajar coding dan membuat proyek-proyek kecil.\n\nPerjalanan entrepreneurship saya dimulai tahun 2019 ketika saya dan dua teman seangkatan mendirikan EduTech Indonesia. Kami memulai dari sebuah ruangan kos kecil di Bandung.\n\nTantangan terbesar adalah ketika pandemi COVID-19 melanda. Kami harus memutar otak agar perusahaan tetap bertahan. Tapi justru di masa itulah produk kami paling dibutuhkan.\n\nHingga kini, EduTech Indonesia telah melayani lebih dari 2.000 sekolah di seluruh Indonesia. Saya bersyukur bisa memberikan kontribusi untuk pendidikan bangsa." },
    { id:2, name:"Maya Anggraeni, S.Psi.", generation:"2007", profession:"Psikolog Anak & Remaja", title:"Membangun Klinik Psikologi Gratis untuk Anak Trauma", excerpt:"Pengalaman masa kecil yang sulit menginspirasi saya untuk mendirikan klinik psikologi yang melayani anak-anak korban kekerasan secara gratis.", avatar:"MA", color:"bg-rose-600", content:"Masa kecil saya tidak selalu indah. Saya tumbuh di lingkungan yang penuh tekanan, dan itu membuat saya memahami betapa pentingnya dukungan psikologis bagi anak-anak.\n\nSaat di SMAMDA, saya menemukan guru BK yang mengubah hidup saya. Beliau mendengarkan tanpa menghakimi dan membantu saya menemukan jalan. Dari situ, saya bertekad menjadi psikolog.\n\nSetelah lulus dari Psikologi Universitas Airlangga, saya membuka praktek dan mulai melayani kasus-kasus anak secara gratis.\n\nTahun 2020, saya mendirikan Rumah Psikologi Anak yang kini telah menangani lebih dari 200 kasus. Kami melayani anak-anak korban kekerasan, bullying, dan trauma lainnya tanpa dipungut biaya.\n\nSetiap senyum anak yang berhasil kami bantu adalah motivasi terbesar saya." },
    { id:3, name:"Hendra Wijaya, S.IP., M.A.", generation:"2001", profession:"Dosen & Peneliti Lingkungan", title:"Aktivis Lingkungan yang Dikenal Internasional", excerpt:"Program restorasi mangrove yang saya inisiasi di pesisir selatan Jawa kini telah mendapat pengakuan dari PBB.", avatar:"HW", color:"bg-teal-600", content:"Semua bermula dari tugas sekolah tentang lingkungan hidup saat saya duduk di kelas 2 SMAMDA. Saya terinspirasi untuk melakukan sesuatu nyata.\n\nSetelah kuliah di Hubungan Internasional UGM, saya mulai meneliti kerusakan ekosistem mangrove di pesisir selatan Jawa. Hasilnya sangat memprihatinkan.\n\nTahun 2012, saya memulai program restorasi mangrove pertama di Gunung Kidul. Dengan bantuan relawan dan donasi, kami menanam lebih dari 50.000 bibit mangrove.\n\nProgram ini terus berkembang dan kini mencakup 5 kabupaten di pesisir selatan Jawa. Pada tahun 2023, program kami mendapat pengakuan dari United Nations Environment Programme (UNEP).\n\nSaya bersyukur bisa menggabungkan dua passion saya: akademisi dan lingkungan hidup." },
    { id:4, name:"Rina Wulandari, S.E., M.M.", generation:"2001", profession:"CEO Batik Nusantara Collection", title:"Mengangkat Batik Yogyakarta ke Pasar Internasional", excerpt:"Dari garasi rumah hingga mengekspor batik ke 15 negara. Perjalanan membangun bisnis batik yang mengangkat warisan budaya.", avatar:"RW", color:"bg-violet-600", content:"Saya selalu mencintai batik sejak kecil. Ibu saya adalah pembatik, dan saya tumbuh melihat proses pembuatan batik tulis.\n\nSetelah lulus dari SMAMDA dan kuliah ekonomi, saya bekerja beberapa tahun di perusahaan garment. Tapi hati saya selalu ingin membuat sesuatu yang lebih bermakna.\n\nTahun 2010, saya memulai Batik Nusantara Collection dari garasi rumah dengan modal Rp 5 juta. Saya mulai dengan 3 karyawan dan mesin jahit sederhana.\n\nTantangan terbesar adalah meyakinkan pasar bahwa batik tradisional bisa bersaing di era modern. Saya memadukan motif tradisional dengan desain kontemporer.\n\nKini, produk kami diekspor ke 15 negara dan mempekerjakan lebih dari 100 pengrajin lokal. Saya bangga bisa menjaga warisan budaya sekaligus menciptakan lapangan kerja." },
    { id:5, name:"Budi Santoso, S.Pd.", generation:"2000", profession:"Guru & Pendiri Yayasan", title:"Meninggalkan Gaji Besar untuk Mengajar di Pedesaan", excerpt:"Keputusan untuk meninggalkan karier di kota dan mengajar di pedesaan adalah keputusan terbaik dalam hidup saya.", avatar:"BS", color:"bg-amber-600", content:"Setelah lulus dari SMAMDA tahun 2000 dan kuliah di Surabaya, saya sempat bekerja di perusahaan multinasional dengan gaji yang cukup tinggi.\n\nTapi saya selalu teringat pesan guru-guru saya di SMAMDA tentang pentingnya berkontribusi untuk masyarakat. Akhirnya saya memutuskan untuk kembali ke dunia pendidikan.\n\nTahun 2008, saya mendirikan Yayasan Pendidikan Harapan di sebuah desa kecil di Jawa Timur. Awalnya hanya ada 30 siswa dan 3 ruang kelas sederhana.\n\nDengan ketekunan dan bantuan dari sesama alumni, yayasan kami berkembang. Kini kami memiliki 500+ siswa dari TK hingga SMA, dengan fasilitas yang memadai.\n\nYang paling menyentuh hati adalah melihat lulusan kami berhasil masuk universitas dan menjadi orang-orang sukses. Itulah hadiah terbaik." },
    { id:6, name:"Siti Nurhaliza, S.T., M.T.", generation:"2002", profession:"Senior Software Engineer", title:"Breaking the Glass Ceiling di Industri Teknologi", excerpt:"Sebagai perempuan di industri teknologi, saya belajar bahwa tidak ada batasan bagi mereka yang mau terus belajar.", avatar:"SN", color:"bg-sky-600", content:"Saat di SMAMDA, saya termasuk satu-satunya siswi yang aktif di klub komputer. Di era itu, coding masih dianggap urusan laki-laki.\n\nTapi guru-guru saya selalu mendukung. Mereka memberi saya kesempatan yang sama dan mendorong saya untuk terus belajar.\n\nSetelah lulus dari Teknik Informatika ITB, saya memulai karier sebagai junior developer. Dalam 5 tahun, saya naik menjadi tech lead.\n\nKini sebagai Senior Software Engineer di Gojek, saya memimpin tim 30+ engineer. Saya juga aktif sebagai mentor untuk perempuan di bidang teknologi melalui komunitas Women Who Code Jakarta.\n\nPesan saya untuk generasi muda SMAMDA: jangan pernah membatasi diri. Dunia teknologi terbuka untuk semua." },
  ],

  featuredMerchandise: [
    { id:1, name:"Alumni Hoodie Premium", category:"Apparel", price:285000, originalPrice:350000, image:"hoodie", badge:"Best Seller", inStock:true, rating:4.8, reviews:124, description:"Hoodie premium dengan bahan fleece 320gsm. Tersedia dalam berbagai ukuran dengan desain eksklusif alumni SMAMDA.", variants:["Hitam","Navy","Hijau"], sizes:["S","M","L","XL","XXL"] },
    { id:2, name:"Tumbler Eksklusif Alumni", category:"Accessories", price:125000, originalPrice:null, image:"tumbler", badge:"New", inStock:true, rating:4.6, reviews:87, description:"Tumbler stainless steel 500ml dengan logo alumni. Tahan panas dan dingin, cocok untuk aktivitas sehari-hari.", variants:["Silver","Black"], sizes:[] },
    { id:3, name:"Tote Bag Canvas Limited Edition", category:"Apparel", price:95000, originalPrice:120000, image:"totebag", badge:"Limited", inStock:true, rating:4.7, reviews:56, description:"Tote bag canvas premium 16oz dengan desain eksklusif terbatas. Cocok untuk membawa laptop dan buku.", variants:["Natural","Black"], sizes:[] },
    { id:4, name:"Pin Alumni Eksklusif Set", category:"Accessories", price:75000, originalPrice:null, image:"pin", badge:null, inStock:false, rating:4.9, reviews:203, description:"Set pin alumni eksklusif terdiri dari 3 pin dengan desain berbeda. Bahan logam premium dengan finishing enamel.", variants:[], sizes:[] },
    { id:5, name:"Alumni T-Shirt Heritage", category:"Apparel", price:175000, originalPrice:200000, image:"tshirt", badge:null, inStock:true, rating:4.5, reviews:78, description:"T-shirt cotton combed 30s dengan desain heritage SMAMDA. Nyaman dipakai sehari-hari.", variants:["Putih","Hitam","Abu-abu"], sizes:["S","M","L","XL"] },
    { id:6, name:"Mug Eksklusif Alumni", category:"Souvenir", price:65000, originalPrice:null, image:"mug", badge:"New", inStock:true, rating:4.4, reviews:45, description:"Mug keramik 350ml dengan desain eksklusif. Cocok sebagai hadiah atau koleksi pribadi.", variants:[], sizes:[] },
    { id:7, name:"Jacket Alumni Varsity", category:"Apparel", price:450000, originalPrice:550000, image:"jacket", badge:"Premium", inStock:true, rating:4.9, reviews:34, description:"Jacket varsity premium dengan bordir nama alumni. Bahan taslan waterproof dengan furing dormeuil.", variants:["Navy-Gold","Black-Green"], sizes:["S","M","L","XL","XXL"] },
    { id:8, name:"Stiker Pack Alumni", category:"Souvenir", price:25000, originalPrice:null, image:"sticker", badge:null, inStock:true, rating:4.3, reviews:156, description:"Pack 10 stiker vinyl tahan air dengan berbagai desain alumni SMAMDA. Cocok untuk laptop dan botol.", variants:[], sizes:[] },
  ],

  merchandiseCategories: ["Semua","Apparel","Accessories","Souvenir"],

  cart: [],

  aboutPage: {
    established: 1950,
    schoolName: "SMA Muhammadiyah 2 Yogyakarta",
    nickname: "Muha",
    address: "Jl. Kapas No. 7, Semaki, Umbulharjo, Kota Yogyakarta, DIY",
    phone: "(0274) 540937",
    tagline: "Rintisan Sekolah Adiwiyata",
    adiwiyataSlogan: "Hijaukan Sekolahku, Selamatkan Bumiku",
    schoolHistory: "SMA Muhammadiyah 2 Yogyakarta telah ikut berjuang dan berpartisipasi dalam merebut dan mengisi kemerdekaan Negara Republik Indonesia dengan berbagai cara, salah satu cara yang ditempuh adalah dengan mendirikan tempat-tempat belajar bagi tunas-tunas Bangsa. SMA Muhammadiyah 2 Yogyakarta adalah salah satu bentuk perjuangan Muhammadiyah dalam dunia pendidikan tersebut. Berdiri sejak tanggal 2 Oktober 1950 di Jalan Kauman Nomor 44 rumah Bapak H. Syarbini dengan dua kelas satu, jurusan A (Sastra) dan B (Ilmu Pasti).",
    schoolHistoryNote: "Pada tanggal 8 Januari 1976, SMA Muhammadiyah 2 Yogyakarta mulai menempati gedung baru di Jl. Kapas No. 7 Semaki, Yogyakarta, hingga saat ini.",
    history: [
      { year:"1950", title:"Pendirian Sekolah", desc:"SMA Muhammadiyah 2 Yogyakarta didirikan pada tanggal 2 Oktober 1950 di Jalan Kauman Nomor 44, Yogyakarta." },
      { year:"1976", title:"Pindah Gedung", desc:"Sekolah menempati gedung baru di Jl. Kapas No. 7 Semaki, Yogyakarta, yang menjadi lokasi hingga saat ini." },
      { year:"1995", title:"Aliansi Alumni Pertama", desc:"Para lulusan mulai membentuk jaringan informal yang kemudian menjadi cikal bakal organisasi alumni. (Data Contoh)" },
      { year:"2005", title:"Organisasi Alumni Resmi", desc:"Pembentukan pengurus resmi Ikatan Alumni SMA Muhammadiyah 2 Yogyakarta dengan AD/ART. (Data Contoh)" },
      { year:"2015", title:"Platform Digital", desc:"Peluncuran website dan media sosial resmi untuk mempererat jaringan alumni lintas generasi. (Data Contoh)" },
      { year:"2026", title:"Alumni Center", desc:"Pembangunan gedung Alumni Center sebagai pusat kegiatan dan tempat berkumpul seluruh alumni. (Data Contoh)" },
    ],
    vision: "Data visi resmi sekolah belum tersedia di website. Visi komunitas alumni: Mewujudkan komunitas alumni SMA Muhammadiyah 2 Yogyakarta yang aktif, peduli, dan berkontribusi positif bagi almamater, sesama, dan bangsa.",
    mission: [
      "Mempererat silaturahmi dan kebersamaan seluruh alumni lintas generasi",
      "Mendukung kemajuan pendidikan di SMA Muhammadiyah 2 Yogyakarta",
      "Memberikan kontribusi nyata bagi masyarakat melalui program sosial dan kemanusiaan",
      "Membantu pengembangan karier dan profesionalisme alumni",
      "Mewariskan semangat kebaikan kepada generasi penerus"
    ],
    values: [
      { title:"Kebersamaan", desc:"Bersatu dalam keberagaman untuk tujuan bersama.", icon:"users" },
      { title:"Integritas", desc:"Bertindak jujur dan konsisten dalam setiap langkah.", icon:"shield" },
      { title:"Kontribusi", desc:"Memberikan yang terbaik bagi almamater dan masyarakat.", icon:"heart" },
      { title:"Inovasi", desc:"Terus berinovasi untuk kemajuan bersama.", icon:"lightbulb" },
    ],
    leadership: [
      { name:"Data Contoh", role:"Ketua Umum", generation:"-" },
      { name:"Data Contoh", role:"Sekretaris", generation:"-" },
      { name:"Data Contoh", role:"Bendahara", generation:"-" },
    ]
  },
};

const ADMIN_DATA = {
  stats: {
    totalAlumni: 2847,
    pendingVerification: 23,
    totalEvents: 18,
    newOrders: 7,
    totalMerchandise: 8,
    revenue: 45750000,
    totalNews: 24,
    totalOfficials: 12,
    activeCards: 1856,
    monthlyAlumni: [32,45,28,67,54,41,78,63,52,89,71,44],
    monthlyRevenue: [4200000,3800000,5100000,6300000,4800000,5500000,7200000,6100000,5800000,8400000,7600000,5300000],
  },

  adminAlumni: [
    {id:1,name:"Dr. Ahmad Fauzi, M.Kes",generation:"1998",profession:"Dokter Spesialis",location:"Yogyakarta",avatar:"AF",color:"bg-emerald-600",status:"verified",email:"ahmad.fauzi@email.com",phone:"0812-3456-7890",education:"FK UGM",company:"RSUD Dr. Sardjito",joinDate:"2024-01-15"},
    {id:2,name:"Siti Nurhaliza, S.T., M.T.",generation:"2002",profession:"Software Engineer",location:"Jakarta",avatar:"SN",color:"bg-sky-600",status:"verified",email:"siti.nurhaliza@email.com",phone:"0856-7890-1234",education:"ITB",company:"Gojek",joinDate:"2024-02-10"},
    {id:3,name:"Budi Santoso, S.Pd.",generation:"2000",profession:"Guru & Pendiri Yayasan",location:"Surabaya",avatar:"BS",color:"bg-amber-600",status:"verified",email:"budi.santoso@email.com",phone:"0821-3456-7891",education:"UNESA",company:"Yayasan Pendidikan Harapan",joinDate:"2024-01-20"},
    {id:4,name:"Rina Wulandari, S.E., M.M.",generation:"2001",profession:"Entrepreneur",location:"Yogyakarta",avatar:"RW",color:"bg-violet-600",status:"verified",email:"rina.wulandari@email.com",phone:"0878-1234-5678",education:"UPN",company:"Batik Nusantara Collection",joinDate:"2024-03-05"},
    {id:5,name:"Andi Prasetyo, S.Kom.",generation:"2004",profession:"Software Engineer",location:"Jakarta",avatar:"AP",color:"bg-indigo-600",status:"verified",email:"andi.prasetyo@email.com",phone:"0813-4567-8901",education:"UI",company:"Tokopedia",joinDate:"2024-02-28"},
    {id:6,name:"Dewi Kartika, S.Psi., M.Psi.",generation:"1999",profession:"Psikolog",location:"Bandung",avatar:"DK",color:"bg-rose-600",status:"verified",email:"dewi.kartika@email.com",phone:"0857-8901-2345",education:"UNPAD",company:"Rumah Psikologi Bandung",joinDate:"2024-04-12"},
    {id:7,name:"Hendra Wijaya, S.IP., M.A.",generation:"2001",profession:"Akademisi",location:"Yogyakarta",avatar:"HW",color:"bg-teal-600",status:"verified",email:"hendra.wijaya@email.com",phone:"0822-5678-9012",education:"UGM",company:"UGM",joinDate:"2024-01-28"},
    {id:8,name:"Maya Anggraeni, S.Psi.",generation:"2007",profession:"Psikolog",location:"Surabaya",avatar:"MA",color:"bg-pink-600",status:"verified",email:"maya.anggraeni@email.com",phone:"0856-9012-3456",education:"UNAIR",company:"Rumah Psikologi Anak",joinDate:"2024-05-01"},
    {id:9,name:"Fajar Pratama, S.Kom.",generation:"2003",profession:"Entrepreneur",location:"Jakarta",avatar:"FP",color:"bg-emerald-600",status:"verified",email:"fajar.pratama@email.com",phone:"0813-6789-0123",education:"ITB",company:"EduTech Indonesia",joinDate:"2024-02-14"},
    {id:10,name:"Putri Anindhita, S.Ak.",generation:"2005",profession:"Akuntan",location:"Semarang",avatar:"PA",color:"bg-orange-600",status:"verified",email:"putri.anindhita@email.com",phone:"0821-7890-1234",education:"UNDIP",company:"PwC Indonesia",joinDate:"2024-03-20"},
    {id:11,name:"Rizky Aditya, S.T.",generation:"2006",profession:"Insinyur",location:"Surabaya",avatar:"RA",color:"bg-cyan-600",status:"verified",email:"rizky.aditya@email.com",phone:"0856-0123-4567",education:"ITS",company:"Waskita Karya",joinDate:"2024-04-08"},
    {id:12,name:"Lestari Wulandari, S.H.",generation:"2004",profession:"Advokat",location:"Yogyakarta",avatar:"LW",color:"bg-lime-600",status:"verified",email:"lestari.wulandari@email.com",phone:"0878-3456-7890",education:"UGM",company:"LBH Yogyakarta",joinDate:"2024-05-15"},
    {id:13,name:"Dimas Kurniawan, S.Ds.",generation:"2008",profession:"Desainer",location:"Bandung",avatar:"DK2",color:"bg-fuchsia-600",status:"pending",email:"dimas.kurniawan@email.com",phone:"0812-5678-9012",education:"ITB",company:"Kreatif Studio",joinDate:"2026-08-01"},
    {id:14,name:"Sari Melati, S.Farm.",generation:"2002",profession:"Farmasis",location:"Makassar",avatar:"SM",color:"bg-teal-600",status:"pending",email:"sari.melati@email.com",phone:"0822-8901-2345",education:"UNHAS",company:"PT Herbal Nusantara",joinDate:"2026-08-05"},
    {id:15,name:"Arif Rahman, S.I.Kom.",generation:"2009",profession:"Jurnalis",location:"Jakarta",avatar:"AR",color:"bg-sky-600",status:"pending",email:"arif.rahman@email.com",phone:"0856-1234-5678",education:"UI",company:"Kompas",joinDate:"2026-08-10"},
    {id:16,name:"Nina Salsabila, S.Ked.",generation:"2010",profession:"Dokter",location:"Malang",avatar:"NS",color:"bg-emerald-600",status:"rejected",email:"nina.salsabila@email.com",phone:"0813-4567-8901",education:"UB",company:"Puskesmas Kab. Malang",joinDate:"2026-07-20"},
    {id:17,name:"Bambang Setiawan, S.E.",generation:"1995",profession:"Wiraswasta",location:"Solo",avatar:"BS2",color:"bg-amber-600",status:"verified",email:"bambang.setiawan@email.com",phone:"0821-6789-0123",education:"UNS",company:"Nasi Goreng Nusantara",joinDate:"2024-06-01"},
    {id:18,name:"Khairunnisa, S.Pd.",generation:"2011",profession:"Guru",location:"Denpasar",avatar:"KN",color:"bg-rose-600",status:"pending",email:"khairunnisa@email.com",phone:"0857-9012-3456",education:"UNDIKSHA",company:"SMA Negeri 1 Denpasar",joinDate:"2026-08-12"},
    {id:19,name:"Reza Firmansyah, S.T., M.Eng.",generation:"2000",profession:"Insinyur",location:"Balikpapan",avatar:"RF",color:"bg-indigo-600",status:"verified",email:"reza.firmansyah@email.com",phone:"0878-2345-6789",education:"ITS & NUS",company:"Pertamina",joinDate:"2024-07-10"},
    {id:20,name:"Ayu Lestari, S.Sn.",generation:"2006",profession:"Desainer",location:"Yogyakarta",avatar:"AL",color:"bg-violet-600",status:"verified",email:"ayu.lestari@email.com",phone:"0812-7890-1234",education:"ISI Yogyakarta",company:"Batik Modern ID",joinDate:"2024-08-15"},
  ],

  pendingAlumni: [
    {id:13,name:"Dimas Kurniawan, S.Ds.",generation:"2008",profession:"Desainer",location:"Bandung",avatar:"DK2",color:"bg-fuchsia-600",email:"dimas.kurniawan@email.com",phone:"0812-5678-9012",education:"ITB",company:"Kreatif Studio",registerDate:"2026-08-01",reason:"Ingin terhubung dengan sesama alumni SMAMDA dan berkontribusi di bidang desain."},
    {id:14,name:"Sari Melati, S.Farm.",generation:"2002",profession:"Farmasis",location:"Makassar",avatar:"SM",color:"bg-teal-600",email:"sari.melati@email.com",phone:"0822-8901-2345",education:"UNHAS",company:"PT Herbal Nusantara",registerDate:"2026-08-05",reason:"Ingin berbagi pengalaman di bidang farmasi dan herbal."},
    {id:15,name:"Arif Rahman, S.I.Kom.",generation:"2009",profession:"Jurnalis",location:"Jakarta",avatar:"AR",color:"bg-sky-600",email:"arif.rahman@email.com",phone:"0856-1234-5678",education:"UI",company:"Kompas",registerDate:"2026-08-10",reason:"Ingin mengikuti perkembangan dan kegiatan alumni."},
    {id:18,name:"Khairunnisa, S.Pd.",generation:"2011",profession:"Guru",location:"Denpasar",avatar:"KN",color:"bg-rose-600",email:"khairunnisa@email.com",phone:"0857-9012-3456",education:"UNDIKSHA",company:"SMA Negeri 1 Denpasar",registerDate:"2026-08-12",reason:"Ingin berpartisipasi dalam program mentoring alumni."},
  ],

  officials: [
    {id:1,name:"H. Drs. Suryanto, M.Pd.",position:"Ketua Umum",period:"2024-2027",generation:"1985",avatar:"SY",color:"bg-emerald-700",status:"active",email:"suryanto@email.com",phone:"0812-1111-2222"},
    {id:2,name:"Dra. Hj. Kartini, M.M.",position:"Sekretaris",period:"2024-2027",generation:"1988",avatar:"KT",color:"bg-sky-700",status:"active",email:"kartini@email.com",phone:"0856-2222-3333"},
    {id:3,name:"H. Bambang Hermanto, S.E.",position:"Bendahara",period:"2024-2027",generation:"1990",avatar:"BH",color:"bg-amber-700",status:"active",email:"bambang.h@email.com",phone:"0821-3333-4444"},
    {id:4,name:"Dr. Agus Setiawan, M.Kes.",position:"Wakil Ketua",period:"2024-2027",generation:"1987",avatar:"AS",color:"bg-violet-700",status:"active",email:"agus.setiawan@email.com",phone:"0878-4444-5555"},
    {id:5,name:"Siti Aminah, S.Pd., M.Pd.",position:"Kepala Bidang Pendidikan",period:"2024-2027",generation:"1992",avatar:"SA",color:"bg-rose-700",status:"active",email:"siti.aminah@email.com",phone:"0813-5555-6666"},
    {id:6,name:"Rudi Hartono, S.T.",position:"Kepala Bidang Kerja Sama",period:"2024-2027",generation:"1993",avatar:"RH",color:"bg-indigo-700",status:"active",email:"rudi.hartono@email.com",phone:"0857-6666-7777"},
    {id:7,name:"Maya Putri, S.E., M.M.",position:"Kepala Bidang Usaha",period:"2024-2027",generation:"1995",avatar:"MP",color:"bg-teal-700",status:"active",email:"maya.putri@email.com",phone:"0822-7777-8888"},
    {id:8,name:"Hendro Wicaksono, S.H.",position:"Kepala Bidang Hukum",period:"2024-2027",generation:"1991",avatar:"HW2",color:"bg-orange-700",status:"active",email:"hendro.w@email.com",phone:"0878-8888-9999"},
    {id:9,name:"Data Contoh",position:"Ketua Umum",period:"2020-2024",generation:"1980",avatar:"DC",color:"bg-slate-500",status:"inactive",email:"-",phone:"-"},
    {id:10,name:"Data Contoh",position:"Sekretaris",period:"2020-2024",generation:"1982",avatar:"DC2",color:"bg-slate-500",status:"inactive",email:"-",phone:"-"},
    {id:11,name:"Data Contoh",position:"Bendahara",period:"2020-2024",generation:"1983",avatar:"DC3",color:"bg-slate-500",status:"inactive",email:"-",phone:"-"},
    {id:12,name:"Data Contoh",position:"Wakil Ketua",period:"2020-2024",generation:"1984",avatar:"DC4",color:"bg-slate-500",status:"inactive",email:"-",phone:"-"},
  ],

  adminNews: [
    {id:1,title:"Alumni 2005 Sukses Dirikan Startup Edukasi",category:"Prestasi",author:"Admin Alumni",date:"2026-08-05",status:"published",views:1245,thumbnail:"news-edukasi"},
    {id:2,title:"Pembangunan Gedung Alumni Center Dimulai",category:"Pengumuman",author:"Admin Alumni",date:"2026-08-01",status:"published",views:987,thumbnail:"news-gedung"},
    {id:3,title:"Donasi Alumni untuk Beasiswa Terkumpul Rp 2.5 Miliar",category:"Donasi",author:"Admin Alumni",date:"2026-07-28",status:"published",views:2103,thumbnail:"news-donasi"},
    {id:4,title:"Tim Robotika SMAMDA Juara 2 Kompetisi Nasional",category:"Prestasi",author:"Admin Alumni",date:"2026-07-20",status:"published",views:1567,thumbnail:"news-robotika"},
    {id:5,title:"Sharing Session: Sukses Berkarier di Bidang Kesehatan",category:"Kegiatan",author:"Admin Alumni",date:"2026-07-15",status:"published",views:834,thumbnail:"news-sharing"},
    {id:6,title:"Alumni Berhasil Raih Beasiswa S2 ke Luar Negeri",category:"Prestasi",author:"Admin Alumni",date:"2026-07-10",status:"published",views:1892,thumbnail:"news-beasiswa"},
    {id:7,title:"Program Mentor Alumni untuk Siswa SMA",category:"Kegiatan",author:"Admin Alumni",date:"2026-07-05",status:"published",views:678,thumbnail:"news-mentor"},
    {id:8,title:"Renovasi Mushola Sekolah Selesai",category:"Informasi",author:"Admin Alumni",date:"2026-07-01",status:"published",views:456,thumbnail:"news-mushola"},
    {id:9,title:"Rencana Program Beasiswa Tahun 2027",category:"Pengumuman",author:"Admin Alumni",date:"2026-08-15",status:"draft",views:0,thumbnail:"news-draft1"},
    {id:10,title:"Undangan Halal Bihalal Alumni",category:"Pengumuman",author:"Admin Alumni",date:"2026-03-20",status:"archived",views:3201,thumbnail:"news-halal"},
  ],

  adminGallery: [
    {id:1,title:"Reuni Akbar 2025",category:"Event",date:"2025-12-15",photos:24,status:"published"},
    {id:2,title:"Bakti Sosial Kotagede",category:"Kegiatan",date:"2026-03-10",photos:18,status:"published"},
    {id:3,title:"Halal Bihalal 1448 H",category:"Keagamaan",date:"2026-04-05",photos:45,status:"published"},
    {id:4,title:"Seminar Karier Alumni",category:"Seminar",date:"2026-05-20",photos:12,status:"published"},
    {id:5,title:"Wisuda Siswa SMAMDA 2026",category:"Sekolah",date:"2026-06-01",photos:36,status:"published"},
    {id:6,title:"Gathering Pengurus",category:"Internal",date:"2026-07-15",photos:15,status:"draft"},
  ],

  adminStories: [
    {id:1,name:"Fajar Pratama, S.Kom.",title:"Dari Siswa Pendiam hingga CEO Tech Company",generation:"2003",status:"published",date:"2026-06-15",views:2341},
    {id:2,name:"Maya Anggraeni, S.Psi.",title:"Membangun Klinik Psikologi Gratis untuk Anak Trauma",generation:"2007",status:"published",date:"2026-06-10",views:1876},
    {id:3,name:"Hendra Wijaya, S.IP., M.A.",title:"Aktivis Lingkungan yang Dikenal Internasional",generation:"2001",status:"published",date:"2026-05-28",views:1543},
    {id:4,name:"Rina Wulandari, S.E., M.M.",title:"Mengangkat Batik Yogyakarta ke Pasar Internasional",generation:"2001",status:"published",date:"2026-05-20",views:1234},
    {id:5,name:"Budi Santoso, S.Pd.",title:"Meninggalkan Gaji Besar untuk Mengajar di Pedesaan",generation:"2000",status:"published",date:"2026-04-15",views:987},
    {id:6,name:"Siti Nurhaliza, S.T., M.T.",title:"Breaking the Glass Ceiling di Industri Teknologi",generation:"2002",status:"draft",date:"2026-08-01",views:0},
  ],

  adminVideos: [
    {id:1,title:"Kilas Balik SMAMDA 2025",category:"Dokumenter",date:"2026-01-15",views:3456,duration:"12:34",status:"published",youtubeId:"mock1"},
    {id:2,title:"Tips Karier dari Alumni Dokter",category:"Edukasi",date:"2026-03-20",views:2187,duration:"18:45",status:"published",youtubeId:"mock2"},
    {id:3,title:"Tour Virtual Gedung Alumni Center",category:"Virtual Tour",date:"2026-05-10",views:1543,duration:"8:20",status:"published",youtubeId:"mock3"},
    {id:4,title:"Reuni Mini Angkatan 2010",category:"Event",date:"2026-07-25",views:432,duration:"15:00",status:"draft",youtubeId:"mock4"},
    {id:5,title:"Workshop Kewirausahaan Alumni",category:"Edukasi",date:"2026-06-15",views:876,duration:"45:30",status:"published",youtubeId:"mock5"},
  ],

  adminEvents: [
    {id:1,title:"Reuni Akbar Angkatan 2000-2005",date:"2026-09-15",time:"09:00 - 15:00",location:"Gedung Serbaguna SMA Muhammadiyah 2",participants:156,maxParticipants:200,category:"Reuni",status:"upcoming",price:0},
    {id:2,title:"Seminar Karier & Networking",date:"2026-09-28",time:"13:00 - 17:00",location:"Auditorium Utama",participants:89,maxParticipants:150,category:"Seminar",status:"upcoming",price:0},
    {id:3,title:"Bakti Sosial & Pengabdian Masyarakat",date:"2026-10-12",time:"07:00 - 12:00",location:"Kec. Kotagede, Yogyakarta",participants:67,maxParticipants:100,category:"Bakti Sosial",status:"upcoming",price:0},
    {id:4,title:"Workshop Kewirausahaan Alumni",date:"2026-10-25",time:"09:00 - 16:00",location:"Ruang Multimedia SMA Muhammadiyah 2",participants:45,maxParticipants:50,category:"Workshop",status:"upcoming",price:50000},
    {id:5,title:"Halal Bihalal Alumni 1448 H",date:"2026-04-05",time:"10:00 - 14:00",location:"Aula Utama SMA Muhammadiyah 2",participants:312,maxParticipants:400,category:"Keagamaan",status:"completed",price:0},
    {id:6,title:"Reuni Mini Angkatan 2010",date:"2026-07-20",time:"18:00 - 22:00",location:"Cafe Taman Sari, Yogyakarta",participants:34,maxParticipants:40,category:"Reuni",status:"completed",price:25000},
    {id:7,title:"Workshop Digital Marketing",date:"2026-08-30",time:"09:00 - 13:00",location:"Lab Komputer SMA Muhammadiyah 2",participants:0,maxParticipants:30,category:"Workshop",status:"draft",price:30000},
  ],

  eventParticipants: [
    {id:1,eventId:1,name:"Dr. Ahmad Fauzi, M.Kes",email:"ahmad.fauzi@email.com",phone:"0812-3456-7890",registerDate:"2026-07-20",paymentStatus:"paid",attendanceStatus:"registered",generation:"1998"},
    {id:2,eventId:1,name:"Siti Nurhaliza, S.T., M.T.",email:"siti.nurhaliza@email.com",phone:"0856-7890-1234",registerDate:"2026-07-21",paymentStatus:"paid",attendanceStatus:"registered",generation:"2002"},
    {id:3,eventId:1,name:"Budi Santoso, S.Pd.",email:"budi.santoso@email.com",phone:"0821-3456-7891",registerDate:"2026-07-22",paymentStatus:"paid",attendanceStatus:"registered",generation:"2000"},
    {id:4,eventId:1,name:"Rina Wulandari, S.E., M.M.",email:"rina.wulandari@email.com",phone:"0878-1234-5678",registerDate:"2026-07-23",paymentStatus:"paid",attendanceStatus:"registered",generation:"2001"},
    {id:5,eventId:1,name:"Andi Prasetyo, S.Kom.",email:"andi.prasetyo@email.com",phone:"0813-4567-8901",registerDate:"2026-07-25",paymentStatus:"pending",attendanceStatus:"registered",generation:"2004"},
    {id:6,eventId:2,name:"Dr. Ahmad Fauzi, M.Kes",email:"ahmad.fauzi@email.com",phone:"0812-3456-7890",registerDate:"2026-08-01",paymentStatus:"paid",attendanceStatus:"attended",generation:"1998"},
    {id:7,eventId:2,name:"Siti Nurhaliza, S.T., M.T.",email:"siti.nurhaliza@email.com",phone:"0856-7890-1234",registerDate:"2026-08-02",paymentStatus:"paid",attendanceStatus:"attended",generation:"2002"},
    {id:8,eventId:2,name:"Rina Wulandari, S.E., M.M.",email:"rina.wulandari@email.com",phone:"0878-1234-5678",registerDate:"2026-08-03",paymentStatus:"paid",attendanceStatus:"absent",generation:"2001"},
    {id:9,eventId:4,name:"Fajar Pratama, S.Kom.",email:"fajar.pratama@email.com",phone:"0813-6789-0123",registerDate:"2026-08-15",paymentStatus:"paid",attendanceStatus:"registered",generation:"2003"},
    {id:10,eventId:4,name:"Dimas Kurniawan, S.Ds.",email:"dimas.kurniawan@email.com",phone:"0812-5678-9012",registerDate:"2026-08-16",paymentStatus:"pending",attendanceStatus:"registered",generation:"2008"},
  ],

  adminProducts: [
    {id:1,name:"Alumni Hoodie Premium",category:"Apparel",price:285000,originalPrice:350000,stock:45,stockStatus:"available",status:"published",sold:124,image:"hoodie",badge:"Best Seller"},
    {id:2,name:"Tumbler Eksklusif Alumni",category:"Accessories",price:125000,originalPrice:null,stock:89,stockStatus:"available",status:"published",sold:87,image:"tumbler",badge:"New"},
    {id:3,name:"Tote Bag Canvas Limited Edition",category:"Apparel",price:95000,originalPrice:120000,stock:34,stockStatus:"available",status:"published",sold:56,image:"totebag",badge:"Limited"},
    {id:4,name:"Pin Alumni Eksklusif Set",category:"Accessories",price:75000,originalPrice:null,stock:0,stockStatus:"out_of_stock",status:"published",sold:203,image:"pin",badge:null},
    {id:5,name:"Alumni T-Shirt Heritage",category:"Apparel",price:175000,originalPrice:200000,stock:8,stockStatus:"low_stock",status:"published",sold:78,image:"tshirt",badge:null},
    {id:6,name:"Mug Eksklusif Alumni",category:"Souvenir",price:65000,originalPrice:null,stock:67,stockStatus:"available",status:"published",sold:45,image:"mug",badge:"New"},
    {id:7,name:"Jacket Alumni Varsity",category:"Apparel",price:450000,originalPrice:550000,stock:12,stockStatus:"available",status:"published",sold:34,image:"jacket",badge:"Premium"},
    {id:8,name:"Stiker Pack Alumni",category:"Souvenir",price:25000,originalPrice:null,stock:3,stockStatus:"low_stock",status:"draft",sold:156,image:"sticker",badge:null},
  ],

  productCategories: [
    {id:1,name:"Apparel",slug:"apparel",description:"Pakaian dan aksesoris fashion alumni",productCount:4,icon:"shirt"},
    {id:2,name:"Accessories",slug:"accessories",description:"Aksesoris pendukung sehari-hari",productCount:2,icon:"watch"},
    {id:3,name:"Souvenir",slug:"souvenir",description:"Cinderamata dan kenang-kenangan",productCount:2,icon:"gift"},
  ],

  adminOrders: [
    {id:"ORD-2026-001",customerName:"Ahmad Fauzi",customerEmail:"ahmad.fauzi@email.com",date:"2026-08-15",items:[{name:"Alumni Hoodie Premium",qty:2,price:285000,variant:"Hitam",size:"L"}],total:570000,paymentStatus:"paid",orderStatus:"shipped",shippingAddress:"Jl. Malioboro No. 23, Yogyakarta"},
    {id:"ORD-2026-002",customerName:"Siti Nurhaliza",customerEmail:"siti.nurhaliza@email.com",date:"2026-08-14",items:[{name:"Tumbler Eksklusif Alumni",qty:1,price:125000,variant:"Silver",size:"-"},{name:"Mug Eksklusif Alumni",qty:2,price:65000,variant:"-",size:"-"}],total:255000,paymentStatus:"paid",orderStatus:"processing",shippingAddress:"Jl. Sudirman No. 45, Jakarta Selatan"},
    {id:"ORD-2026-003",customerName:"Budi Santoso",customerEmail:"budi.santoso@email.com",date:"2026-08-13",items:[{name:"Jacket Alumni Varsity",qty:1,price:450000,variant:"Navy-Gold",size:"XL"}],total:450000,paymentStatus:"paid",orderStatus:"completed",shippingAddress:"Jl. Pemuda No. 12, Surabaya"},
    {id:"ORD-2026-004",customerName:"Rina Wulandari",customerEmail:"rina.wulandari@email.com",date:"2026-08-12",items:[{name:"Alumni T-Shirt Heritage",qty:3,price:175000,variant:"Putih",size:"M"}],total:525000,paymentStatus:"pending",orderStatus:"new",shippingAddress:"Jl. Gejayan No. 88, Yogyakarta"},
    {id:"ORD-2026-005",customerName:"Andi Prasetyo",customerEmail:"andi.prasetyo@email.com",date:"2026-08-11",items:[{name:"Tote Bag Canvas Limited Edition",qty:1,price:95000,variant:"Natural",size:"-"},{name:"Stiker Pack Alumni",qty:2,price:25000,variant:"-",size:"-"}],total:145000,paymentStatus:"paid",orderStatus:"ready",shippingAddress:"Jl. Kuningan No. 5, Jakarta"},
    {id:"ORD-2026-006",customerName:"Dewi Kartika",customerEmail:"dewi.kartika@email.com",date:"2026-08-10",items:[{name:"Alumni Hoodie Premium",qty:1,price:285000,variant:"Navy",size:"M"}],total:285000,paymentStatus:"failed",orderStatus:"cancelled",shippingAddress:"Jl. Buah Batu No. 30, Bandung"},
    {id:"ORD-2026-007",customerName:"Hendra Wijaya",customerEmail:"hendra.wijaya@email.com",date:"2026-08-09",items:[{name:"Mug Eksklusif Alumni",qty:5,price:65000,variant:"-",size:"-"}],total:325000,paymentStatus:"paid",orderStatus:"completed",shippingAddress:"Jl. Colombo No. 1, Yogyakarta"},
    {id:"ORD-2026-008",customerName:"Fajar Pratama",customerEmail:"fajar.pratama@email.com",date:"2026-08-08",items:[{name:"Jacket Alumni Varsity",qty:1,price:450000,variant:"Black-Green",size:"L"},{name:"Pin Alumni Eksklusif Set",qty:2,price:75000,variant:"-",size:"-"}],total:600000,paymentStatus:"refunded",orderStatus:"cancelled",shippingAddress:"Jl. Gatot Subroto No. 10, Jakarta"},
  ],

  alumniCards: [
    {id:1,alumniName:"Dr. Ahmad Fauzi, M.Kes",generation:"1998",cardId:"IKM-1998-0001",status:"active",issuedDate:"2024-03-15",expiryDate:"2027-03-15"},
    {id:2,alumniName:"Siti Nurhaliza, S.T., M.T.",generation:"2002",cardId:"IKM-2002-0001",status:"active",issuedDate:"2024-03-15",expiryDate:"2027-03-15"},
    {id:3,alumniName:"Budi Santoso, S.Pd.",generation:"2000",cardId:"IKM-2000-0001",status:"active",issuedDate:"2024-04-01",expiryDate:"2027-04-01"},
    {id:4,alumniName:"Rina Wulandari, S.E., M.M.",generation:"2001",cardId:"IKM-2001-0001",status:"active",issuedDate:"2024-04-01",expiryDate:"2027-04-01"},
    {id:5,alumniName:"Andi Prasetyo, S.Kom.",generation:"2004",cardId:"IKM-2004-0001",status:"active",issuedDate:"2024-05-10",expiryDate:"2027-05-10"},
    {id:6,alumniName:"Dewi Kartika, S.Psi., M.Psi.",generation:"1999",cardId:"IKM-1999-0001",status:"expired",issuedDate:"2021-01-15",expiryDate:"2024-01-15"},
    {id:7,alumniName:"Fajar Pratama, S.Kom.",generation:"2003",cardId:"IKM-2003-0001",status:"active",issuedDate:"2024-06-01",expiryDate:"2027-06-01"},
    {id:8,alumniName:"Putri Anindhita, S.Ak.",generation:"2005",cardId:"IKM-2005-0001",status:"pending",issuedDate:"-",expiryDate:"-"},
    {id:9,alumniName:"Hendra Wijaya, S.IP., M.A.",generation:"2001",cardId:"IKM-2001-0002",status:"active",issuedDate:"2024-04-15",expiryDate:"2027-04-15"},
    {id:10,alumniName:"Rizky Aditya, S.T.",generation:"2006",cardId:"IKM-2006-0001",status:"rejected",issuedDate:"-",expiryDate:"-"},
  ],

  settings: {
    organization: {
      name: "IKAMUHA - Ikatan Keluarga Alumni SMA Muhammadiyah 2 Yogyakarta",
      address: "Jl. Kapas No. 7, Semaki, Umbulharjo, Kota Yogyakarta, DIY",
      phone: "(0274) 540937",
      email: "alumni@smamda.sch.id",
      website: "https://smamda.sch.id",
      founded: "1950",
      description: "Komunitas resmi alumni SMA Muhammadiyah 2 Yogyakarta untuk mempererat silaturahmi dan berkontribusi bagi almamater.",
    },
    socialMedia: {
      facebook: "https://facebook.com/ikamuha",
      instagram: "https://instagram.com/ikamuha",
      youtube: "https://youtube.com/@ikamuha",
      whatsapp: "0812-XXXX-XXXX",
      twitter: "https://twitter.com/ikamuha",
    },
    admin: {
      name: "Admin IKAMUHA",
      email: "admin@ikamuha.id",
      role: "Super Admin",
      lastLogin: "2026-08-20 08:30 WIB",
    },
    notifications: {
      emailOnNewAlumni: true,
      emailOnNewOrder: true,
      emailOnEventRegister: false,
      weeklyReport: true,
    },
    security: {
      twoFactorEnabled: false,
      lastPasswordChange: "2026-06-15",
      activeSessions: 2,
    }
  }
};
