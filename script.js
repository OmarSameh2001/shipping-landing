/* ============================================================
   Newron landing — i18n + language switcher
   ============================================================ */

const I18N = {
  en: {
    'meta.title': 'Tawsil — Delivery Management System by Newron',
    'meta.desc': 'Tawsil by Newron — a complete delivery management platform with Dispatcher, Driver App, Merchant Portal and Admin Dashboard.',
    'brand.by': 'by Newron',

    'nav.interfaces': 'Interfaces',
    'nav.lifecycle': 'Lifecycle',
    'nav.admin': 'Admin',
    'nav.stack': 'Tech',

    'hero.pill': 'Server • Web • Mobile',
    'hero.title': 'The delivery system that runs your whole operation.',
    'hero.sub': 'From pickup to cash settlement — one platform connecting dispatchers, drivers, merchants and admins. Real-time, offline-ready, and built for the road.',
    'hero.ctaPrimary': 'Request a demo',
    'hero.ctaSecondary': 'Explore the system',
    'hero.stat1': 'Connected interfaces',
    'hero.stat2': 'COD tracked & auditable',
    'hero.stat3': 'Live shipment status',

    'interfaces.eyebrow': 'The platform',
    'interfaces.title': 'Four interfaces. One source of truth.',
    'interfaces.lead': 'Every role gets exactly the screen it needs — no overlap, no clutter.',
    'if.dispatch.t': 'Dispatcher Panel',
    'if.dispatch.tag': 'Web · Operations',
    'if.dispatch.d': 'Live view of every shipment, driver assignment, route optimization and bulk actions — the heart of operations.',
    'if.driver.t': 'Driver App',
    'if.driver.tag': 'Mobile · Drivers',
    'if.driver.d': 'Optimized routes, barcode scanning, OTP/photo proof of delivery and COD collection — works fully offline.',
    'if.merchant.t': 'Merchant Portal',
    'if.merchant.tag': 'Web · Merchants',
    'if.merchant.d': 'Create shipments, print AWB labels, track in real time and view COD statements and returns.',
    'if.admin.t': 'Admin Dashboard',
    'if.admin.tag': 'Web · Company',
    'if.admin.d': 'Manage hubs, zones and pricing, reconcile COD daily and run full financial and sales reports.',

    'track.t': 'Public tracking — no login needed',
    'track.d': 'Anyone enters a code and sees merchant, status, last update and driver.',

    'life.eyebrow': 'How it flows',
    'life.title': 'The shipment lifecycle',
    'life.lead': "From order creation to cash in the merchant's account.",
    'life.s1.t': 'Order created',
    'life.s1.d': 'Merchant enters details, the system auto-generates the AWB.',
    'life.s2.t': 'Pickup',
    'life.s2.d': 'Driver scans the barcode and photographs the packaging.',
    'life.s3.t': 'Hub in',
    'life.s3.d': 'Hub staff scans each shipment and sorts it by zone.',
    'life.s4.t': 'Out for delivery',
    'life.s4.d': 'Dispatcher builds the load and assigns the driver.',
    'life.s5.t': 'Delivered',
    'life.s5.d': 'Photo or OTP, COD collected, order marked delivered.',
    'life.s6.t': 'COD settlement',
    'life.s6.d': 'Driver hands cash, accountant reconciles, merchant is paid.',
    'life.fail.t': 'Failure & return path:',
    'life.fail.d': 'Driver logs the reason, WhatsApp auto-reschedules, and after 3 failed attempts the shipment is forced to return or hold.',

    'ph.eyebrow': 'Roadmap',
    'ph.title': 'Built in four focused phases',
    'ph.lead': 'Each phase builds on the last — shippable value at every step.',
    'ph.p1.t': 'Foundation',
    'ph.p1.time': '4–6 weeks',
    'ph.p1.d': 'Data model, auth & roles, AWB generator, REST API, barcode scanning.',
    'ph.p2.t': 'Core',
    'ph.p2.time': '6–8 weeks',
    'ph.p2.d': 'Dispatcher Panel + Driver App, route optimization, OTP delivery, offline mode, WhatsApp.',
    'ph.p3.t': 'Merchant & tracking',
    'ph.p3.time': '4–5 weeks',
    'ph.p3.d': 'Merchant Portal, COD dashboard, public tracking, returns flow, analytics.',
    'ph.p4.t': 'Admin & reports',
    'ph.p4.time': '4–5 weeks',
    'ph.p4.d': 'Admin Dashboard, COD reconciliation, driver wallet, financial reports, pricing engine.',

    'why.eyebrow': 'Built right',
    'why.title': 'The details that make or break delivery',
    'why.f1.t': 'Driver-first, offline-ready',
    'why.f1.d': 'A simple Arabic UI drivers operate one-handed on the move. Actions sync the moment signal returns.',
    'why.f2.t': 'COD you can trust',
    'why.f2.d': "Every collection is logged instantly with a proof photo. Amounts can't be edited after logging — daily reconciliation surfaces any gap.",
    'why.f3.t': 'Role-based by design',
    'why.f3.d': 'Merchants never see another merchant. Drivers see only their shipments. Every action is logged with user and timestamp.',

    'st.eyebrow': 'Under the hood',
    'st.title': 'A modern, proven stack',

    'admin.eyebrow': 'Admin Dashboard',
    'admin.title': 'Every shipment and every pound, under control',
    'admin.lead': 'From driver wallets to daily COD reconciliation — the owning company sees it all in one place.',
    'admin.role': 'Admin',
    'admin.nav.overview': 'Overview',
    'admin.nav.shipments': 'Shipments',
    'admin.nav.drivers': 'Drivers',
    'admin.nav.hubs': 'Hubs',
    'admin.nav.zones': 'Zones',
    'admin.nav.pricing': 'Pricing',
    'admin.nav.merchants': 'Merchants',
    'admin.nav.cod': 'COD Reconciliation',
    'admin.nav.returns': 'Returns',
    'admin.nav.wallets': 'Driver Wallets',
    'admin.nav.reports': 'Reports',
    'admin.nav.settings': 'Settings',
    'admin.page.title': 'COD Reconciliation',
    'admin.page.date': 'Today · 26 Jun 2026 · Cairo hub',
    'admin.export': 'Export',
    'admin.settle': 'Settle all matched',
    'admin.s.collected': 'Collected today',
    'admin.s.expected': 'Expected',
    'admin.s.variance': 'Variance',
    'admin.s.pending': 'Drivers pending',
    'admin.t.driver': 'Driver',
    'admin.t.orders': 'Orders',
    'admin.t.collected': 'Collected',
    'admin.t.expected': 'Expected',
    'admin.t.variance': 'Variance',
    'admin.t.status': 'Status',
    'admin.st.matched': 'Matched',
    'admin.st.short': 'Short',
    'admin.st.pending': 'Pending',

    'cta.title': 'Ready to move every shipment with confidence?',
    'cta.sub': 'One platform from pickup to cash settlement — dispatcher, driver, merchant and admin, all connected.',

    'footer.note': 'Tawsil — a delivery management system by Newron. A living plan that evolves with the project.',

    'mock.active': 'Active',
    'mock.ontime': 'On-time',
    'mock.drivers': 'Drivers',
    'mock.out': 'Out for delivery',
    'mock.delivered': 'Delivered',
    'mock.hub': 'Hub in',
    'mock.failed': 'Failed',
    'mock.nextstop': 'Next stop',
    'mock.cod': 'COD 250 EGP',
    'mock.scan': '📷 Scan barcode',
  },

  ar: {
    'meta.title': 'توصيل — نظام إدارة التوصيل من نيورون',
    'meta.desc': 'توصيل من نيورون — منصة متكاملة لإدارة التوصيل: لوحة الديسباتشر، تطبيق المندوب، بوابة التاجر ولوحة الإدارة.',
    'brand.by': 'من نيورون',

    'nav.interfaces': 'الواجهات',
    'nav.lifecycle': 'دورة الشحنة',
    'nav.admin': 'الإدارة',
    'nav.stack': 'التقنيات',

    'hero.pill': 'سيرفر • ويب • موبايل',
    'hero.title': 'النظام اللي بيدير عملية التوصيل بالكامل.',
    'hero.sub': 'من الاستلام لتسوية الكاش — منصة واحدة بتربط الديسباتشر والمناديب والتجار والإدارة. لحظية، تشتغل أوفلاين، ومبنية للطريق.',
    'hero.ctaPrimary': 'اطلب عرضاً تجريبياً',
    'hero.ctaSecondary': 'استكشف النظام',
    'hero.stat1': 'واجهات مترابطة',
    'hero.stat2': 'تتبّع كامل وقابل للمراجعة للـ COD',
    'hero.stat3': 'حالة الشحنة لحظة بلحظة',

    'interfaces.eyebrow': 'المنصة',
    'interfaces.title': 'أربع واجهات. مصدر حقيقة واحد.',
    'interfaces.lead': 'كل دور بياخد بالظبط الشاشة اللي محتاجها — من غير تداخل ولا تشتيت.',
    'if.dispatch.t': 'لوحة الديسباتشر',
    'if.dispatch.tag': 'ويب · العمليات',
    'if.dispatch.d': 'عرض حي لكل شحنة، تعيين المناديب، تحسين الروتات والـ bulk actions — قلب العمليات.',
    'if.driver.t': 'تطبيق المندوب',
    'if.driver.tag': 'موبايل · المناديب',
    'if.driver.d': 'روتات مُحسّنة، سكان باركود، إثبات تسليم بالـ OTP أو الصورة وتحصيل COD — يشتغل أوفلاين بالكامل.',
    'if.merchant.t': 'بوابة التاجر',
    'if.merchant.tag': 'ويب · التجار',
    'if.merchant.d': 'إنشاء الشحنات، طباعة بوليصة AWB، تتبّع لحظي وكشوف COD والمرتجعات.',
    'if.admin.t': 'لوحة الإدارة',
    'if.admin.tag': 'ويب · الشركة',
    'if.admin.d': 'إدارة الهابات والزونات والأسعار، تسوية COD يومياً وتقارير مالية ومبيعات كاملة.',

    'track.t': 'تتبّع عام — من غير تسجيل دخول',
    'track.d': 'أي حد يكتب رقم الشحنة ويشوف التاجر والحالة وآخر تحديث والمندوب.',

    'life.eyebrow': 'إزاي بتسير',
    'life.title': 'دورة حياة الشحنة',
    'life.lead': 'من إنشاء الأوردر لحد وصول الكاش لحساب التاجر.',
    'life.s1.t': 'إنشاء الأوردر',
    'life.s1.d': 'التاجر بيدخل البيانات، والنظام بيولّد الـ AWB تلقائياً.',
    'life.s2.t': 'الاستلام',
    'life.s2.d': 'المندوب يسكان الباركود ويصوّر التغليف.',
    'life.s3.t': 'الوصول للهاب',
    'life.s3.d': 'موظف الهاب يسكان كل شحنة ويفرز حسب الزون.',
    'life.s4.t': 'خروج للتوصيل',
    'life.s4.d': 'الديسباتشر يبني الشوالة ويعيّن المندوب.',
    'life.s5.t': 'تسليم ناجح',
    'life.s5.d': 'صورة أو OTP، تحصيل COD، والأوردر يتحوّل لـ Delivered.',
    'life.s6.t': 'تسوية الـ COD',
    'life.s6.d': 'المندوب يسلّم الكاش، المحاسب يطابق، والتاجر يستلم مستحقاته.',
    'life.fail.t': 'مسار الفشل والمرتجع:',
    'life.fail.d': 'المندوب يسجّل السبب، واتساب يعيد الجدولة تلقائياً، وبعد 3 محاولات فاشلة الشحنة تتحوّل إجبارياً لمرتجع أو Hold.',

    'ph.eyebrow': 'خطة التنفيذ',
    'ph.title': 'بنتنفذ على أربع مراحل مركّزة',
    'ph.lead': 'كل مرحلة بتبني على اللي قبلها — قيمة قابلة للتسليم في كل خطوة.',
    'ph.p1.t': 'الأساس',
    'ph.p1.time': '4–6 أسابيع',
    'ph.p1.d': 'نموذج البيانات، الصلاحيات، مولّد AWB، REST API، سكان الباركود.',
    'ph.p2.t': 'القلب',
    'ph.p2.time': '6–8 أسابيع',
    'ph.p2.d': 'لوحة الديسباتشر + تطبيق المندوب، تحسين الروتات، تسليم OTP، وضع أوفلاين، واتساب.',
    'ph.p3.t': 'التاجر والتتبّع',
    'ph.p3.time': '4–5 أسابيع',
    'ph.p3.d': 'بوابة التاجر، داشبورد COD، صفحة التتبّع العامة، مسار المرتجعات، التحليلات.',
    'ph.p4.t': 'الإدارة والتقارير',
    'ph.p4.time': '4–5 أسابيع',
    'ph.p4.d': 'لوحة الإدارة، تسوية COD، محفظة المندوب، التقارير المالية، محرّك التسعير.',

    'why.eyebrow': 'مبني صح',
    'why.title': 'التفاصيل اللي بتفرق في التوصيل',
    'why.f1.t': 'المندوب أولاً، وأوفلاين جاهز',
    'why.f1.d': 'واجهة عربية بسيطة المندوب يشغّلها بإيد واحدة وهو ماشي. العمليات بتتزامن أول ما النت يرجع.',
    'why.f2.t': 'COD تقدر تثق فيه',
    'why.f2.d': 'كل تحصيل بيتسجّل في اللحظة مع صورة إثبات. المبلغ مش بيتعدّل بعد التسجيل — والتسوية اليومية بتكشف أي فرق فوراً.',
    'why.f3.t': 'صلاحيات من الأساس',
    'why.f3.d': 'التاجر ما يشوفش تاجر تاني. المندوب يشوف شحناته بس. وكل عملية بتتسجّل بالمستخدم والتوقيت.',

    'st.eyebrow': 'من الداخل',
    'st.title': 'تقنيات حديثة ومُجرّبة',

    'admin.eyebrow': 'لوحة الإدارة',
    'admin.title': 'كل شحنة وكل جنيه تحت السيطرة',
    'admin.lead': 'من محافظ المناديب لتسوية الـ COD اليومية — الشركة المالكة بتشوف كل حاجة في مكان واحد.',
    'admin.role': 'إدارة',
    'admin.nav.overview': 'نظرة عامة',
    'admin.nav.shipments': 'الشحنات',
    'admin.nav.drivers': 'المناديب',
    'admin.nav.hubs': 'الهابات',
    'admin.nav.zones': 'الزونات',
    'admin.nav.pricing': 'الأسعار',
    'admin.nav.merchants': 'التجار',
    'admin.nav.cod': 'تسوية COD',
    'admin.nav.returns': 'المرتجعات',
    'admin.nav.wallets': 'محافظ المناديب',
    'admin.nav.reports': 'التقارير',
    'admin.nav.settings': 'الإعدادات',
    'admin.page.title': 'تسوية الـ COD',
    'admin.page.date': 'النهاردة · 26 يونيو 2026 · هاب القاهرة',
    'admin.export': 'تصدير',
    'admin.settle': 'تسوية المتطابق',
    'admin.s.collected': 'محصّل النهاردة',
    'admin.s.expected': 'المتوقع',
    'admin.s.variance': 'الفرق',
    'admin.s.pending': 'مناديب معلّقين',
    'admin.t.driver': 'المندوب',
    'admin.t.orders': 'الأوردرات',
    'admin.t.collected': 'محصّل',
    'admin.t.expected': 'متوقع',
    'admin.t.variance': 'الفرق',
    'admin.t.status': 'الحالة',
    'admin.st.matched': 'متطابق',
    'admin.st.short': 'عجز',
    'admin.st.pending': 'معلّق',

    'cta.title': 'جاهز تحرّك كل شحنة بثقة؟',
    'cta.sub': 'منصة واحدة من الاستلام لتسوية الكاش — ديسباتشر ومندوب وتاجر وإدارة، كلهم مترابطين.',

    'footer.note': 'توصيل — نظام إدارة التوصيل من نيورون. خطة حية بتتطوّر مع المشروع.',

    'mock.active': 'نشطة',
    'mock.ontime': 'في الميعاد',
    'mock.drivers': 'مناديب',
    'mock.out': 'خرجت للتوصيل',
    'mock.delivered': 'تم التسليم',
    'mock.hub': 'في الهاب',
    'mock.failed': 'فشلت',
    'mock.nextstop': 'المحطة التالية',
    'mock.cod': 'تحصيل 250 ج.م',
    'mock.scan': '📷 اسكان الباركود',
  },
};

