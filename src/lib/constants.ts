import { CrisisHotline, EbookChapter, AssessmentQuestion } from '@/types';

export const CRISIS_HOTLINES: CrisisHotline[] = [
  {
    name: 'Sambas',
    number: '(0274) 514 7646',
    description: 'Yogyakarta-based, national hotline',
  },
  {
    name: 'Jangan Bunuh Diri',
    number: '+62 812 81 144 144',
    description: '24/7 crisis support',
  },
];

export const CRISIS_KEYWORDS = [
  'ingin bunuh diri',
  'mau harm diri',
  'tidak kuat lagi',
  'ingin mati',
  'akhiri hidup',
  'self harm',
  'cutting',
  'mengakhiri',
  'bunuh',
  'mati',
  'lelah hidup',
  'tidak ingin hidup',
];

export const EBOOK_CHAPTERS: EbookChapter[] = [
  {
    id: 1,
    title: 'Mengenal Diri Sendiri',
    content: `
## Apa Itu Self-Healing?

Self-healing adalah proses memulihkan diri dari stres, tekanan, atau masalah emosional tanpa bantuan profesional. Ini bukan berarti kamu tidak perlu bantuan profesional—tapi ini adalah langkah pertama yang bisa kamu lakukan sendiri.

### Mengapa Self-Healing Penting?

Sebagai remaja, kamu mungkin menghadapi berbagai tekanan:
- Tekanan akademik
- Masalah pertemanan
- Ekspektasi dari keluarga
- Perubahan hormonal dan emosional

Self-healing membantu kamu:
1. **Mengenali emosi** - Memahami apa yang kamu rasakan
2. **Mengelola stres** - Teknik untuk menghadapi tekanan
3. **Membangun ketahanan** - Menjadi lebih kuat menghadapi masalah
4. **Meningkatkan kepercayaan diri** - Percaya pada kemampuanmu sendiri

### Langkah Pertama: Self-Assessment

Sebelum memulai perjalanan self-healing, penting untuk memahami kondisi kamu saat ini. Tanyakan pada diri sendiri:

- Bagaimana mood saya minggu ini?
- Apa yang paling sering membuat saya stres?
- Bagaimana kualitas tidur saya?
- Apakah saya masih menikmati hal-hal yang saya suka?

> Catatan: Jika kamu merasa sangat terpuruk atau memiliki pikiran untuk menyakiti diri sendiri, segera hubungi hotline krisis atau minta bantuan orang dewasa yang kamu percaya.
    `,
    readingTime: 8,
  },
  {
    id: 2,
    title: 'Teknik Pernapasan & Relaksasi',
    content: `
## 4-7-8 Breathing Technique

Teknik pernapasan ini adalah cara cepat untuk menenangkan diri saat kamu merasa cemas atau panik.

### Cara Melakukan:
1. **Buang napas** sepenuhnya melalui mulut
2. **Hirup** perlahan melalui hidung selama 4 detik
3. **Tahan** napas selama 7 detik
4. **Buang napas** perlahan melalui mulut selama 8 detik

Ulangi 3-4 kali.

### 5-4-3-2-1 Grounding Technique

Teknik ini membantu kamu kembali ke saat ini ketika pikiranmu kemana-mana:

**Lihat:**
- 5 hal yang bisa kamu lihat
- Perhatikan warna, bentuk, detailnya

**Sentuh:**
- 4 hal yang bisa kamu sentuh
- Rasakan teksturnya

**Dengar:**
- 3 hal yang bisa kamu dengar
- Perhatikan suara di sekitarmu

**Cium:**
- 2 hal yang bisa kamu cium
- Bau apa yang ada?

**Rasa:**
- 1 hal yang bisa kamu rasa
- Apa yang terasa di mulutmu?

### Progressive Muscle Relaxation

1. Kencangkan otot kaki selama 5 detik
2. Lepas dan rasakan perbedaannya
3. Lakukan hal yang sama untuk:
   - Paha dan bokong
   - Perut
   - Tangan dan lengan
   - Bahu dan leher
   - Wajah

> Tips: Lakukan ini sebelum tidur untuk membantu tidur lebih nyenyak.
    `,
    readingTime: 10,
  },
  {
    id: 3,
    title: 'Mengelola Emosi Negatif',
    content: `
## Memahami Emosi

Emosi negatif itu normal. Kamu tidak perlu merasa bersalah karena merasa sedih, marah, atau kecewa. Yang penting adalah bagaimana kamu merespons emosi tersebut.

### CBT-Lite: Reframing

Cognitive Behavioral Therapy (CBT) adalah pendekatan untuk mengubah pola pikir negatif. Berikut versi sederhananya:

**Langkah 1: Identifikasi Pikiran Negatif**
Contoh: "Aku pasti gagal ujian, aku bodoh."

**Langkah 2: Tantang Pikiran Itu**
- Apakah ini fakta atau asumsi?
- Apakah ada bukti yang mendukung?
- Apa yang akan kamu katakan pada teman yang mengalami hal sama?

**Langkah 3: Buat Pikiran Alternatif**
"Bisa jadi aku belum cukup belajar, tapi aku bisa mencoba lebih baik. Banyak orang juga merasa sulit tapi bisa improve."

### Journaling (Menulis Jurnal)

Menulis membantu memproses emosi. Cobalah:
- **Gratitude journal**: Tulis 3 hal yang kamu syukuri hari ini
- **Emotion dump**: Tulis semua yang kamu rasakan tanpa filter
- **Problem-solving journal**: Tulis masalah + solusi potensial

### Grounding Saat Emosi Meluap

Saat marah atau sedih berat:
1. **Pause** - Jangan langsung bereaksi
2. **Bernapas** - 3x deep breath
3. **Naming** - "Aku sedang merasa [nama emosi]"
4. **Grounding** - 5-4-3-2-1 technique

> Penting: Jika emosi terasa tidak terkendali dan berlangsung lama, pertimbangkan untuk berbicara dengan orang dewasa yang kamu percaya atau profesional.
    `,
    readingTime: 12,
  },
  {
    id: 4,
    title: 'Membangun Rutinitas Sehat',
    content: `
## Koneksi Antara Fisik dan Mental

Kesehatan mental sangat dipengaruhi oleh kesehatan fisik. Berikut area yang perlu diperhatikan:

### Tidur

**Berapa jam yang dibutuhkan remaja?**
- 8-10 jam per malam

**Tips untuk tidur lebih baik:**
- Hindari screen 1 jam sebelum tidur
- Buat rutinitas tidur yang konsisten
- Pastikan kamar gelap dan sejuk
- Jangan minum kafein setelah jam 2 sore

### Nutrisi

Makanan mempengaruhi mood:
- **Omega-3**: Ikan, walnut, chia seeds (bagus untuk otak)
- **Serat**: Buah, sayur, whole grain (stabilkan gula darah)
- **Protein**: Telur, daging, tahu (produksi neurotransmitter)
- **Hindari**: Makanan manis berlebihan, fast food

### Aktivitas Fisik

Olahraga melepaskan endorphin (hormon bahagia):
- **Minimum**: 30 menit jalan kaki per hari
- **Ideal**: 60 menit aktivitas moderat
- **Tips**: Pilih aktivitas yang kamu nikmati (dancing, berenang, bermain basket)

### Hubungan Sosial

- Prioritaskan pertemanan yang sehat
- Hindari toxic relationships
- Komunikasi terbuka dengan keluarga
- Bergabung dengan komunitas yang positif

### Screen Time

- Batasi penggunaan media sosial
- Hindari doomscrolling
- Gunakan screen time untuk hal produktif
- Istirahat mata setiap 20 menit

> Ingat: Rutinitas tidak harus sempurna. Mulai dari satu hal kecil dan konsisten lebih baik dari sempurna tapi tidak konsisten.
    `,
    readingTime: 10,
  },
  {
    id: 5,
    title: 'Kapan Harus Minta Bantuan',
    content: `
## Tanda-Tanda Perlu Bantuan Profesional

Self-healing punya batasnya. Ada saatnya kamu perlu bantuan lebih lanjut.

### Tanda Kamu Perlu Bicara dengan Profesional:

**Emosional:**
- Merasa sedih atau kosong hampir setiap hari selama lebih dari 2 minggu
- Kehilangan minat pada hal-hal yang biasanya kamu nikmati
- Perubahan mood yang ekstrem
- Perasaan putus asa atau tidak berharga

**Fisik:**
- Perubahan nafsu makan yang signifikan
- Insomnia atau hipersomnia
- Kelelahan terus-menerus
- Sakit kepala atau sakit perut tanpa sebab medis

**Sosial:**
- Menarik diri dari teman dan keluarga
- Kesulitan berfungsi di sekolah
- Konflik yang meningkat
- Penggunaan zat (oba-obatan, rokok)

**Pikiran:**
- Pikiran untuk menyakiti diri sendiri
- Pikiran tentang kematian
- Kesulitan konsentrasi
- Pikiran yang berputar terus-menerus

### Cara Minta Bantuan:

1. **Orang dewasa terpercaya** - Guru, orang tua, kakak
2. **Hotline krisis** - Sambas, Jangan Bunuh Diri
3. **Layanan kesehatan** - Puskesmas, RS
4. **Konselor sekolah** - Jika tersedia
5. **Teman** - Beritahu seseorang yang kamu percaya

### Penting untuk Diketahui:

> Minta bantuan adalah tanda keberanian, bukan kelemahan. Sama seperti kamu pergi ke dokter saat sakit fisik, kamu juga perlu bantuan saat sakit mental.

### Hotline & Sumber Daya:

- **Sambas**: (0274) 514 7646
- **Jangan Bunuh Diri**: +62 812 81 144 144
- **Emergency**: 112 atau IGD terdekat

> Catatan: Platform ini bukan pengganti konseling profesional. Gunakan sebagai pelengkap, bukan pengganti.
    `,
    readingTime: 8,
  },
];

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: 1,
    question: 'Dalam 2 minggu terakhir, seberapa sering kamu merasa tidak bersemangat atau tidak tertarik pada sesuatu?',
    options: [
      { value: 0, label: 'Tidak sama sekali' },
      { value: 1, label: 'Beberapa hari' },
      { value: 2, label: 'Lebih dari separuh hari' },
      { value: 3, label: 'Hampir setiap hari' },
    ],
  },
  {
    id: 2,
    question: 'Dalam 2 minggu terakhir, seberapa sering kamu merasa sedih, depresi, atau putus asa?',
    options: [
      { value: 0, label: 'Tidak sama sekali' },
      { value: 1, label: 'Beberapa hari' },
      { value: 2, label: 'Lebih dari separuh hari' },
      { value: 3, label: 'Hampir setiap hari' },
    ],
  },
  {
    id: 3,
    question: 'Dalam 2 minggu terakhir, seberapa sulit kamu merasa untuk memulai atau menyelesaikan sesuatu?',
    options: [
      { value: 0, label: 'Tidak sulit' },
      { value: 1, label: 'Agak sulit' },
      { value: 2, label: 'Cukup sulit' },
      { value: 3, label: 'Sangat sulit' },
    ],
  },
  {
    id: 4,
    question: 'Dalam 2 minggu terakhir, seberapa sering kamu merasa lelah atau tidak memiliki energi?',
    options: [
      { value: 0, label: 'Tidak sama sekali' },
      { value: 1, label: 'Beberapa hari' },
      { value: 2, label: 'Lebih dari separuh hari' },
      { value: 3, label: 'Hampir setiap hari' },
    ],
  },
  {
    id: 5,
    question: 'Dalam 2 minggu terakhir, seberapa sering kamu merasa cemas atau khawatir berlebihan?',
    options: [
      { value: 0, label: 'Tidak sama sekali' },
      { value: 1, label: 'Beberapa hari' },
      { value: 2, label: 'Lebih dari separuh hari' },
      { value: 3, label: 'Hampir setiap hari' },
    ],
  },
  {
    id: 6,
    question: 'Dalam 2 minggu terakhir, seberapa sulit kamu merasa untuk berkonsentrasi pada tugas atau aktivitas?',
    options: [
      { value: 0, label: 'Tidak sulit' },
      { value: 1, label: 'Agak sulit' },
      { value: 2, label: 'Cukup sulit' },
      { value: 3, label: 'Sangat sulit' },
    ],
  },
  {
    id: 7,
    question: 'Dalam 2 minggu terakhir, seberapa sering kamu merasa tidak mampu mengatasi masalah sehari-hari?',
    options: [
      { value: 0, label: 'Tidak sama sekali' },
      { value: 1, label: 'Beberapa hari' },
      { value: 2, label: 'Lebih dari separuh hari' },
      { value: 3, label: 'Hampir setiap hari' },
    ],
  },
  {
    id: 8,
    question: 'Dalam 2 minggu terakhir, seberapa sering kamu merasa sendirian atau terisolasi?',
    options: [
      { value: 0, label: 'Tidak sama sekali' },
      { value: 1, label: 'Beberapa hari' },
      { value: 2, label: 'Lebih dari separuh hari' },
      { value: 3, label: 'Hampir setiap hari' },
    ],
  },
  {
    id: 9,
    question: 'Dalam 2 minggu terakhir, seberapa sering kamu merasa rendah diri atau tidak percaya diri?',
    options: [
      { value: 0, label: 'Tidak sama sekali' },
      { value: 1, label: 'Beberapa hari' },
      { value: 2, label: 'Lebih dari separuh hari' },
      { value: 3, label: 'Hampir setiap hari' },
    ],
  },
  {
    id: 10,
    question: 'Dalam 2 minggu terakhir, seberapa sulit kamu merasa untuk tidur atau tidur terlalu banyak?',
    options: [
      { value: 0, label: 'Tidak sulit' },
      { value: 1, label: 'Agak sulit' },
      { value: 2, label: 'Cukup sulit' },
      { value: 3, label: 'Sangat sulit' },
    ],
  },
];

