/* =========================================================
   PRAMUDITYA ORGANIZER â€” Interactive UI & Content
   ========================================================= */

const WA_NUMBER = '6285794501512';

const PACKAGES_ALL_IN = [
  {
    id: 'sederhana',
    title: 'Paket Sederhana',
    tag: 'All-In 500 Pax',
    desc: 'Paket lengkap mencakup venue, katering, dekorasi, rias pengantin, dokumentasi, dan hiburan untuk 500 tamu undangan.',
    details: [
      'Tim: 6 Personel WO Profesional bertugas penuh di hari H',
      'Perencanaan: Konsultasi konsep, penyusunan budget & rundown acara',
      'Vendor: Venue, katering 500 pax, dekorasi pelaminan, MUA & busana',
      'Dokumentasi: 1 Fotografer + 1 Videografer liputan akad & resepsi',
      'Hiburan: MC profesional & organ tunggal / akustik'
    ]
  },
  {
    id: 'istimewa',
    title: 'Paket Istimewa',
    tag: 'All-In 500 Pax + Prewed',
    desc: 'Dilengkapi sesi prewedding, dekorasi pelaminan lebih megah, 2 fotografer, serta pendampingan penuh hingga acara selesai.',
    details: [
      'Tim: 8 Personel WO Profesional + 1 PIC Planner khusus',
      'Perencanaan: Unlimited konsultasi & technical meeting bersama vendor',
      'Vendor: Venue pilihan, katering 500 pax, dekorasi megah & photobooth',
      'Dokumentasi: Sesi prewedding + 2 Fotografer & 1 Videografer cinematic',
      'Bonus: Paket bulan madu pilihan atau extra stall katering'
    ]
  },
  {
    id: 'luar-biasa',
    title: 'Paket Luar Biasa',
    tag: 'All-In 500 Pax + Katering Premium',
    desc: 'Menawarkan menu katering premium, pilihan venue terkurasi, prewedding eksklusif, dan tim dokumentasi lengkap.',
    details: [
      'Tim: 10 Personel WO Profesional dengan koordinator VIP & keluarga',
      'Perencanaan: Pendampingan penuh sejak H-6 bulan hingga pasca acara',
      'Vendor: Venue hotel/ballroom, katering premium 500 pax & extra gubukan',
      'Dokumentasi: Prewedding indoor/outdoor + 2 Fotografer & 2 Videografer',
      'Hiburan: Live band lengkap + MC bilingual / adat'
    ]
  },
  {
    id: 'intimate-100',
    title: 'Paket Intimate 100',
    tag: 'Intimate 100 Pax',
    desc: 'Perayaan hangat dan personal bersama keluarga serta sahabat terdekat dengan dekorasi elegan dan eksekusi tim yang rapi.',
    details: [
      'Tim: 4 Personel WO Profesional fokus pada kenyamanan tamu intimate',
      'Perencanaan: Konsep acara hangat, seating arrangement & rundown personal',
      'Vendor: Venue intimate/garden, katering 100 pax, dekorasi rustic/elegan',
      'Rias & Busana: Sepasang pengantin + rias orang tua',
      'Dokumentasi: 1 Fotografer & 1 Videografer highlight'
    ]
  },
  {
    id: 'intimate-300',
    title: 'Paket Intimate 300',
    tag: 'Intimate 300 Pax + Musik Live',
    desc: 'Keseimbangan suasana intim dan meriah dengan hiburan musik live serta rias lengkap pengantin, orang tua, dan pendamping.',
    details: [
      'Tim: 6 Personel WO Profesional bertugas penuh',
      'Perencanaan: Penyusunan rundown, gladi resik, & technical meeting',
      'Vendor: Venue semi-outdoor/indoor, katering 300 pax, dekorasi tematik',
      'Rias & Busana: Pengantin, orang tua kedua pihak, & pager ayu/bagus',
      'Hiburan: Musik live akustik + MC profesional'
    ]
  }
];

