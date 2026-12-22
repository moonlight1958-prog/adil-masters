/**
 * عادل ماسترز · ADIL MASTERS
 * Bilingual (AR default RTL / EN LTR) Interactive Logic
 * Easy-to-edit SITE_CONFIG at the top for replacing placeholder links & media.
 */

const SITE_CONFIG = {
  socials: {
    facebook: 'https://www.facebook.com/share/1HExfTvoAi/?mibextid=wwXIfr',
    instagram: '', // Add official Instagram URL when ready
    youtube: 'https://www.youtube.com/@AdilKadhimMasters',
    tiktok: 'https://www.tiktok.com/@adil_masters1?_r=1&_t=ZP-9CQjpC9jTFX',
  },
  // Add your real songs here anytime (title, meta, durationLabel, audioUrl, art)
  tracks: [],
  videos: [
    {
      id: 0,
      youtubeId: '', // Paste YouTube video ID (e.g. "dQw4w9WgXcQ") when ready
      youtubeUrl: 'https://www.youtube.com/@AdilKadhimMasters',
      thumb: 'assets/concert-stage.jpg',
      title: {
        ar: 'عادل ماسترز — عروض حية على المسرح',
        en: 'ADIL MASTERS — Live Stage Performances',
      },
      meta: {
        ar: 'قناة يوتيوب الرسمية · @AdilKadhimMasters',
        en: 'Official YouTube Channel · @AdilKadhimMasters',
      },
    },
    {
      id: 1,
      youtubeId: '',
      youtubeUrl: 'https://www.youtube.com/@AdilKadhimMasters',
      thumb: 'assets/about-studio.jpg',
      title: {
        ar: 'جلسة الاستوديو — أورك وكيتار',
        en: 'Studio Session — Keyboard & Guitar',
      },
      meta: {
        ar: 'قناة يوتيوب الرسمية · @AdilKadhimMasters',
        en: 'Official YouTube Channel · @AdilKadhimMasters',
      },
    },
    {
      id: 2,
      youtubeId: '',
      youtubeUrl: 'https://www.youtube.com/@AdilKadhimMasters',
      thumb: 'assets/album-2.jpg',
      title: {
        ar: 'مختارات من قناة يوتيوب الرسمية',
        en: 'Featured on Official YouTube',
      },
      meta: {
        ar: 'قناة يوتيوب الرسمية · @AdilKadhimMasters',
        en: 'Official YouTube Channel · @AdilKadhimMasters',
      },
    },
  ],
  // Add confirmed live concerts here anytime
  events: [],
};