const DIR = { en: 'ltr', ar: 'rtl' };

function applyLang(lang) {
  const dict = I18N[lang];
  const html = document.documentElement;

  html.setAttribute('lang', lang);
  html.setAttribute('dir', DIR[lang]);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = dict[key];
    if (value === undefined) return;

    if (key === 'meta.title') {
      document.title = value;
    } else if (el.tagName === 'META') {
      el.setAttribute('content', value);
    } else {
      el.textContent = value;
    }
  });

  try { localStorage.setItem('newron-lang', lang); } catch (e) { /* ignore */ }

  if (window.__riderUpdate) window.__riderUpdate();
}

function initLangSwitch() {
  const btn = document.getElementById('langSwitch');
  let current = 'en';
  try {
    const saved = localStorage.getItem('newron-lang');
    if (saved && I18N[saved]) current = saved;
  } catch (e) { /* ignore */ }

  applyLang(current);

  btn.addEventListener('click', () => {
    current = current === 'en' ? 'ar' : 'en';
    applyLang(current);
  });
}

/* Scroll reveal — with per-group stagger */
function initReveal() {
  const selector = '.section__head, .card, .tl, .feature, .stat, .tracking-banner, .note, .chip';
  const targets = Array.from(document.querySelectorAll(selector));
  targets.forEach((el) => el.setAttribute('data-reveal', ''));

  const byParent = new Map();
  targets.forEach((el) => {
    const arr = byParent.get(el.parentElement) || [];
    arr.push(el);
    byParent.set(el.parentElement, arr);
  });
  byParent.forEach((arr) => arr.forEach((el, i) => {
    el.style.transitionDelay = Math.min(i, 6) * 65 + 'ms';
  }));

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((el) => io.observe(el));
}

