// 1-on-1 scripts per DISC × quadrant (20 combos, "U" = DISC belum tahu).
//
// Tokens, filled in by renderScript() from the person's sapaan:
//   {nama}  → "Budi" / "Mas Budi" / "Pak Budi"
//   {kamu}  → "kamu" / "Mas" / "Mbak" / "Bapak" / "Ibu"
//   {Kamu}  → same, capitalised for the start of a sentence
// [Teks dalam kurung siku] are blanks the manager fills in. [kasus nyata] is filled
// automatically when the person has a saved case.
//
// Writing rules: semi-formal so it works for Pak/Bu, no slang, no promises a first-time
// manager can't keep, no threats or guilt, and the "tersinggung" branch labels the feeling
// instead of denying it.

const HRD = "[HRD/atasan saya]";

export const SCRIPTS = {
  D_Q1: {
    konteks: "Biasanya bergerak cepat, sekarang tertinggal dan kehilangan dorongan. Dia butuh target kecil yang jelas dan cek harian singkat, tanpa ceramah.",
    pembuka: "{nama}, saya mau bicara lima menit soal [kasus nyata]. Saya mau dengar langsung dari {kamu}: bagian mana yang paling berat sekarang?",
    inti: "Kita fokus ke satu tugas dulu: [tugas]. Tiga hari ke depan, [Rekan] menemani {kamu} di bagian yang belum lancar. Saya cek lima menit setiap hari supaya hambatannya cepat kelihatan.",
    diam: "Silakan dipikir dulu, satu menit juga boleh. Saya tunggu jawaban jujurnya.",
    ngeles: "Alasannya saya catat. Sekarang kita kembali ke tugas ini: satu hal apa yang bisa selesai minggu ini?",
    baper: "Sepertinya tadi terdengar keras. Saya bicara langsung karena saya masih mengandalkan {kamu} di tim ini. Bagian mana yang terasa paling tidak adil?",
    sepakat: "Jadi minggu ini kita pegang satu hal: [tugas], selesai [hari]. Kita cek lima menit setiap hari, [jam]. Begitu ritmenya ketemu, {kamu} pegang sendiri lagi.",
    lanjut: `Kalau dua minggu lagi belum ada perubahan, kita duduk lagi dan saya libatkan ${HRD} untuk mencari langkah berikutnya.`,
    jangan: ["Jangan menegur di depan tim.", "Jangan ceramah panjang soal sikap.", "Jangan bilang \"{kamu} kurang semangat\" tanpa contoh nyata."],
  },
  D_Q2: {
    konteks: "Semangatnya tinggi, kemampuannya belum mengejar. Dia ingin langsung jalan dan cepat bosan dengan teori.",
    pembuka: "{nama}, semangat {kamu} belakangan ini kelihatan, contohnya [kasus nyata]. Supaya hasilnya ikut naik, minggu ini kita fokus ke satu keterampilan: [keterampilan].",
    inti: "Menurut {kamu}, bagian mana yang paling perlu dikuasai duluan? [Rekan] menemani di awal, eksekusinya tetap {kamu} yang pegang. Targetnya satu: [target], minggu ini.",
    diam: "Silakan pilih sendiri mau mulai dari mana. Yang penting satu dulu.",
    ngeles: "Saya tahu {kamu} ingin cepat. Kalau semuanya diambil sekaligus, biasanya tidak ada yang tuntas. Satu selesai dulu, lalu naik ke berikutnya.",
    baper: "Kedengarannya target kecil ini terasa meremehkan. Saya sengaja mulai kecil supaya {kamu} cepat dapat hasil yang kelihatan. Target apa yang menurut {kamu} pas untuk minggu ini?",
    sepakat: "Jadi targetnya [target], selesai [hari]. Saya cek lima menit setiap hari, [jam], supaya arahnya tetap lurus. Kalau tuntas, minggu depan kita tambah tanggung jawabnya.",
    jangan: ["Jangan suruh membaca teori tanpa praktik.", "Jangan tahan dia terlalu lama di tugas kecil.", "Jangan bilang \"{kamu} masih kurang\"."],
  },
  D_Q3: {
    konteks: "Hasilnya masih bagus, energinya turun. Tipe ini kalau jenuh biasanya mulai sering berdebat atau mulai melirik tempat lain.",
    pembuka: "{nama}, hasil {kamu} tetap bagus, saya akui. Dua minggu ini saya lihat ada yang berubah, misalnya [kasus nyata]. Apa yang sedang terjadi?",
    inti: "{Kamu} biasanya paling hidup kalau ada tantangan. Arah apa yang paling menarik buat {kamu} sekarang? Saya bisa serahkan [proyek/tanggung jawab baru] dengan kendali penuh di tangan {kamu}.",
    diam: "Silakan dipikir dulu. Saya tanya lagi besok, [jam].",
    ngeles: "Hasilnya tetap bagus, energinya yang terlihat beda. Saya cukup kenal cara kerja {kamu}. Apa yang membuat dorongannya berkurang?",
    baper: "Kelihatannya {kamu} merasa sedang dinilai. Saya bicara ini karena saya ingin {kamu} tetap di tim ini. Apa yang perlu berubah supaya kerja di sini terasa menantang lagi?",
    sepakat: "Jadi kita sepakati: {kamu} pegang [proyek], targetnya [target] sampai [tanggal]. Caranya {kamu} yang atur. Saya hanya minta kabar singkat setiap [hari, jam].",
    jangan: ["Jangan beri tugas yang sama lagi dengan alasan \"{kamu} kan bisa\".", "Jangan awasi ketat, itu mempercepat bosannya.", "Jangan bilang \"bersyukur saja\"."],
  },
  D_Q4: {
    konteks: "Andalan tim. Siap pegang tanggung jawab besar dan mulai membimbing orang lain.",
    pembuka: "{nama}, {kamu} salah satu andalan saya di tim ini. Saya ingin menyerahkan tanggung jawab yang lebih besar: [tanggung jawab baru].",
    inti: "Target dan tanggalnya kita sepakati sekarang, caranya {kamu} yang tentukan. Saya juga minta {kamu} membimbing [nama rekan], cukup lewat contoh kerja sehari-hari.",
    diam: "Ada yang ingin {kamu} tanyakan soal targetnya? Saya jawab sekarang supaya jelas.",
    ngeles: "Saya paham {kamu} lebih nyaman mengerjakan sendiri. Tim ini butuh andalan kedua, dan orang yang paling tepat membentuknya adalah {kamu}. Bagian mana yang paling berat dari membimbing?",
    baper: "Mungkin ini terasa seperti beban tambahan. Kalau beban {kamu} sekarang sudah penuh, sampaikan ke saya, kita atur ulang prioritasnya bersama.",
    sepakat: "Jadi targetnya [target] sampai [tanggal], dan {kamu} membimbing [nama rekan] setiap [hari]. Hasil {kamu} saya catat dan saya bawa di evaluasi berikutnya.",
    jangan: ["Jangan serahkan tugas tanpa target yang jelas.", "Jangan ikut campur soal caranya.", "Jangan menambah beban tanpa pengakuan yang setara."],
  },

  I_Q1: {
    konteks: "Biasanya ramai, sekarang menjauh dari tim. Dia merasa tertinggal dan malu bertanya.",
    pembuka: "{nama}, sebelum bahas kerjaan, saya ingin tahu kabar {kamu} yang sebenarnya. Belakangan saya lihat {kamu} lebih banyak diam, misalnya [kasus nyata].",
    inti: "Terima kasih sudah cerita. Bagian mana yang paling membingungkan sekarang? Saya minta [Rekan] belajar bareng {kamu} di bagian itu, dan kita mulai dari satu target kecil minggu ini.",
    diam: "Tidak apa-apa kalau belum siap cerita. Besok kita sambung lagi lima menit.",
    ngeles: "Saya hargai jawabannya. Yang membuat saya bertanya, belakangan {kamu} jarang ikut ngobrol dengan tim. Apa yang berubah?",
    baper: "Kelihatannya ini terasa berat untuk dibicarakan. Saya lebih senang {kamu} cerita sekarang daripada dipendam sendiri. Apa yang paling {kamu} butuhkan dari saya?",
    sepakat: "Jadi minggu ini kita mulai dari [tugas kecil], dan {kamu} ikut lagi di [briefing/kegiatan tim]. Saya cek santai setiap [hari, jam].",
    lanjut: `Kalau dua minggu lagi belum ada perubahan, kita bicara lagi dan saya ajak ${HRD} supaya bantuannya lebih tepat.`,
    jangan: ["Jangan buka dengan kritik.", "Jangan biarkan dia belajar sendirian.", "Jangan bilang \"{kamu} kurang semangat\"."],
  },
  I_Q2: {
    konteks: "Antusias dan senang mencoba, keterampilannya belum mengejar. Dia belajar paling cepat lewat praktik bersama orang lain.",
    pembuka: "{nama}, saya senang melihat semangat {kamu}, contohnya [kasus nyata]. Saya ingin bantu supaya kemampuannya ikut naik. Bagian mana yang paling ingin {kamu} kuasai?",
    inti: "[Rekan] akan belajar bareng {kamu} setiap [hari], langsung praktik. Setiap kemajuan saya sebut di briefing supaya tim ikut melihat.",
    diam: "Pilih satu saja dulu. Saya ikut pilihan {kamu}.",
    ngeles: "Semangatnya kelihatan sekali. Supaya ada yang benar-benar tuntas, kita ambil satu dulu minggu ini.",
    baper: "Sepertinya target kecil ini terasa membatasi. Saya ingin semangat {kamu} cepat berubah jadi hasil yang terlihat. Target apa yang menurut {kamu} masuk akal?",
    sepakat: "Jadi minggu ini {kamu} belajar [keterampilan] bersama [Rekan] setiap [hari]. Targetnya [target]. Kita cek bersama [hari, jam].",
    jangan: ["Jangan kasih teori tanpa praktik.", "Jangan kritik di depan tim.", "Jangan janjikan proyek seru yang belum pasti ada."],
  },
  I_Q3: {
    konteks: "Hasilnya masih oke, tapi dia merasa kontribusinya tidak terlihat. Idenya pernah lewat begitu saja.",
    pembuka: "{nama}, saya perhatikan {kamu} lebih pendiam dua minggu ini. Ide {kamu} soal [ide spesifik] belum sempat saya tanggapi, dan itu kelalaian saya. Apa lagi yang membuat {kamu} merasa tidak terlihat?",
    inti: "Saya ingin memperbaikinya. Kontribusi {kamu} ingin dilihat dengan cara apa? Mulai minggu depan {kamu} yang mempresentasikan [ide/proyek] di [rapat].",
    diam: "Saya tahu ini tidak enak dibicarakan. Saya tetap ingin dengar, kapan pun {kamu} siap.",
    ngeles: "Biasanya {kamu} yang paling hidup di briefing, belakangan jauh lebih diam. Apa yang berubah?",
    baper: "Sepertinya {kamu} merasa diabaikan cukup lama. Wajar kalau itu membuat kesal. Apa yang paling ingin {kamu} lihat berubah dari saya?",
    sepakat: "Jadi {kamu} presentasi [proyek] di [rapat] hari [hari]. Saya cek santai dengan {kamu} setiap [hari] supaya hal seperti ini tidak terulang.",
    jangan: ["Jangan bilang \"{kamu} baperan\".", "Jangan janji apresiasi lalu lupa.", "Jangan biarkan idenya lewat lagi tanpa tanggapan."],
  },
  I_Q4: {
    konteks: "Penggerak suasana tim. Siap dapat panggung dan peran yang lebih besar.",
    pembuka: "{nama}, {kamu} salah satu orang yang membuat tim ini hidup. Saya ingin bicara soal peran {kamu} ke depan.",
    inti: "Saya ingin {kamu} pegang [peran], termasuk tampil di depan untuk [presentasi/klien]. {Kamu} pandai menjaga suasana tetap positif saat sibuk, dan tim butuh itu.",
    diam: "Mau mulai dari yang mana dulu, [pilihan 1] atau [pilihan 2]? Pilih yang paling {kamu} suka.",
    ngeles: "Semangatnya saya tangkap. Kita pilih satu dulu supaya hasilnya rapi.",
    baper: "Kelihatannya {kamu} khawatir peran ini hanya formalitas. Kontribusi {kamu} akan saya catat dan saya sampaikan di evaluasi berikutnya. Apa yang membuat peran ini terasa berarti buat {kamu}?",
    sepakat: "Jadi mulai [tanggal], {kamu} pegang [peran]. Kita cek bersama setiap [hari]. Hasilnya saya catat untuk evaluasi berikutnya.",
    jangan: ["Jangan kasih peran tanpa panggung.", "Jangan bilang \"{kamu} kebanyakan ngomong\".", "Jangan biarkan dia hanya jadi penghibur tim."],
  },

  S_Q1: {
    konteks: "Keteteran, sungkan bercerita, takut merepotkan. Semangatnya turun pelan-pelan.",
    pembuka: "{nama}, saya ingin ngobrol sebentar soal [kasus nyata]. Santai saja. Saya mau dengar dulu bagian mana yang paling berat buat {kamu}.",
    inti: "{Kamu} tidak merepotkan. Saya justru senang {kamu} bicara dari awal. Minggu ini kita mulai dari satu proses kecil: [proses], dan saya dampingi.",
    diam: "Ambil waktunya. Besok kita lanjut lima menit.",
    ngeles: "Saya paham rasa sungkannya. Kalau dipendam, saya tidak bisa bantu. Saya lebih senang tahu dari awal.",
    baper: "Sepertinya beberapa minggu ini cukup melelahkan. Merasa capek itu wajar. Bantuan apa yang paling {kamu} butuhkan dari saya?",
    sepakat: "Jadi minggu ini kita mulai dari [tugas kecil]. Kita cek bersama setiap [hari, jam], pelan-pelan saja.",
    lanjut: `Kalau dua minggu lagi masih berat, kita bicara lagi dan saya libatkan ${HRD} untuk mencari bantuan yang pas.`,
    jangan: ["Jangan desak berubah drastis.", "Jangan bilang \"{kamu} kelamaan\".", "Jangan bandingkan dengan rekan lain."],
  },
  S_Q2: {
    konteks: "Mau belajar, tapi ragu dan butuh contoh dulu. Dia perlu waktu untuk menyesuaikan diri.",
    pembuka: "{nama}, saya ingin bantu supaya [keterampilan/sistem baru] makin lancar buat {kamu}, pelan-pelan saja. Contohnya [kasus nyata]. Bagian mana yang paling membuat {kamu} ragu?",
    inti: "Wajar sekali. [Rekan] akan menunjukkan contohnya dulu, setelah itu {kamu} coba sendiri. Kita mulai dari satu tugas kecil minggu ini.",
    diam: "Lebih nyaman lihat contoh dulu, atau langsung coba pelan-pelan? Saya ikut pilihan {kamu}.",
    ngeles: "Wajar takut salah. Itu sebabnya kita mulai kecil, supaya kalau ada yang keliru mudah dibetulkan bersama.",
    baper: "Kedengarannya {kamu} khawatir dianggap lambat. Saya menghargai {kamu} mau mencoba hal baru. Ritme seperti apa yang terasa pas?",
    sepakat: "Jadi minggu ini [tugas kecil] bersama [Rekan]. Kita cek setiap [hari, jam].",
    jangan: ["Jangan bilang \"sudahlah, langsung saja\".", "Jangan kasih banyak tugas sekaligus.", "Jangan bandingkan dengan orang yang lebih cepat."],
  },
  S_Q3: {
    konteks: "Kerjaannya tetap beres, tapi dia lelah. Perubahan yang datang terus-menerus membuatnya sulit menyesuaikan diri.",
    pembuka: "{nama}, saya lihat ada yang berbeda belakangan ini, misalnya [kasus nyata]. Silakan cerita pelan-pelan. Capeknya lebih ke beban kerja, atau ada hal lain?",
    inti: "Perubahan mendadak memang berat. Apa yang bisa membuat ritmenya lebih nyaman? Kita atur bersama, dan kontribusi {kamu} selama ini tetap saya catat walaupun {kamu} jarang menonjolkannya.",
    diam: "Belum perlu dijawab sekarang. Besok kita lanjut lagi.",
    ngeles: "Baik, saya percaya. Saya hanya melihat {kamu} tampak capek. Kalau ada bagian ritme yang bisa saya bantu atur, sampaikan saja.",
    baper: "Sepertinya {kamu} sudah lama menahan ini sendiri. Terima kasih sudah cerita. Apa satu hal yang paling ingin {kamu} ubah dulu?",
    sepakat: "Jadi mulai [hari], ritmenya kita atur jadi [ritme baru]. Kita cek pelan-pelan setiap [hari], dan {kamu} bisa cerita kapan saja kalau ada yang berat.",
    jangan: ["Jangan bilang \"{kamu} harus lebih fleksibel\".", "Jangan ubah semua ritme sekaligus.", "Jangan bilang \"yang lain saja bisa\"."],
  },
  S_Q4: {
    konteks: "Tulang punggung tim. Bisa diandalkan, jarang bicara, siap tanggung jawab lebih asal bertahap.",
    pembuka: "{nama}, {kamu} salah satu orang yang paling bisa saya andalkan di tim ini. Saya ingin menambah tanggung jawab {kamu}, dengan ritme yang tetap nyaman.",
    inti: "Kita jalankan bertahap. Saya juga ingin {kamu} mendampingi [rekan baru], karena cara kerja {kamu} yang konsisten adalah contoh yang bagus. Gaya {kamu} tidak perlu diubah.",
    diam: "Silakan dipikirkan dulu. Besok kita bicara lagi.",
    ngeles: "Hasil kerja {kamu} sudah membuktikannya. Untuk jadi andalan, {kamu} tidak perlu jadi orang yang paling banyak bicara.",
    baper: "Mungkin ini terasa seperti perubahan yang terlalu cepat. Kita bisa mulai dari porsi kecil. Seberapa banyak yang terasa pas untuk bulan ini?",
    sepakat: "Jadi mulai [tanggal], {kamu} mendampingi [rekan baru] pelan-pelan. Kita cek setiap [hari]. Kontribusi {kamu} saya catat untuk evaluasi berikutnya.",
    jangan: ["Jangan paksa dia jadi pemimpin yang vokal.", "Jangan ubah ritmenya mendadak.", "Jangan bilang \"{kamu} kurang ambisius\"."],
  },

  C_Q1: {
    konteks: "Hasilnya meleset dan dia ragu bergerak tanpa panduan yang jelas. Motivasinya turun karena terlalu banyak yang harus ditebak.",
    pembuka: "{nama}, saya bawa datanya: [kasus nyata]. Saya ingin kita cari penyebabnya bersama. Menurut {kamu}, di langkah mana yang paling sering meleset?",
    inti: "Masuk akal kalau sulit bekerja tanpa acuan yang jelas. Saya siapkan [SOP/checklist] yang lebih rinci sampai [hari]. Kita pantau setiap minggu dengan data yang sama.",
    diam: "Wajar butuh waktu berpikir. Besok [jam] kita lanjut, silakan bawa catatannya.",
    ngeles: "Catatan soal SOP-nya saya terima. Sekarang, dari sisi {kamu}, satu hal apa yang bisa dikendalikan minggu ini?",
    baper: "Mungkin terasa seperti saya sedang mencari-cari kesalahan. Saya pakai data supaya penilaiannya adil. Kalau ada angka yang saya salah baca, tolong koreksi.",
    sepakat: "Jadi saya siapkan [SOP/checklist] sampai [hari]. {Kamu} fokus ke [tugas] dengan acuan itu. Kita cek datanya [hari, jam].",
    lanjut: `Kalau dua minggu lagi hasilnya masih sama, kita bahas langkah berikutnya bersama ${HRD}.`,
    jangan: ["Jangan bilang \"feeling saya {kamu} malas\".", "Jangan minta keputusan saat itu juga.", "Jangan bilang \"sudahlah, ikuti saja\"."],
  },
  C_Q2: {
    konteks: "Progresnya cukup baik, tapi dia butuh acuan lengkap sebelum yakin melangkah. Takut salah menafsirkan.",
    pembuka: "{nama}, progres {kamu} di [area] cukup baik. Saya ingin mempercepatnya. Dokumen atau contoh kasus apa yang paling {kamu} butuhkan sekarang?",
    inti: "Saya siapkan [dokumen/contoh] minggu ini. Kita lihat perkembangannya setiap minggu dengan data yang sama. Kalau ada yang ambigu, tanyakan ke saya dulu sebelum jalan.",
    diam: "Mau lihat contoh yang mana dulu? Saya siapkan yang itu.",
    ngeles: "Saya paham {kamu} ingin datanya lengkap. Minggu ini kita pakai dua acuan dulu: [acuan 1] dan [acuan 2]. Sisanya kita tambah sambil jalan.",
    baper: "Kedengarannya {kamu} merasa diragukan. Saya menghargai ketelitian {kamu}, dan saya ingin {kamu} lebih yakin saat mengerjakan. Apa yang paling membantu {kamu} merasa siap?",
    sepakat: "Jadi saya kirim [dokumen] sampai [hari]. {Kamu} kerjakan [tugas] dengan acuan itu. Kita cek datanya [hari, jam].",
    jangan: ["Jangan bilang \"tidak usah kebanyakan mikir\".", "Jangan kasih tugas tanpa acuan.", "Jangan bilang \"{kamu} kelamaan\"."],
  },
  C_Q3: {
    konteks: "Hasilnya konsisten bagus, tapi dia frustrasi dengan proses yang boros waktu. Kalau masukannya tidak ditanggapi, dia akan menarik diri.",
    pembuka: "{nama}, hasil kerja {kamu} tetap konsisten. Belakangan saya lihat {kamu} kesal soal [proses spesifik]. Bagian mana yang paling mengganggu?",
    inti: "Menurut {kamu}, seharusnya proses itu berjalan seperti apa? Saya akan meninjau ulang prosesnya dari masukan {kamu}, dan {kamu} ikut di revisinya.",
    diam: "Silakan dipikirkan dulu. Besok bawa datanya, saya ingin dengar analisis {kamu}.",
    ngeles: "Kedengarannya {kamu} pernah menyampaikan ini dan tidak ada yang berubah. Kali ini {kamu} langsung ikut di revisinya, dan hasilnya saya bawa ke [pengambil keputusan] dengan tanggal yang jelas.",
    baper: "Sepertinya {kamu} merasa detail yang {kamu} perhatikan sering diremehkan. {Kamu} yang paling paham proses ini, dan saya butuh masukannya.",
    sepakat: "Jadi kita review bersama [hari, jam]. {Kamu} siapkan analisisnya, saya siapkan keputusannya. Proses [proses] kita perbaiki bersama.",
    jangan: ["Jangan bilang \"terima saja prosesnya\".", "Jangan remehkan detail yang dia pedulikan.", "Jangan bilang \"{kamu} terlalu perfeksionis\"."],
  },
  C_Q4: {
    konteks: "Kontributor terbaik dan paling teliti. Siap diberi tanggung jawab analisis yang lebih strategis.",
    pembuka: "{nama}, dari data selama ini, {kamu} konsisten jadi salah satu kontributor terbaik di tim. Saya ingin menyerahkan tanggung jawab analisis yang lebih besar: [tanggung jawab].",
    inti: "Saya ingin {kamu} ikut di keputusan tim yang berbasis data. Dokumen dan ruang lingkupnya saya siapkan, kita bahas rinci minggu ini. Kontribusinya kita ukur dengan metrik yang jelas setiap bulan.",
    diam: "Mau lihat ruang lingkup dan datanya dulu? Saya siapkan, besok kita bahas.",
    ngeles: "Data kerja {kamu} sudah menjawabnya. Saya memilih {kamu} karena {kamu} yang paling teliti di tim.",
    baper: "Mungkin ini terasa seperti tambahan beban tanpa kejelasan. Kita tetapkan ruang lingkupnya bersama supaya batasnya jelas. Apa yang perlu ada di dokumen itu?",
    sepakat: "Jadi mulai [tanggal], {kamu} pegang [analisis/proyek]. Kita bahas dokumennya [hari, jam], lalu review bulanan dengan metrik [metrik].",
    jangan: ["Jangan kasih tugas strategis tanpa dokumen dan data.", "Jangan bilang \"pikirkan saja sendiri\".", "Jangan janjikan pengakuan yang belum pasti bisa diwujudkan."],
  },

  U_Q1: {
    konteks: "Bisa dan Mau sama-sama belum cukup, dan gaya komunikasinya belum diketahui. Dengarkan lebih banyak, lalu perhatikan cara dia merespons.",
    pembuka: "{nama}, saya ingin ngobrol soal [kasus nyata]. Menurut {kamu}, apa yang paling berat belakangan ini?",
    inti: "Saya dengarkan dulu sampai selesai. Setelah itu kita pilih satu tugas kecil untuk minggu ini: [tugas], dan saya dampingi.",
    diam: "Ambil waktunya. Besok kita lanjut lima menit.",
    ngeles: "Alasannya saya catat. Dari semua itu, satu hal apa yang bisa {kamu} kendalikan minggu ini?",
    baper: "Sepertinya obrolan ini terasa tidak nyaman. Saya ingin tahu dari sisi {kamu}. Apa yang paling membantu {kamu} sekarang?",
    sepakat: "Jadi kita coba [tugas kecil] sampai [hari]. Kita cek bersama [hari, jam].",
    lanjut: `Kalau dua minggu lagi belum ada perubahan, kita bicara lagi dan saya libatkan ${HRD} untuk mencari langkah berikutnya.`,
    jangan: ["Jangan kasih instruksi sepihak sebelum mendengar.", "Jangan langsung melabeli dia dengan tipe tertentu.", "Jangan menegur di depan tim."],
  },
  U_Q2: {
    konteks: "Mau-nya tinggi, Bisa-nya belum mengejar. Gaya komunikasinya belum diketahui, jadi tanyakan cara belajar yang dia suka.",
    pembuka: "{nama}, saya lihat {kamu} serius ingin bisa di [area]. Supaya cepat lancar, {kamu} lebih suka belajar lewat contoh, praktik langsung, atau dokumen?",
    inti: "Baik, kita pakai cara itu. [Rekan] menemani {kamu} di awal, dan kita fokus ke satu keterampilan minggu ini: [keterampilan].",
    diam: "Pilih yang paling nyaman saja. Kalau belum tahu, kita coba praktik dulu.",
    ngeles: "Kita ambil satu dulu supaya tuntas, lalu naik ke berikutnya.",
    baper: "Kelihatannya {kamu} khawatir dianggap belum mampu. Semua orang mulai dari titik ini. Bantuan apa yang paling {kamu} perlukan?",
    sepakat: "Jadi minggu ini [keterampilan] bersama [Rekan], targetnya [target]. Kita cek [hari, jam].",
    jangan: ["Jangan kasih banyak tugas sekaligus.", "Jangan bandingkan dengan rekan lain.", "Jangan menebak gayanya sebelum bertanya."],
  },
  U_Q3: {
    konteks: "Bisa-nya tinggi, Mau-nya turun. Cari pemicunya dulu dengan pertanyaan terbuka.",
    pembuka: "{nama}, hasil {kamu} masih bagus. Belakangan saya lihat ada yang berbeda, misalnya [kasus nyata]. Apa yang sedang terjadi?",
    inti: "Terima kasih sudah cerita. Apa yang perlu berubah supaya kerja di sini terasa menarik lagi buat {kamu}?",
    diam: "Belum perlu dijawab sekarang. Besok kita sambung.",
    ngeles: "Hasilnya tetap bagus, energinya yang terlihat beda. Saya ingin tahu apa yang membuatnya berubah.",
    baper: "Sepertinya {kamu} merasa kurang dihargai belakangan ini. Wajar kalau itu membuat kesal. Apa yang paling ingin {kamu} lihat berubah?",
    sepakat: "Jadi kita coba [perubahan yang disepakati] mulai [hari]. Kita cek bersama [hari, jam].",
    jangan: ["Jangan kasih pelatihan tambahan untuk hal yang sudah dia kuasai.", "Jangan awasi terlalu ketat.", "Jangan anggap dia orang bermasalah."],
  },
  U_Q4: {
    konteks: "Bisa dan Mau sama-sama tinggi. Tanyakan tantangan apa yang dia inginkan supaya dia tetap bertahan.",
    pembuka: "{nama}, {kamu} salah satu andalan di tim ini. Saya ingin tahu, tantangan apa yang paling menarik buat {kamu} enam bulan ke depan?",
    inti: "Dari jawaban itu, saya ingin menyerahkan [tanggung jawab baru]. Target kita sepakati bersama, caranya {kamu} yang tentukan.",
    diam: "Silakan dipikirkan. Besok kita bahas lagi.",
    ngeles: "Kalau sekarang belum terpikir, kita mulai dari [tanggung jawab baru] dan lihat hasilnya sebulan.",
    baper: "Mungkin ini terasa seperti beban tambahan. Kalau beban {kamu} sudah penuh, kita atur ulang prioritasnya bersama.",
    sepakat: "Jadi mulai [tanggal], {kamu} pegang [tanggung jawab]. Kita cek setiap [hari]. Hasilnya saya catat untuk evaluasi berikutnya.",
    jangan: ["Jangan terus menambah beban tanpa pengakuan.", "Jangan lupa membahas perkembangannya.", "Jangan ikut campur soal caranya."],
  },
};