const I18N = {
  ar: {
    'page.title': 'عادل ماسترز | ADIL MASTERS — الموقع الرسمي',
    'brand.primary': 'عادل ماسترز',
    'brand.secondary': 'ADIL MASTERS',
    'nav.home': 'الرئيسية',
    'nav.about': 'عن الفنان',
    'nav.music': 'الموسيقى',
    'nav.videos': 'الفيديو',
    'nav.events': 'الحفلات',
    'nav.contact': 'تواصل وحجز',
    'hero.eyebrow': 'الموقع الرسمي للفنان',
    'hero.title': 'عادل ماسترز',
    'hero.subtitleName': 'ADIL MASTERS',
    'hero.lead': 'فنان مغترب عازف اورك وكيتار ومغني اغاني عربية وإنكليزية. تجربة موسيقية تجمع بين أصالة اللحن العربي وأناقة الأداء العالمي المباشر.',
    'hero.ctaListen': 'استكشف الموسيقى',
    'hero.ctaBook': 'احجز لحفلتك',
    'hero.follow': 'تابع عادل',
    'hero.photoCaption': 'عادل ماسترز · 2026',
    'about.eyebrow': 'السيرة الذاتية',
    'about.title': 'عازف اورك وكيتار ومغني عربي وإنكليزي',
    'about.p1': 'عادل ماسترز فنان مغترب، عازف أورغ (اورك) وكيتار ومغني أغاني عربية وإنكليزية. يقدم عروضاً حية تمزج بين دفء الإحساس الشرقي والروح الموسيقية الغربية في قالب أنيق يناسب المسارح والمهرجانات والمناسبات الخاصة الفاخرة.',
    'about.pillar1Title': 'الأورغ',
    'about.pillar1Sub': 'عزف وتوزيع حي',
    'about.pillar2Title': 'الكيتار',
    'about.pillar2Sub': 'أداء شرقي وغربي',
    'about.pillar3Title': 'الغناء',
    'about.pillar3Sub': 'أغاني عربية وإنكليزية',
    'about.signature': 'عادل ماسترز',
    'about.role': 'عازف اورك وكيتار ومغني',
    'music.eyebrow': 'الموسيقى الرسمية',
    'music.title': 'الموسيقى والأغاني',
    'music.note': 'استمع إلى أحدث التسجيلات والأداء الحي عبر قناة يوتيوب الرسمية وحساب تيك توك.',
    'music.featuredTag': 'أورك · كيتار · غناء',
    'music.cardTitle': 'أغاني عربية وإنكليزية بأداء حي',
    'music.cardMeta': 'عادل ماسترز',
    'music.featuredDesc': 'استمتع بالأداء المباشر والعزف على الأورغ والكيتار عبر قناة يوتيوب الرسمية @AdilKadhimMasters ومتابعة أحدث المقاطع على تيك توك.',
    'music.listenYoutube': 'استمع على YouTube',
    'music.followTiktok': 'تابع على TikTok',
    'videos.eyebrow': 'يوتيوب الرسمي · @AdilKadhimMasters',
    'videos.title': 'الفيديو كليبات والعروض',
    'videos.viewAll': 'زيارة قناة @AdilKadhimMasters',
    'videos.v0.badge': 'عرض مباشر',
    'videos.v0.title': 'عادل ماسترز — عروض حية على المسرح',
    'videos.v0.meta': 'قناة يوتيوب الرسمية · @AdilKadhimMasters',
    'videos.v1.title': 'جلسة الاستوديو — أورك وكيتار',
    'videos.v1.meta': 'قناة يوتيوب الرسمية · @AdilKadhimMasters',
    'videos.v2.title': 'مختارات من قناة يوتيوب الرسمية',
    'videos.v2.meta': 'قناة يوتيوب الرسمية · @AdilKadhimMasters',
    'events.eyebrow': 'الجولة المباشرة',
    'events.title': 'الحفلات والفعاليات الحية',
    'events.filterAll': 'الكل',
    'events.filterUpcoming': 'القادمة',
    'events.filterPast': 'السابقة',
    'events.emptyTitle': 'سيتم الإعلان عن مواعيد الحفلات القادمة قريباً',
    'events.emptyDesc': 'تابع حسابات عادل ماسترز على فيسبوك وتيك توك ويوتيوب لمعرفة المواعيد القادمة، أو تواصل مباشرة لحجز حفلة أو مناسبة خاصة.',
    'events.emptyCta': 'تواصل لحجز حفلة',
    'contact.eyebrow': 'الإدارة والحجوزات',
    'contact.title': 'تواصل معنا لحجز الحفلات',
    'contact.desc': 'لحجز الحفلات المباشرة، السهرات العربية والإنكليزية، المهرجانات، والمناسبات الخاصة الفاخرة — يمكنكم التواصل مباشرة عبر البريد الإلكتروني أو الهاتف.',
    'contact.emailLabel': 'البريد الإلكتروني للحجوزات',
    'contact.phoneLabel': 'هاتف الحجوزات والتنسيق',
    'contact.locationLabel': 'التواجد والحجوزات',
    'contact.locationValue': 'الولايات المتحدة · متاح للحفلات الدولية',
    'form.name': 'الاسم الكامل',
    'form.namePh': 'أدخل اسمك الكريم',
    'form.email': 'البريد الإلكتروني',
    'form.emailPh': 'name@example.com',
    'form.type': 'نوع الطلب',
    'form.typeConcert': 'حفل مباشر / مهرجان',
    'form.typePrivate': 'مناسبة خاصة فاخرة',
    'form.typeCollab': 'تعاون فني أو موسيقي',
    'form.typePress': 'لقاء إعلامي أو صحافة',
    'form.date': 'التاريخ المقترح',
    'form.message': 'تفاصيل الحدث أو الرسالة',
    'form.messagePh': 'اذكر المدينة، المكان المتوقع، أو أي تفاصيل إضافية...',
    'form.submit': 'إرسال طلب الحجز عبر البريد',
    'form.previewNote': 'سيتم فتح تطبيق البريد لإرسال طلبك مباشرة إلى adil_masters2010@yahoo.com',
    'form.error': 'يرجى تعبئة الاسم، البريد الإلكتروني الصحيح، وتفاصيل الرسالة.',
    'form.success': 'تم تجهيز رسالة الحجز في تطبيق البريد لإرسالها إلى adil_masters2010@yahoo.com',
    'footer.copy': '© 2026 عادل ماسترز ADIL MASTERS. جميع الحقوق محفوظة.',
    'footer.draft': 'فنان مغترب · عازف اورك وكيتار ومغني اغاني عربية وإنكليزية',
    'player.preview': 'معاينة',
    'modal.youtubeReady': 'يوتيوب الرسمي · @AdilKadhimMasters',
    'modal.youtubeNote': 'شاهد أحدث العروض الحية والمقاطع الموسيقية مباشرة على قناة عادل ماسترز الرسمية في يوتيوب.',
    'modal.openYoutube': 'مشاهدة على YouTube',
    'modal.eventEyebrow': 'حجز أولوية · قائمة الضيوف',
    'modal.eventSubmit': 'تسجيل الاهتمام',
    'modal.eventSuccess': 'شكراً لاهتمامك! يمكنك أيضاً التواصل مباشرة عبر adil_masters2010@yahoo.com',
    'toast.platformSoon': 'يمكنك إضافة رابط {p} لاحقاً.',
  },
  en: {
    'page.title': 'ADIL MASTERS | عادل ماسترز — Official Artist Website',
    'brand.primary': 'ADIL MASTERS',
    'brand.secondary': 'عادل ماسترز',
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.music': 'Music',
    'nav.videos': 'Videos',
    'nav.events': 'Events',
    'nav.contact': 'Booking',
    'hero.eyebrow': 'Official website for the artist',
    'hero.title': 'ADIL MASTERS',
    'hero.subtitleName': 'عادل ماسترز',
    'hero.lead': 'Musician, keyboard and guitar player, and singer performing Arabic and English songs. A refined live experience blending Eastern melody with contemporary international sound.',
    'hero.ctaListen': 'Explore Music',
    'hero.ctaBook': 'Book Live Performance',
    'hero.follow': 'Follow Adil',
    'hero.photoCaption': 'ADIL MASTERS · 2026',
    'about.eyebrow': 'Biography',
    'about.title': 'Keyboard, Guitar & Bilingual Vocals',
    'about.p1': 'Adil Masters is an expatriate musician, keyboard and guitar player, and singer performing both Arabic and English repertoire. His live performances unite warm Eastern phrasing with modern Western musicianship for concerts, festivals, and luxury private events.',
    'about.pillar1Title': 'Keyboard',
    'about.pillar1Sub': 'Live arrangement & performance',
    'about.pillar2Title': 'Guitar',
    'about.pillar2Sub': 'Eastern & Western style',
    'about.pillar3Title': 'Vocals',
    'about.pillar3Sub': 'Arabic & English songs',
    'about.signature': 'Adil Masters',
    'about.role': 'Musician, Keyboard, Guitar & Singer',
    'music.eyebrow': 'Official Music',
    'music.title': 'Music & Songs',
    'music.note': 'Listen to the latest recordings and live performances on YouTube and TikTok.',
    'music.featuredTag': 'Keyboard · Guitar · Vocals',
    'music.cardTitle': 'Arabic & English Live Music',
    'music.cardMeta': 'ADIL MASTERS',
    'music.featuredDesc': 'Enjoy live keyboard, guitar, and vocal performances on the official YouTube channel @AdilKadhimMasters and latest clips on TikTok.',
    'music.listenYoutube': 'Listen on YouTube',
    'music.followTiktok': 'Follow on TikTok',
    'videos.eyebrow': 'Official YouTube · @AdilKadhimMasters',
    'videos.title': 'Music Videos & Live Films',
    'videos.viewAll': 'Visit @AdilKadhimMasters',
    'videos.v0.badge': 'Live Film',
    'videos.v0.title': 'ADIL MASTERS — Live Stage Performances',
    'videos.v0.meta': 'Official YouTube Channel · @AdilKadhimMasters',
    'videos.v1.title': 'Studio Session — Keyboard & Guitar',
    'videos.v1.meta': 'Official YouTube Channel · @AdilKadhimMasters',
    'videos.v2.title': 'Featured on Official YouTube',
    'videos.v2.meta': 'Official YouTube Channel · @AdilKadhimMasters',
    'events.eyebrow': 'Live Tour',
    'events.title': 'Live Concert Events',
    'events.filterAll': 'All',
    'events.filterUpcoming': 'Upcoming',
    'events.filterPast': 'Past',
    'events.emptyTitle': 'Upcoming concert dates will be announced soon',
    'events.emptyDesc': 'Follow Adil Masters on Facebook, TikTok, and YouTube for upcoming announcements, or reach out directly to book a live concert or private event.',
    'events.emptyCta': 'Inquire for Booking',
    'contact.eyebrow': 'Management & Booking',
    'contact.title': 'Inquiries & Live Bookings',
    'contact.desc': 'For live concerts, Arabic & English evenings, international festivals, and luxury private events — reach out directly via email or phone.',
    'contact.emailLabel': 'Booking Email',
    'contact.phoneLabel': 'Booking Phone',
    'contact.locationLabel': 'Availability',
    'contact.locationValue': 'United States · Available Worldwide',
    'form.name': 'Full Name',
    'form.namePh': 'Enter your full name',
    'form.email': 'Email Address',
    'form.emailPh': 'name@example.com',
    'form.type': 'Inquiry Type',
    'form.typeConcert': 'Live Concert / Festival',
    'form.typePrivate': 'Luxury Private Event',
    'form.typeCollab': 'Musical Collaboration',
    'form.typePress': 'Media & Press Interview',
    'form.date': 'Preferred Date',
    'form.message': 'Event Details or Message',
    'form.messagePh': 'Share city, expected venue, audience size, or details...',
    'form.submit': 'Send Booking Request by Email',
    'form.previewNote': 'Opens your email app to send directly to adil_masters2010@yahoo.com',
    'form.error': 'Please complete your name, a valid email address, and message details.',
    'form.success': 'Your booking email draft is ready to send to adil_masters2010@yahoo.com',
    'footer.copy': '© 2026 ADIL MASTERS عادل ماسترز. All rights reserved.',
    'footer.draft': 'Musician · Keyboard · Guitar · Arabic & English Singer',
    'player.preview': 'Preview',
    'modal.youtubeReady': 'Official YouTube · @AdilKadhimMasters',
    'modal.youtubeNote': 'Watch the latest live performances and music clips directly on Adil Masters official YouTube channel.',
    'modal.openYoutube': 'Watch on YouTube',
    'modal.eventEyebrow': 'Priority Access · Guestlist',
    'modal.eventSubmit': 'Register Interest',
    'modal.eventSuccess': 'Thank you for your interest! You can also reach out directly at adil_masters2010@yahoo.com',
    'toast.platformSoon': 'You can add your official {p} link anytime.',
  },
};