/* Scroll-driven rider — top-view bike travelling a map route with right-angle turns */
function initRider() {
  const svg = document.getElementById('riderMap');
  const bike = document.getElementById('riderBike');
  const pin = document.getElementById('routePin');
  if (!svg || !bike) return;

  const base = svg.querySelector('.route--base');
  const dash = svg.querySelector('.route--dash');
  let len = 0;
  let ticking = false;

  // Serpentine road: down, right, down, left, down, right, down — like a map route
  function routeD(vw, vh) {
    const pad = Math.max(46, Math.min(vw * 0.08, 140));
    const x0 = pad, x1 = vw - pad;
    const yTop = 50, yBot = vh - 54;
    const r = yBot - yTop;
    const yA = yTop + r * 0.25, yB = yTop + r * 0.5, yC = yTop + r * 0.75;
    return `M ${x0} ${yTop} L ${x0} ${yA} L ${x1} ${yA} L ${x1} ${yB} ` +
           `L ${x0} ${yB} L ${x0} ${yC} L ${x1} ${yC} L ${x1} ${yBot}`;
  }

  function layout() {
    const vw = window.innerWidth, vh = window.innerHeight;
    svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
    const d = routeD(vw, vh);
    base.setAttribute('d', d);
    dash.setAttribute('d', d);
    len = base.getTotalLength();
    if (pin) {
      const end = base.getPointAtLength(len);
      pin.setAttribute('transform', `translate(${end.x} ${end.y})`);
    }
    update();
  }

  function update() {
    if (!len) return;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

    const at = p * len;
    const pt = base.getPointAtLength(at);
    const ahead = base.getPointAtLength(Math.min(len, at + 1.5));
    // bike is drawn facing up (north); +90 aligns it with the travel heading
    const ang = Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180 / Math.PI + 90;

    bike.setAttribute(
      'transform',
      `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${ang.toFixed(1)}) scale(0.85)`
    );
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', layout);
  window.__riderUpdate = update;
  layout();
}

/* Whole-section entrance reveal */
function initSectionReveal() {
  const sections = Array.from(document.querySelectorAll('.hero, .section, .cta'));
  sections.forEach((el) => el.setAttribute('data-section', ''));

  if (!('IntersectionObserver' in window)) {
    sections.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

  sections.forEach((el) => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initLangSwitch();
  initSectionReveal();
  initReveal();
  initRider();
});
