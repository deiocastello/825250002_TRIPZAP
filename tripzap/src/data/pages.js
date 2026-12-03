export const brands = ['All', 'Aperahama', 'Pershing', 'Parahita'];

export const SPECS = '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom';

export const yachts = [
  { id: 1, name: 'Manhattan Sky Tour', brand: 'Aperahama', loc: 'CENTRAL CROATIA', img: 'blogs-thumb3.png', price: 7500 },
  { id: 2, name: 'Rock, Mexico', brand: 'Aperahama', loc: 'CENTRAL CROATIA', img: 'blogs-thumb4.png', price: 7500 },
  { id: 3, name: 'Seine River Evenigno', brand: 'Pershing', loc: 'CENTRAL CROATIA', img: 'dest3.jpg', price: 7500 },
  { id: 4, name: 'Manhattan Sky Tourr', brand: 'Pershing', loc: 'CENTRAL CROATIA', img: 'season2.jpg', price: 7500 },
  { id: 5, name: 'Tour in New Yorko', brand: 'Parahita', loc: 'CENTRAL CROATIA', img: 'ex5.jpg', price: 7500 },
  { id: 6, name: 'Rome, Italy', brand: 'Parahita', loc: 'CENTRAL CROATIA', img: 'season4.jpg', price: 7500 },
];

export const listing = [
  { name: 'Boats De La Presquile', loc: 'CENTRAL CROATIA', img: 'dest1.jpg', price: 7500 },
  { name: 'Aquavita Boats', loc: 'New York USA', img: 'dest2.jpg', price: 8500 },
  { name: 'Axioma Boats', loc: 'CENTRAL CROATIA', img: 'dest3.jpg', price: 7200 },
  { name: 'Alphas Yacht', loc: 'New York USA', img: 'dest4.jpg', price: 7600 },
  { name: 'Turners Yacht', loc: 'CENTRAL CROATIA', img: 'dest5.jpg', price: 6400 },
  { name: 'Bali Seagull', loc: 'New York USA', img: 'dest6.jpg', price: 7100 },
];