const PACKAGES_PREWEDDING = [
  {
    id: 'lamaran',
    title: 'Paket Lamaran',
    tag: 'Jasa WO Hari Lamaran',
    desc: 'Pendampingan khusus acara lamaran agar prosesi perkenalan keluarga, seserahan, dan susunan acara berjalan hangat dan tertib.',
    details: [
      'Tim: 3 Personel WO Profesional di lokasi acara',
      'Perencanaan: Penyusunan susunan acara lamaran & koordinasi keluarga',
      'Perlengkapan: HT komunikasi tim, checklist seserahan & buku panduan',
      'Waktu: Pendampingan penuh selama rangkaian acara lamaran'
    ]
  },
  {
    id: 'siraman',
    title: 'Paket Siraman',
    tag: 'Prosesi Siraman & Ngaras',
    desc: 'Koordinasi prosesi adat siraman, sungkeman, hingga pengajian pra-nikah dengan penuh khidmat dan terstruktur.',
    details: [
      'Tim: 4 Personel WO Profesional berpengalaman prosesi adat',
      'Perencanaan: Checklist perlengkapan siraman, air tujuh sumber & ubarampe',
      'Koordinasi: Penyelarasan MC adat, perias, dan dokumentasi',
      'Waktu: Pendampingan sejak persiapan pagi hingga prosesi selesai'
    ]
  }
];

const PACKAGES_WO_ONLY = [
  {
    id: 'hari-h',
    title: 'Paket Hari H',
    tag: 'Eksekusi Hari H â€” 6 Personel',
    desc: 'Layanan khusus eksekusi di hari pernikahan oleh 6 personel profesional untuk memastikan rundown dan seluruh vendor berjalan sinkron.',
    details: [
      'Tim: 6 Personel WO Profesional (Leader, Stage, VIP, Konsumsi, Runner)',
      'Perencanaan: 1x Technical Meeting bersama seluruh vendor & keluarga',
      'Perlengkapan: HT komunikasi, wedding kit darurat & rundown cetak',
      'Waktu: Standby sejak persiapan subuh hingga resepsi selesai'
    ]
  },
  {
    id: 'planner',
    title: 'Paket Planner',
    tag: 'Pendampingan Lamaran - Hari H',
    desc: 'Pendampingan menyeluruh sejak masa persiapan dengan 1 PIC khusus dan konsultasi tanpa batas hingga hari pernikahan usai.',
    details: [
      'Tim: 1 PIC Planner sejak awal + 6â€“8 Personel WO di Hari H',
      'Perencanaan: Konsultasi tanpa batas, kurasi vendor & kontrol budget',
      'Koordinasi: Pendampingan food tasting, fitting busana & technical meeting',
      'Waktu: Pendampingan penuh dari persiapan awal hingga hari H'
    ]
  }
];

const PORTFOLIO_ITEMS = [
  { title: 'Pernikahan Adit & Nadia', category: 'All-In Wedding â€¢ 500 Pax', image: 'assets/snapgram.io_z0v19vhgu98c.jpg' },
  { title: 'Pernikahan Raka & Sinta', category: 'Intimate Garden â€¢ 150 Pax' },
  { title: 'Pernikahan Bagas & Putri', category: 'Adat & Resepsi â€¢ 400 Pax' },
  { title: 'Syukuran Nikah Dimas & Alya', category: 'Intimate Reception â€¢ 100 Pax' },
  { title: 'Lamaran Farhan & Maya', category: 'Engagement Organizer' },
  { title: 'Siraman & Akad Reza & Tari', category: 'Pra-Nikah & Hari H' }
];

const TESTIMONIALS = [
  {
    quote: 'Tim Pramuditya Organizer sangat sigap dan ramah. Dari persiapan sampai hari H semuanya tertata rapi, keluarga kami benar-benar bisa menikmati acara tanpa panik.',
    name: 'Nadia & Adit',
    meta: 'Paket Istimewa â€” Resepsi 500 Pax'
  },
  {
    quote: 'Sangat terbantu dengan rincian anggaran yang transparan dan rekomendasi vendor yang sesuai selera kami. Eksekusi rundown tepat waktu banget!',
    name: 'Sinta & Raka',
    meta: 'Paket Intimate 100 â€” Garden Party'
  },
  {
    quote: 'Crew-nya cekatan luar biasa, mulai dari ngurus tamu VIP sampai detail kecil keluarga. Terima kasih sudah mewujudkan pernikahan impian kami.',
    name: 'Putri & Bagas',
    meta: 'Paket Planner â€” Adat & Modern'
  }
];

