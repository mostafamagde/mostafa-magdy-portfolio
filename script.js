/* ==========================================================
   MostOS portfolio — FINAL content.
   ========================================================== */
const CONFIG = {
  cvUrl: 'https://drive.google.com/drive/folders/1g4VPJ32I8MTs7D9Mq2eIyOpDPkHcQiXA?usp=sharing',
  photoUrl: '',  // leave empty to show "MM"
  email: 'mostafamagde227@gmail.com',
  phone: '+20 114 386 5112',
  phoneHref: 'tel:+201143865112',
  whatsapp: 'https://wa.me/201143865112',
  github: 'https://github.com/mostafamagde',
  linkedin: 'https://www.linkedin.com/in/mostafa-magdy-24b16b321/',
  skipBoot: false
};

const PROJECTS = [
  { id: 'focus', live: true, icon: 'assets/icons/focus.png', name: 'Focus ERP', short: 'Focus', mono: 'FE', color: '#7B3FF2', ink: '#FFFFFF', cat: 'Business ERP', year: '2026', metric: 'HR · CRM · Projects', platform: 'Flutter · iOS & Android',
    blurb: 'A production ERP for sales and operations teams on the move. I implemented and integrated core modules — HR, project management and CRM — plus real-time kanban boards for leads and customers.',
    did: ['HR, project management and CRM modules', 'Real-time kanban lists for leads & customers', 'Module integration across the ERP stack', 'Shipped to App Store and Google Play'],
    play: 'https://play.google.com/store/apps/details?id=com.focus.sevenp.app',
    appStore: 'https://apps.apple.com/eg/app/focus-erp/id6758732325',
    shots: [['focus-1.webp', 'Home & quick add'], ['focus-2.webp', 'Cash flow & clients'], ['focus-3.webp', 'Invoice details'], ['focus-4.webp', 'Calls & follow-ups'], ['focus-5.webp', 'Lead details']] },
  { id: 'jaw', live: true, icon: 'assets/icons/jaw.png', name: 'Jaw Academy', short: 'Jaw', mono: 'JA', color: '#FF8A00', ink: '#0B0B0F', cat: 'Education · LMS', year: '2026', metric: '50K+ downloads', platform: 'Flutter · iOS & Android',
    blurb: 'Flagship LMS on the 7P platform — courses, assessments and student progress. One of the highest-traffic apps shipping from the shared SaaS codebase.',
    did: ['Courses, assessments and student dashboards', 'Production client on the modular LMS platform', 'Shipped and maintained on Google Play and App Store'],
    play: 'https://play.google.com/store/apps/details?id=com.jaw.academy',
    appStore: 'https://apps.apple.com/eg/app/jaw-academy/id6455376979',
    shots: [['jaw-1.webp', 'Course details'], ['jaw-2.webp', 'Platform wallet'], ['jaw-3.webp', 'Student dashboard'], ['jaw-4.webp', 'Welcome screen'], ['jaw-5.webp', 'Video playback']] },
  { id: 'firststep', live: true, icon: 'assets/icons/firststep.png', name: 'First Step', short: 'First Step', mono: 'FS', color: '#1F4BFF', ink: '#FFFFFF', cat: 'Education · LMS', year: '2026', metric: 'Student + Teacher apps', platform: 'Flutter · iOS & Android',
    blurb: 'AI-supported learning platform with a student app and a teacher/admin dashboard — courses, live classes, payments, analytics and progress tracking on the 7P SaaS stack.',
    did: ['Student LMS experience with AI-supported learning', 'Teacher dashboard for courses, students, exams and live classes', 'Subscriptions, payments and academy analytics', '10K+ downloads on the student app'],
    play: 'https://play.google.com/store/apps/details?id=com.academy.firststep',
    appStore: 'https://apps.apple.com/eg/app/first-step/id6450857139',
    companions: [
      { label: 'Student app · Google Play', url: 'https://play.google.com/store/apps/details?id=com.academy.firststep' },
      { label: 'Student app · App Store', url: 'https://apps.apple.com/eg/app/first-step/id6450857139' },
      { label: 'Teacher dashboard · App Store', url: 'https://apps.apple.com/eg/app/first-step-teacher/id6790129646' }
    ],
    shots: [['firststep-1.webp', 'Student home'], ['firststep-2.webp', 'Courses'], ['fsteacher-1.jpg', 'Teacher dashboard'], ['fsteacher-2.jpg', 'Course management'], ['fsteacher-3.jpg', 'Students'], ['firststep-4.webp', 'Progress']] },
  { id: 'eagles', live: true, icon: 'assets/icons/eagles.png', name: 'Eagles Car', short: 'Eagles', mono: 'EC', color: '#A3CB38', ink: '#0B0B0F', cat: 'Car rental', year: '2026', metric: 'Customer + Employee apps', platform: 'Flutter · iOS & Android',
    blurb: 'Car rental product with a customer booking app and an employee ops app so staff can complete rentals from the company side.',
    did: ['Customer fleet browse, booking and booking management', 'Employee app for bookings, vehicles and customer handoff', 'Shipped customer app on Google Play and App Store'],
    play: 'https://play.google.com/store/apps/details?id=com.eaglesCar.sevenp.app',
    appStore: 'https://apps.apple.com/eg/app/eagles-car/id6749824870',
    companions: [
      { label: 'Customer · Google Play', url: 'https://play.google.com/store/apps/details?id=com.eaglesCar.sevenp.app' },
      { label: 'Customer · App Store', url: 'https://apps.apple.com/eg/app/eagles-car/id6749824870' },
      { label: 'Employee ops · Google Play', url: 'https://play.google.com/store/apps/details?id=com.eaglesCarEmplyee.sevenp.app' }
    ],
    shots: [['eagles-1.webp', 'Customer onboarding'], ['eagles-2.webp', 'Fleet home'], ['eagles-3.webp', 'Car details'], ['eaglesemp-1.webp', 'Employee home'], ['eaglesemp-2.webp', 'Ops bookings'], ['eaglesemp-3.webp', 'Vehicle']] },
  { id: 'mas', live: true, icon: 'assets/icons/mas.png', name: 'Mas Academy', short: 'Mas', mono: 'MA', color: '#0FB5C9', ink: '#0B0B0F', cat: 'Education · LMS', year: '2025', metric: 'Offline encrypted video', platform: 'Flutter · iOS & Android',
    blurb: 'A production LMS client on the 7P SaaS platform. Students take courses with secure offline video that only plays inside the app.',
    did: ['Production LMS on a shared modular codebase', 'Secure offline encrypted video downloading', 'Learning progress tracking across course modules'],
    play: 'https://play.google.com/store/apps/details?id=com.masAcademy.sevenp.app',
    appStore: 'https://apps.apple.com/eg/app/%D9%85%D8%A7%D8%B3-%D8%A7%D9%83%D8%A7%D8%AF%D9%8A%D9%85%D9%8A/id6756302732',
    shots: [['mas-1.webp', 'Home'], ['mas-2.webp', 'Courses'], ['mas-3.webp', 'Lesson'], ['mas-4.webp', 'Offline video']] },
  { id: 'khaled', live: true, icon: 'assets/icons/khaled.png', name: 'Dr. Khaled Ahmed', short: 'Dr Khaled', mono: 'DK', color: '#FF5A36', ink: '#0B0B0F', cat: 'Education · LMS', year: '2026', metric: 'New UI · live', platform: 'Flutter · iOS & Android',
    blurb: 'Fully redesigned LMS application built on the scalable UI architecture I helped design for the SaaS platform — live on both stores.',
    did: ['Complete UI redesign on the new modular system', 'Released as a production SaaS client', 'Synced features via shared GitHub workflows'],
    play: 'https://play.google.com/store/apps/details?id=com.drKhaledAhmed.lms.app.sevenp',
    appStore: 'https://apps.apple.com/eg/app/%D8%A7%D9%84%D8%AF%D9%83%D8%AA%D9%88%D8%B1-%D8%AE%D8%A7%D9%84%D8%AF-%D8%A7%D8%AD%D9%85%D8%AF/id6738958767',
    shots: [['khaled-1.webp', 'Home'], ['khaled-2.webp', 'Courses'], ['khaled-3.webp', 'Lesson'], ['khaled-4.webp', 'Progress']] },
  { id: 'elgendy', live: true, icon: 'assets/icons/elgendy.png', name: 'ElGendy ECU', short: 'ElGendy', mono: 'EG', color: '#2BB673', ink: '#0B0B0F', cat: 'Education · LMS', year: '2026', metric: 'Automotive training', platform: 'Flutter · iOS & Android',
    blurb: 'Automotive training LMS for modern vehicle electronics — recorded courses and engineering consultations on the shared SaaS UI system.',
    did: ['Production LMS client on the modular UI architecture', 'Courses for vehicle electronics and diagnostics', 'Released on Google Play and App Store'],
    play: 'https://play.google.com/store/apps/details?id=com.elgendyecu.academy.sevenp',
    appStore: 'https://apps.apple.com/eg/app/elgendyecu/id6478237320',
    shots: [['elgendy-1.webp', 'Home'], ['elgendy-2.webp', 'Courses'], ['elgendy-3.webp', 'Lesson'], ['elgendy-4.webp', 'Details']] },
  { id: 'qimah', live: true, icon: 'assets/icons/qimah.png', name: 'QIMAH Academy', short: 'QIMAH', mono: 'QA', color: '#7B3FF2', ink: '#FFFFFF', cat: 'Education · LMS', year: '2026', metric: 'Live LMS client', platform: 'Flutter · iOS & Android',
    blurb: 'LMS SaaS client for courses, lessons, assessments and progress tracking — shipped on Google Play and the App Store.',
    did: ['Courses, lessons and assessments', 'Learning progress tracking', 'Production SaaS client release'],
    play: 'https://play.google.com/store/apps/details?id=com.qema.sevenp.app',
    appStore: 'https://apps.apple.com/eg/app/qimah-academy/id6802637910',
    shots: [['qimah-1.webp', 'Home'], ['qimah-2.webp', 'Courses'], ['qimah-3.webp', 'Lesson'], ['qimah-4.webp', 'Progress']] },
  { id: 'edutrend', live: true, icon: 'assets/icons/edutrend.webp', name: 'EduTrend', short: 'EduTrend', mono: 'ET', color: '#FF4FA3', ink: '#0B0B0F', cat: 'Education · LMS', year: '2026', metric: 'AI-powered LMS', platform: 'Flutter',
    blurb: 'Educational LMS with AI-powered learning tools for instructors and students — course management, content delivery and progress tracking.',
    did: ['AI-powered learning tools', 'Course management for instructors', 'Student content delivery and progress tracking'],
    play: 'https://play.google.com/store/apps/details?id=com.EduTrend.sevenp.app',
    appStore: '',
    shots: [['edutrend-1.webp', 'Home'], ['edutrend-2.webp', 'Courses'], ['edutrend-3.webp', 'Lesson'], ['edutrend-4.webp', 'AI tools'], ['edutrend-5.webp', 'Progress']] },
  { id: 'hadota', live: true, icon: 'assets/icons/hadota.png', name: 'Hadota Academy', short: 'Hadota', mono: 'HA', color: '#FF8A00', ink: '#0B0B0F', cat: 'Education · LMS', year: '2026', metric: 'Live on stores', platform: 'Flutter · iOS & Android',
    blurb: 'All-in-one LMS client for courses, lessons, PDFs, exams, homework and progress tracking.',
    did: ['Courses, lessons and assessments', 'Homework and progress tracking', 'Production SaaS client release'],
    play: 'https://play.google.com/store/apps/details?id=com.hadota.sevenp.app',
    appStore: 'https://apps.apple.com/eg/app/hadota-academy/id6749317482',
    shots: [['hadota-1.webp', 'Home'], ['hadota-2.webp', 'Courses'], ['hadota-3.webp', 'Lesson'], ['hadota-4.webp', 'Progress']] },
  { id: 'senior', live: true, icon: 'assets/icons/senior.webp', name: 'Senior Academy', short: 'Senior', mono: 'SA', color: '#3D7BFF', ink: '#FFFFFF', cat: 'Education · LMS', year: '2026', metric: 'Live LMS client', platform: 'Flutter',
    blurb: 'Learning platform where users buy courses or lessons, watch videos, open PDFs, take exams, submit homework and track progress.',
    did: ['Course and lesson purchases', 'Video, PDF, exams and homework', 'Progress tracking'],
    play: 'https://play.google.com/store/apps/details?id=com.seniorAcademy.sevenp.app',
    appStore: '',
    shots: [['senior-1.webp', 'Home'], ['senior-2.webp', 'Courses'], ['senior-3.webp', 'Lesson'], ['senior-4.webp', 'Progress']] },
  { id: 'businessmart', live: true, icon: 'assets/icons/businessmart.png', name: 'BusinesSmart', short: 'BusinesSmart', mono: 'BS', color: '#0FB5C9', ink: '#0B0B0F', cat: 'Education · LMS', year: '2026', metric: 'Live on stores', platform: 'Flutter · iOS & Android',
    blurb: 'All-in-one business learning platform for courses, lessons, videos, PDFs, exams, homework and progress tracking.',
    did: ['Course catalog and lesson playback', 'Exams, homework and progress', 'Shipped on Google Play and App Store'],
    play: 'https://play.google.com/store/apps/details?id=com.businessSmart.sevenp.app',
    appStore: 'https://apps.apple.com/eg/app/business-smart/id6746670301',
    shots: [['businessmart-1.webp', 'Home'], ['businessmart-2.webp', 'Courses'], ['businessmart-3.webp', 'Lesson'], ['businessmart-4.webp', 'Progress']] },
  { id: 'step', live: true, icon: 'assets/icons/step.png', name: 'Step Academy', short: 'Step', mono: 'ST', color: '#6BA82A', ink: '#0B0B0F', cat: 'Education · LMS', year: '2026', metric: 'Live on App Store', platform: 'Flutter · iOS',
    blurb: 'Modern LMS client for structured courses and flexible mobile learning — shipped on the App Store from the shared SaaS platform.',
    did: ['Course and lesson delivery', 'Mobile learning experience', 'Production SaaS client release'],
    play: '',
    appStore: 'https://apps.apple.com/eg/app/step-academy/id6826789297',
    shots: [['step-1.jpg', 'Home'], ['step-2.jpg', 'Courses'], ['step-3.jpg', 'Lesson'], ['step-4.jpg', 'Progress']] },
  { id: 'linkai', live: false, icon: '', name: 'LinkAI', short: 'LinkAI', mono: 'AI', color: '#7FA6FF', ink: '#0B0B0F', cat: 'Graduation · AI', year: '2025', metric: 'Grade A · college', platform: 'Flutter · Clean Architecture',
    blurb: 'AI-powered recruitment app with automated voice interviews. Graduation project at Ain Shams University — graded A.',
    did: ['Automated voice interview flow', 'Clean Architecture and scalable state management', 'Recruitment workflow from screening to interview'],
    play: '',
    appStore: '',
    github: 'https://github.com/mostafamagde/LinkAI.git',
    shots: [] },
  { id: 'instapay', live: false, icon: '', name: 'Mini InstaPay', short: 'InstaPay', mono: 'IP', color: '#C9C8C2', ink: '#0B0B0F', cat: 'Fintech · personal', year: '2024', metric: 'College build', platform: 'Flutter · Clean Architecture',
    blurb: 'A mini money-transfer app with secure transfers and account management, built with Clean Architecture and REST APIs.',
    did: ['Secure money transfer flows', 'Account management', 'Clean Architecture with RESTful API integration'],
    play: '',
    appStore: '',
    github: 'https://github.com/mostafamagde/mini_InstaPay',
    shots: [] }
];