/* ---------- Application State ---------- */
let currentLang = 'ar';
let currentEventFilter = 'all';
let currentTrackIndex = 0;
let isPlaying = false;
let playbackTimer = null;
let elapsedSeconds = 0;
let audioCtx = null;
let padInterval = null;

/* ---------- Helpers ---------- */
function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || key;
}

function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mins = Math.floor(s / 60);
  const rem = s % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

let toastTimeout;
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ---------- Language Switcher (Arabic RTL Default / English LTR) ---------- */
function applyLanguage(lang) {
  currentLang = lang;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('page.title');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (I18N[lang][key]) el.setAttribute('placeholder', I18N[lang][key]);
  });

  document.getElementById('lang-ar')?.classList.toggle('active', lang === 'ar');
  document.getElementById('lang-en')?.classList.toggle('active', lang === 'en');

  // Update dynamic sections
  renderTracks();
  renderEvents(currentEventFilter);
  updatePlayerUI();
  updateFeaturedPlayLabel();
}

function updateFeaturedPlayLabel() {
  const btnSpan = document.querySelector('#featured-play-btn span');
  if (!btnSpan) return;
  btnSpan.textContent =
    isPlaying && currentTrackIndex === 0 ? t('music.pausePreview') : t('music.playPreview');
}

/* ---------- Render Discography Tracks ---------- */
function renderTracks() {
  const container = document.getElementById('tracks-list');
  if (!container) return;

  if (!SITE_CONFIG.tracks.length) {
    container.innerHTML = '';
    container.hidden = true;
    return;
  }

  container.hidden = false;
  container.innerHTML = SITE_CONFIG.tracks
    .map((track, idx) => {
      const active = isPlaying && currentTrackIndex === idx;
      return `
        <article class="track-card ${active ? 'playing' : ''}" data-play-track="${idx}" tabindex="0" role="button" aria-label="${track.title[currentLang]}">
          <div class="track-thumb-wrap">
            <img src="${track.art}" alt="${track.title[currentLang]}" class="track-thumb" />
            <div class="track-num-bar" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                ${
                  active
                    ? '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>'
                    : '<path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z"/>'
                }
              </svg>
            </div>
          </div>
          <div class="track-info">
            <h3 class="track-title">${track.title[currentLang]}</h3>
            <p class="track-meta">${track.meta[currentLang]}</p>
          </div>
          <div class="track-right">
            <div class="track-eq" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="track-duration">${track.durationLabel}</span>
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('[data-play-track]').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.getAttribute('data-play-track'));
      handleTrackTrigger(idx);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleTrackTrigger(Number(card.getAttribute('data-play-track')));
      }
    });
  });
}

/* ---------- Render Events Ledger ---------- */
function renderEvents(filter = 'all') {
  currentEventFilter = filter;
  const container = document.getElementById('events-ledger');
  const filters = document.getElementById('events-filters');
  if (!container) return;

  if (!SITE_CONFIG.events.length) {
    if (filters) filters.hidden = true;
    container.innerHTML = `
      <div class="events-empty">
        <p class="events-empty-title">${t('events.emptyTitle')}</p>
        <p class="events-empty-desc">${t('events.emptyDesc')}</p>
        <a href="#contact" class="btn btn-outline">${t('events.emptyCta')}</a>
      </div>
    `;
    return;
  }

  if (filters) filters.hidden = false;
  const filtered = SITE_CONFIG.events.filter(
    (ev) => filter === 'all' || ev.status === filter
  );

  container.innerHTML = filtered
    .map((ev) => {
      const isPast = ev.status === 'past';
      return `
        <div class="event-row">
          <div class="event-date">
            <span class="event-day">${ev.day}</span>
            <span class="event-month">${ev.month[currentLang]}</span>
          </div>
          <div>
            <h3 class="event-name">${ev.name[currentLang]}</h3>
            <p class="event-venue">${ev.venue[currentLang]}</p>
          </div>
          <div class="event-city-wrap">
            <span class="event-city">${ev.city[currentLang]}</span>
          </div>
          <div class="event-action">
            ${
              isPast
                ? `<span class="event-status-past">${ev.cta[currentLang]}</span>`
                : `<button type="button" class="btn btn-outline" data-event-id="${ev.id}">${ev.cta[currentLang]}</button>`
            }
          </div>
        </div>
      `;
    })
    .join('');

  container.querySelectorAll('[data-event-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ev = SITE_CONFIG.events.find((e) => e.id === btn.getAttribute('data-event-id'));
      if (ev) openEventModal(ev);
    });
  });
}

/* ---------- Subtle Luxury Ambient Audio Preview Engine ---------- */
function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

function playSoftChord(freqs) {
  if (!audioCtx) return;
  const now = audioCtx.currentTime;
  const master = audioCtx.createGain();
  master.gain.setValueAtTime(0.0001, now);
  master.gain.exponentialRampToValueAtTime(0.055, now + 0.8);
  master.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(920, now);

  filter.connect(master);
  master.connect(audioCtx.destination);

  freqs.slice(0, 3).forEach((f, i) => {
    const osc = audioCtx.createOscillator();
    osc.type = i === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(f, now);
    osc.detune.setValueAtTime((i - 1) * 4, now);
    osc.connect(filter);
    osc.start(now);
    osc.stop(now + 4);
  });
}

function startAmbientPlayback() {
  stopAmbientPlayback();
  const track = SITE_CONFIG.tracks[currentTrackIndex];
  if (!track) return;
  ensureAudioContext();
  const scale = track.scale;
  let step = 0;

  const triggerStep = () => {
    const chord = [scale[step % scale.length], scale[(step + 2) % scale.length], scale[(step + 4) % scale.length]];
    playSoftChord(chord);
    step++;
  };

  triggerStep();
  padInterval = setInterval(triggerStep, 3400);

  playbackTimer = setInterval(() => {
    elapsedSeconds += 0.25;
    if (elapsedSeconds >= track.previewSeconds) {
      elapsedSeconds = 0;
      currentTrackIndex = (currentTrackIndex + 1) % SITE_CONFIG.tracks.length;
      updatePlayerUI();
      renderTracks();
      updateFeaturedPlayLabel();
      startAmbientPlayback();
      return;
    }
    updateProgressUI();
  }, 250);
}

function stopAmbientPlayback() {
  clearInterval(padInterval);
  clearInterval(playbackTimer);
  padInterval = null;
  playbackTimer = null;
}

function handleTrackTrigger(index) {
  if (!SITE_CONFIG.tracks.length || !SITE_CONFIG.tracks[index]) return;
  const player = document.getElementById('audio-player');
  player?.classList.add('visible');
  player?.setAttribute('aria-hidden', 'false');
  document.body.classList.remove('has-player-hidden');

  if (currentTrackIndex === index && isPlaying) {
    isPlaying = false;
    stopAmbientPlayback();
  } else {
    if (currentTrackIndex !== index) elapsedSeconds = 0;
    currentTrackIndex = index;
    isPlaying = true;
    startAmbientPlayback();
  }

  updatePlayerUI();
  renderTracks();
  updateFeaturedPlayLabel();
}

function updatePlayerUI() {
  const track = SITE_CONFIG.tracks[currentTrackIndex];
  if (!track) return;
  const player = document.getElementById('audio-player');
  const art = document.getElementById('player-art');
  const title = document.getElementById('player-title');
  const duration = document.getElementById('player-duration');

  if (art) art.src = track.art;
  if (title) title.textContent = track.title[currentLang];
  if (duration) duration.textContent = formatTime(track.previewSeconds);
  player?.classList.toggle('is-playing', isPlaying);
  updateProgressUI();
}

function updateProgressUI() {
  const track = SITE_CONFIG.tracks[currentTrackIndex];
  if (!track) return;
  const cur = document.getElementById('player-current');
  const fill = document.getElementById('player-progress-fill');
  if (cur) cur.textContent = formatTime(elapsedSeconds);
  if (fill) fill.style.width = `${Math.min(100, (elapsedSeconds / track.previewSeconds) * 100)}%`;
}

/* ---------- Modals ---------- */
function openVideoModal(video) {
  const modal = document.getElementById('video-modal');
  const img = document.getElementById('video-modal-img');
  const title = document.getElementById('video-modal-title');
  const meta = document.getElementById('video-modal-meta');
  const ytBtn = document.getElementById('video-modal-yt-btn');

  if (img) img.src = video.thumb;
  if (title) title.textContent = video.title[currentLang];
  if (meta) meta.textContent = video.meta[currentLang];
  if (ytBtn) ytBtn.href = video.youtubeUrl || SITE_CONFIG.socials.youtube;

  modal?.classList.add('open');
  modal?.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function openEventModal(ev) {
  const modal = document.getElementById('event-modal');
  const title = document.getElementById('event-modal-title');
  const venue = document.getElementById('event-modal-venue');
  const feedback = document.getElementById('event-rsvp-feedback');

  if (title) title.textContent = ev.name[currentLang];
  if (venue) venue.textContent = `${ev.day} ${ev.month[currentLang]} · ${ev.venue[currentLang]} — ${ev.city[currentLang]}`;
  if (feedback) {
    feedback.textContent = '';
    feedback.className = 'form-note';
  }

  modal?.classList.add('open');
  modal?.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
}

function closeAllModals() {
  document.querySelectorAll('.modal-backdrop.open').forEach((m) => {
    m.classList.remove('open');
    m.setAttribute('aria-hidden', 'true');
  });
  document.body.classList.remove('modal-open');
}

/* ---------- Initialization ---------- */
document.addEventListener('DOMContentLoaded', () => {
  // Default to Arabic RTL
  applyLanguage('ar');

  // Language switcher
  document.getElementById('lang-ar')?.addEventListener('click', () => applyLanguage('ar'));
  document.getElementById('lang-en')?.addEventListener('click', () => applyLanguage('en'));

  // Sticky header scroll state
  const header = document.getElementById('site-header');
  const onScroll = () => {
    header?.classList.toggle('scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile drawer
  const menuToggle = document.getElementById('menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeDrawer = () => {
    menuToggle?.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    drawer?.classList.remove('open');
    drawer?.setAttribute('aria-hidden', 'true');
  };
  menuToggle?.addEventListener('click', () => {
    const opening = !drawer?.classList.contains('open');
    menuToggle.classList.toggle('open', opening);
    menuToggle.setAttribute('aria-expanded', String(opening));
    drawer?.classList.toggle('open', opening);
    drawer?.setAttribute('aria-hidden', String(!opening));
  });
  drawer?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeDrawer));

  // Hero listen button
  document.getElementById('hero-listen-btn')?.addEventListener('click', () => {
    document.getElementById('music')?.scrollIntoView({ behavior: 'smooth' });
    if (SITE_CONFIG.tracks.length) handleTrackTrigger(0);
  });

  // Featured release play buttons
  document.querySelectorAll('.featured-release [data-play-track]').forEach((btn) => {
    btn.addEventListener('click', () => handleTrackTrigger(Number(btn.getAttribute('data-play-track'))));
  });

  // Streaming platform chips placeholder toast
  document.querySelectorAll('.stream-chip[data-platform]').forEach((chip) => {
    chip.addEventListener('click', (e) => {
      e.preventDefault();
      const platform = chip.getAttribute('data-platform');
      showToast(t('toast.platformSoon').replace('{p}', platform));
    });
  });

  // Audio player controls
  document.getElementById('player-play-toggle')?.addEventListener('click', () => {
    handleTrackTrigger(currentTrackIndex);
  });
  document.getElementById('player-prev')?.addEventListener('click', () => {
    if (!SITE_CONFIG.tracks.length) return;
    elapsedSeconds = 0;
    currentTrackIndex = (currentTrackIndex - 1 + SITE_CONFIG.tracks.length) % SITE_CONFIG.tracks.length;
    if (isPlaying) startAmbientPlayback();
    updatePlayerUI();
    renderTracks();
    updateFeaturedPlayLabel();
  });
  document.getElementById('player-next')?.addEventListener('click', () => {
    if (!SITE_CONFIG.tracks.length) return;
    elapsedSeconds = 0;
    currentTrackIndex = (currentTrackIndex + 1) % SITE_CONFIG.tracks.length;
    if (isPlaying) startAmbientPlayback();
    updatePlayerUI();
    renderTracks();
    updateFeaturedPlayLabel();
  });
  document.getElementById('player-close')?.addEventListener('click', () => {
    isPlaying = false;
    stopAmbientPlayback();
    const player = document.getElementById('audio-player');
    player?.classList.remove('visible', 'is-playing');
    player?.setAttribute('aria-hidden', 'true');
    document.body.classList.add('has-player-hidden');
    renderTracks();
    updateFeaturedPlayLabel();
  });
  document.getElementById('player-progress-bar')?.addEventListener('click', (e) => {
    if (!SITE_CONFIG.tracks.length) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    elapsedSeconds = ratio * SITE_CONFIG.tracks[currentTrackIndex].previewSeconds;
    updateProgressUI();
  });

  // Video cards -> modal
  document.querySelectorAll('.video-card[data-video-id]').forEach((card) => {
    const open = () => {
      const video = SITE_CONFIG.videos[Number(card.getAttribute('data-video-id'))];
      if (video) openVideoModal(video);
    };
    card.addEventListener('click', open);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  // Event filters
  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.filter-pill').forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-selected', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-selected', 'true');
      renderEvents(pill.getAttribute('data-filter'));
    });
  });

  // Close modals on backdrop click or Escape
  document.querySelectorAll('.modal-close').forEach((btn) => btn.addEventListener('click', closeAllModals));
  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeDrawer();
    }
  });

  // Event RSVP preview form
  document.getElementById('event-rsvp-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const feedback = document.getElementById('event-rsvp-feedback');
    if (feedback) {
      feedback.textContent = t('modal.eventSuccess');
      feedback.className = 'form-note success';
    }
    e.target.reset();
  });

  // Main Booking Form -> opens pre-filled email draft directly to Adil Masters
  document.getElementById('booking-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('booking-name').value.trim();
    const email = document.getElementById('booking-email').value.trim();
    const typeSelect = document.getElementById('booking-type');
    const typeLabel = typeSelect.options[typeSelect.selectedIndex]?.text || typeSelect.value;
    const date = document.getElementById('booking-date').value.trim();
    const msg = document.getElementById('booking-message').value.trim();
    const feedback = document.getElementById('form-feedback');

    if (!name || !email || !email.includes('@') || !msg) {
      feedback.textContent = t('form.error');
      feedback.className = 'form-note error';
      return;
    }

    const subject =
      currentLang === 'ar'
        ? `طلب حجز جديد من ${name} — ${typeLabel}`
        : `Booking Inquiry from ${name} — ${typeLabel}`;
    const bodyLines =
      currentLang === 'ar'
        ? [
            `الاسم: ${name}`,
            `البريد الإلكتروني: ${email}`,
            `نوع الطلب: ${typeLabel}`,
            date ? `التاريخ المقترح: ${date}` : '',
            '',
            'التفاصيل:',
            msg,
          ].filter((l, i, arr) => l !== '' || arr[i - 1] !== '')
        : [
            `Name: ${name}`,
            `Email: ${email}`,
            `Inquiry Type: ${typeLabel}`,
            date ? `Preferred Date: ${date}` : '',
            '',
            'Details:',
            msg,
          ].filter((l, i, arr) => l !== '' || arr[i - 1] !== '');

    const mailtoUrl = `mailto:adil_masters2010@yahoo.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;

    window.location.href = mailtoUrl;
    feedback.textContent = t('form.success');
    feedback.className = 'form-note success';
    e.target.reset();
  });

  // Scroll reveal animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Active nav highlight on scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    },
    { rootMargin: '-38% 0px -52% 0px' }
  );
  sections.forEach((sec) => spy.observe(sec));
});