const FAQ_ITEMS = [
  {
    q: 'Apa saja layanan yang ditawarkan Pramuditya Organizer?',
    a: 'Kami menyediakan layanan Paket All-In Wedding (termasuk venue, katering, dekorasi, rias, dokumentasi, hiburan), layanan Pra-Nikah (Lamaran & Siraman), serta layanan WO Only (Hari H & Full Planner).'
  },
  {
    q: 'Berapa harga paket Wedding Organizer di Pramuditya Organizer?',
    a: 'Paket WO Only dimulai dari Rp6 Jutaan dan Paket All-In Wedding dimulai dari Rp50 Jutaan, menyesuaikan jumlah tamu, konsep acara, dan vendor pilihan Anda.'
  },
  {
    q: 'Apakah saya bisa berkonsultasi sebelum memilih paket?',
    a: 'Tentu saja. Kami menyediakan sesi konsultasi gratis via WhatsApp maupun tatap muka untuk membantu memetakan kebutuhan dan anggaran pernikahan Anda.'
  },
  {
    q: 'Apakah saya bisa menggunakan vendor sendiri?',
    a: 'Bisa. Anda bebas membawa vendor pribadi (katering, MUA, dekorasi, atau dokumentasi) dan tim kami akan mengoordinasikannya melalui paket WO Only atau penyesuaian paket.'
  },
  {
    q: 'Apa perbedaan Wedding Organizer Hari H dengan Full Planner?',
    a: 'WO Hari H berfokus pada koordinasi teknis menjelang dan saat hari acara berlangsung, sedangkan Full Planner mendampingi Anda sejak awal persiapan (kurasi vendor, kontrol budget, hingga hari H).'
  },
  {
    q: 'Apakah paket All In sudah termasuk dekorasi, dokumentasi, dan make up?',
    a: 'Ya, seluruh paket All-In sudah mencakup dekorasi pelaminan, rias & busana pengantin, dokumentasi foto/video, MC, serta hiburan sesuai rincian masing-masing paket.'
  },
  {
    q: 'Apakah Pramuditya Organizer dapat membantu prosesi adat tradisional?',
    a: 'Ya, tim kami berpengalaman menangani prosesi adat Sunda, Jawa, maupun kombinasi adat dengan resepsi modern lengkap beserta MC adatnya.'
  },
  {
    q: 'Kapan sebaiknya saya memesan layanan Wedding Organizer?',
    a: 'Idealnya 6 hingga 12 bulan sebelum hari pernikahan agar pilihan venue dan vendor masih sangat leluasa, namun kami juga siap membantu persiapan dengan timeline lebih singkat.'
  },
  {
    q: 'Apakah harga yang ditawarkan transparan?',
    a: 'Sangat transparan. Semua item fasilitas, jumlah personel, dan termin pembayaran tertulis jelas dalam penawaran resmi tanpa biaya tersembunyi.'
  },
  {
    q: 'Bagaimana sistem pembayaran dan DP-nya?',
    a: 'Pemesanan tanggal dilakukan dengan DP sebesar 35% dari total paket, dan sisa pembayaran dapat dicicil fleksibel sesuai termin yang disepakati.'
  },
  {
    q: 'Bagaimana cara memesan layanan Pramuditya Organizer?',
    a: 'Cukup klik tombol WhatsApp di halaman ini (+62 857-9450-1512) atau hubungi kami melalui Instagram @pramudityaorganizer untuk menjadwalkan konsultasi gratis.'
  },
  {
    q: 'Apakah tersedia layanan custom di luar paket yang tertera?',
    a: 'Ya, seluruh paket bersifat fleksibel dan dapat dikustomisasi sesuai kebutuhan acara, kapasitas tamu, maupun konsep venue pilihan Anda.'
  }
];