const JOBS = [
  { when: 'Oct 2025 — now', org: '7P Marketing & Software', role: 'Flutter Developer', where: 'Cairo', color: 'var(--accent)', note: 'LMS SaaS + Focus ERP. Scalable UI architecture, offline video, progress tracking, real-time CRM kanban, and iOS/Android releases for 10+ apps on Google Play and the App Store.' },
  { when: 'Jul 2025 — Oct 2025', org: 'iCoresoft Software House', role: 'Flutter Developer', where: 'Cairo', color: '#7FA6FF', note: 'Built and maintained Flutter apps, integrated REST APIs, optimised performance, and collaborated in an Agile team.' },
  { when: '2021 — 2025', org: 'Ain Shams University', role: 'B.Sc. Computer & Information Science', where: 'Cairo', color: '#2BB673', note: 'Grade: Very Good. Graduation project: LinkAI — AI recruitment with voice interviews (Grade A).' }
];

const STACK = [
  { name: 'MOBILE', items: ['Flutter', 'Dart', 'Kotlin', 'Bloc', 'Cubit', 'Hive', 'Flavors'], color: 'var(--accent)', ink: '#0B0B0F' },
  { name: 'ARCHITECTURE', items: ['Clean Architecture', 'MVVM', 'MVI', 'SOLID', 'OOP'], color: '#FF5A36', ink: '#0B0B0F' },
  { name: 'DATA & SERVICES', items: ['Firebase', 'REST APIs', 'Google Maps', 'GitHub Actions', 'Node.js (learning)'], color: '#3D7BFF', ink: '#FFFFFF' },
  { name: 'SHIPPING', items: ['Google Play Console', 'App Store', 'Git', 'Responsive UI'], color: '#F2F1EC', ink: '#0B0B0F' }
];

