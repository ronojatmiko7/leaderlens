// Labels, anchors, quiz and demo people. Copy is written to avoid judgment words:
// "Bisa" (competency) and "Mau" (commitment), no red, no "rendah".

export const QUADRANTS = {
  Q1: {
    id: "Q1",
    label: "Butuh arahan & pendampingan",
    short: "Dampingi",
    tone: "#5B6B82",
    soft: "#EEF1F5",
    why:
      "Bisa dan Mau sama-sama belum cukup. Situasi ini paling cepat memburuk kalau didiamkan. Mulai dari satu tugas kecil dengan cek harian, lalu lepas pelan-pelan begitu ritmenya ketemu.",
  },
  Q2: {
    id: "Q2",
    label: "Butuh latihan",
    short: "Latih",
    tone: "#4F7C78",
    soft: "#ECF3F2",
    why:
      "Mau-nya tinggi, Bisa-nya belum mengejar. Biasanya orang baru, baru naik jabatan, atau baru pindah bagian. 90 hari pertama paling menentukan: satu keterampilan per minggu, dengan pendamping yang jelas.",
  },
  Q3: {
    id: "Q3",
    label: "Butuh dilibatkan lagi",
    short: "Libatkan",
    tone: "#A97C35",
    soft: "#F7F1E6",
    why:
      "Bisa-nya tinggi, Mau-nya turun. Hampir selalu ada pemicu yang spesifik: kontribusi tidak terlihat, jenuh, konflik yang belum selesai, atau urusan pribadi. Pelatihan tambahan dan pengawasan ketat akan terasa merendahkan, jadi cari pemicunya dulu.",
  },
  Q4: {
    id: "Q4",
    label: "Siap dilepas",
    short: "Lepas",
    tone: "#2F5D50",
    soft: "#EAF2EE",
    why:
      "Bisa dan Mau sama-sama tinggi. Risikonya ada di retensi: orang seperti ini jarang mengeluh dan diam-diam mencari tempat lain. Serahkan tanggung jawab yang lebih besar dan bahas perkembangannya secara rutin.",
  },
};

export const getQuadrant = (bisa, mau) => {
  const hi = (v) => Number(v) >= 3;
  if (!hi(bisa) && !hi(mau)) return QUADRANTS.Q1;
  if (!hi(bisa) && hi(mau)) return QUADRANTS.Q2;
  if (hi(bisa) && !hi(mau)) return QUADRANTS.Q3;
  return QUADRANTS.Q4;
};

export const DISC = {
  D: { id: "D", name: "Langsung", full: "D · To the point", gaya: "Langsung ke goal. Kasih target dan tanggal, biarkan dia yang atur caranya." },
  I: { id: "I", name: "Ekspresif", full: "I · Butuh dihargai", gaya: "Buka dengan apresiasi yang spesifik. Ajak dia ikut mikir, lalu tulis kesepakatannya." },
  S: { id: "S", name: "Tenang", full: "S · Butuh rasa aman", gaya: "Pelan dan tenang. Kasih waktu, dengarkan sampai selesai, ubah hal secara bertahap." },
  C: { id: "C", name: "Teliti", full: "C · Butuh data", gaya: "Bawa data dan contoh nyata. Kasih waktu mencerna, jangan minta keputusan saat itu juga." },
  "?": { id: "?", name: "Belum tahu", full: "Belum tahu", gaya: "Dengarkan 80%, bicara 20%. Perhatikan cara dia merespons untuk menebak gayanya." },
};
export const DISC_ORDER = ["D", "I", "S", "C", "?"];

export const SAPAAN = [
  { id: "nama", label: "Nama aja" },
  { id: "mas", label: "Mas" },
  { id: "mbak", label: "Mbak" },
  { id: "pak", label: "Pak" },
  { id: "bu", label: "Bu" },
];

export const ANCHORS = {
  bisa: {
    1: "Belum bisa, butuh banyak bimbingan",
    2: "Perlu bimbingan cukup intensif",
    3: "Sudah bisa mandiri sebagian",
    4: "Mahir dan bisa mengajari orang lain",
  },
  mau: {
    1: "Masih butuh banyak dorongan",
    2: "Kadang termotivasi",
    3: "Umumnya antusias",
    4: "Proaktif dan menyemangati tim",
  },
};

export const QUIZ = [
  { axis: "pace", text: "Saat rapat, dia biasanya...", options: [
    { value: "Cepat", text: "Langsung bicara, cepat merespons" },
    { value: "Terukur", text: "Berpikir dulu sebelum bicara" },
  ] },
  { axis: "pace", text: "Waktu dapat tugas baru, dia...", options: [
    { value: "Cepat", text: "Langsung jalan, belajar sambil jalan" },
    { value: "Terukur", text: "Pelajari dulu, baru mulai" },
  ] },
  { axis: "pace", text: "Saat mengambil keputusan, dia...", options: [
    { value: "Cepat", text: "Cepat memutuskan" },
    { value: "Terukur", text: "Menimbang matang-matang dulu" },
  ] },
  { axis: "focus", text: "Saat kerja bareng tim, dia lebih fokus ke...", options: [
    { value: "Tugas", text: "Hasil dan target" },
    { value: "Orang", text: "Suasana dan hubungan dengan rekan" },
  ] },
  { axis: "focus", text: "Kalau ada masalah, dia lebih...", options: [
    { value: "Tugas", text: "Fokus membereskan masalahnya" },
    { value: "Orang", text: "Fokus menjaga perasaan orang yang terlibat" },
  ] },
  { axis: "focus", text: "Cara bicaranya sehari-hari...", options: [
    { value: "Tugas", text: "To the point, langsung ke isi" },
    { value: "Orang", text: "Ramah, banyak pembuka sebelum ke inti" },
  ] },
];

export const scoreQuiz = (answers) => {
  const majority = (vals, a, b) => (vals.filter((v) => v === a).length >= 2 ? a : b);
  const pace = majority(answers.slice(0, 3), "Cepat", "Terukur");
  const focus = majority(answers.slice(3, 6), "Tugas", "Orang");
  if (pace === "Cepat" && focus === "Tugas") return "D";
  if (pace === "Cepat" && focus === "Orang") return "I";
  if (pace === "Terukur" && focus === "Orang") return "S";
  return "C";
};

// Three examples so a new user sees a full script before adding anyone. Never saved to the database.
export const DEMO_PEOPLE = [
  {
    id: "demo-budi", demo: true, name: "Budi", role: "Staf Penjualan", sapaan: "mas",
    competency: 4, commitment: 2, disc: "D",
    tagline: "Hasil bagus, tapi belakangan susah diatur",
    kasus: "menolak cara kerja baru di setiap rapat",
    history: [],
  },
  {
    id: "demo-sari", demo: true, name: "Sari", role: "Admin Gudang", sapaan: "mbak",
    competency: 2, commitment: 3, disc: "S",
    tagline: "Mau belajar, tapi gampang tersinggung saat ditegur",
    kasus: "laporan stok minggu lalu dua kali salah hitung",
    history: [],
  },
  {
    id: "demo-andi", demo: true, name: "Andi", role: "Kepala Gudang", sapaan: "pak",
    competency: 2, commitment: 2, disc: "C",
    tagline: "Sudah dilatih, belum juga jalan",
    kasus: "SOP penerimaan barang yang baru belum dijalankan sejak bulan lalu",
    history: [],
  },
];