const BLOG_POSTS = [
  {
    date: '15 Januari 2027',
    title: 'Cara Menyusun Prioritas Persiapan Pernikahan Anti Kewalahan',
    excerpt: 'Langkah praktis menentukan pos anggaran utama agar persiapan pernikahan tetap tenang dan terarah bersama pasangan.',
    body: 'Menyusun prioritas persiapan pernikahan dimulai dari menyepakati konsep inti dan estimasi jumlah tamu bersama kedua keluarga. Setelah itu, kunci tanggal dan venue terlebih dahulu sebelum memilih vendor pendukung seperti dekorasi, katering, dan dokumentasi. Dengan bantuan Wedding Planner, seluruh timeline dapat dipantau per bulan tanpa rasa terburu-buru.'
  },
  {
    date: '08 Januari 2027',
    title: 'Pentingnya Technical Meeting Sebelum Hari Pernikahan',
    excerpt: 'Mengapa pertemuan teknis H-14 bersama seluruh vendor menjadi kunci kelancaran acara dari akad hingga resepsi.',
    body: 'Technical meeting adalah momen menyatukan visi seluruh vendor di bawah satu rundown yang sama. Mulai dari jam loading dekorasi, penempatan sound system, tata letak meja VIP, hingga alur kirab pengantin dibahas detail agar di hari H tidak terjadi miskomunikasi.'
  },
  {
    date: '02 Januari 2027',
    title: 'Tips Mengatur Budget Pernikahan 2027 Secara Realistis',
    excerpt: 'Panduan membagi porsi biaya katering, dekorasi, dan dana cadangan agar keuangan pasca-nikah tetap sehat.',
    body: 'Katering umumnya mengambil porsi terbesar sekitar 40â€“50% dari total anggaran pernikahan. Sisihkan minimal 10% sebagai dana darurat untuk kebutuhan tak terduga, dan manfaatkan skema pembayaran bertahap agar arus kas tetap nyaman.'
  },
  {
    date: '20 Desember 2026',
    title: 'Memilih Konsep Intimate Wedding vs Resepsi 500 Tamu',
    excerpt: 'Kenali kelebihan masing-masing konsep pernikahan agar sesuai dengan karakter pasangan dan kenyamanan keluarga.',
    body: 'Intimate wedding memberi ruang interaksi lebih hangat dengan tamu terdekat dan fleksibilitas dekorasi tematik. Sementara resepsi 500 tamu cocok untuk keluarga besar yang ingin mengundang relasi luas dengan alur tamu yang terstruktur.'
  },
  {
    date: '11 Desember 2026',
    title: 'Timeline Persiapan Pernikahan 12 Bulan Agar Terukur',
    excerpt: 'Checklist bulanan mulai dari penentuan tanggal, fitting busana, hingga gladi resik bersama tim WO.',
    body: 'Pada bulan ke-12 hingga ke-9, fokus pada penentuan tanggal, venue, dan WO. Bulan ke-8 hingga ke-5 untuk kurasi vendor utama dan prewedding. Bulan ke-4 hingga ke-1 diisi dengan food tasting, fitting busana, undangan, dan technical meeting final.'
  },
  {
    date: '03 Desember 2026',
    title: 'Peran Tim Lapangan WO yang Solid di Hari Bahagia',
    excerpt: 'Bagaimana koordinator lapangan menjaga ketepatan waktu prosesi sekaligus memastikan pengantin tetap rileks.',
    body: 'Di balik layar acara yang tampak effortless, ada tim lapangan yang mengatur pergerakan vendor, menjaga kenyamanan keluarga inti, dan mengantisipasi perubahan situasi secara cepat dan tenang.'
  }
];

/* =========================================================
   HELPERS & RENDERERS
   ========================================================= */
function createEmptyPhotoSlot(label) {
  return `
    <div class="po-empty-inner">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
      </svg>
    </div>
  `;
}