const MARQUEE = ['FLUTTER', 'DART', 'KOTLIN', 'BLOC', 'CUBIT', 'FIREBASE', 'CLEAN ARCHITECTURE', 'NODE.JS', 'ERP', 'LMS', 'IOS', 'ANDROID'];

/* ---------- icons ---------- */
const svg = (d, size = 24, extra = '') =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${extra || 2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  up: svg('<path d="M6 15l6-6 6 6"/>', 18, 2.5),
  back: svg('<path d="M15 6l-6 6 6 6"/>', 18, 2.5),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 18, 2.5),
  career: svg('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>', 26),
  stack: svg('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>', 26),
  user: svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>', 26),
  chat: svg('<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z"/>', 26),
  phone: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>'),
  github: svg('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'),
  whatsapp: svg('<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>', 26),
  send: svg('<path d="M4 12l16-8-6 16-2.5-6.5L4 12z"/>', 18, 2.2),
  linkedin: svg('<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>', 22)
};

/* ---------- helpers ---------- */
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = (n) => String(n).padStart(2, '0');
const ext = (url) => url ? `href="${esc(url)}" target="_blank" rel="noopener"` : 'href="#" aria-disabled="true"';
const titles = { about: 'About', exp: 'Career', stack: 'Stack', chat: 'Messages', wa: 'WhatsApp' };
const waLink = (text) => `${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

/* ---------- state ---------- */
const state = { screen: CONFIG.skipBoot ? 'lock' : 'boot', app: null };
const layer = document.getElementById('screen-layer');

function setState(patch) {
  Object.assign(state, patch);
  renderPhone();
}

/* ---------- screens ---------- */
function bootView() {
  return `<div class="layer boot">
    <div class="boot-logo pop">M</div>
    <span class="boot-name rise" style="animation-delay:.3s">MostOS</span>
    <div class="boot-bar"><i></i></div>
    <span class="boot-cmd">flutter run --release</span>
  </div>`;
}

function lockView() {
  const now = new Date();
  const date = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
  return `<div class="layer lock zoom">
    <div class="lock-date rise">${date}</div>
    <div class="lock-time rise" style="animation-delay:.08s" data-clock>${pad(now.getHours())}:${pad(now.getMinutes())}</div>
    <div class="spacer"></div>
    <div class="notif rise" style="animation-delay:.35s">
      <span class="notif-icon" style="background:#7B3FF2;color:#fff">FE</span>
      <div class="notif-text"><b>Focus ERP</b><span>HR, CRM & live kanban on the stores.</span></div>
    </div>
    <div class="notif rise" style="animation-delay:.5s">
      <span class="notif-icon" style="background:#FF8A00;color:#0B0B0F">JA</span>
      <div class="notif-text"><b>Jaw Academy</b><span>Passed 50K downloads on Google Play.</span></div>
    </div>
    <button class="unlock rise" style="animation-delay:.65s" data-action="unlock"><span class="nudge" style="display:flex">${ICON.up}</span>Tap to unlock</button>
  </div>`;
}

function homeView() {
  const icons = PROJECTS.map((p, i) => `
    <button class="app-icon" data-open="${p.id}" aria-label="Open ${esc(p.name)}">
      <span class="tile pop${p.icon ? ' has-img' : ''}" style="background:${p.color};color:${p.ink};animation-delay:${(0.08 + i * 0.07).toFixed(2)}s">${p.icon ? `<img src="${esc(p.icon)}" alt="">` : p.mono}</span>
      <small>${esc(p.short)}</small>
    </button>`).join('');
  const sys = [
    ['exp', 'Career', ICON.career, '#F2F1EC', '#0B0B0F', '.62s'],
    ['stack', 'Stack', ICON.stack, '#FF5A36', '#0B0B0F', '.7s'],
    ['about', 'About', ICON.user, 'var(--accent)', '#0B0B0F', '.78s'],
    ['wa', 'WhatsApp', ICON.whatsapp, '#25D366', '#0B0B0F', '.86s']
  ].map(([id, label, icon, bg, fg, d]) => `
    <button class="app-icon" data-open="${id}" aria-label="Open ${label}">
      <span class="tile pop" style="background:${bg};color:${fg};animation-delay:${d}">${icon}</span>
      <small>${label}</small>
    </button>`).join('');
  return `<div class="layer home zoom">
    <button class="widget rise" data-open="about">
      <span class="widget-label"><i class="pulse"></i>NOW BUILDING</span>
      <b>Flutter developer at 7P Marketing &amp; Software</b>
      <small>Cairo, Egypt · tap for my story</small>
    </button>
    <div class="icons">${icons}${sys}</div>
    <div class="spacer"></div>
    <div class="page-dots" aria-hidden="true"><i></i><i></i></div>
    <div class="dock rise" style="animation-delay:.5s">
      <button data-open="chat" aria-label="Messages — contact me" style="background:#2BB673;color:#0B0B0F">${ICON.chat}</button>
      <a href="${CONFIG.phoneHref}" aria-label="Call Mostafa" style="background:#F2F1EC;color:#0B0B0F">${ICON.phone}</a>
      <a ${ext(CONFIG.github)} aria-label="GitHub" style="background:#26262E;color:#F2F1EC">${ICON.github}</a>
      <a ${ext(CONFIG.linkedin)} aria-label="LinkedIn" style="background:#1F4BFF;color:#fff">${ICON.linkedin}</a>
    </div>
  </div>`;
}

function projectBody(p) {
  const did = p.did.map((d) => `<div class="feat"><i style="background:${p.color}"></i>${esc(d)}</div>`).join('');
  const storeButtons = [];
  if (p.companions && p.companions.length) {
    p.companions.forEach((c, i) => {
      storeButtons.push(`<a class="btn ${i === 0 ? 'light' : 'ghost'}" ${ext(c.url)}>${esc(c.label)}</a>`);
    });
  } else {
    if (p.play) storeButtons.push(`<a class="btn light" ${ext(p.play)}>Google Play</a>`);
    if (p.appStore) storeButtons.push(`<a class="btn ghost" ${ext(p.appStore)}>App Store</a>`);
  }
  if (p.github) storeButtons.push(`<a class="btn ghost" ${ext(p.github)}>GitHub</a>`);
  const badge = p.live
    ? `<span class="status-badge live">Live on stores</span>`
    : `<span class="status-badge college">College / personal</span>`;
  const storeLayout = storeButtons.length > 2 ? 'stack-col' : 'two';
  return `<div class="stack-col">
    <div class="proj-hero rise" style="background:${p.color};color:${p.ink}">
      <span class="ghost">${p.mono}</span>
      ${badge}
      <span class="meta">${esc(p.cat)} · ${p.year}</span>
      <span class="name">${esc(p.name)}</span>
    </div>
    <div class="two rise" style="animation-delay:.1s">
      <div class="box"><small>Highlight</small><b class="accent">${esc(p.metric)}</b></div>
      <div class="box"><small>Built with</small><b>${esc(p.platform)}</b></div>
    </div>
    ${p.shots && p.shots.length ? `<div class="shots rise" style="animation-delay:.14s">${p.shots.map(([f, label]) => {
      const file = /\.(webp|jpg|jpeg|png)$/i.test(f) ? f : `${f}.webp`;
      return `<figure class="shot"><img src="assets/shots/${esc(file)}" alt="${esc(p.name)}: ${esc(label)}" loading="lazy"><figcaption>${esc(label)}</figcaption></figure>`;
    }).join('')}
    </div>` : ''}
    <p class="para rise" style="animation-delay:.18s">${esc(p.blurb)}</p>
    <div class="stack-col rise" style="gap:8px;animation-delay:.26s"><span class="kicker">INSIDE THE APP</span>${did}</div>
    ${storeButtons.length ? `<div class="${storeLayout} rise" style="gap:8px;animation-delay:.34s">${storeButtons.join('')}</div>` : ''}
    <button class="next" data-action="next">Next app →</button>
  </div>`;
}

function aboutBody() {
  const avatar = CONFIG.photoUrl ? `<img src="${esc(CONFIG.photoUrl)}" alt="Mostafa Magdy">` : 'MM';
  return `<div class="stack-col">
    <div class="avatar pop">${avatar}</div>
    <div class="center rise" style="animation-delay:.08s">
      <span style="font-family:var(--display);font-weight:800;font-size:20px">Mostafa Magdy</span>
      <span style="font-size:13px;color:var(--muted)">Flutter Developer · Cairo, Egypt</span>
    </div>
    <p class="para rise" style="line-height:1.6;animation-delay:.16s">I ship scalable SaaS mobile apps with Clean Architecture and Bloc/Cubit. At 7P I help run a modular LMS platform across 10+ live production apps — including Jaw Academy (50K+ downloads) — and I built core Focus ERP modules: HR, CRM, project management and real-time kanban. Strong with Kotlin; currently learning Node.js.</p>
    <div class="two rise" style="animation-delay:.24s">
      <div class="box"><span class="big accent">50K+</span><small style="font-size:12px;color:var(--muted)">downloads on Jaw Academy</small></div>
      <div class="box"><span class="big coral">Live</span><small style="font-size:12px;color:var(--muted)">ERP + LMS apps on the stores</small></div>
    </div>
    <div class="box rise" style="padding:14px;gap:4px;animation-delay:.32s">
      <span class="kicker">WHERE IT STARTED</span>
      <b>B.Sc. Computer &amp; Information Science, Ain Shams University</b>
      <span style="font-size:13px;color:#C9C8C2;line-height:1.5">2021–2025 · Very Good. Graduation project: LinkAI — AI-powered recruitment with automated voice interviews (Grade A).</span>
    </div>
    ${CONFIG.cvUrl ? `<a class="btn acc rise" style="animation-delay:.4s" ${ext(CONFIG.cvUrl)}>Download CV</a>` : ''}
  </div>`;
}

function expBody() {
  return `<div class="timeline">${JOBS.map((j, i) => `
    <div class="job rise" style="animation-delay:${(i * 0.09).toFixed(2)}s">
      <span class="dot" style="background:${j.color}"></span>
      <span class="when" style="color:${j.color}">${j.when}</span>
      <b>${esc(j.org)}</b>
      <small>${esc(j.role)} · ${esc(j.where)}</small>
      <p>${esc(j.note)}</p>
    </div>`).join('')}</div>`;
}

function stackBody() {
  return `<div class="stack-col" style="gap:16px">${STACK.map((g, i) => `
    <div class="stack-col rise" style="gap:8px;animation-delay:${(i * 0.1).toFixed(2)}s">
      <span class="kicker">${g.name}</span>
      <div class="chips">${g.items.map((s) => `<span class="chip" style="background:${g.color};color:${g.ink}">${esc(s)}</span>`).join('')}</div>
    </div>`).join('')}</div>`;
}

function chatBody() {
  return `<div class="chat">
    <span style="align-self:center;font-size:11px;color:#9C9BA5;padding-bottom:6px">Mostafa · usually replies within a day</span>
    <div class="bubble pop" style="animation-delay:.1s">Hey! I'm Mostafa.</div>
    <div class="bubble pop" style="animation-delay:.6s">Got an app idea — or a Flutter codebase that needs a steady hand?</div>
    <div class="bubble pop" style="animation-delay:1.1s">I'm in Cairo and happy to work remote. Pick a way to reach me:</div>
    <div class="replies rise" style="animation-delay:1.6s">
      <a href="mailto:${CONFIG.email}" style="background:var(--accent);color:#0B0B0F">${CONFIG.email}</a>
      <a href="${CONFIG.phoneHref}" style="background:#3D7BFF;color:#fff">${CONFIG.phone}</a>
      <a ${ext(CONFIG.whatsapp)} style="background:#25D366;color:#0B0B0F">WhatsApp</a>
      <a ${ext(CONFIG.linkedin)} style="background:#F2F1EC;color:#0B0B0F">LinkedIn</a>
      <a ${ext(CONFIG.github)} style="background:#F2F1EC;color:#0B0B0F">GitHub</a>
    </div>
  </div>`;
}

function waBody() {
  const avatar = CONFIG.photoUrl ? `<img src="${esc(CONFIG.photoUrl)}" alt="">` : 'MM';
  const quick = [
    'Hi Mostafa, I have an app idea I’d like to discuss.',
    'Hi Mostafa, are you open to a Flutter role?',
    'Hi Mostafa, can we schedule a quick call?'
  ];
  return `<div class="wa">
    <a class="wa-head rise" ${ext(CONFIG.whatsapp)}>
      <span class="wa-avatar">${avatar}</span>
      <span class="wa-who"><b>Mostafa Magdy</b><small><i></i>online · ${esc(CONFIG.phone)}</small></span>
      <span class="wa-call" aria-hidden="true">${ICON.phone}</span>
    </a>
    <div class="wa-thread">
      <span class="wa-day rise" style="animation-delay:.1s">TODAY</span>
      <div class="wa-in pop" style="animation-delay:.25s">Hey! You found my WhatsApp.<time>now</time></div>
      <div class="wa-in pop" style="animation-delay:.6s">Tap a message below and it opens in WhatsApp, ready to send.<time>now</time></div>
      <div class="wa-quick">${quick.map((q, i) => `
        <a class="wa-out rise" style="animation-delay:${(0.95 + i * 0.12).toFixed(2)}s" ${ext(waLink(q))}>${esc(q)}<time>tap to send ✓✓</time></a>`).join('')}
      </div>
    </div>
    <a class="wa-bar rise" style="animation-delay:1.4s" ${ext(CONFIG.whatsapp)} aria-label="Open WhatsApp chat with Mostafa">
      <span>Message</span><i>${ICON.send}</i>
    </a>
  </div>`;
}

function appView() {
  const p = PROJECTS.find((x) => x.id === state.app);
  let body = '';
  if (p) body = projectBody(p);
  else if (state.app === 'about') body = aboutBody();
  else if (state.app === 'exp') body = expBody();
  else if (state.app === 'stack') body = stackBody();
  else if (state.app === 'chat') body = chatBody();
  else if (state.app === 'wa') body = waBody();
  const title = p ? p.short : titles[state.app];
  return `<div class="layer app zoom">
    <div class="app-bar">
      <button class="back" data-action="home">${ICON.back}Home</button>
      <span class="app-title">${esc(title)}</span>
    </div>
    <div class="app-body">${body}</div>
    <button class="home-bar" data-action="home" aria-label="Go to home screen"><span></span></button>
  </div>`;
}

function renderPhone() {
  const views = { boot: bootView, lock: lockView, home: homeView, app: appView };
  layer.innerHTML = views[state.screen]();
}

/* ---------- page sections ---------- */
function renderLetters() {
  document.querySelectorAll('[data-letters]').forEach((el, lineIdx) => {
    const word = el.dataset.letters;
    const start = lineIdx === 0 ? 0.05 : 0.4;
    let html = [...word].map((ch, i) => `<span class="letter" style="animation-delay:${(start + i * 0.05).toFixed(2)}s">${ch}</span>`).join('');
    if (el.dataset.dot) html += `<span class="letter dot" style="animation-delay:${(start + word.length * 0.05).toFixed(2)}s">.</span>`;
    el.innerHTML = html;
  });
}

function renderMarquee() {
  const once = MARQUEE.map((w) => `<span>${w}</span><span>✶</span>`).join('');
  document.getElementById('marquee').innerHTML = once + once;
}

function renderCards() {
  const cards = PROJECTS.map((p, i) => `
    <a href="#device" data-open="${p.id}" class="card${p.live ? ' card-live' : ' card-college'}" style="background:${p.color};color:${p.ink}">
      <span class="ghost" aria-hidden="true">${p.mono}</span>
      <div class="card-top"><span>${pad(i + 1)} · ${p.year}</span>${p.live ? '<span class="card-live-tag">LIVE</span>' : '<span class="card-college-tag">COLLEGE</span>'}<span class="card-arrow">${ICON.arrow}</span></div>
      <div class="card-bottom">${p.icon ? `<span class="card-icon"><img src="${esc(p.icon)}" alt="" loading="lazy"></span>` : ''}<b>${esc(p.name)}</b><span>${esc(p.cat)} — ${esc(p.metric)}</span></div>
    </a>`).join('');
  document.getElementById('apps-grid').innerHTML = cards + `
    <a href="#device" data-open="chat" class="card empty">
      <span class="plus">+</span><b>Your app next?</b><small>Open Messages and tell me about it.</small>
    </a>`;
}

function wireCv() {
  document.querySelectorAll('[data-cv]').forEach((a) => {
    if (CONFIG.cvUrl) { a.href = CONFIG.cvUrl; a.target = '_blank'; a.rel = 'noopener'; }
    else a.remove();
  });
}

/* ---------- events ---------- */
document.addEventListener('click', (e) => {
  const opener = e.target.closest('[data-open]');
  if (opener) {
    if (opener.tagName === 'A') {
      e.preventDefault();
      document.getElementById('device').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setState({ screen: 'app', app: opener.dataset.open });
    return;
  }
  const action = e.target.closest('[data-action]');
  if (!action) return;
  const a = action.dataset.action;
  if (a === 'unlock' || a === 'home') setState({ screen: 'home', app: null });
  if (a === 'next') {
    const i = PROJECTS.findIndex((p) => p.id === state.app);
    setState({ app: PROJECTS[(i + 1) % PROJECTS.length].id });
  }
  const disabled = e.target.closest('[aria-disabled="true"]');
  if (disabled) e.preventDefault();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && state.screen === 'app') setState({ screen: 'home', app: null });
});

/* ---------- boot ---------- */
renderLetters();
renderMarquee();
renderCards();
wireCv();
renderPhone();

if (state.screen === 'boot') {
  setTimeout(() => { if (state.screen === 'boot') setState({ screen: 'lock' }); }, 2600);
}
setInterval(() => {
  const clock = layer.querySelector('[data-clock]');
  if (clock) { const n = new Date(); clock.textContent = `${pad(n.getHours())}:${pad(n.getMinutes())}`; }
}, 15000);