export const destinations = [
  {
    slug: 'switzerland', name: 'Switzerland', img: 'desti1-1.png', duration: '5 Days / 4 Nights', price: 1450, guests: 'Up to 10', season: 'May - Sep',
    short: 'Berlayar di danau-danau alpine yang jernih dengan latar pegunungan bersalju.',
    about: [
      'Lake Geneva dan Lake Lucerne menawarkan pengalaman berlayar yang tenang di antara kota-kota tepi danau, kebun anggur, dan pegunungan Alpen.',
      'Kapten kami akan membawa Anda singgah di dermaga-dermaga kecil untuk menikmati cokelat, keju, dan makan malam di atas dek saat matahari terbenam.',
    ],
    included: ['Kapten & kru profesional', 'Sarapan & makan malam', 'Peralatan snorkeling & paddle board', 'Asuransi perjalanan', 'Antar-jemput bandara', 'Pemandu wisata lokal'],
  },
  {
    slug: 'united-kingdom', name: 'United Kingdom', img: 'desti4-1.png', duration: '4 Days / 3 Nights', price: 1250, guests: 'Up to 8', season: 'Jun - Sep',
    short: 'Menyusuri pesisir Cornwall dan Kepulauan Solent dengan pelabuhan-pelabuhan bersejarah.',
    about: [
      'Pantai Selatan Inggris dikenal dengan tebing kapur, desa nelayan, dan pelabuhan yang penuh cerita.',
      'Rute kami melewati Isle of Wight dan Falmouth, lengkap dengan kunjungan ke pub tepi dermaga dan kastil tua.',
    ],
    included: ['Kapten & kru profesional', 'Sarapan setiap hari', 'Biaya pelabuhan & bahan bakar', 'Asuransi perjalanan', 'Perlengkapan memancing', 'Peta rute & panduan wisata'],
  },
  {
    slug: 'bangladesh', name: 'Bangladesh', img: 'desti6-2.png', duration: '3 Days / 2 Nights', price: 780, guests: 'Up to 12', season: 'Nov - Mar',
    short: 'Pelayaran santai menembus delta sungai dan hutan bakau Sundarbans.',
    about: [
      'Sungai-sungai yang berkelok dan hutan bakau menjadi rumah bagi satwa liar yang langka.',
      'Nikmati perjalanan pelan, makan malam masakan lokal, dan pagi hari berkabut di atas air.',
    ],
    included: ['Kapten & kru profesional', 'Makan 3 kali sehari', 'Safari perahu kecil', 'Pemandu alam', 'Asuransi perjalanan', 'Air minum & kopi tanpa batas'],
  },
  {
    slug: 'thailand', name: 'Thailand', img: 'desti2.png', duration: '6 Days / 5 Nights', price: 1680, guests: 'Up to 10', season: 'Nov - Apr',
    short: 'Hopping antar pulau di Laut Andaman dengan teluk tersembunyi dan air sebening kaca.',
    about: [
      'Phuket, Phi Phi, dan Krabi menyatu dalam satu rute yang penuh pantai pasir putih dan tebing karst.',
      'Setiap hari ada waktu bebas untuk snorkeling, kayak, atau sekadar bersantai di dek depan.',
    ],
    included: ['Kapten & kru profesional', 'Sarapan & makan siang', 'Snorkeling & kayak', 'Biaya taman nasional', 'Asuransi perjalanan', 'Pijat tradisional di dek'],
  },
  {
    slug: 'singapore', name: 'Singapore', img: 'desti3.png', duration: '2 Days / 1 Night', price: 960, guests: 'Up to 14', season: 'All year',
    short: 'Akhir pekan mewah di antara gedung pencakar langit dan pulau-pulau selatan.',
    about: [
      'Berlayar dari marina di Sentosa menuju pulau-pulau kecil dengan panorama kota yang berkilau di malam hari.',
      'Cocok untuk perayaan, rapat santai, atau liburan singkat bersama keluarga.',
    ],
    included: ['Kapten & kru profesional', 'Makan malam 3 hidangan', 'Minuman selamat datang', 'Sistem audio & dekorasi', 'Asuransi perjalanan', 'Parkir marina'],
  },
  {
    slug: 'dubai-desert', name: 'Dubai Desert', img: 'desti5.png', duration: '3 Days / 2 Nights', price: 2100, guests: 'Up to 12', season: 'Oct - Apr',
    short: 'Perpaduan pelayaran mewah di Teluk dan petualangan safari gurun.',
    about: [
      'Mulai dari Dubai Marina, menyusuri garis pantai Palm Jumeirah, lalu lanjut ke safari gurun saat senja.',
      'Paket ini memadukan kemewahan di atas air dan budaya Arab yang hangat di daratan.',
    ],
    included: ['Kapten & kru profesional', 'Sarapan & makan malam', 'Safari gurun 4x4', 'Pertunjukan budaya', 'Asuransi perjalanan', 'Layanan butler pribadi'],
  },
  {
    slug: 'middle-east', name: 'Middle East', img: 'desti7.png', duration: '7 Days / 6 Nights', price: 2890, guests: 'Up to 16', season: 'Oct - Apr',
    short: 'Ekspedisi panjang dari Teluk Persia sampai pesisir Oman dengan banyak pelabuhan kuno.',
    about: [
      'Rute terpanjang kami melewati fjord Musandam, pasar tradisional, dan pantai terpencil yang hanya bisa dicapai dari laut.',
      'Tersedia kru tambahan dan koki khusus untuk perjalanan jarak jauh ini.',
    ],
    included: ['Kapten & kru profesional', 'Semua makanan & minuman', 'Koki pribadi', 'Biaya pelabuhan & bahan bakar', 'Asuransi perjalanan', 'Visa assistance'],
  },
];