function renderPackageCard(pkg, isCarouselSlide = false) {
  const slideClass = isCarouselSlide ? 'po-carousel-slide-3' : '';
  return `
    <article class="po-package-card ${slideClass}">
      <div class="po-pkg-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </div>
      <h3>${pkg.title}</h3>
      <span class="po-pkg-tag">${pkg.tag}</span>
      <p class="po-pkg-desc">${pkg.desc}</p>
      <button type="button" class="po-btn po-btn-outline-gold" data-pkg-id="${pkg.id}">
        Lihat Detail
      </button>
    </article>
  `;
}

function renderAllSections() {
  const packagesTrack = document.getElementById('packagesTrack');
  const preweddingGrid = document.getElementById('preweddingGrid');
  const woOnlyGrid = document.getElementById('woOnlyGrid');
  const portfolioTrack = document.getElementById('portfolioTrack');
  const testimonialsTrack = document.getElementById('testimonialsTrack');
  const faqList = document.getElementById('faqList');
  const blogTrack = document.getElementById('blogTrack');

  if (packagesTrack) {
    packagesTrack.innerHTML = PACKAGES_ALL_IN.map((p) => renderPackageCard(p, true)).join('');
  }
  if (preweddingGrid) {
    preweddingGrid.innerHTML = PACKAGES_PREWEDDING.map((p) => renderPackageCard(p, false)).join('');
  }
  if (woOnlyGrid) {
    woOnlyGrid.innerHTML = PACKAGES_WO_ONLY.map((p) => renderPackageCard(p, false)).join('');
  }

  if (portfolioTrack) {
    portfolioTrack.innerHTML = PORTFOLIO_ITEMS.map((item, idx) => `
      <article class="po-portfolio-card po-carousel-slide-3">
        ${item.image
          ? `<div class="po-portfolio-thumb"><img src="${item.image}" alt="${item.title}" style="width:100%;height:100%;object-fit:cover;" /></div>`
          : `<div class="po-portfolio-thumb po-photo-empty" data-photo-slot="portfolio-${idx + 1}" aria-label="Slot foto portofolio ${idx + 1} (kosong)">
              ${createEmptyPhotoSlot(item.title)}
            </div>`
        }
        <div class="po-portfolio-body">
          <h4>${item.title}</h4>
          <span>${item.category}</span>
        </div>
      </article>
    `).join('');
  }

  if (testimonialsTrack) {
    testimonialsTrack.innerHTML = TESTIMONIALS.map((t) => `
      <article class="po-testimonial-card po-carousel-slide-3">
        <div class="po-testi-top">
          <div class="po-stars" aria-label="5 dari 5 bintang">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <span class="po-quote-glyph" aria-hidden="true">&rdquo;</span>
        </div>
        <p class="po-testi-quote">&ldquo;${t.quote}&rdquo;</p>
        <div class="po-testi-footer">
          <div class="po-testi-avatar" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div>
            <p class="po-testi-name">${t.name}</p>
            <p class="po-testi-meta">${t.meta}</p>
          </div>
        </div>
      </article>
    `).join('');
  }

  if (faqList) {
    faqList.innerHTML = FAQ_ITEMS.map((item, i) => `
      <article class="po-faq-item ${i === 0 ? 'is-open' : ''} ${i >= 5 ? 'is-hidden' : ''}">
        <button type="button" class="po-faq-trigger" aria-expanded="${i === 0 ? 'true' : 'false'}">
          <span>${item.q}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="po-faq-answer">${item.a}</div>
      </article>
    `).join('');
  }

  if (blogTrack) {
    blogTrack.innerHTML = BLOG_POSTS.map((post, idx) => `
      <article class="po-blog-card po-carousel-slide-3">
        <div class="po-blog-thumb po-photo-empty" data-photo-slot="blog-${idx + 1}" aria-label="Slot foto artikel ${idx + 1} (kosong)">
          ${createEmptyPhotoSlot(post.title)}
        </div>
        <div class="po-blog-body">
          <span class="po-blog-date">${post.date}</span>
          <h3>${post.title}</h3>
          <p class="po-blog-excerpt">${post.excerpt}</p>
          <button type="button" class="po-blog-readmore" data-blog-idx="${idx}">Baca Selengkapnya &rarr;</button>
        </div>
      </article>
    `).join('');
  }
}