export function getAssessmentResult(score: number): {
  category: string;
  interpretation: string;
  recommendations: string[];
} {
  if (score <= 4) {
    return {
      category: 'Minimal',
      interpretation: 'Kamu tampaknya dalam kondisi yang baik. Pertahankan kesehatan mentalmu dengan rutinitas positif.',
      recommendations: [
        'Pertahankan rutinitas harian yang sehat',
        'Tetap jaga hubungan sosial yang positif',
        'Lanjutkan aktivitas yang kamu nikmati',
      ],
    };
  } else if (score <= 9) {
    return {
      category: 'Ringan',
      interpretation: 'Kamu mungkin mengalami sedikit gejala. Cobalah teknik self-healing yang ada di ebook.',
      recommendations: [
        'Coba teknnik pernapasan 4-7-8',
        'Mulai jurnal harian',
        'Tingkatkan aktivitas fisik',
        'Bicara dengan orang terpercaya',
      ],
    };
  } else if (score <= 14) {
    return {
      category: 'Sedang',
      interpretation: 'Gejala yang kamu rasakan cukup signifikan. Pertimbangkan untuk bicara dengan konselor.',
      recommendations: [
        'Gunakan teknik grounding saat cemas',
        'Bicara dengan guru BK atau konselor',
        'Hubungi hotline jika perlu',
        'Pertimbangkan kunjungan ke psikolog',
      ],
    };
  } else if (score <= 19) {
    return {
      category: 'Cukup Berat',
      interpretation: 'Kondisimu perlu perhatian serius. Sangat disarankan untuk mencari bantuan profesional.',
      recommendations: [
        'Segera hubungi psikolog atau konselor',
        'Beritahu orang dewasa terpercaya',
        'Gunakan hotline krisis jika diperlukan',
        'Jangan biarkan dirimu sendirian',
      ],
    };
  } else {
    return {
      category: 'Berat',
      interpretation: 'Kondisimu memerlukan bantuan profesional segera. Jangan ragu untuk mencari bantuan.',
      recommendations: [
        'Hubungi hotline krisis SEKARANG',
        'Pergi ke IGD atau fasilitas kesehatan terdekat',
        'Beritahu orang terdekat tentang kondisimu',
        'Kamu tidak sendirian, bantuan tersedia',
      ],
    };
  }
}

export const MOOD_EMOJIS = [
  { score: 1, emoji: '😞', label: 'Sangat Sedih' },
  { score: 2, emoji: '😔', label: 'Sedih' },
  { score: 3, emoji: '😐', label: 'Biasa' },
  { score: 4, emoji: '🙂', label: 'Baik' },
  { score: 5, emoji: '😊', label: 'Sangat Baik' },
];

export const MOOD_TRIGGERS = [
  'Akademik',
  'Pertemanan',
  'Keluarga',
  'Kesehatan',
  'Hubungan',
  'Lainnya',
];