export const posts = [
  {
    slug: 'bahamas-charter-tax', title: 'Bahamas announce new yacht charter tax...', category: 'Charter',
    date: '18 Oct 2025', author: 'tripzap', img: 'blog1.jpg',
    excerpt: 'Aturan pajak baru untuk penyewaan yacht mulai berlaku. Ini yang perlu Anda ketahui sebagai penyewa.',
    body: [
      'Beberapa wilayah memperkenalkan pajak tambahan untuk penyewaan yacht komersial yang dihitung berdasarkan durasi sewa.',
      'Tim kami sudah memperbarui harga paket agar semua pajak tampil jelas sejak awal, tanpa biaya tersembunyi.',
      'Jika Anda punya pertanyaan khusus, hubungi manajer charter kami sebelum memesan.',
    ],
  },
  {
    slug: 'superyacht-charter-fleet', title: 'Superyacht set to join the charter fleet...', category: 'Yachting',
    date: '05 Oct 2025', author: 'tripzap', img: 'blog2.jpg',
    excerpt: 'Dari perahu keluarga sampai superyacht, kenali jenis kapal yang cocok untuk acara Anda.',
    body: [
      'Armada kami bertambah satu superyacht baru dengan dek luas, kabin lega, dan kru yang siap melayani tamu sepanjang perjalanan.',
      'Pilih berdasarkan jumlah tamu, lama perjalanan, dan suasana yang Anda inginkan.',
      'Tim kami siap membantu mencocokkan kapal dengan kebutuhan dan anggaran Anda.',
    ],
  },
  {
    slug: 'explorer-yacht-itinerary', title: 'Explorer yacht unveils exciting itinerary...', category: 'News',
    date: '03 Nov 2025', author: 'tripzap', img: 'blog3.jpg',
    excerpt: 'Rute baru musim panas menghubungkan enam pelabuhan dengan pilihan aktivitas yang lebih beragam.',
    body: [
      'Armada ekspedisi kami mengumumkan jadwal baru yang mencakup teluk-teluk tersembunyi dan pulau yang jarang dikunjungi.',
      'Setiap pemberhentian dirancang agar tamu punya waktu untuk berenang, menjelajah desa setempat, dan mencicipi makanan khas.',
      'Pemesanan sudah dibuka, dan kursi awal tersedia dengan harga khusus.',
    ],
  },
  {
    slug: 'view-of-the-shore', title: 'Enjoy the view of the shore from a yacht...', category: 'Travel',
    date: '27 Oct 2025', author: 'tripzap', img: 'blog4.jpg',
    excerpt: 'Garis pantai terlihat sangat berbeda dari laut. Tiga rute pesisir paling indah versi kami.',
    body: [
      'Dari atas yacht, tebing, pantai, dan kota pelabuhan tampak seperti lukisan yang bergerak pelan.',
      'Kami merekomendasikan rute pesisir dengan jarak tempuh pendek supaya ada banyak waktu berhenti dan berfoto.',
      'Pilih hari dengan angin ringan agar kapal stabil dan pemandangan lebih nyaman dinikmati.',
    ],
  },
  {
    slug: 'top-gorgeous-yachts', title: 'Top Gorgeous Yachts In The History Of The Boat Sailing', category: 'Boat Trip',
    date: '12 Nov 2025', author: 'tripzap', img: 'blog5.jpg',
    excerpt: 'Perjalanan singkat melihat yacht paling memukau sepanjang sejarah pelayaran.',
    body: [
      'Sejak layar kain pertama dikembangkan, yacht selalu menjadi simbol kebebasan dan keindahan di atas air.',
      'Dari kapal layar klasik sampai superyacht modern, setiap generasi membawa desain, kenyamanan, dan teknologi baru.',
      'Di TripZap kami merawat armada yang menggabungkan kedua dunia itu, supaya tamu dapat merasakan sejarah sekaligus kenyamanan masa kini.',

        {
    slug: 'deserts-in-canada', title: "Deserts in Canada: Arizona's Arid, Artistic Desert Oasis", category: 'Travel',
    date: '20 Oct 2025', author: 'tripzap', img: 'blog6.jpg',
    excerpt: 'Menyusuri padang pasir yang indah dan penuh karya seni.',
    body: [
      'Padang pasir menyimpan keindahan yang jarang dilihat banyak orang.',
      'Dari formasi batu sampai langit senja, setiap sudut menawarkan pemandangan yang berbeda.',
      'TripZap menyiapkan rute perjalanan yang nyaman untuk menikmatinya.',
    ],
  },
    ],
  },
];