/* =========================================================
   RESPONSIVE CAROUSEL CONTROLLER
   ========================================================= */
class PoCarousel {
  constructor(name, trackId, dotsId, autoPlayMs = 6000) {
    this.name = name;
    this.track = document.getElementById(trackId);
    this.dotsContainer = document.getElementById(dotsId);
    this.index = 0;
    this.autoPlayMs = autoPlayMs;
    this.timer = null;
    if (!this.track || !this.dotsContainer) return;
    this.slides = Array.from(this.track.children);
    this.bindControls();
    this.update();
    this.startAuto();
    window.addEventListener('resize', () => this.update());
  }

  getVisibleCount() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  getMaxIndex() {
    return Math.max(0, this.slides.length - this.getVisibleCount());
  }

  goTo(idx) {
    const max = this.getMaxIndex();
    if (idx < 0) this.index = max;
    else if (idx > max) this.index = 0;
    else this.index = idx;
    this.update();
  }

  update() {
    const max = this.getMaxIndex();
    if (this.index > max) this.index = max;

    const firstSlide = this.slides[0];
    if (firstSlide) {
      const style = window.getComputedStyle(this.track);
      const gap = parseFloat(style.gap) || 24;
      const slideWidth = firstSlide.getBoundingClientRect().width;
      const offset = this.index * (slideWidth + gap);
      this.track.style.transform = `translateX(-${offset}px)`;
    }

    const totalPages = max + 1;
    this.dotsContainer.innerHTML = '';
    for (let i = 0; i < totalPages; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `po-dot ${i === this.index ? 'is-active' : ''}`;
      dot.setAttribute('aria-label', `Halaman ${i + 1}`);
      dot.addEventListener('click', () => {
        this.goTo(i);
        this.resetAuto();
      });
      this.dotsContainer.appendChild(dot);
    }
  }

  bindControls() {
    const prevBtn = document.querySelector(`[data-prev="${this.name}"]`);
    const nextBtn = document.querySelector(`[data-next="${this.name}"]`);
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        this.goTo(this.index - 1);
        this.resetAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        this.goTo(this.index + 1);
        this.resetAuto();
      });
    }
  }

  startAuto() {
    if (this.autoPlayMs <= 0 || this.getMaxIndex() === 0) return;
    this.timer = window.setInterval(() => this.goTo(this.index + 1), this.autoPlayMs);
  }

  resetAuto() {
    if (this.timer) clearInterval(this.timer);
    this.startAuto();
  }
}

/* =========================================================
   MODALS, FAQ, HEADER SCROLL, LIGHTBOX, MOBILE MENU
   ========================================================= */