const SAPAAN_WORDS = {
  nama: { title: "", kamu: "kamu" },
  mas: { title: "Mas", kamu: "Mas" },
  mbak: { title: "Mbak", kamu: "Mbak" },
  pak: { title: "Pak", kamu: "Bapak" },
  bu: { title: "Bu", kamu: "Ibu" },
};

export const firstName = (name) => (name || "").trim().split(/\s+/)[0] || "";

export const panggilan = (person) => {
  const w = SAPAAN_WORDS[person.sapaan] || SAPAAN_WORDS.nama;
  const n = firstName(person.name);
  return w.title ? `${w.title} ${n}` : n;
};

const capitalise = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

export function fillTokens(text, person) {
  const w = SAPAAN_WORDS[person.sapaan] || SAPAAN_WORDS.nama;
  let out = text
    .replace(/\{nama\}/g, panggilan(person))
    .replace(/\{Kamu\}/g, capitalise(w.kamu))
    .replace(/\{kamu\}/g, w.kamu);
  if (person.kasus && person.kasus.trim()) out = out.replace(/\[kasus nyata\]/gi, person.kasus.trim());
  return out;
}

export function getScript(person, quadrantId) {
  const discKey = person.disc && person.disc !== "?" ? person.disc : "U";
  const raw = SCRIPTS[`${discKey}_${quadrantId}`];
  const out = {};
  Object.entries(raw).forEach(([k, v]) => {
    out[k] = Array.isArray(v) ? v.map((x) => fillTokens(x, person)) : fillTokens(v, person);
  });
  return out;
}