function initInteractions() {
  // Sticky header
  const header = document.getElementById('poHeader');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 50);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Hero slideshow
  const heroSlides = document.querySelectorAll('.po-hero-slide');
  if (heroSlides.length > 1) {
    let heroIdx = 0;
    window.setInterval(() => {
      heroSlides[heroIdx].classList.remove('is-active');
      heroIdx = (heroIdx + 1) % heroSlides.length;
      heroSlides[heroIdx].classList.add('is-active');
    }, 6500);
  }

  // Package & Blog Modal
  const detailModal = document.getElementById('detailModal');
  const modalContent = document.getElementById('modalContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const allPackages = [...PACKAGES_ALL_IN, ...PACKAGES_PREWEDDING, ...PACKAGES_WO_ONLY];

  const openModal = (html) => {
    modalContent.innerHTML = html;
    detailModal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    detailModal.hidden = true;
    document.body.style.overflow = '';
  };

  document.addEventListener('click', (e) => {
    const pkgBtn = e.target.closest('[data-pkg-id]');
    if (pkgBtn) {
      const pkg = allPackages.find((p) => p.id === pkgBtn.dataset.pkgId);
      if (pkg) {
        const waText = encodeURIComponent(`Halo Pramuditya Organizer, saya tertarik konsultasi mengenai ${pkg.title} (${pkg.tag}).`);
        openModal(`
          <span class="po-pkg-tag">${pkg.tag}</span>
          <h3 class="po-modal-title" id="modalTitle">${pkg.title}</h3>
          <p>${pkg.desc}</p>
          <ul class="po-modal-list">
            ${pkg.details.map((d) => `<li>${d}</li>`).join('')}
          </ul>
          <a href="https://wa.me/${WA_NUMBER}?text=${waText}" target="_blank" rel="noopener noreferrer" class="po-btn po-btn-gold" style="width:100%;">
            Konsultasi ${pkg.title} via WhatsApp
          </a>
        `);
      }
      return;
    }

    const blogBtn = e.target.closest('[data-blog-idx]');
    if (blogBtn) {
      const post = BLOG_POSTS[Number(blogBtn.dataset.blogIdx)];
      if (post) {
        openModal(`
          <p class="po-eyebrow">${post.date}</p>
          <h3 class="po-modal-title" id="modalTitle">${post.title}</h3>
          <p style="margin-top:16px;">${post.body}</p>
          <div style="margin-top:24px;">
            <a href="https://wa.me/${WA_NUMBER}?text=${encodeURIComponent('Halo Pramuditya Organizer, saya ingin konsultasi persiapan pernikahan.')}" target="_blank" rel="noopener noreferrer" class="po-btn po-btn-gold" style="width:100%;">
              Konsultasi Gratis via WhatsApp
            </a>
          </div>
        `);
      }
    }
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (detailModal) {
    detailModal.addEventListener('click', (e) => {
      if (e.target === detailModal) closeModal();
    });
  }

  // Lightbox
  const lightbox = document.getElementById('photoLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-lightbox]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lightboxImg.src = btn.dataset.lightbox;
      lightboxImg.alt = btn.dataset.caption || 'Dokumentasi Pramuditya Organizer';
      lightboxCaption.textContent = btn.dataset.caption || '';
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // FAQ Accordion + Show More
  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.addEventListener('click', (e) => {
      const trigger = e.target.closest('.po-faq-trigger');
      if (!trigger) return;
      const item = trigger.closest('.po-faq-item');
      const isOpen = item.classList.toggle('is-open');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  const faqToggleMore = document.getElementById('faqToggleMore');
  if (faqToggleMore && faqList) {
    let expanded = false;
    faqToggleMore.addEventListener('click', () => {
      expanded = !expanded;
      faqList.querySelectorAll('.po-faq-item').forEach((el, idx) => {
        if (idx >= 5) el.classList.toggle('is-hidden', !expanded);
      });
      faqToggleMore.querySelector('span').textContent = expanded
        ? 'Tampilkan Lebih Sedikit'
        : 'Lihat Lebih Banyak Pertanyaan';
    });
  }

  // Mobile "Lainnya" drawer
  const mobileMoreBtn = document.getElementById('mobileMoreBtn');
  const mobileMoreMenu = document.getElementById('mobileMoreMenu');
  if (mobileMoreBtn && mobileMoreMenu) {
    mobileMoreBtn.addEventListener('click', () => {
      const isHidden = mobileMoreMenu.hidden;
      mobileMoreMenu.hidden = !isHidden;
      mobileMoreBtn.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
    });
    mobileMoreMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMoreMenu.hidden = true;
        mobileMoreBtn.setAttribute('aria-expanded', 'false');
      });
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768 && !mobileMoreMenu.hidden) {
        mobileMoreMenu.hidden = true;
        mobileMoreBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Escape key closes modals
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (detailModal && !detailModal.hidden) closeModal();
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (mobileMoreMenu && !mobileMoreMenu.hidden) {
        mobileMoreMenu.hidden = true;
        mobileMoreBtn?.setAttribute('aria-expanded', 'false');
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderAllSections();
  initInteractions();
  new PoCarousel('packages', 'packagesTrack', 'packagesDots', 6500);
  new PoCarousel('portfolio', 'portfolioTrack', 'portfolioDots', 7000);
  new PoCarousel('testimonials', 'testimonialsTrack', 'testimonialsDots', 7500);
  new PoCarousel('blog', 'blogTrack', 'blogDots', 8000);
});

