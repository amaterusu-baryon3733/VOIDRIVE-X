(() => {
  'use strict';

  // =========================================================================
  // 1. DATA: 9 PRE-CUTOUT SWORDS, 14 GUNS (5 SNIPERS), 12 REAL CARS, 15 MISSIONS
  // =========================================================================
  const SWORD_IMAGES = {
    crimson:   "assets/images/sword_crimson.png",
    celestial: "assets/images/sword_celestial.png",
    azure:     "assets/images/sword_azure.png",
    dragon:    "assets/images/sword_dragon.png",
    inferno:   "assets/images/sword_inferno.png",
    sakura:    "assets/images/sword_sakura.png",
    flame:     "assets/images/sword_flame.png",
    void:      "assets/images/sword_void.png",
    monarch:   "assets/images/sword_monarch.png"
  };

  const BRAND_LOGOS = { lambo: "assets/images/brand_lambo.png", nissan: "assets/images/brand_nissan.png", mclaren: "assets/images/brand_mclaren.png" };
  const ANIME_SWORDS = [
    { id: 'crimson',   name: 'الظل القرمزي',     dmg: 65,  range: 7.2, cd: 0.24, edge: 0xff2244, price: 0,    skill: 'شق الدم القرمزي',   owned: true,  wScale: 1.45, hScale: 3.15 },
    { id: 'celestial', name: 'الجناح السماوي',   dmg: 78,  range: 7.4, cd: 0.22, edge: 0x38bdf8, price: 500,  skill: 'اندفاعة الجناح',    owned: false, wScale: 1.15, hScale: 3.25 },
    { id: 'azure',     name: 'العاصفة الزرقاء',  dmg: 90,  range: 7.6, cd: 0.21, edge: 0x00b4ff, price: 850,  skill: 'برق العاصفة',       owned: false, wScale: 0.65, hScale: 3.35 },
    { id: 'dragon',    name: 'مخلب التنين',      dmg: 105, range: 7.9, cd: 0.25, edge: 0xffbe0b, price: 1150, skill: 'زئير التنين',       owned: false, wScale: 1.0,  hScale: 3.2  },
    { id: 'inferno',   name: 'ناب الجحيم',       dmg: 120, range: 8.1, cd: 0.24, edge: 0xff5e00, price: 1500, skill: 'انفجار الجحيم',     owned: false, wScale: 0.95, hScale: 3.25 },
    { id: 'sakura',    name: 'الساكورا الدموية', dmg: 135, range: 8.3, cd: 0.19, edge: 0xff2d85, price: 1900, skill: 'عاصفة البتلات',     owned: false, wScale: 1.38, hScale: 3.3  },
    { id: 'flame',     name: 'لهيب القلب',       dmg: 155, range: 8.6, cd: 0.21, edge: 0xff7b00, price: 2400, skill: 'تنين اللهب',        owned: false, wScale: 0.78, hScale: 3.35 },
    { id: 'void',      name: 'الفراغ البنفسجي',  dmg: 175, range: 9.0, cd: 0.20, edge: 0xa855f7, price: 3000, skill: 'موجة الفراغ',       owned: false, wScale: 1.65, hScale: 3.35 },
    { id: 'monarch',   name: 'سيف الهاوية',      dmg: 215, range: 9.8, cd: 0.22, edge: 0xf8fafc, price: 4000, skill: 'حكم العاهل الأسود', owned: false, wScale: 1.35, hScale: 3.55 }
  ];

  const GUN_DEFS = [
    { id: 'glock',   name: 'Glock 19',       cat: 'مسدس',   ico: '🔫', dmg: 28,  cd: 0.18, ammo: 17,  maxAmmo: 17,  pellets: 1, spread: 0.015, color: 0xffd166, price: 0,    owned: true,  recoil: 0.028 },
    { id: 'deagle',  name: 'Desert Eagle',   cat: 'مسدس',   ico: '🦅', dmg: 62,  cd: 0.34, ammo: 7,   maxAmmo: 7,   pellets: 1, spread: 0.012, color: 0xf5b700, price: 250,  owned: false, recoil: 0.065 },
    { id: 'mp5',     name: 'MP5 SMG',        cat: 'رشاش',   ico: '💨', dmg: 20,  cd: 0.075,ammo: 30,  maxAmmo: 30,  pellets: 1, spread: 0.032, color: 0x38bdf8, price: 300,  owned: false, recoil: 0.018 },
    { id: 'vector',  name: 'KRISS Vector',   cat: 'رشاش',   ico: '⚡', dmg: 19,  cd: 0.058,ammo: 33,  maxAmmo: 33,  pellets: 1, spread: 0.038, color: 0x00e5ff, price: 550,  owned: false, recoil: 0.015 },
    { id: 'ak47',    name: 'AK-47',          cat: 'هجوم',   ico: '🔥', dmg: 32,  cd: 0.105,ammo: 30,  maxAmmo: 30,  pellets: 1, spread: 0.028, color: 0xff9f1c, price: 0,    owned: true,  recoil: 0.034 },
    { id: 'm416',    name: 'M416 Tactical',  cat: 'هجوم',   ico: '🛡️', dmg: 29,  cd: 0.088,ammo: 35,  maxAmmo: 35,  pellets: 1, spread: 0.020, color: 0xa3e635, price: 450,  owned: false, recoil: 0.022 },
    { id: 'scarl',   name: 'SCAR-L',         cat: 'هجوم',   ico: '⚙️', dmg: 31,  cd: 0.095,ammo: 30,  maxAmmo: 30,  pellets: 1, spread: 0.022, color: 0xe9c46a, price: 500,  owned: false, recoil: 0.026 },
    { id: 'benelli', name: 'Benelli M4',     cat: 'شوتجن',  ico: '💥', dmg: 25,  cd: 0.56, ammo: 8,   maxAmmo: 8,   pellets: 7, spread: 0.11,  color: 0xff6d00, price: 400,  owned: false, recoil: 0.085 },
    // 5 SNIPERS!
    { id: 'kar98',   name: 'Kar98k Sniper',  cat: 'سنايبر', ico: '🎯', dmg: 155, cd: 0.85, ammo: 5,   maxAmmo: 5,   pellets: 1, spread: 0.002, color: 0xd4a373, price: 350,  owned: false, recoil: 0.09,  isSniper: true, zoom: 19 },
    { id: 'svd',     name: 'Dragunov SVD',   cat: 'سنايبر', ico: '🔭', dmg: 115, cd: 0.42, ammo: 10,  maxAmmo: 10,  pellets: 1, spread: 0.004, color: 0x00e676, price: 650,  owned: false, recoil: 0.06,  isSniper: true, zoom: 22 },
    { id: 'awm',     name: 'AWM Arctic',     cat: 'سنايبر', ico: '❄️', dmg: 260, cd: 0.92, ammo: 5,   maxAmmo: 5,   pellets: 1, spread: 0.001, color: 0x38bdf8, price: 900,  owned: true,  recoil: 0.11,  isSniper: true, zoom: 14 },
    { id: 'barrett', name: 'Barrett .50',    cat: 'سنايبر', ico: '☠️', dmg: 320, cd: 1.05, ammo: 5,   maxAmmo: 5,   pellets: 1, spread: 0.001, color: 0xff3b5c, price: 1400, owned: false, recoil: 0.13,  isSniper: true, zoom: 12 },
    { id: 'rail',    name: 'Laser Railgun',  cat: 'سنايبر', ico: '💎', dmg: 360, cd: 0.88, ammo: 4,   maxAmmo: 4,   pellets: 1, spread: 0.0005,color: 0x00f5d4, price: 2100, owned: false, recoil: 0.09,  isSniper: true, zoom: 10 },
    // HEAVY
    { id: 'rpg',     name: 'RPG-7',          cat: 'ثقيل',   ico: '🚀', dmg: 260, cd: 1.15, ammo: 3,   maxAmmo: 3,   pellets: 1, spread: 0.008, color: 0xff5252, price: 1600, owned: false, explosive: true, recoil: 0.14 },
    { id: 'minigun', name: 'M134 Minigun',   cat: 'ثقيل',   ico: '🌀', dmg: 25,  cd: 0.052,ammo: 150, maxAmmo: 150, pellets: 1, spread: 0.044, color: 0xa855f7, price: 2200, owned: false, recoil: 0.018 }
  ];

  const CAR_PRESETS = [
    { id: 'veneno_silver', name: 'Lamborghini Veneno Grigio', body: 0x9ca3af, accent: 0x0c0e13, trim: 0xff2238, seat: 0x1f2937, topSpeed: 98, accel: 66, len: 6.4, wid: 3.15, height: 1.35, price: 0, owned: true, style: 'veneno', brand: 'lambo', openTop: false },
    { id: 'veneno_red',    name: 'Lamborghini Veneno Rosso',  body: 0xd61f2c, accent: 0x0c0e13, trim: 0xff3b4e, seat: 0x111115, topSpeed: 98, accel: 66, len: 6.4, wid: 3.15, height: 1.35, price: 0, owned: true, style: 'veneno', brand: 'lambo', openTop: true  },
    { id: 'veneno_black',  name: 'Lamborghini Veneno Nero',   body: 0x161920, accent: 0x080a0e, trim: 0x00f5d4, seat: 0x1c1f26, topSpeed: 98, accel: 66, len: 6.4, wid: 3.15, height: 1.35, price: 0, owned: true, style: 'veneno', brand: 'lambo', openTop: true  },
    { id: 'veneno_blue',   name: 'Lamborghini Veneno Blu',    body: 0x0047ff, accent: 0x0a0d16, trim: 0x00e5ff, seat: 0x111827, topSpeed: 98, accel: 66, len: 6.4, wid: 3.15, height: 1.35, price: 0, owned: true, style: 'veneno', brand: 'lambo', openTop: true  },
    { id: 'veneno_white',  name: 'Lamborghini Veneno Bianco', body: 0xf1f5f9, accent: 0x11131a, trim: 0xf5b700, seat: 0xd6c3a5, topSpeed: 98, accel: 66, len: 6.4, wid: 3.15, height: 1.35, price: 0, owned: true, style: 'veneno', brand: 'lambo', openTop: true  },
    { id: 'veneno_green',  name: 'Lamborghini Veneno Verde',  body: 0x55c11a, accent: 0x0d1117, trim: 0xa3e635, seat: 0x111318, topSpeed: 98, accel: 66, len: 6.4, wid: 3.15, height: 1.35, price: 0, owned: true, style: 'veneno', brand: 'lambo', openTop: true  },
    { id: 'gtr_white',     name: 'Nissan GT-R Nismo White',   body: 0xf1f5f9, accent: 0x11131a, trim: 0xe61c24, seat: 0x1f2937, topSpeed: 92, accel: 63, len: 6.2, wid: 2.95, height: 1.62, price: 0, owned: true, style: 'gtr',    brand: 'nissan' },
    { id: 'gtr_black',     name: 'Nissan GT-R Nismo Black',   body: 0x14171f, accent: 0x090b0f, trim: 0xe61c24, seat: 0x1c1f26, topSpeed: 92, accel: 63, len: 6.2, wid: 2.95, height: 1.62, price: 0, owned: true, style: 'gtr',    brand: 'nissan' },
    { id: 'gtr_grey',      name: 'Nissan GT-R Nismo Storm',   body: 0x5f6d7d, accent: 0x0d1117, trim: 0xe61c24, seat: 0x1c1f26, topSpeed: 92, accel: 63, len: 6.2, wid: 2.95, height: 1.62, price: 0, owned: true, style: 'gtr',    brand: 'nissan' },
    { id: 'gtr_silver',    name: 'Nissan GT-R Nismo Silver',  body: 0x9aa2ad, accent: 0x11131a, trim: 0xe61c24, seat: 0x1f2937, topSpeed: 92, accel: 63, len: 6.2, wid: 2.95, height: 1.62, price: 0, owned: true, style: 'gtr',    brand: 'nissan' },
    { id: 'p1_orange',     name: 'McLaren P1 Volcano Orange', body: 0xff5a00, accent: 0x0d1015, trim: 0x00e5ff, topSpeed: 97, accel: 65, len: 6.3, wid: 3.05, height: 1.28, price: 0, owned: true, style: 'p1', brand: 'mclaren' },
    { id: 'p1_yellow',     name: 'McLaren P1 Volcano Yellow', body: 0xffcc00, accent: 0x0d1015, trim: 0xff5a00, topSpeed: 97, accel: 65, len: 6.3, wid: 3.05, height: 1.28, price: 0, owned: true, style: 'p1', brand: 'mclaren' },
    { id: 'p1_purple',     name: 'McLaren P1 Amethyst',       body: 0x3b1259, accent: 0x0a0c10, trim: 0xc026d3, topSpeed: 97, accel: 65, len: 6.3, wid: 3.05, height: 1.28, price: 0, owned: true, style: 'p1', brand: 'mclaren' },
    { id: 'p1_white',      name: 'McLaren P1 Pearl White',    body: 0xf8fafc, accent: 0x11141c, trim: 0x0099ff, topSpeed: 97, accel: 65, len: 6.3, wid: 3.05, height: 1.28, price: 0, owned: true, style: 'p1', brand: 'mclaren' },
    { id: 'p1_silver',     name: 'McLaren P1 Silver Blade',   body: 0xb0b7c3, accent: 0x0d1015, trim: 0xff5a00, topSpeed: 97, accel: 65, len: 6.3, wid: 3.05, height: 1.28, price: 0, owned: true, style: 'p1', brand: 'mclaren' },
    { id: 'p1_black',      name: 'McLaren P1 Stealth Carbon', body: 0x14161c, accent: 0x090a0d, trim: 0x38bdf8, topSpeed: 99, accel: 67, len: 6.3, wid: 3.05, height: 1.28, price: 0, owned: true, style: 'p1', brand: 'mclaren' },
    { id: 'chiron',  name: 'Bugatti Chiron',      body: 0x1d4ed8, accent: 0x0f172a, topSpeed: 88, accel: 58, len: 5.3, wid: 2.8, height: 1.25, price: 0,    owned: true,  style: 'hyper' },
    { id: 'aventa',  name: 'Lamborghini Aventador',body: 0xf5b700, accent: 0x111111, topSpeed: 85, accel: 56, len: 5.5, wid: 2.85,height: 1.18, price: 0,    owned: true,  style: 'hyper' },
    { id: 'gtr',     name: 'Nissan GT-R R35',     body: 0xe5e7eb, accent: 0x111827, topSpeed: 74, accel: 50, len: 5.2, wid: 2.65,height: 1.38, price: 0,    owned: true,  style: 'sport' },
    { id: 'sf90',    name: 'Ferrari SF90',        body: 0xdc2626, accent: 0x111111, topSpeed: 86, accel: 57, len: 5.4, wid: 2.8, height: 1.22, price: 900,  owned: false, style: 'hyper' },
    { id: 'supra',   name: 'Toyota Supra MK4',    body: 0xf97316, accent: 0x111827, topSpeed: 72, accel: 48, len: 5.1, wid: 2.6, height: 1.32, price: 650,  owned: false, style: 'sport' },
    { id: 'gt3',     name: 'Porsche 911 GT3',     body: 0x06b6d4, accent: 0x0f172a, topSpeed: 78, accel: 52, len: 5.0, wid: 2.65,height: 1.30, price: 1100, owned: false, style: 'sport' },
    { id: 'm4',      name: 'BMW M4 Competition',  body: 0x15803d, accent: 0x111111, topSpeed: 70, accel: 46, len: 5.2, wid: 2.65,height: 1.40, price: 750,  owned: false, style: 'sport' },
    { id: 'g63',     name: 'Mercedes G63 AMG',    body: 0x111827, accent: 0xd1d5db, topSpeed: 58, accel: 38, len: 5.6, wid: 2.9, height: 2.1,  price: 1200, owned: false, style: 'suv'   },
    { id: 'charger', name: 'Dodge Charger SRT',   body: 0x7f1d1d, accent: 0x111111, topSpeed: 71, accel: 49, len: 5.5, wid: 2.7, height: 1.44, price: 600,  owned: false, style: 'muscle'},
    { id: 'mustang', name: 'Ford Mustang Shelby', body: 0x1e3a8a, accent: 0xffffff, topSpeed: 73, accel: 50, len: 5.3, wid: 2.65,height: 1.38, price: 700,  owned: false, style: 'muscle'},
    { id: 'police',  name: 'شرطة ميراج Interceptor',body: 0xf8fafc, accent: 0x111827, topSpeed: 72, accel: 48, len: 5.3, wid: 2.65,height: 1.44, price: 950,  owned: false, style: 'sport', isPolice: true },
    { id: 'swat',    name: 'SWAT مدرعة الشرطة',   body: 0x1f2937, accent: 0xf5b700, topSpeed: 50, accel: 30, len: 6.9, wid: 3.3, height: 2.4,  price: 1600, owned: false, style: 'suv'   }
  ];

  const MISSIONS = [
    { id: 'sniper_vip', ico: '🎯', name: 'اغتيال الرئيس من السطح',    desc: 'اصعد برج القناص واقنص الرئيس بالـ AWM أو أي سنايبر.', reward: 2200, color: '#00e676' },
    { id: 'bank1',      ico: '🏦', name: 'سرقة البنك المركزي',        desc: 'ادخل غرفة الخزنة، دافع 12 ثانية ضد الشرطة ثم اهرب.', reward: 2800, color: '#f5b700' },
    { id: 'gang',       ico: '🔫', name: 'تطهير مستودع العصابة',      desc: 'اقضِ على 6 من العصابة داخل المستودع وفوق السطح.',    reward: 1900, color: '#ff3b5c' },
    { id: 'car_theft',  ico: '🏎️', name: 'سرقة Lamborghini Aventador',desc: 'اسرق اللامبورغيني الذهبية وسلّمها إلى الكراج.',        reward: 2400, color: '#00e5ff' },
    { id: 'bank2',      ico: '💎', name: 'سرقة بنك السايبر الكبرى',   desc: 'اخترق خزنة بنك السايبر المحصّنة مع 5 نجوم شرطة.',     reward: 5000, color: '#a855f7' },
    { id: 'arena',      ico: '⚔️', name: 'تحدي زعيم الساموراي',       desc: 'اهزم زعيم الساموراي وحراسه بالسيوف المقصوصة.',        reward: 3200, color: '#ff8f00' },
    { id: 'convoy',     ico: '🚓', name: 'كمين قافلة الشرطة',         desc: 'دمّر فرقة الشرطة الـ 5 في الشارع الرئيسي.',           reward: 2600, color: '#2979ff' },
    { id: 'sniper_run', ico: '🔭', name: 'تحدي القناصة (4 أهداف)',    desc: 'أسقط 4 قناصين فوق أسطح المدينة بسلاح القنص.',        reward: 3400, color: '#38bdf8' },
    { id: 'beach_bust', ico: '🏖️', name: 'مداهمة صفقة الشاطئ',        desc: 'اقضِ على عصابة الشاطئ قرب النخيل والمحيط.',           reward: 2100, color: '#fbbf24' },
    { id: 'swat_hijack',ico: '🛡️', name: 'سرقة مدرعة SWAT',           desc: 'استولِ على المدرعة وأوصلها لكراج المدينة.',           reward: 2900, color: '#94a3b8' },
    { id: 'demolition', ico: '💣', name: 'تفجير مستودع الوقود',       desc: 'صفّ الحراس وفجّر البراميل الحمراء حول المستودع.',     reward: 2300, color: '#ef4444' },
    { id: 'race',       ico: '🏁', name: 'سباق نقاط التفتيش',         desc: 'اعبر 5 نقاط تفتيش سريعة بسيارتك حول المدينة!',        reward: 2700, color: '#10b981' },
    { id: 'stealth',    ico: '🌙', name: 'تصفية الحرس الليلي',        desc: 'تحويل الوقت لليل وتصفية 4 حراس حول الفيلا.',          reward: 2500, color: '#6366f1' },
    { id: 'survival',   ico: '🔥', name: 'صمود الفيلا الآمنة',        desc: 'دافع عن بيتك الآمن ضد هجوم 7 أعداء متتاليين!',        reward: 3800, color: '#f97316' },
    { id: 'turf_war',   ico: '☠️', name: 'حرب العصابات الكبرى',       desc: 'معركة شاملة ضد زعيمين و8 مقاتلين في وسط المدينة.',    reward: 6500, color: '#ec4899' },
    { id: 'catch_cats', ico: '🐱', name: 'القبض على القطط الهاربة (صعبة جداً)', desc: '5 قطط سريعة جداً تهرب وتناور حول المباني — امسكهم كلهم!', reward: 4200, color: '#f472b6' },
    { id: 'catch_dogs', ico: '🐕', name: 'القبض على الكلاب السريعة (مستحيلة)',  desc: '5 كلاب طليقة أسرع من الجري العادي وتغيّر اتجاهها فجأة!', reward: 4800, color: '#fbbf24' },
    { id: 'gp_lap',     ico: '🏎️', name: 'سباق الحلبة الكبرى (2 لفة)',        desc: 'ادخل الحلبة الضخمة وتحدى نفسك في لفتين كاملتين ضد الوقت!', reward: 5500, color: '#00e5ff' },
    { id: 'rooftop_vip',ico: '🏢', name: 'مطاردة الزعيم فوق الأسطح',          desc: 'اصعد سلالم المباني وصفِّ زعيم العصابة الهارب بالسطح!', reward: 3600, color: '#a855f7' },
    { id: 'mega_heist', ico: '👑', name: 'السطو الأسطوري على المدينة',        desc: 'اقضِ على 10 حراس وزعيم واحد في أضخم عملية سطو بالمدينة!', reward: 8000, color: '#f5b700' }
  ];

  const safeStorage = {
    get(k, d) { try { const v = localStorage.getItem(k); return v !== null ? v : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, String(v)); } catch {} }
  };
  const $ = id => document.getElementById(id);
  const canvas = $('game-canvas');
  const minimapCanvas = $('minimap');
  const minimapCtx = minimapCanvas.getContext('2d');

  // =========================================================================
  // 2. AUDIO ENGINE (GUNS, SNIPER CRACK, SWORD CLANG, SHELL CLINK, SIREN)
  // =========================================================================
  const AudioEngine = {
    ctx: null, muted: false, engineOsc: null, engineGain: null, sirenTimer: 0, sirenHigh: false,
    unlock() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          this.ctx = new AC();
          const osc = this.ctx.createOscillator(), gain = this.ctx.createGain(), f = this.ctx.createBiquadFilter();
          osc.type = 'sawtooth'; osc.frequency.value = 50; f.type = 'lowpass'; f.frequency.value = 240; gain.gain.value = 0;
          osc.connect(f); f.connect(gain); gain.connect(this.ctx.destination); osc.start();
          this.engineOsc = osc; this.engineGain = gain;
        }
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    },
    setMuted(m) {
      this.muted = m;
      if (this.engineGain && this.ctx) this.engineGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05);
      $('btn-mute').textContent = m ? '🔇' : '🔊';
    },
    tone(f1, f2, dur, type = 'triangle', vol = 0.12) {
      if (!this.ctx || this.muted) return;
      const now = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(f1, now);
      if (f1 !== f2) o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), now + dur);
      g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(g); g.connect(this.ctx.destination); o.start(now); o.stop(now + dur + 0.02);
    },
    noise(dur, vol = 0.16, lp = 1600) {
      if (!this.ctx || this.muted) return;
      const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const s = this.ctx.createBufferSource(); s.buffer = buf;
      const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp;
      const g = this.ctx.createGain(), now = this.ctx.currentTime;
      g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      s.connect(f); f.connect(g); g.connect(this.ctx.destination); s.start(now);
    },
    shoot(g) {
      if (g.isSniper) { this.noise(0.32, 0.3, 3600); this.tone(1250, 75, 0.28, 'sawtooth', 0.2); }
      else if (g.explosive) { this.noise(0.4, 0.26, 850); this.tone(240, 50, 0.36, 'sawtooth', 0.18); }
      else if (g.cat === 'شوتجن') { this.noise(0.28, 0.32, 1500); this.tone(155, 36, 0.24, 'sawtooth', 0.18); }
      else if (g.id === 'minigun') { this.noise(0.055, 0.14, 3000); this.tone(230, 90, 0.05, 'square', 0.06); }
      else { this.noise(0.088, 0.19, 2700); this.tone(280, 78, 0.075, 'sawtooth', 0.1); }
      setTimeout(() => this.tone(4200, 3000, 0.04, 'sine', 0.025), 90 + Math.random() * 60);
    },
    slash(comboStep = 0) {
      this.noise(0.15, 0.2, 3400);
      this.tone(620 + comboStep * 140, 140, 0.16, 'sine', 0.14);
    },
    swordHit() {
      this.tone(1800, 520, 0.12, 'triangle', 0.16);
      this.noise(0.09, 0.22, 4200);
    },
    explosion() { this.noise(0.62, 0.36, 620); this.tone(115, 22, 0.6, 'sawtooth', 0.22); },
    hit(crit) { this.tone(crit ? 1320 : 920, crit ? 1880 : 1340, 0.06, 'sine', crit ? 0.12 : 0.08); },
    pickup() { this.tone(600, 1020, 0.09, 'triangle', 0.1); setTimeout(() => this.tone(900, 1440, 0.13, 'triangle', 0.09), 65); },
    buy() { this.tone(540, 820, 0.09, 'triangle', 0.12); setTimeout(() => this.tone(820, 1240, 0.14, 'triangle', 0.12), 70); },
    reload() { this.tone(400, 260, 0.06, 'square', 0.07); setTimeout(() => this.tone(620, 880, 0.08, 'square', 0.07), 220); },
    lightning() { this.noise(0.18, 0.25, 4800); this.tone(1600, 220, 0.16, 'sawtooth', 0.14); },
    shuriken() { this.noise(0.1, 0.16, 4200); this.tone(1200, 2200, 0.08, 'sine', 0.08); },
    flipWhoosh() { this.noise(0.16, 0.18, 2800); this.tone(360, 880, 0.14, 'triangle', 0.1); },
    clashRing() { this.tone(2400, 1480, 0.22, 'sine', 0.16); this.tone(3100, 1900, 0.18, 'triangle', 0.1); this.noise(0.12, 0.24, 5200); },
    carDoor() { this.tone(180, 95, 0.12, 'triangle', 0.15); },
    updateEngine(spd, driving, nitro) {
      if (!this.ctx || !this.engineGain || !this.engineOsc) return;
      const now = this.ctx.currentTime;
      if (!driving || this.muted || state.mode !== 'playing') { this.engineGain.gain.setTargetAtTime(0, now, 0.08); return; }
      this.engineOsc.frequency.setTargetAtTime(48 + spd * 2.8 + (nitro ? 48 : 0), now, 0.06);
      this.engineGain.gain.setTargetAtTime(0.04 + Math.min(0.048, spd * 0.001), now, 0.08);
    },
    tickAmbient(dt, wanted) {
      if (!this.ctx || this.muted || state.mode !== 'playing') return;
      if (wanted >= 2) {
        this.sirenTimer -= dt;
        if (this.sirenTimer <= 0) { this.sirenTimer = 0.42; this.sirenHigh = !this.sirenHigh; this.tone(this.sirenHigh ? 780 : 590, this.sirenHigh ? 760 : 570, 0.36, 'sine', 0.022); }
      }
    }
  };

  // =========================================================================
  // 3. THREE.JS HIGH-QUALITY RENDERER (ACES TONE MAPPING + LIGHTING)
  // =========================================================================
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x8ab8dc);
  scene.fog = new THREE.FogExp2(0xa3c6e0, 0.00055);

  const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.15, 3600);
  const QUALITY_PRESETS = [
    { key: 'perf', label: '⚡ أداء', pixelRatio: 1.0, shadows: false, shadowSize: 512, chunkDist: 1, maxParticles: 45 },
    { key: 'bal',  label: '⚖️ متوازن', pixelRatio: 1.25, shadows: true, shadowSize: 512, chunkDist: 1, maxParticles: 70 },
    { key: 'high', label: '✨ عالي', pixelRatio: 1.5, shadows: true, shadowSize: 1024, chunkDist: 2, maxParticles: 110 }
  ];
  let qualityIdx = 0;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUALITY_PRESETS[qualityIdx].pixelRatio));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = QUALITY_PRESETS[qualityIdx].shadows;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  if (THREE.ACESFilmicToneMapping) { renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08; }

  const hemiLight = new THREE.HemisphereLight(0xfff5e4, 0x3b4252, 1.2); scene.add(hemiLight);
  const dirLight = new THREE.DirectionalLight(0xfff1d6, 1.4);
  dirLight.position.set(85, 140, -75); dirLight.castShadow = QUALITY_PRESETS[qualityIdx].shadows;
  dirLight.shadow.mapSize.width = 512; dirLight.shadow.mapSize.height = 512;
  const sd = 125;
  dirLight.shadow.camera.left = -sd; dirLight.shadow.camera.right = sd; dirLight.shadow.camera.top = sd; dirLight.shadow.camera.bottom = -sd;
  scene.add(dirLight);

  
  // Procedural glossy sky/city reflection map for realistic metallic car paint!
  (function buildEnvMap() {
    const ec = document.createElement('canvas'); ec.width = 256; ec.height = 128;
    const ex = ec.getContext('2d');
    const gr = ex.createLinearGradient(0, 0, 0, 128);
    gr.addColorStop(0.0, '#1e3a8a'); gr.addColorStop(0.38, '#60a5fa');
    gr.addColorStop(0.5, '#fef3c7'); gr.addColorStop(0.55, '#334155'); gr.addColorStop(1.0, '#0f172a');
    ex.fillStyle = gr; ex.fillRect(0, 0, 256, 128);
    ex.fillStyle = 'rgba(255,255,255,0.45)'; ex.fillRect(30, 38, 60, 12); ex.fillRect(150, 30, 50, 10);
    const et = new THREE.CanvasTexture(ec);
    et.mapping = THREE.EquirectangularReflectionMapping;
    scene.environment = et;
  })();

  const muzzleLight = new THREE.PointLight(0xffb703, 0, 20); scene.add(muzzleLight);

  function cycleQuality() {
    qualityIdx = (qualityIdx + 1) % QUALITY_PRESETS.length;
    const q = QUALITY_PRESETS[qualityIdx];
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pixelRatio));
    renderer.shadowMap.enabled = q.shadows;
    dirLight.castShadow = q.shadows;
    dirLight.shadow.mapSize.width = q.shadowSize;
    dirLight.shadow.mapSize.height = q.shadowSize;
    if (dirLight.shadow.map) { dirLight.shadow.map.dispose(); dirLight.shadow.map = null; }
    const b = $('btn-quality'); if (b) b.textContent = q.label;
    showToast(`🎮 وضع الرسوميات: ${q.label}`);
  }
  if ($('btn-quality')) $('btn-quality').addEventListener('click', cycleQuality);

  const streetLampBulbs = [];

  const rainCount = 950;
  const rainGeo = new THREE.BufferGeometry();
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) { rainPos[i*3] = (Math.random()-0.5)*140; rainPos[i*3+1] = Math.random()*55; rainPos[i*3+2] = (Math.random()-0.5)*140; }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainPoints = new THREE.Points(rainGeo, new THREE.PointsMaterial({ color: 0xcfe8ff, size: 0.36, transparent: true, opacity: 0.72 }));
  rainPoints.visible = false; scene.add(rainPoints);

  const sunMesh = new THREE.Mesh(new THREE.SphereGeometry(12, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffe082, fog: false }));
  scene.add(sunMesh);

  // =========================================================================
  // 4. PRE-CUTOUT TRANSPARENT SWORDS + REALISTIC GUNS
  // =========================================================================
  const textureLoader = new THREE.TextureLoader();
  const swordTextures = {};
  Object.keys(SWORD_IMAGES).forEach(id => {
    const tex = textureLoader.load(SWORD_IMAGES[id]);
    tex.colorSpace = THREE.SRGBColorSpace || THREE.sRGBEncoding;
    swordTextures[id] = tex;
  });

  const logoTextures = {
    lambo: textureLoader.load(BRAND_LOGOS.lambo),
    nissan: textureLoader.load(BRAND_LOGOS.nissan),
    mclaren: textureLoader.load(BRAND_LOGOS.mclaren)
  };
  function createCutoutSword3D(def) {
    const g = new THREE.Group();
    const plane = new THREE.Mesh(
      new THREE.PlaneGeometry(def.wScale, def.hScale),
      new THREE.MeshBasicMaterial({ map: swordTextures[def.id], transparent: true, alphaTest: 0.12, side: THREE.DoubleSide })
    );
    plane.position.set(0, def.hScale * 0.36, 0);
    g.add(plane);
    const spine = new THREE.Mesh(
      new THREE.BoxGeometry(0.045, def.hScale * 0.65, 0.045),
      new THREE.MeshBasicMaterial({ color: def.edge, transparent: true, opacity: 0.65 })
    );
    spine.position.set(0, def.hScale * 0.44, -0.02); g.add(spine);
    return g;
  }

  function createRealisticGun3D(def) {
    const g = new THREE.Group();
    const metal = new THREE.MeshStandardMaterial({ color: 0x1e242e, metalness: 0.85, roughness: 0.25 });
    const poly = new THREE.MeshStandardMaterial({ color: 0x2d333d, roughness: 0.7 });
    const accent = new THREE.MeshBasicMaterial({ color: def.color });
    const len = def.isSniper ? 2.0 : def.explosive ? 1.7 : def.cat === 'مسدس' ? 0.65 : 1.2;

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, len * 0.62), metal); body.position.set(0, 0.1, len * 0.22); g.add(body);
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(def.explosive ? 0.11 : 0.036, def.explosive ? 0.11 : 0.036, len * 0.6, 8), metal);
    barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 0.15, len * 0.72); g.add(barrel);
    const grip = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.3, 0.14), poly); grip.position.set(0, -0.1, 0.04); grip.rotation.x = 0.26; g.add(grip);
    if (def.cat !== 'مسدس') { const st = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.18, 0.42), poly); st.position.set(0, 0.06, -0.26); g.add(st); }
    if (def.isSniper) {
      const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.62, 10), metal);
      sc.rotation.x = Math.PI / 2; sc.position.set(0, 0.29, 0.26); g.add(sc);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.052, 8), accent); lens.position.set(0, 0.29, 0.57); g.add(lens);
    }
    const sight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.18), accent); sight.position.set(0, 0.22, len * 0.35); g.add(sight);

    const flash = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.74, 6), new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.92 }));
    flash.rotation.x = Math.PI / 2; flash.position.set(0, 0.15, len + 0.24); flash.visible = false; g.add(flash);
    g.userData.muzzleFlash = flash;
    return g;
  }

  // Soft contact shadow disc helper
  function addContactShadow(parent, rx = 1.0, rz = 1.0) {
    const s = new THREE.Mesh(new THREE.CircleGeometry(1, 16), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.36, depthWrite: false }));
    s.rotation.x = -Math.PI / 2; s.position.y = 0.06; s.scale.set(rx, rz, 1); parent.add(s);
  }

  // =========================================================================
  // 5. ARTICULATED CHARACTER BUILDER (HERO, ENEMIES, KILLABLE PEDESTRIANS)
  // =========================================================================
  function createHeroMesh(colors, scale = 1, isPlayer = false) {
    const root = new THREE.Group();
    const mat = (c, r = 0.5, m = 0.1) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
    addContactShadow(root, isPlayer ? 0.95 : 0.8, isPlayer ? 0.95 : 0.8);

    const torso = new THREE.Group(); torso.position.y = 1.02; root.add(torso);
    // Athletic tapered chest & waist
    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.3, 0.42, 10), mat(colors.pants, 0.7));
    waist.scale.set(1.22, 1, 0.72); waist.position.y = 0.18; waist.castShadow = true; torso.add(waist);
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.35, 0.84, 10), mat(colors.shirt, 0.48, 0.15));
    chest.scale.set(1.16, 1, 0.68); chest.position.y = 0.74; chest.castShadow = true; torso.add(chest);

    // KAIROS (Free Fire Paradox) — Metallic Silver Chest + Back Exoskeleton Spine + Purple Aura!
    let kairosAura = null;
    if (isPlayer) {
      const silverM = mat(0xd8dde8, 0.22, 0.88);
      const darkSuit = mat(0x161224, 0.52, 0.18);
      const purpGlow = new THREE.MeshBasicMaterial({ color: 0xc026d3, transparent: true, opacity: 0.5 });

      // Front geometric metallic silver chest ribs & V-plates
      const fPlate = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.72, 0.12), silverM);
      fPlate.position.set(0, 0.78, 0.28); torso.add(fPlate);
      [-0.22, 0.22].forEach(sx => {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.62, 0.14), darkSuit);
        rib.position.set(sx, 0.76, 0.31); rib.rotation.z = sx > 0 ? -0.35 : 0.35; torso.add(rib);
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.34, 0.58), silverM);
        strap.position.set(sx * 1.15, 1.12, 0); torso.add(strap);
      });
      // Iconic Back Diamond-Spine Chrome Armor Plate (matching rear reference!)
      const bPlate = new THREE.Mesh(new THREE.OctahedronGeometry(0.36, 0), silverM);
      bPlate.scale.set(0.85, 1.35, 0.36); bPlate.position.set(0, 0.8, -0.3); torso.add(bPlate);
      const bSpine = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.78, 0.12), silverM);
      bSpine.position.set(0, 0.7, -0.32); torso.add(bSpine);

      // High dark collar + Tactical Belt with Silver Winged V-Buckle + Hip Holsters
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.32, 0.24, 10), darkSuit);
      collar.position.y = 1.24; torso.add(collar);
      const belt = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.13, 0.54), mat(0x0c0e14, 0.4, 0.3));
      belt.position.y = 0.22; torso.add(belt);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.12), silverM);
      buckle.position.set(0, 0.22, 0.27); torso.add(buckle);
      [-0.46, 0.46].forEach(hx => {
        const hol = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36, 0.28), mat(0x1b152a, 0.55));
        hol.position.set(hx, 0.06, 0.0); torso.add(hol);
      });

      // EPIC ANIME AURA — Layered rising purple/cyan flame shell + ground energy ring!
      kairosAura = new THREE.Group();
      const groundAura = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.45, 28), new THREE.MeshBasicMaterial({ color: 0xc026d3, transparent: true, opacity: 0.55, side: THREE.DoubleSide }));
      groundAura.rotation.x = -Math.PI / 2; groundAura.position.y = -0.92; kairosAura.add(groundAura);
      const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.72, 24), new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.65, side: THREE.DoubleSide }));
      innerRing.rotation.x = -Math.PI / 2; innerRing.position.y = -0.9; kairosAura.add(innerRing);
      const flameShell = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 1.22, 3.0, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false }));
      flameShell.position.y = 0.55; kairosAura.add(flameShell);
      torso.add(kairosAura);
    }

    // Neck & Sculpted Head
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.22, 8), mat(colors.skin, 0.6));
    neck.position.y = 1.24; torso.add(neck);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.365, 14, 12), mat(isPlayer ? 0x1e192b : colors.skin, isPlayer ? 0.5 : 0.55));
    head.scale.set(0.92, 1.04, 0.96); head.position.y = 1.58; head.castShadow = !isPlayer; torso.add(head);

    // Kairos (Free Fire Paradox) — SCULPTED METALLIC SILVER SKULL MASK + Glowing Purple Eyes!
    if (isPlayer) {
      const chromeSilver = mat(0xe6ebf5, 0.16, 0.92);
      const darkSilver = mat(0xb6bfd0, 0.24, 0.86);
      const maskVoid = new THREE.MeshBasicMaterial({ color: 0x120b1e });
      const purpleEyeMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });

      const blondeHair = new THREE.Mesh(new THREE.SphereGeometry(0.382, 14, 10, 0, Math.PI*2, 0, Math.PI*0.52), mat(0xebd89b, 0.72));
      blondeHair.position.set(0, 1.66, -0.02); torso.add(blondeHair);
      const purpleStrap = new THREE.Mesh(new THREE.TorusGeometry(0.365, 0.042, 6, 18), new THREE.MeshBasicMaterial({ color: 0x9333ea }));
      purpleStrap.rotation.x = Math.PI / 2 + 0.12; purpleStrap.position.set(0, 1.64, -0.02); torso.add(purpleStrap);

      const maskDome = new THREE.Mesh(new THREE.SphereGeometry(0.375, 14, 12, -Math.PI*0.42, Math.PI*0.84, Math.PI*0.18, Math.PI*0.66), chromeSilver);
      maskDome.rotation.y = Math.PI / 2;
      maskDome.scale.set(1.04, 1.04, 0.98);
      maskDome.position.set(0, 1.56, 0.05);
      torso.add(maskDome);

      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.11, 0.18), chromeSilver);
      brow.position.set(0, 1.66, 0.30); torso.add(brow);
      [-0.27, 0.27].forEach(cx => {
        const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.30, 0.22), darkSilver);
        cheek.position.set(cx, 1.51, 0.24);
        cheek.rotation.z = cx > 0 ? -0.28 : 0.28;
        cheek.rotation.y = cx > 0 ? -0.26 : 0.26;
        torso.add(cheek);
      });
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.22, 0.24), chromeSilver);
      jaw.position.set(0, 1.32, 0.26); torso.add(jaw);
      const teethStrip = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.07, 0.06), maskVoid);
      teethStrip.position.set(0, 1.35, 0.375); torso.add(teethStrip);
      const nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.11, 4), maskVoid);
      nose.position.set(0, 1.46, 0.385); nose.rotation.z = Math.PI; torso.add(nose);
      [-0.135, 0.135].forEach((ex, idx) => {
        const socket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.12, 0.06), maskVoid);
        socket.position.set(ex, 1.56, 0.355); socket.rotation.z = idx === 0 ? -0.2 : 0.2; torso.add(socket);
        const eye = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.068, 0.07), purpleEyeMat);
        eye.position.set(ex, 1.56, 0.385); eye.rotation.z = idx === 0 ? -0.2 : 0.2; torso.add(eye);
      });
    } else {
      const hair = new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8, 0, Math.PI*2, 0, Math.PI*0.58), mat(colors.hair, 0.7));
      hair.position.set(0, 1.65, -0.02); torso.add(hair);
      const eyeMat = new THREE.MeshBasicMaterial({ color: colors.eyes || 0x111111 });
      const eL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.05), eyeMat); eL.position.set(-0.14, 1.58, 0.35); torso.add(eL);
      const eR = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.05), eyeMat); eR.position.set(0.14, 1.58, 0.35); torso.add(eR);
    }

    // Smooth cylindrical articulated arms + tactical gloves
    const armLPivot = new THREE.Group(); armLPivot.position.set(-0.56, 1.04, 0); torso.add(armLPivot);
    const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.11, 0.86, 8), mat(colors.shirt, 0.52));
    armL.position.y = -0.4; armL.castShadow = true; armLPivot.add(armL);
    const gloveL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), mat(isPlayer ? 0x111318 : colors.skin, 0.7));
    gloveL.position.y = -0.84; armLPivot.add(gloveL);

    const armRPivot = new THREE.Group(); armRPivot.position.set(0.56, 1.04, 0); torso.add(armRPivot);
    const armR = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.11, 0.86, 8), mat(colors.shirt, 0.52));
    armR.position.y = -0.4; armR.castShadow = true; armRPivot.add(armR);
    const gloveR = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), mat(isPlayer ? 0x111318 : colors.skin, 0.7));
    gloveR.position.y = -0.84; armRPivot.add(gloveR);

    const weaponMount = new THREE.Group(); weaponMount.position.set(0, -0.86, 0.14); armRPivot.add(weaponMount);
    const swordObj = createCutoutSword3D(ANIME_SWORDS[colors.swordIdx || 0]); swordObj.rotation.set(0.65, 0, 0); weaponMount.add(swordObj);
    const gunObj = createRealisticGun3D(GUN_DEFS[colors.gunIdx || 4]); gunObj.visible = false; weaponMount.add(gunObj);

    // Athletic tapered legs + knee pads + combat boots
    const legLPivot = new THREE.Group(); legLPivot.position.set(-0.22, 1.0, 0); root.add(legLPivot);
    const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.13, 0.84, 8), mat(colors.pants, 0.65));
    legL.position.y = -0.42; legL.castShadow = true; legLPivot.add(legL);
    const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.38), mat(0x111318, 0.5, 0.2));
    bootL.position.set(0, -0.89, 0.05); legLPivot.add(bootL);
    if (isPlayer) {
      const kL = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.12), mat(0x272d3a, 0.4, 0.4));
      kL.position.set(0, -0.48, 0.13); legLPivot.add(kL);
    }

    const legRPivot = new THREE.Group(); legRPivot.position.set(0.22, 1.0, 0); root.add(legRPivot);
    const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.13, 0.84, 8), mat(colors.pants, 0.65));
    legR.position.y = -0.42; legR.castShadow = true; legRPivot.add(legR);
    const bootR = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.38), mat(0x111318, 0.5, 0.2));
    bootR.position.set(0, -0.89, 0.05); legRPivot.add(bootR);
    if (isPlayer) {
      const kR = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.12), mat(0x272d3a, 0.4, 0.4));
      kR.position.set(0, -0.48, 0.13); legRPivot.add(kR);
    }

    root.scale.setScalar(scale);
    root.userData = { torso, armLPivot, armRPivot, legLPivot, legRPivot, weaponMount, swordObj, gunObj, kairosAura };
    return root;
  }

  const playerMesh = createHeroMesh({ shirt: 0x1b152a, skin: 0xe5b89a, hair: 0xebd89b, pants: 0x24173c, eyes: 0xe879f9, swordIdx: 0 }, 1.06, true);
  scene.add(playerMesh);

  const fpGroup = new THREE.Group(); fpGroup.position.set(0.56, -0.48, -0.9); fpGroup.visible = false;
  let fpSword = createCutoutSword3D(ANIME_SWORDS[0]); fpSword.scale.setScalar(0.52); fpSword.rotation.set(-0.18, 0.12, 0.25); fpGroup.add(fpSword);
  let fpGun = createRealisticGun3D(GUN_DEFS[4]); fpGun.scale.setScalar(0.76); fpGun.position.set(-0.08, 0.08, -0.1); fpGun.rotation.set(0, Math.PI, 0); fpGun.visible = false; fpGroup.add(fpGun);
  camera.add(fpGroup); scene.add(camera);

  function rebuildPlayerSword(idx) {
    const def = ANIME_SWORDS[idx];
    playerMesh.userData.weaponMount.remove(playerMesh.userData.swordObj);
    const ns = createCutoutSword3D(def); ns.rotation.set(0.65, 0, 0); ns.visible = state.activeSlot === 0;
    playerMesh.userData.weaponMount.add(ns); playerMesh.userData.swordObj = ns;
    fpGroup.remove(fpSword);
    fpSword = createCutoutSword3D(def); fpSword.scale.setScalar(0.52); fpSword.rotation.set(-0.18, 0.12, 0.25); fpSword.visible = state.activeSlot === 0;
    fpGroup.add(fpSword);
  }
  function rebuildPlayerGun(def) {
    playerMesh.userData.weaponMount.remove(playerMesh.userData.gunObj);
    const ng = createRealisticGun3D(def); ng.visible = state.activeSlot > 0;
    playerMesh.userData.weaponMount.add(ng); playerMesh.userData.gunObj = ng;
    fpGroup.remove(fpGun);
    fpGun = createRealisticGun3D(def); fpGun.scale.setScalar(0.76); fpGun.position.set(-0.08, 0.08, -0.1); fpGun.rotation.set(0, Math.PI, 0); fpGun.visible = state.activeSlot > 0;
    fpGroup.add(fpGun);
  }

  // =========================================================================
  // 6. WORLD: HIGH-DETAIL CITY, ANTI-CLIPPING WALLS, ENTERABLE BUILDINGS & ROOFS
  // =========================================================================
  const WORLD_HALF = 5600; // 100x AREA MEGA CITY (11.2km x 11.2km)!
  const MEGA_TRACK_CX = 1100, MEGA_TRACK_CZ = -400, MEGA_TRACK_RX = 520, MEGA_TRACK_RZ = 760, MEGA_TRACK_W = 46;
  const wallColliders = [];
  const walkSurfaces = [];
  const props = [], pickups = [], checkpointMeshes = [];

  const LANDMARKS = [
    { id: 'safehouse', type: 'house',  name: 'فيلا اللاعب الآمنة (دخول + سطح)', x: -34, z: 32,  color: 0x00e676 },
    { id: 'shop1',     type: 'shop',   name: 'متجر الأسلحة (دخول)',            x: 34,  z: 32,  color: 0x00e5ff },
    { id: 'garage',    type: 'garage', name: 'كراج العربيات (28 عربية)',       x: -34, z: -34, color: 0xf5b700 },
    { id: 'bank1',     type: 'bank',   name: 'البنك المركزي (خزنة)',           x: 36,  z: -34, color: 0xf5b700, reward: 2800, dur: 12 },
    { id: 'tower',     type: 'tower',  name: 'برج القناص (اصعد السطح)',        x: 0,   z: -52, color: 0x00e676 },
    { id: 'gang_wh',   type: 'gang',   name: 'مستودع العصابة (دخول + سطح)',    x: 82,  z: 18,  color: 0xff3b5c },
    { id: 'bank2',     type: 'bank',   name: 'بنك السايبر (خزنة)',             x: -96, z: -96, color: 0xa855f7, reward: 5000, dur: 15 },
    { id: 'arena',     type: 'arena',  name: 'حلبة التحديات',                  x: 0,   z: -115,color: 0xff8f00 }
  ];

  function makeTex(size, drawFn, rx = 1, ry = 1) {
    const c = document.createElement('canvas'); c.width = size; c.height = size;
    drawFn(c.getContext('2d'), size);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
    return t;
  }

  function addBoxWall(cx, cy, cz, w, h, d, mat, cast = true) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(cx, cy, cz); m.castShadow = cast; m.receiveShadow = true; scene.add(m);
    wallColliders.push({ minX: cx - w/2, maxX: cx + w/2, minZ: cz - d/2, maxZ: cz + d/2, minY: cy - h/2, maxY: cy + h/2 });
    return m;
  }

  function addRampSurface(x, z, w, len, y0, y1, dir, mat) {
    const dy = y1 - y0, slopeLen = Math.hypot(len, dy), angle = Math.atan2(dy, len);
    const meshLen = (dir === 'e' || dir === 'w') ? slopeLen : w;
    const meshWid = (dir === 'e' || dir === 'w') ? w : slopeLen;
    const ramp = new THREE.Mesh(new THREE.BoxGeometry(meshLen, 0.35, meshWid), mat);
    ramp.position.set(x, (y0 + y1)/2 - 0.15, z);
    if (dir === 'n') ramp.rotation.x = angle;
    else if (dir === 's') ramp.rotation.x = -angle;
    else if (dir === 'e') ramp.rotation.z = angle;
    else if (dir === 'w') ramp.rotation.z = -angle;
    ramp.castShadow = true; ramp.receiveShadow = true; scene.add(ramp);
    const bw = (dir === 'e' || dir === 'w') ? len : w, bd = (dir === 'e' || dir === 'w') ? w : len;
    walkSurfaces.push({ minX: x - bw/2 - 0.3, maxX: x + bw/2 + 0.3, minZ: z - bd/2 - 0.3, maxZ: z + bd/2 + 0.3, isRamp: true, dir, y0, y1 });
  }

  function buildEnterableBuilding({ x, z, w = 22, d = 18, h = 8.5, wallColor = 0x2f3644, roofColor = 0x3c4352, trimColor = 0xf5b700, floorColor = 0x565e6d, rampSide = 'east' }) {
    const t = 1.0; // Thicker walls to prevent clipping!
    const wMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.62 });
    const rMat = new THREE.MeshStandardMaterial({ color: roofColor, roughness: 0.8 });
    const fMat = new THREE.MeshStandardMaterial({ color: floorColor, roughness: 0.58 });
    const tMat = new THREE.MeshBasicMaterial({ color: trimColor });
    const doorW = 6.4, doorH = 4.9;

    const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.35, d), fMat); floor.position.set(x, 0.17, z); floor.receiveShadow = true; scene.add(floor);
    addBoxWall(x, h/2, z - d/2 + t/2, w, h, t, wMat);
    addBoxWall(x - w/2 + t/2, h/2, z, t, h, d, wMat);
    addBoxWall(x + w/2 - t/2, h/2, z, t, h, d, wMat);
    const sideW = (w - doorW) / 2;
    addBoxWall(x - doorW/2 - sideW/2, h/2, z + d/2 - t/2, sideW, h, t, wMat);
    addBoxWall(x + doorW/2 + sideW/2, h/2, z + d/2 - t/2, sideW, h, t, wMat);
    addBoxWall(x, h - (h - doorH)/2, z + d/2 - t/2, doorW, h - doorH, t, wMat);

    const dfTop = new THREE.Mesh(new THREE.BoxGeometry(doorW + 0.9, 0.4, 1.3), tMat); dfTop.position.set(x, doorH + 0.15, z + d/2 - t/2); scene.add(dfTop);

    const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 0.6, 0.6, d + 0.6), rMat); roof.position.set(x, h + 0.28, z); roof.castShadow = true; roof.receiveShadow = true; scene.add(roof);
    walkSurfaces.push({ minX: x - w/2 - 0.5, maxX: x + w/2 + 0.5, minZ: z - d/2 - 0.5, maxZ: z + d/2 + 0.5, isRamp: false, y: h + 0.58 });

    const rimH = 1.1;
    addBoxWall(x, h + 0.58 + rimH/2, z - d/2, w, rimH, 0.55, wMat, false);
    addBoxWall(x, h + 0.58 + rimH/2, z + d/2, w, rimH, 0.55, wMat, false);
    if (rampSide !== 'west') addBoxWall(x - w/2, h + 0.58 + rimH/2, z, 0.55, rimH, d, wMat, false);
    if (rampSide !== 'east') addBoxWall(x + w/2, h + 0.58 + rimH/2, z, 0.55, rimH, d, wMat, false);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 0.9, 0.25, d + 0.9), tMat); trim.position.set(x, h + 0.6, z); scene.add(trim);
    // Fixed Staircase: ramp fits cleanly alongside the building + wide landing platform directly onto the roof!
    const rampLen = Math.max(d, h * 1.45);
    const stairMat = new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.65 });
    const landingW = 5.4, landingD = 6.4;
    const rxPos = rampSide === 'east' ? (x + w/2 + 2.7) : (x - w/2 - 2.7);
    const rampTopZ = z - d/2 + landingD/2;
    const rampStartZ = rampTopZ + rampLen;
    addRampSurface(rxPos, (rampStartZ + rampTopZ) / 2, 4.8, rampLen, 0.0, h + 0.58, 'n', stairMat);
    // Solid flat rooftop landing deck connecting ramp top straight onto the roof slab!
    const landMesh = new THREE.Mesh(new THREE.BoxGeometry(landingW, 0.45, landingD), new THREE.MeshStandardMaterial({ color: trimColor, roughness: 0.5 }));
    landMesh.position.set(rxPos, h + 0.36, rampTopZ - landingD/2 + 1.0); landMesh.receiveShadow = true; scene.add(landMesh);
    walkSurfaces.push({
      minX: Math.min(rxPos - landingW/2, x - w/2), maxX: Math.max(rxPos + landingW/2, x + w/2),
      minZ: rampTopZ - landingD + 0.2, maxZ: rampTopZ + 1.4,
      isRamp: false, y: h + 0.58
    });

    const light = new THREE.PointLight(trimColor, 1.35, 24); light.position.set(x, h - 1.5, z); scene.add(light);
  }

  function spawnProp(type, x, y, z) {
    const isB = type === 'barrel';
    const mesh = new THREE.Mesh(
      isB ? new THREE.CylinderGeometry(0.62, 0.62, 1.6, 12) : new THREE.BoxGeometry(1.5, 1.5, 1.5),
      new THREE.MeshStandardMaterial({ color: isB ? 0xdc2626 : 0xb07d4b, roughness: isB ? 0.35 : 0.9 })
    );
    if (isB) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.25, 12), new THREE.MeshBasicMaterial({ color: 0xfef08a })); mesh.add(b); }
    mesh.position.set(x, y + (isB ? 0.8 : 0.75), z); mesh.castShadow = true; mesh.receiveShadow = true; scene.add(mesh);
    props.push({ mesh, type, hp: isB ? 32 : 45 });
  }

  function spawnPickup(type, x, y, z, value = 120) {
    const color = type === 'cash' ? 0x00e676 : type === 'med' ? 0xff3b5c : type === 'armor' ? 0x2979ff : 0xf5b700;
    const mesh = new THREE.Mesh(type === 'cash' ? new THREE.BoxGeometry(0.75, 0.32, 0.45) : new THREE.OctahedronGeometry(0.55, 0), new THREE.MeshBasicMaterial({ color }));
    mesh.position.set(x, y + 0.95, z); scene.add(mesh);
    pickups.push({ mesh, type, value, bob: Math.random() * 6 });
  }

  function buildWorld() {
    const groundTex = makeTex(128, (ctx, s) => {
      ctx.fillStyle = '#4c525d'; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 420; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.06)';
        ctx.fillRect(Math.random()*s, Math.random()*s, 3, 3);
      }
    }, 32, 32);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(WORLD_HALF*2 + 200, WORLD_HALF*2 + 200), new THREE.MeshStandardMaterial({ map: groundTex, roughness: 0.92 }));
    ground.rotation.x = -Math.PI/2; ground.receiveShadow = true; scene.add(ground);

    const roadTex = makeTex(64, (ctx, s) => {
      ctx.fillStyle = '#23272f'; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 160; i++) { ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fillRect(Math.random()*s, Math.random()*s, 2, 2); }
    }, 4, 24);
    const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.82 });
    const curbMat = new THREE.MeshStandardMaterial({ color: 0xa1a8b0, roughness: 0.86 });
    const yellowMat = new THREE.MeshBasicMaterial({ color: 0xf5b700 });
    const whiteMat = new THREE.MeshBasicMaterial({ color: 0xe5e7eb });

    [-120, -60, 0, 60, 120].forEach(rc => {
      const ns = new THREE.Mesh(new THREE.BoxGeometry(16, 0.14, WORLD_HALF*2), roadMat); ns.position.set(rc, 0.04, 0); ns.receiveShadow = true; scene.add(ns);
      const ew = new THREE.Mesh(new THREE.BoxGeometry(WORLD_HALF*2, 0.16, 16), roadMat); ew.position.set(0, 0.05, rc); ew.receiveShadow = true; scene.add(ew);
      [-9.2, 9.2].forEach(off => {
        const s1 = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.24, WORLD_HALF*2), curbMat); s1.position.set(rc + off, 0.08, 0); s1.receiveShadow = true; scene.add(s1);
        const s2 = new THREE.Mesh(new THREE.BoxGeometry(WORLD_HALF*2, 0.24, 2.7), curbMat); s2.position.set(0, 0.08, rc + off); s2.receiveShadow = true; scene.add(s2);
      });
      for (let t = -190; t <= 190; t += 18) {
        const d1 = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 6.5), yellowMat); d1.position.set(rc, 0.08, t); scene.add(d1);
        const d2 = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.18, 0.4), yellowMat); d2.position.set(t, 0.08, rc); scene.add(d2);
      }
      for (let t = -150; t <= 150; t += 48) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 8.6, 6), new THREE.MeshStandardMaterial({ color: 0x334155 }));
        pole.position.set(rc + 9.2, 4.3, t); scene.add(pole);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff3b0 }));
        bulb.position.set(rc + 8.6, 8.6, t); scene.add(bulb); streetLampBulbs.push(bulb);
      }
    });

    [-60, 0, 60].forEach(ix => [-60, 0, 60].forEach(iz => {
      for (let k = -5; k <= 5; k += 2.2) { const cw = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.19, 3.2), whiteMat); cw.position.set(ix + k, 0.09, iz + 9.5); scene.add(cw); }
    }));

    buildEnterableBuilding({ x: -34, z: 32,  w: 22, d: 18, h: 7.5, wallColor: 0xd6cfc2, roofColor: 0x57534e, trimColor: 0x00e676, floorColor: 0xa8a29e, rampSide: 'east' });
    buildEnterableBuilding({ x: 34,  z: 32,  w: 20, d: 16, h: 7.0, wallColor: 0x334155, roofColor: 0x1e293b, trimColor: 0x00e5ff, floorColor: 0x475569, rampSide: 'west' });
    buildEnterableBuilding({ x: 36,  z: -34, w: 24, d: 20, h: 9.0, wallColor: 0xe5e7eb, roofColor: 0x374151, trimColor: 0xf5b700, floorColor: 0x9ca3af, rampSide: 'east' });
    buildEnterableBuilding({ x: 0,   z: -52, w: 18, d: 16, h: 11.5,wallColor: 0x2b3648, roofColor: 0x1e293b, trimColor: 0x00e676, floorColor: 0x475569, rampSide: 'east' });
    buildEnterableBuilding({ x: 82,  z: 18,  w: 28, d: 22, h: 8.0, wallColor: 0x4b5563, roofColor: 0x292524, trimColor: 0xff3b5c, floorColor: 0x57534e, rampSide: 'west' });
    buildEnterableBuilding({ x: -96, z: -96, w: 24, d: 20, h: 9.5, wallColor: 0x1e1b4b, roofColor: 0x312e81, trimColor: 0xa855f7, floorColor: 0x374151, rampSide: 'east' });

    const gBay = new THREE.Mesh(new THREE.RingGeometry(6.5, 7.6, 28), new THREE.MeshBasicMaterial({ color: 0xf5b700, side: THREE.DoubleSide }));
    gBay.rotation.x = -Math.PI/2; gBay.position.set(-34, 0.22, -34); scene.add(gBay);

    const arFloor = new THREE.Mesh(new THREE.CylinderGeometry(20, 20, 0.3, 24), new THREE.MeshStandardMaterial({ color: 0x232734 }));
    arFloor.position.set(0, 0.1, -115); scene.add(arFloor);
    for (let i = 0; i < 8; i++) { const a = (i/8)*Math.PI*2; addBoxWall(Math.cos(a)*19.5, 5.5, -115+Math.sin(a)*19.5, 2, 11, 2, new THREE.MeshStandardMaterial({ color: 0x374151 })); }

    // Surrounding high-detail skyscrapers
    const pal = [['#4b5563','#93c5fd'], ['#57534e','#fde68a'], ['#334155','#bae6fd'], ['#64748b','#e2e8f0'], ['#374151','#fed7aa']];
    let pI = 0;
    [-150, -90, -30, 30, 90, 150].forEach(bx => {
      [-150, -90, -30, 30, 90].forEach(bz => {
        if (Math.abs(bx) <= 45 && Math.abs(bz) <= 55) return;
        if (LANDMARKS.some(L => Math.hypot(bx - L.x, bz - L.z) < 32)) return;
        const [bc, wc] = pal[pI++ % pal.length];
        const w = 20 + Math.random()*8, d = 20 + Math.random()*8, h = 24 + Math.random()*44;
        const bTex = makeTex(64, (ctx, s) => {
          ctx.fillStyle = bc; ctx.fillRect(0, 0, s, s);
          for (let y = 6; y < s - 6; y += 10) for (let x = 6; x < s - 6; x += 10) {
            ctx.fillStyle = (x + y) % 3 === 0 ? '#111827' : wc; ctx.fillRect(x, y, 6, 7);
          }
        }, 1, 2);
        addBoxWall(bx, h/2, bz, w, h, d, new THREE.MeshStandardMaterial({ map: bTex, roughness: 0.35, metalness: 0.28 }));
        walkSurfaces.push({ minX: bx - w/2, maxX: bx + w/2, minZ: bz - d/2, maxZ: bz + d/2, isRamp: false, y: h });
      });
    });

    // Beach & Ocean
    const sand = new THREE.Mesh(new THREE.BoxGeometry(460, 0.3, 44), new THREE.MeshStandardMaterial({ color: 0xe9c46a, roughness: 0.92 })); sand.position.set(0, 0.08, 168); scene.add(sand);
    const ocean = new THREE.Mesh(new THREE.BoxGeometry(500, 0.25, 110), new THREE.MeshStandardMaterial({ color: 0x0077b6, roughness: 0.14, metalness: 0.45 })); ocean.position.set(0, 0.02, 240); scene.add(ocean);
    for (let px = -180; px <= 180; px += 28) {
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.6, 10, 6), new THREE.MeshStandardMaterial({ color: 0x7c4a1d })); tr.position.set(px, 5, 152); scene.add(tr);
      const lf = new THREE.Mesh(new THREE.ConeGeometry(4.2, 2.2, 6), new THREE.MeshStandardMaterial({ color: 0x2d6a4f })); lf.position.set(px, 10.2, 152); scene.add(lf);
    }

    
    // Populate expanded outer city ring (220 -> 480) with skyscrapers so map feels huge & alive!
    [-360, -240, 240, 360].forEach(bx => {
      [-360, -240, -120, 0, 120, 240, 360].forEach(bz => {
        if (Math.hypot((bx - MEGA_TRACK_CX) / (MEGA_TRACK_RX + 90), (bz - MEGA_TRACK_CZ) / (MEGA_TRACK_RZ + 90)) < 1.05) return;
        const [bc, wc] = pal[(Math.abs(bx+bz)) % pal.length];
        const h = 32 + ((Math.abs(bx*7 + bz*13)) % 55);
        const w = 26, d = 26;
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: bc, roughness: 0.35, metalness: 0.35 }));
        m.position.set(bx, h/2, bz); scene.add(m);
        wallColliders.push({ minX: bx-w/2, maxX: bx+w/2, minZ: bz-d/2, maxZ: bz+d/2, minY: 0, maxY: h });
      });
    });

    addRampSurface(0, 82, 7.5, 16, 0.1, 4.6, 'n', new THREE.MeshStandardMaterial({ color: 0xf5b700, roughness: 0.6 }));
    LANDMARKS.forEach(L => {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 95, 8), new THREE.MeshBasicMaterial({ color: L.color, transparent: true, opacity: 0.18 }));
      beam.position.set(L.x, 48, L.z); scene.add(beam);
      spawnPickup('cash', L.x + 2, 0, L.z + 2, 120);
    });
    
    // MASSIVE GRAND PRIX MEGA CIRCUIT (~4.2km lap, 46m wide, SOLID GUARDRAIL BOUNDARIES!)
    const trackCx = MEGA_TRACK_CX, trackCz = MEGA_TRACK_CZ, rx = MEGA_TRACK_RX, rz = MEGA_TRACK_RZ, trW = MEGA_TRACK_W;
    const trMat = new THREE.MeshStandardMaterial({ color: 0x1c2026, roughness: 0.8 });
    const curbRed = new THREE.MeshBasicMaterial({ color: 0xe61c24 });
    const curbWht = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55, metalness: 0.35 });
    const neonCyan = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
    const neonGold = new THREE.MeshBasicMaterial({ color: 0xf5b700 });
    const segs = 96;
    const unitSlab = new THREE.BoxGeometry(1, 1, 1);
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2, a1 = ((i + 1) / segs) * Math.PI * 2;
      const x0 = trackCx + Math.cos(a0) * rx, z0 = trackCz + Math.sin(a0) * rz;
      const x1 = trackCx + Math.cos(a1) * rx, z1 = trackCz + Math.sin(a1) * rz;
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      const segLen = Math.hypot(x1 - x0, z1 - z0) + 2.5;
      const ang = Math.atan2(x1 - x0, z1 - z0);
      const slab = new THREE.Mesh(unitSlab, trMat);
      slab.scale.set(trW, 0.22, segLen);
      slab.position.set(mx, 0.11, mz); slab.rotation.y = ang; scene.add(slab);
      // Red/White FIA curbs + SOLID OUTER & INNER GUARDRAIL WALLS!
      const cM = i % 2 === 0 ? curbRed : curbWht;
      [-1, 1].forEach(side => {
        const off = side * (trW / 2 + 1.2);
        const cb = new THREE.Mesh(unitSlab, cM);
        cb.scale.set(2.4, 0.32, segLen);
        cb.position.set(mx + Math.cos(ang)*off, 0.16, mz - Math.sin(ang)*off);
        cb.rotation.y = ang; scene.add(cb);

        // Tall solid guardrail barrier
        const wOff = side * (trW / 2 + 2.9);
        const guard = new THREE.Mesh(unitSlab, wallMat);
        guard.scale.set(1.5, 2.8, segLen + 0.5);
        guard.position.set(mx + Math.cos(ang)*wOff, 1.4, mz - Math.sin(ang)*wOff);
        guard.rotation.y = ang; scene.add(guard);

        // Glowing top rail strip for high-speed night/day visibility!
        const strip = new THREE.Mesh(unitSlab, side > 0 ? neonCyan : neonGold);
        strip.scale.set(0.6, 0.35, segLen);
        strip.position.set(mx + Math.cos(ang)*wOff, 2.95, mz - Math.sin(ang)*wOff);
        strip.rotation.y = ang; scene.add(strip);
      });
    }
    // Checkered Start / Finish Mega Gantry Arch
    const archX = trackCx + rx, archZ = trackCz;
    [-trW/2 - 3.5, trW/2 + 3.5].forEach(ox => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(3.2, 20, 3.2), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
      pil.position.set(archX + ox, 10, archZ); scene.add(pil);
    });
    const banner = new THREE.Mesh(new THREE.BoxGeometry(trW + 10, 4.2, 2.8), new THREE.MeshBasicMaterial({ color: 0xf5b700 }));
    banner.position.set(archX, 18.8, archZ); scene.add(banner);
    const gLight = new THREE.Mesh(new THREE.BoxGeometry(trW, 0.3, 4.2), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    gLight.position.set(archX, 0.25, archZ); scene.add(gLight);
    // Mega Grandstand seating
    const stand = new THREE.Mesh(new THREE.BoxGeometry(24, 22, 160), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
    stand.position.set(archX + trW/2 + 22, 11, archZ); scene.add(stand);
    // Huge Cyan Sky Beacon visible from anywhere in the 100x city!
    const trBeam = new THREE.Mesh(new THREE.CylinderGeometry(2.5, 2.5, 500, 8), new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.22 }));
    trBeam.position.set(archX, 250, archZ); scene.add(trBeam);

    spawnPickup('med', -34, 7.8, 32, 60); spawnPickup('armor', 0, 11.8, -52, 60); spawnPickup('ammo', 82, 8.3, 18, 1);
    [[14,0,14],[16,0,14],[80,0,22],[85,0,22],[32,0,-30],[-30,0,30],[76,0,10],[88,0,10]].forEach(([px,py,pz],i) => spawnProp(i%2===0?'barrel':'crate', px, py, pz));
  }

  function getFloorHeight(x, z, curY) {
    let bestY = 0;
    for (let i = 0; i < walkSurfaces.length; i++) {
      const s = walkSurfaces[i];
      if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
      let sy = s.y;
      if (s.isRamp) {
        let t = 0;
        if (s.dir === 'n') t = (s.maxZ - z)/(s.maxZ - s.minZ);
        else if (s.dir === 's') t = (z - s.minZ)/(s.maxZ - s.minZ);
        else if (s.dir === 'e') t = (x - s.minX)/(s.maxX - s.minX);
        else if (s.dir === 'w') t = (s.maxX - x)/(s.maxX - s.minX);
        sy = s.y0 + Math.max(0, Math.min(1, t)) * (s.y1 - s.y0);
      }
      if (sy <= curY + 2.4 && sy > bestY) bestY = sy;
    }
    return bestY;
  }

  // Multi-iteration anti-clipping solver (ZERO house/wall penetration!)
  function resolveWallCollisions(pos, radius, height = 2.2) {
    let hit = false;
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < wallColliders.length; i++) {
        const c = wallColliders[i];
        if (pos.y + height <= c.minY + 0.12 || pos.y >= c.maxY - 0.12) continue;
        const cx = Math.max(c.minX, Math.min(pos.x, c.maxX));
        const cz = Math.max(c.minZ, Math.min(pos.z, c.maxZ));
        const dx = pos.x - cx, dz = pos.z - cz;
        const dSq = dx*dx + dz*dz;
        if (dSq < radius * radius) {
          hit = true;
          const d = Math.sqrt(dSq);
          if (d > 0.0001) { pos.x += (dx/d) * (radius - d + 0.01); pos.z += (dz/d) * (radius - d + 0.01); }
          else {
            const pL = Math.abs(pos.x - c.minX), pR = Math.abs(c.maxX - pos.x);
            const pT = Math.abs(pos.z - c.minZ), pB = Math.abs(c.maxZ - pos.z);
            const m = Math.min(pL, pR, pT, pB);
            if (m === pL) pos.x = c.minX - radius;
            else if (m === pR) pos.x = c.maxX + radius;
            else if (m === pT) pos.z = c.minZ - radius;
            else pos.z = c.maxZ + radius;
          }
        }
      }
    }
    
    
    
    
    // MATHEMATICAL MEGA-TRACK GUARDRAIL BOUNDARY (ZERO flying off or clipping through barriers!)
    if (typeof MEGA_TRACK_CX !== 'undefined' && pos.y < 14) {
      const dxT = pos.x - MEGA_TRACK_CX, dzT = pos.z - MEGA_TRACK_CZ;
      const nx = dxT / MEGA_TRACK_RX, nz = dzT / MEGA_TRACK_RZ;
      const el = Math.hypot(nx, nz);
      // Only clamp when inside the track's asphalt corridor ring
      const minBand = 0.88, maxBand = 1.12;
      const innerEdge = 1 - (MEGA_TRACK_W / 2 - radius) / Math.min(MEGA_TRACK_RX, MEGA_TRACK_RZ);
      const outerEdge = 1 + (MEGA_TRACK_W / 2 - radius) / Math.min(MEGA_TRACK_RX, MEGA_TRACK_RZ);
      if (el > minBand && el < maxBand) {
        if (el < innerEdge) {
          const push = innerEdge / Math.max(0.0001, el);
          pos.x = MEGA_TRACK_CX + dxT * push;
          pos.z = MEGA_TRACK_CZ + dzT * push;
          hit = true;
        } else if (el > outerEdge) {
          const push = outerEdge / Math.max(0.0001, el);
          pos.x = MEGA_TRACK_CX + dxT * push;
          pos.z = MEGA_TRACK_CZ + dzT * push;
          hit = true;
        }
      }
    }
    return hit;
  }

  function pointInsideWall(x, y, z, pad = 0.4) {
    for (let i = 0; i < wallColliders.length; i++) {
      const c = wallColliders[i];
      if (x >= c.minX - pad && x <= c.maxX + pad && z >= c.minZ - pad && z <= c.maxZ + pad && y >= c.minY && y <= c.maxY) return true;
    }
    return false;
  }

  // =========================================================================
  // 7. REAL-WORLD SCULPTED CARS, TRAFFIC, KILLABLE PEDESTRIANS & ENEMIES
  // =========================================================================
  const cars = [], npcTraffic = [], peds = [], enemies = [];
    const animals = [];
  function createAnimalMesh(kind) {
    const isCat = kind === 'cat';
    const g = new THREE.Group();
    const furM = new THREE.MeshStandardMaterial({ color: isCat ? (Math.random()>0.5?0xf97316:0xf8fafc) : (Math.random()>0.5?0x92400e:0xd6b48c), roughness: 0.85 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(isCat?0.62:0.82, isCat?0.46:0.64, isCat?1.15:1.45), furM);
    body.position.y = isCat ? 0.52 : 0.72; body.castShadow = true; g.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(isCat?0.46:0.56, isCat?0.42:0.52, isCat?0.48:0.62), furM);
    head.position.set(0, isCat?0.78:1.05, isCat?0.68:0.82); g.add(head);
    [-0.14, 0.14].forEach(ex => {
      const ear = new THREE.Mesh(isCat ? new THREE.ConeGeometry(0.1, 0.24, 4) : new THREE.BoxGeometry(0.1, 0.28, 0.18), furM);
      ear.position.set(ex, isCat?1.08:1.22, isCat?0.68:0.74); g.add(ear);
    });
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, isCat?0.72:0.58), furM);
    tail.position.set(0, isCat?0.78:0.96, isCat?-0.76:-0.92); tail.rotation.x = isCat ? 0.65 : 0.45; g.add(tail);
    const legs = [];
    [[-0.22,0.38],[0.22,0.38],[-0.22,-0.38],[0.22,-0.38]].forEach(([lx,lz]) => {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.14, isCat?0.4:0.55, 0.14), furM);
      l.position.set(lx, isCat?0.2:0.27, lz); g.add(l); legs.push(l);
    });
    const marker = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.05, 16), new THREE.MeshBasicMaterial({ color: isCat?0xf472b6:0xfbbf24, side: THREE.DoubleSide }));
    marker.rotation.x = -Math.PI/2; marker.position.y = 0.08; g.add(marker);
    return { g, legs, tail };
  }
  function spawnAnimals(kind, count = 5) {
    for (let i = 0; i < count; i++) {
      const { g, legs, tail } = createAnimalMesh(kind);
      const ax = (Math.random()-0.5)*130, az = (Math.random()-0.5)*130;
      g.position.set(ax, 0, az); scene.add(g);
      animals.push({ mesh: g, legs, tail, kind, speed: kind==='dog'?25.5:23.0, zigzag: 0, dir: new THREE.Vector3(Math.random()-0.5, 0, Math.random()-0.5).normalize(), phase: Math.random()*8 });
    }
  }
  const projectiles = [], tracers = [], casings = [], particles = [], slashArcs = [], shockwaves = [];
  let waypointBeam = null, gpsLine = null;

  function createVenenoMesh(preset, x, z, rotY = 0) {
    const g = new THREE.Group();
    const L = preset.len, W = preset.wid;
    addContactShadow(g, W * 0.72, L * 0.65);
    const bodyM = new THREE.MeshStandardMaterial({ color: preset.body, roughness: 0.14, metalness: 0.88 });
    const carbonM = new THREE.MeshStandardMaterial({ color: preset.accent || 0x0b0d12, roughness: 0.3, metalness: 0.52 });
    const trimM = new THREE.MeshBasicMaterial({ color: preset.trim || 0xff2238 });
    const glassM = new THREE.MeshStandardMaterial({ color: 0x08101c, roughness: 0.06, metalness: 0.96, transparent: true, opacity: 0.78 });
    const seatM = new THREE.MeshStandardMaterial({ color: preset.seat || 0x1c1f26, roughness: 0.72 });
    const tireM = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: 0.94 });
    const rimM = new THREE.MeshStandardMaterial({ color: 0x20242c, metalness: 0.92, roughness: 0.18 });

    // TRUE beveled side-profile wedge body using THREE.ExtrudeGeometry!
    const prof = new THREE.Shape();
    prof.moveTo(-L/2, 0.32);
    prof.lineTo(L/2 - 0.1, 0.28);
    prof.lineTo(L/2 + 0.05, 0.52);   // Sharp razor nose tip
    prof.lineTo(L * 0.22, 0.96);     // Sloped arrow hood
    prof.lineTo(L * 0.06, preset.openTop ? 1.18 : 1.38); // Windshield apex
    prof.lineTo(-L * 0.24, preset.openTop ? 1.14 : 1.36);// Roof / engine deck
    prof.lineTo(-L/2 + 0.15, 0.98);  // Rear haunch
    prof.lineTo(-L/2, 0.52);
    prof.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(prof, { depth: W * 0.84, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.11, bevelSegments: 4 });
    bodyGeo.center();
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyM);
    bodyMesh.rotation.y = Math.PI / 2;
    bodyMesh.position.set(0, 0.76, 0);
    bodyMesh.castShadow = true; bodyMesh.receiveShadow = true;
    g.add(bodyMesh);

    // Full-length carbon front splitter + side aero skirts with colored pinstripes
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W, 0.16, L * 1.02), carbonM);
    splitter.position.set(0, 0.26, 0.05); splitter.castShadow = true; g.add(splitter);
    const lipF = new THREE.Mesh(new THREE.BoxGeometry(W * 0.96, 0.06, 0.1), trimM); lipF.position.set(0, 0.21, L/2 + 0.14); g.add(lipF);
    [-W/2, W/2].forEach(sx => {
      const sk = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, L * 0.96), trimM); sk.position.set(sx, 0.22, 0); g.add(sk);
    });

    // Real LAMBORGHINI Gold Shield Emblem on Front Nose Hood!
    const badge = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.68), new THREE.MeshBasicMaterial({ map: logoTextures.lambo, transparent: true, side: THREE.DoubleSide }));
    badge.rotation.x = -Math.PI/2 + 0.28;
    badge.position.set(0, 1.02, L * 0.35);
    g.add(badge);

    // Y-shaped Vertical LED DRL Headlights + Front Side Canards + Side Intakes
    [-W * 0.36, W * 0.36].forEach(fx => {
      const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 1.05), new THREE.MeshBasicMaterial({ color: 0xffffff }));
      hl1.position.set(fx, 0.88, L * 0.35); hl1.rotation.x = 0.28; g.add(hl1);
      const hl2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.09), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
      hl2.position.set(fx * 0.84, 0.8, L * 0.49); g.add(hl2);
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.56, 1.45), carbonM);
      intake.position.set(fx * 1.24, 0.72, -0.15); g.add(intake);
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.12, 0.22), bodyM);
      mir.position.set(fx * 1.38, 1.15, 0.5); g.add(mir);
    });

    // Raked dark cockpit glass canopy + twin seats & steering wheel
    const ws = new THREE.Mesh(new THREE.BoxGeometry(W * 0.68, 0.58, 1.55), glassM);
    ws.position.set(0, 1.18, 0.35); ws.rotation.x = 0.66; g.add(ws);
    [-0.48, 0.48].forEach(sx => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.62, 0.56), seatM);
      seat.position.set(sx, 0.94, -0.45); seat.rotation.x = -0.18; g.add(seat);
    });
    const steerW = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.035, 6, 12), carbonM);
    steerW.position.set(-0.48, 1.02, 0.46); steerW.rotation.x = 0.5; g.add(steerW);
    const dash = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.08), new THREE.MeshBasicMaterial({ color: preset.trim || 0x00e5ff }));
    dash.position.set(0, 1.04, 0.58); g.add(dash);

    // Signature Shark-Fin Dorsal Spine + HUGE Angled Rear Wing
    const shark = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.68, 2.05), bodyM);
    shark.position.set(0, 1.42, -1.7); shark.rotation.x = 0.08; g.add(shark);
    const wing = new THREE.Mesh(new THREE.BoxGeometry(W * 1.04, 0.11, 0.78), bodyM);
    wing.position.set(0, 1.78, -L * 0.46); wing.rotation.x = 0.06; wing.castShadow = true; g.add(wing);
    [-W * 0.49, W * 0.49].forEach(wx => {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.54, 0.92), carbonM); ep.position.set(wx, 1.62, -L * 0.46); g.add(ep);
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.64, 0.4), carbonM); st.position.set(wx * 0.55, 1.35, -L * 0.43); g.add(st);
    });

    // Rear full-width glowing red LED tailbar + Diffuser Fins + Vertical Stacked Exhausts
    const tBar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.92, 0.1, 0.12), new THREE.MeshBasicMaterial({ color: 0xff1122 }));
    tBar.position.set(0, 0.98, -L/2 - 0.06); g.add(tBar);
    const rGrille = new THREE.Mesh(new THREE.BoxGeometry(W * 0.86, 0.48, 0.14), carbonM);
    rGrille.position.set(0, 0.6, -L/2 - 0.03); g.add(rGrille);
    [-1.05, -0.5, 0.5, 1.05].forEach(dx => {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.42, 0.52), carbonM); fin.position.set(dx, 0.36, -L/2 + 0.04); g.add(fin);
    });
    [0.46, 0.68].forEach(ey => {
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.28, 6), new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.95, roughness: 0.15 }));
      ex.rotation.x = Math.PI/2; ex.position.set(0, ey, -L/2 - 0.1); g.add(ex);
    });

    // Wide center-lock wheels + colored rim ring + brake calipers
    const wheels = [];
    [[-W*0.51, L*0.33],[W*0.51, L*0.33],[-W*0.51, -L*0.33],[W*0.51, -L*0.33]].forEach(([px,pz]) => {
      const wg = new THREE.Group();
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.5, 18), tireM); w.rotation.z = Math.PI/2; wg.add(w);
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.52, 12), rimM); r.rotation.z = Math.PI/2; wg.add(r);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.035, 6, 18), trimM); ring.rotation.y = Math.PI/2; ring.position.x = px>0?0.26:-0.26; wg.add(ring);
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.2), trimM); cal.position.set(0, 0.08, 0.2); wg.add(cal);
      wg.position.set(px, 0.56, pz); g.add(wg); wheels.push(wg);
    });

    g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g);
    const car = { mesh: g, name: preset.name, brand: preset.brand || null, topSpeed: preset.topSpeed, accel: preset.accel, speed: 0, rotY, wheels, lightR: null, lightB: null, isPolice: false, isTarget: false, prevSpd: 0 };
    cars.push(car); return car;
  }

  function createGtrNismoMesh(preset, x, z, rotY = 0) {
    const g = new THREE.Group();
    const L = preset.len, W = preset.wid;
    addContactShadow(g, W * 0.72, L * 0.65);
    const bodyM = new THREE.MeshStandardMaterial({ color: preset.body, roughness: 0.16, metalness: 0.75 });
    const carbonM = new THREE.MeshStandardMaterial({ color: preset.accent || 0x101218, roughness: 0.32, metalness: 0.5 });
    const nismoRed = new THREE.MeshBasicMaterial({ color: 0xe61c24 });
    const glassM = new THREE.MeshStandardMaterial({ color: 0x09111e, roughness: 0.06, metalness: 0.94 });
    const tireM = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: 0.94 });
    const rimM = new THREE.MeshStandardMaterial({ color: 0x1b1e26, metalness: 0.88, roughness: 0.22 });
    const yellowCal = new THREE.MeshBasicMaterial({ color: 0xf5b700 });

    // TRUE beveled GT-R R35 fastback silhouette using THREE.ExtrudeGeometry!
    const prof = new THREE.Shape();
    prof.moveTo(-L/2, 0.34);
    prof.lineTo(L/2, 0.32);
    prof.lineTo(L/2 + 0.04, 0.88);   // Bold upright GT-R front fascia
    prof.lineTo(L * 0.2, 1.04);      // Muscular hood
    prof.lineTo(L * 0.02, 1.62);     // Steep windshield
    prof.lineTo(-L * 0.18, 1.62);    // Roofline
    prof.lineTo(-L * 0.4, 1.18);     // Fastback trunk slope
    prof.lineTo(-L/2, 1.12);         // Rear vertical lip
    prof.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(prof, { depth: W * 0.86, bevelEnabled: true, bevelThickness: 0.16, bevelSize: 0.1, bevelSegments: 4 });
    bodyGeo.center();
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyM);
    bodyMesh.rotation.y = Math.PI / 2;
    bodyMesh.position.set(0, 0.96, 0);
    bodyMesh.castShadow = true; bodyMesh.receiveShadow = true;
    g.add(bodyMesh);

    // Carbon Roof + Side Skirts + Front Chin Splitter + SIGNATURE RED NISMO PINSTRIPES!
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, L * 1.02), carbonM); skirt.position.set(0, 0.3, 0); g.add(skirt);
    const rF = new THREE.Mesh(new THREE.BoxGeometry(W * 0.98, 0.06, 0.1), nismoRed); rF.position.set(0, 0.24, L/2 + 0.12); g.add(rF);
    const rR = new THREE.Mesh(new THREE.BoxGeometry(W * 0.98, 0.06, 0.1), nismoRed); rR.position.set(0, 0.26, -L/2 - 0.08); g.add(rR);
    [-W/2, W/2].forEach(sx => {
      const rl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, L * 0.96), nismoRed); rl.position.set(sx, 0.25, 0); g.add(rl);
    });
    const cRoof = new THREE.Mesh(new THREE.BoxGeometry(W * 0.68, 0.12, 1.5), carbonM); cRoof.position.set(0, 1.62, -0.35); g.add(cRoof);

    // Black V-Motion Front Grille + Swept LED Headlights + Carbon Fender Vents
    const grille = new THREE.Mesh(new THREE.BoxGeometry(W * 0.56, 0.52, 0.14), carbonM); grille.position.set(0, 0.56, L/2 + 0.06); g.add(grille);
    [-W * 0.36, W * 0.36].forEach(fx => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.16, 0.45), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
      hl.position.set(fx, 0.94, L * 0.42); g.add(hl);
      const vent = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.58), carbonM);
      vent.position.set(fx * 1.24, 0.88, L * 0.16); g.add(vent);
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.22), carbonM);
      mir.position.set(fx * 1.36, 1.24, 0.58); g.add(mir);
    });

    // Dark tinted Windshield & Side Cabin Windows
    const ws = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.56, 1.4), glassM); ws.position.set(0, 1.34, 0.42); ws.rotation.x = 0.64; g.add(ws);
    const sideW = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.38, 1.85), glassM); sideW.position.set(0, 1.38, -0.38); g.add(sideW);

    // REAL CHROME NISSAN BADGE on Rear Trunk + Front Grille!
    const rearBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.48), new THREE.MeshBasicMaterial({ map: logoTextures.nissan, transparent: true, side: THREE.DoubleSide }));
    rearBadge.rotation.y = Math.PI; rearBadge.position.set(0, 1.24, -L/2 - 0.16); g.add(rearBadge);
    const frontBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.48, 0.42), new THREE.MeshBasicMaterial({ map: logoTextures.nissan, transparent: true, side: THREE.DoubleSide }));
    frontBadge.position.set(0, 0.82, L/2 + 0.19); g.add(frontBadge);

    // ICONIC 4 CIRCULAR GT-R HALO TAILLIGHTS!
    [[-1.02, 0.22], [-0.58, 0.17], [0.58, 0.17], [1.02, 0.22]].forEach(([tx, rad]) => {
      const ring = new THREE.Mesh(new THREE.RingGeometry(rad * 0.55, rad, 20), new THREE.MeshBasicMaterial({ color: 0xff1122, side: THREE.DoubleSide }));
      ring.position.set(tx, 1.06, -L/2 - 0.11); g.add(ring);
    });

    // High-Mount Carbon Nismo GT Rear Wing
    const wing = new THREE.Mesh(new THREE.BoxGeometry(W * 0.96, 0.1, 0.62), carbonM); wing.position.set(0, 1.66, -L * 0.44); wing.castShadow = true; g.add(wing);
    [-0.78, 0.78].forEach(wx => {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.52, 0.3), carbonM); st.position.set(wx, 1.38, -L * 0.44); g.add(st);
    });
    [-W * 0.47, W * 0.47].forEach(ex => {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.68), carbonM); ep.position.set(ex, 1.62, -L * 0.44); g.add(ep);
    });

    // QUAD Titanium Exhaust Pipes
    [-0.92, -0.62, 0.62, 0.92].forEach(px => {
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.28, 12), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.95, roughness: 0.18 }));
      ex.rotation.x = Math.PI/2; ex.position.set(px, 0.42, -L/2 - 0.1); g.add(ex);
    });

    // Nismo Black Alloy Wheels + Yellow Brembo Brake Calipers!
    const wheels = [];
    [[-W*0.5, L*0.33],[W*0.5, L*0.33],[-W*0.5, -L*0.33],[W*0.5, -L*0.33]].forEach(([px,pz]) => {
      const wg = new THREE.Group();
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.48, 18), tireM); w.rotation.z = Math.PI/2; wg.add(w);
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.5, 10), rimM); r.rotation.z = Math.PI/2; wg.add(r);
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.28, 0.2), yellowCal); cal.position.set(0, 0.08, 0.18); wg.add(cal);
      wg.position.set(px, 0.54, pz); g.add(wg); wheels.push(wg);
    });

    g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g);
    const car = { mesh: g, name: preset.name, brand: preset.brand || null, topSpeed: preset.topSpeed, accel: preset.accel, speed: 0, rotY, wheels, lightR: null, lightB: null, isPolice: false, isTarget: false, prevSpd: 0 };
    cars.push(car); return car;
  }

  function createMcLarenP1Mesh(preset, x, z, rotY = 0) {
    const g = new THREE.Group();
    const L = preset.len, W = preset.wid;
    addContactShadow(g, W * 0.72, L * 0.65);
    const bodyM = new THREE.MeshStandardMaterial({ color: preset.body, roughness: 0.14, metalness: 0.86 });
    const carbonM = new THREE.MeshStandardMaterial({ color: preset.accent || 0x0d1015, roughness: 0.28, metalness: 0.55 });
    const trimM = new THREE.MeshBasicMaterial({ color: preset.trim || 0xff7600 });
    const glassM = new THREE.MeshStandardMaterial({ color: 0x08101c, roughness: 0.06, metalness: 0.96, transparent: true, opacity: 0.8 });
    const tireM = new THREE.MeshStandardMaterial({ color: 0x101114, roughness: 0.94 });
    const rimM = new THREE.MeshStandardMaterial({ color: 0x1e222a, metalness: 0.92, roughness: 0.18 });

    // Smooth teardrop P1 side profile via THREE.ExtrudeGeometry!
    const prof = new THREE.Shape();
    prof.moveTo(-L/2, 0.34);
    prof.lineTo(L/2 - 0.18, 0.32);
    prof.lineTo(L/2 + 0.04, 0.58);  // Smooth rounded low nose
    prof.lineTo(L * 0.24, 0.92);    // Flowing curved hood
    prof.lineTo(L * 0.02, 1.38);    // Teardrop canopy peak
    prof.lineTo(-L * 0.24, 1.32);   // Sweeping fastback rear
    prof.lineTo(-L/2 + 0.12, 0.94); // Haunch curve
    prof.lineTo(-L/2, 0.54);
    prof.closePath();

    const bodyGeo = new THREE.ExtrudeGeometry(prof, { depth: W * 0.86, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.12, bevelSegments: 5 });
    bodyGeo.center();
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyM);
    bodyMesh.rotation.y = Math.PI / 2; bodyMesh.position.set(0, 0.78, 0);
    bodyMesh.castShadow = true; bodyMesh.receiveShadow = true; g.add(bodyMesh);

    // Carbon floor splitter & side aero skirts + deep curved door air scoops
    const base = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, L * 1.01), carbonM); base.position.set(0, 0.26, 0.02); g.add(base);
    [-W * 0.44, W * 0.44].forEach(sx => {
      const scoop = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 1.75), carbonM); scoop.position.set(sx, 0.72, -0.15); g.add(scoop);
      const mir = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.13, 0.22), carbonM); mir.position.set(sx * 1.18, 1.14, 0.52); g.add(mir);
    });

    // Glass canopy + roof snorkel air intake scoop!
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(W * 0.66, 0.52, 2.05), glassM); canopy.position.set(0, 1.18, -0.05); g.add(canopy);
    const snorkel = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 0.65), carbonM); snorkel.position.set(0, 1.46, -0.58); g.add(snorkel);

    // Boomerang LED Headlights (McLaren Swoosh signature!)
    [-W * 0.34, W * 0.34].forEach(fx => {
      const h1 = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.09, 0.62), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }));
      h1.position.set(fx, 0.84, L * 0.38); h1.rotation.y = fx > 0 ? -0.35 : 0.35; g.add(h1);
    });

    // REAL McLAREN SPEEDMARK BADGE on Front Hood & Rear Deck!
    const fBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.36), new THREE.MeshBasicMaterial({ map: logoTextures.mclaren, transparent: true, side: THREE.DoubleSide }));
    fBadge.rotation.x = -Math.PI/2 + 0.22; fBadge.position.set(0, 0.96, L * 0.36); g.add(fBadge);
    const rBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 0.32), new THREE.MeshBasicMaterial({ map: logoTextures.mclaren, transparent: true, side: THREE.DoubleSide }));
    rBadge.rotation.y = Math.PI; rBadge.position.set(0, 1.06, -L/2 - 0.14); g.add(rBadge);

    // Curved Sweeping Red Rear LED Taillight Ribbons + Active Rear Wing
    [-W * 0.38, W * 0.38].forEach(tx => {
      const tl = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.045, 6, 14, Math.PI * 1.1), new THREE.MeshBasicMaterial({ color: 0xff1122 }));
      tl.position.set(tx, 0.82, -L/2 - 0.08); tl.rotation.z = tx > 0 ? -0.8 : 0.8 + Math.PI; g.add(tl);
    });
    const wing = new THREE.Mesh(new THREE.BoxGeometry(W * 0.96, 0.1, 0.66), carbonM); wing.position.set(0, 1.56, -L * 0.44); wing.castShadow = true; g.add(wing);
    [-0.68, 0.68].forEach(wx => { const st = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.48, 0.28), carbonM); st.position.set(wx, 1.32, -L * 0.44); g.add(st); });

    // Central Giant Trapezoidal Exhaust with glowing ELECTRIC BLUE flame core!
    const ex = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.26, 0.24), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.95, roughness: 0.2 }));
    ex.position.set(0, 0.72, -L/2 - 0.08); g.add(ex);
    const exFlame = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.9, 8), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.82 }));
    exFlame.rotation.x = -Math.PI/2; exFlame.position.set(0, 0.72, -L/2 - 0.55); exFlame.visible = false; g.add(exFlame);

    // Wide alloy wheels + papaya/colored brake calipers!
    const wheels = [];
    [[-W*0.5, L*0.33],[W*0.5, L*0.33],[-W*0.5, -L*0.33],[W*0.5, -L*0.33]].forEach(([px,pz]) => {
      const wg = new THREE.Group();
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.48, 18), tireM); w.rotation.z = Math.PI/2; wg.add(w);
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.5, 12), rimM); r.rotation.z = Math.PI/2; wg.add(r);
      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.26, 0.2), trimM); cal.position.set(0, 0.08, 0.18); wg.add(cal);
      wg.position.set(px, 0.55, pz); g.add(wg); wheels.push(wg);
    });

    g.position.set(x, 0, z); g.rotation.y = rotY; scene.add(g);
    const car = { mesh: g, name: preset.name, brand: preset.brand, topSpeed: preset.topSpeed, accel: preset.accel, speed: 0, rotY, wheels, lightR: null, lightB: null, exFlame, isPolice: false, isTarget: false, prevSpd: 0 };
    cars.push(car); return car;
  }

  function createCarMesh(preset, x, z, rotY = 0) {
    if (preset.style === 'p1') return createMcLarenP1Mesh(preset, x, z, rotY);
    if (preset.style === 'veneno') return createVenenoMesh(preset, x, z, rotY);
    if (preset.style === 'gtr') return createGtrNismoMesh(preset, x, z, rotY);
    const g = new THREE.Group();
    addContactShadow(g, preset.wid * 0.65, preset.len * 0.62);
    const bMat = new THREE.MeshStandardMaterial({ color: preset.body, roughness: 0.22, metalness: 0.72 });
    const aMat = new THREE.MeshStandardMaterial({ color: preset.accent, roughness: 0.3, metalness: 0.5 });
    const glass = new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.12, metalness: 0.92 });
    const tireM = new THREE.MeshStandardMaterial({ color: 0x111114, roughness: 0.95 });
    const rimM = new THREE.MeshStandardMaterial({ color: 0xd1d5db, metalness: 0.9, roughness: 0.2 });

    const bodyH = preset.style === 'suv' ? 1.25 : 0.78;
    const ch = new THREE.Mesh(new THREE.BoxGeometry(preset.wid, bodyH, preset.len), bMat);
    ch.position.y = 0.52 + bodyH/2; ch.castShadow = true; g.add(ch);

    // Sculpted Hood & Front Grille
    const hoodLen = preset.style === 'hyper' ? preset.len * 0.4 : preset.len * 0.3;
    const grille = new THREE.Mesh(new THREE.BoxGeometry(preset.wid * 0.72, bodyH * 0.45, 0.12), aMat);
    grille.position.set(0, 0.52 + bodyH * 0.35, preset.len/2 + 0.03); g.add(grille);

    const cabLen = preset.style === 'suv' ? preset.len * 0.66 : preset.len * 0.46;
    const cabH = preset.style === 'suv' ? 0.92 : 0.66;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(preset.wid - 0.34, cabH, cabLen), glass);
    cab.position.set(0, 0.52 + bodyH + cabH/2 - 0.08, preset.style === 'suv' ? -0.3 : -0.25); g.add(cab);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(preset.wid - 0.36, 0.14, cabLen * 0.88), preset.style === 'hyper' ? aMat : bMat);
    roof.position.set(0, 0.52 + bodyH + cabH - 0.08, preset.style === 'suv' ? -0.3 : -0.25); g.add(roof);

    if (preset.style === 'hyper' || preset.style === 'sport') {
      const sp = new THREE.Mesh(new THREE.BoxGeometry(preset.wid * 0.92, 0.1, 0.55), aMat);
      sp.position.set(0, 0.52 + bodyH + 0.48, -preset.len/2 + 0.35); g.add(sp);
    }

    // Headlights, Taillights & Twin Exhausts
    const hlMat = new THREE.MeshBasicMaterial({ color: 0xfff8cc });
    const tlMat = new THREE.MeshBasicMaterial({ color: 0xff1e3c });
    [-preset.wid*0.34, preset.wid*0.34].forEach(hx => {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.16, 0.1), hlMat); h.position.set(hx, 0.85, preset.len/2 + 0.03); g.add(h);
      const t = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.16, 0.1), tlMat); t.position.set(hx, 0.85, -preset.len/2 - 0.03); g.add(t);
      const ex = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.25, 8), rimM);
      ex.rotation.x = Math.PI/2; ex.position.set(hx * 0.6, 0.45, -preset.len/2 - 0.05); g.add(ex);
    });

    let lightR = null, lightB = null;
    if (preset.isPolice) {
      lightR = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 0.34), new THREE.MeshBasicMaterial({ color: 0xff2244 })); lightR.position.set(-0.4, 2.08, -0.1); g.add(lightR);
      lightB = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 0.34), new THREE.MeshBasicMaterial({ color: 0x2979ff })); lightB.position.set(0.4, 2.08, -0.1); g.add(lightB);
    }
    const wheels = [];
    [[-preset.wid*0.52, preset.len*0.33],[preset.wid*0.52, preset.len*0.33],[-preset.wid*0.52,-preset.len*0.33],[preset.wid*0.52,-preset.len*0.33]].forEach(([px,pz]) => {
      const wg = new THREE.Group();
      const w = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.42, 14), tireM); w.rotation.z = Math.PI/2; wg.add(w);
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.44, 8), rimM); r.rotation.z = Math.PI/2; wg.add(r);
      wg.position.set(px, 0.48, pz); g.add(wg); wheels.push(wg);
    });
    g.scale.setScalar(1.28);
    g.updateMatrixWorld(true);
    const _pb = new THREE.Box3().setFromObject(g);
    g.children.forEach(ch => { ch.position.y -= _pb.min.y / 1.28; });
    const _spawnY = typeof getFloorHeight === 'function' ? getFloorHeight(x, z, 0) : 0;
    g.position.set(x, _spawnY, z); g.rotation.y = rotY; scene.add(g);
    const car = { mesh: g, name: preset.name, topSpeed: preset.topSpeed, accel: preset.accel, speed: 0, rotY, wheels, lightR, lightB, isPolice: !!preset.isPolice, isTarget: false, hitRadius: Math.max(preset.wid, preset.len) * 1.28 * 0.42 };
    cars.push(car); return car;
  }

  function spawnInitialCars() {
    // ALL fake procedural cars REMOVED! Only REAL 3D .GLB supercars spawn!
    // (Police chase cars spawn dynamically only when Police Chase Mode is pressed.)
  }

  function spawnOnePed(i) {
    const shirtColors = [0x3b82f6, 0xe11d48, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899, 0x64748b, 0x06b6d4];
    const mesh = createHeroMesh({ shirt: shirtColors[i%shirtColors.length], skin: 0xe2b494, hair: 0x1f2937, pants: 0x1e293b, swordIdx: 0 }, 0.94);
    mesh.userData.swordObj.visible = false; mesh.userData.gunObj.visible = false;
    const onZ = i % 2 === 0;
    const x = onZ ? (i%4===0?-9.2:9.2) : -90 + (i%10)*18;
    const z = onZ ? -90 + (i%10)*18 : (i%3===0?-9.2:9.2);
    mesh.position.set(x, 0.1, z); scene.add(mesh);
    const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.2), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide }));
    hpBg.position.set(0, 3.6, 0); hpBg.visible = false;
    const hpBar = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.13), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide }));
    hpBar.position.set(0, 0, 0.02); hpBg.add(hpBar); mesh.add(hpBg);
    return { mesh, hpBg, hpBar, hp: 60, maxHp: 60, dead: false, deathTimer: 0, dir: new THREE.Vector3(onZ?0:1, 0, onZ?1:0), speed: 3.4 + Math.random()*1.4, fleeTimer: 0, walkPhase: Math.random()*6 };
  }
  function spawnPedestrians() {
    for (let i = 0; i < 18; i++) peds.push(spawnOnePed(i));
  }

  function spawnMissionEnemy(type, x, y, z) {
    const isBoss = type === 'boss' || type === 'vip';
    const isSwordsman = type === 'swordsman' || type === 'boss';
    const mesh = createHeroMesh(
      type === 'vip' ? { shirt: 0x10b981, skin: 0xf1c27d, hair: 0x111111, pants: 0x111827, eyes: 0xff2d55, swordIdx: 8 }
      : isBoss ? { shirt: 0x0b0e17, skin: 0xd6c7b2, hair: 0xffffff, pants: 0x111111, eyes: 0xff3b5c, swordIdx: 8 }
      : isSwordsman ? { shirt: 0x3b0764, skin: 0xe6b89c, hair: 0x00e5ff, pants: 0x0f172a, eyes: 0xff2d85, swordIdx: Math.floor(Math.random()*9) }
      : type === 'cop' ? { shirt: 0x1d4ed8, skin: 0xe6b89c, hair: 0x0f172a, pants: 0x0f172a, eyes: 0xff3b5c, gunIdx: 0 }
      : { shirt: 0x991b1b, skin: 0xd9a07c, hair: 0xf5b700, pants: 0x1f2937, eyes: 0xf5b700, gunIdx: 4 },
      isBoss ? 1.38 : 1
    );
    mesh.userData.swordObj.visible = isSwordsman; mesh.userData.gunObj.visible = !isSwordsman;
    mesh.position.set(x, y, z); scene.add(mesh);
    const hpBg = new THREE.Mesh(new THREE.PlaneGeometry(isBoss?2.6:1.6, 0.24), new THREE.MeshBasicMaterial({ color: 0x000000, side: THREE.DoubleSide })); hpBg.position.set(0, 4.0, 0);
    const hpBar = new THREE.Mesh(new THREE.PlaneGeometry(isBoss?2.45:1.48, 0.15), new THREE.MeshBasicMaterial({ color: type==='vip'?0x00e676:isBoss?0xf5b700:0xff3b5c, side: THREE.DoubleSide }));
    hpBar.position.set(0, 0, 0.02); hpBg.add(hpBar); mesh.add(hpBg);
    enemies.push({
      mesh, type, isBoss, isSwordsman, hpBg, hpBar,
      hp: type==='boss'?520:type==='vip'?190:isSwordsman?145:90,
      maxHp: type==='boss'?520:type==='vip'?190:isSwordsman?145:90,
      speed: isBoss?9.5:isSwordsman?11.5:8.2, fireCd: 0.9+Math.random(), walkPhase: Math.random()*10
    });
  }

  // VFX
  const cubeGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);
  const _sharedParticleGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
  function burstParticles(pos, color, count = 6, speed = 11) {
    const maxP = (typeof QUALITY_PRESETS !== 'undefined' ? QUALITY_PRESETS[qualityIdx].maxParticles : 45);
    const allow = Math.min(count, Math.max(0, maxP - particles.length));
    if (allow <= 0) return;
    const mat = new THREE.MeshBasicMaterial({ color });
    for (let i = 0; i < allow; i++) {
      const m = new THREE.Mesh(_sharedParticleGeo, mat);
      m.position.copy(pos); scene.add(m);
      particles.push({ mesh: m, vx: (Math.random()-0.5)*speed, vy: 2+Math.random()*speed*0.75, vz: (Math.random()-0.5)*speed, life: 0.35 + Math.random()*0.25, sharedGeo: true });
    }
  }
  function spawnTracer(start, end, color = 0xffe066) {
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints([start, end]), new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.95 }));
    scene.add(line); tracers.push({ line, life: 0.09, maxLife: 0.09 });
  }
  function ejectCasing(origin, rightVec) {
    if (casings.length > 40) return;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.16, 6), new THREE.MeshStandardMaterial({ color: 0xf5b700, metalness: 0.9, roughness: 0.2 }));
    m.position.copy(origin); m.rotation.set(Math.random()*3, Math.random()*3, Math.random()*3); scene.add(m);
    casings.push({ mesh: m, vx: rightVec.x*(3.5+Math.random()*2), vy: 3.2+Math.random()*2, vz: rightVec.z*(3.5+Math.random()*2), life: 1.4 });
  }
  function spawnShockwave(pos, color, maxR = 14) {
    const m = new THREE.Mesh(new THREE.RingGeometry(0.6, 1.3, 24), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, side: THREE.DoubleSide }));
    m.rotation.x = -Math.PI/2; m.position.set(pos.x, pos.y + 0.45, pos.z); scene.add(m);
    shockwaves.push({ mesh: m, maxR, life: 0.4, maxLife: 0.4 });
  }
  function spawnSlashArc(pos, yaw, color, tilt = 0, radius = 4.6) {
    const m = new THREE.Mesh(new THREE.RingGeometry(radius*0.56, radius, 18, 1, -Math.PI*0.48, Math.PI*0.96), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.96, side: THREE.DoubleSide }));
    m.position.set(pos.x, pos.y + 1.85, pos.z); m.rotation.x = -Math.PI/2 + tilt; m.rotation.z = -yaw + Math.PI/2;
    scene.add(m); slashArcs.push({ mesh: m, life: 0.24, maxLife: 0.24 });
  }
  function floatDmg(worldPos, text, color = '#f5b700') {
    const v = worldPos.clone(); v.y += 3.1; v.project(camera); if (v.z > 1) return;
    const el = document.createElement('div'); el.className = 'dmg-num'; el.textContent = text;
    el.style.left = `${(v.x*0.5+0.5)*window.innerWidth}px`; el.style.top = `${(-v.y*0.5+0.5)*window.innerHeight}px`;
    el.style.color = color; $('dmg-layer').appendChild(el); setTimeout(() => el.remove(), 720);
  }
  let toastTimer = null;
  function showToast(msg) { $('toast').textContent = msg; $('toast').style.opacity = '1'; clearTimeout(toastTimer); toastTimer = setTimeout(() => { $('toast').style.opacity = '0'; }, 2400); }
  function hitFlash(crit = false) { const hm = $('hit-marker'); hm.classList.toggle('crit', crit); hm.style.opacity = '1'; setTimeout(() => { hm.style.opacity = '0'; }, 90); }

  // =========================================================================
  // 8. STATE, 15 MISSIONS & ENVIRONMENT
  // =========================================================================
  const state = {
    mode: 'menu',
    playerPos: new THREE.Vector3(0, 0, 14),
    playerVelY: 0, onGround: true, coyote: 0, crouching: false, lean: 0,
    playerYaw: Math.PI, camYaw: Math.PI, camPitch: 0.14,
    viewMode: 3, scoping: false, hitstop: 0, stormMode: false, mapWide: false, policeChaseOn: false, flying: false, flipTimer: 0, flipType: 0, chainSeq: 0, chainTimer: 0,
    hp: 150, maxHp: 150, armor: 70, maxArmor: 100, stamina: 100, maxStamina: 100, nitro: 100, maxNitro: 100,
    cash: parseInt(safeStorage.get('gm2_cash', '950'), 10) || 950,
    score: 0, bestScore: parseInt(safeStorage.get('gm2_best', '0'), 10) || 0,
    wanted: 0, wantedDecay: 0, combo: 0, comboTimer: 0,
    equippedSwordIdx: 0, activeSlot: 0,
    attackCd: 0, slashStep: 0, swingAnim: 0, recoilAnim: 0, muzzleTimer: 0, shake: 0,
    currentCar: null, nearbyCar: null, nearbyLandmark: null,
    activeMission: null, targetCar: null, waypoint: null, heistTimer: 0, raceIdx: 0, racePts: [],
    walkPhase: 0, reloading: false,
    timeOfDay: 16.0, weather: 'clear',
    fpsFrames: 0, fpsLast: performance.now(), fpsVal: 60
  };

  function applyEnvironment() {
    const t = state.timeOfDay, isNight = t < 6 || t > 19.2, isSunset = (t >= 16.2 && t <= 19.2) || (t >= 6 && t <= 7.8);
    if (state.weather === 'rain') {
      scene.background.setHex(isNight ? 0x111827 : 0x52657a); scene.fog.color.setHex(isNight ? 0x111827 : 0x5b6f85);
      scene.fog.density = 0.0044; hemiLight.intensity = isNight ? 0.55 : 0.85; dirLight.intensity = isNight ? 0.25 : 0.45; rainPoints.visible = true;
    } else if (isNight) {
      scene.background.setHex(0x0b1020); scene.fog.color.setHex(0x0f162a); scene.fog.density = 0.003;
      hemiLight.intensity = 0.55; dirLight.color.setHex(0x93c5fd); dirLight.intensity = 0.45; rainPoints.visible = false;
    } else if (isSunset) {
      scene.background.setHex(0xd98a6c); scene.fog.color.setHex(0xc98a78); scene.fog.density = 0.0013;
      hemiLight.intensity = 1.1; dirLight.color.setHex(0xffc994); dirLight.intensity = 1.32; rainPoints.visible = false;
    } else {
      scene.background.setHex(0x87b4d9); scene.fog.color.setHex(0x9fc2de); scene.fog.density = 0.0011;
      hemiLight.intensity = 1.25; dirLight.color.setHex(0xfff5db); dirLight.intensity = 1.4; rainPoints.visible = false;
    }
    streetLampBulbs.forEach(b => b.material.color.setHex(isNight || state.weather === 'rain' ? 0xfff3b0 : 0x9ca3af));
    const hh = Math.floor(t)%24, mm = Math.floor((t%1)*60);
    $('clock-txt').textContent = `${isNight?'🌙':isSunset?'🌇':'☀️'} ${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;
    $('weather-txt').textContent = state.weather === 'rain' ? 'مطر' : isNight ? 'ليل' : isSunset ? 'غروب' : 'صحو';
  }

  function clearMissionEntities() {
    enemies.forEach(e => scene.remove(e.mesh)); enemies.length = 0;
    checkpointMeshes.forEach(c => scene.remove(c)); checkpointMeshes.length = 0;
    animals.forEach(a => scene.remove(a.mesh)); animals.length = 0;
    if (waypointBeam) { scene.remove(waypointBeam); waypointBeam = null; }
    if (gpsLine) { scene.remove(gpsLine); gpsLine = null; }
    state.activeMission = null; state.targetCar = null; state.waypoint = null;
    state.heistTimer = 0; state.racePts = []; state.raceIdx = 0;
    $('heist-bar-wrap').style.display = 'none'; state.wanted = 0;
  }

  function setWaypoint(x, z, color = 0xf5b700) {
    if (waypointBeam) scene.remove(waypointBeam);
    waypointBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 110, 10), new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.36 }));
    waypointBeam.position.set(x, 55, z); scene.add(waypointBeam);
    state.waypoint = { x, z, color };
  }

  function updateGpsLine() {
    if (!state.waypoint) return;
    if (gpsLine) scene.remove(gpsLine);
    const pts = [new THREE.Vector3(state.playerPos.x, state.playerPos.y+0.35, state.playerPos.z), new THREE.Vector3(state.waypoint.x, 0.45, state.waypoint.z)];
    gpsLine = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: state.waypoint.color, transparent: true, opacity: 0.78 }));
    scene.add(gpsLine);
  }

  function startMission(mId) {
    if (typeof broadcastCoopMode === 'function') broadcastCoopMode('mission', { mId });
    clearMissionEntities(); closeModal();
    const m = MISSIONS.find(x => x.id === mId); if (!m) return;
    state.activeMission = m;
    $('mission-banner').textContent = `المهمة: ${m.name} ($${m.reward})`;
    if (mId === 'sniper_vip') {
      spawnMissionEnemy('vip', 0, 0, -82); spawnMissionEnemy('cop', -10, 0, -78); spawnMissionEnemy('cop', 10, 0, -78);
      setWaypoint(0, -82, 0x00e676); showToast('🎯 اصعد برج القناص واقنص الرئيس الأخضر!');
    } else if (mId === 'gang') {
      spawnMissionEnemy('thug', 78, 0.2, 16); spawnMissionEnemy('thug', 86, 0.2, 18); spawnMissionEnemy('thug', 82, 0.2, 12);
      spawnMissionEnemy('thug', 76, 8.6, 18); spawnMissionEnemy('thug', 86, 8.6, 18); spawnMissionEnemy('swordsman', 82, 8.6, 14);
      setWaypoint(82, 18, 0xff3b5c); showToast('🔫 طهّر مستودع العصابة وسطحها (6 أعداء)!');
    } else if (mId === 'bank1' || mId === 'bank2') {
      const b = LANDMARKS.find(L => L.id === mId); setWaypoint(b.x, b.z, b.color); state.wanted = mId === 'bank1' ? 3 : 5;
      showToast(`🏦 ادخل ${b.name} إلى الخزنة!`);
    } else if (mId === 'car_theft') {
      const tc = createCarMesh(CAR_PRESETS[1], -62, 62, 0); tc.isTarget = true; state.targetCar = tc;
      setWaypoint(-62, 62, 0x00e5ff); showToast('🏎️ اسرق Lamborghini Aventador وسلّمها للكراج (-34,-34)!');
    } else if (mId === 'swat_hijack') {
      const tc = createCarMesh(CAR_PRESETS[27], 62, -62, Math.PI/2); tc.isTarget = true; state.targetCar = tc;
      setWaypoint(62, -62, 0x94a3b8); showToast('🛡️ اسرق مدرعة SWAT وأوصلها للكراج!');
    } else if (mId === 'arena') { toggleStormHUD(true);
      spawnMissionEnemy('boss', 0, 0.2, -115); spawnMissionEnemy('swordsman', -10, 0.2, -110); spawnMissionEnemy('swordsman', 10, 0.2, -110);
      setWaypoint(0, -115, 0xff8f00); showToast('⚔️ اهزم زعيم الساموراي في الحلبة!');
    } else if (mId === 'convoy') {
      for (let i = 0; i < 5; i++) spawnMissionEnemy('cop', -25 + i * 12, 0, -60);
      state.wanted = 4; setWaypoint(0, -60, 0x2979ff); showToast('🚓 اقضِ على قافلة الشرطة (5 ضباط)!');
    } else if (mId === 'sniper_run') {
      spawnMissionEnemy('thug', 36, 9.6, -34); spawnMissionEnemy('thug', -34, 8.1, 32); spawnMissionEnemy('thug', 82, 8.6, 18); spawnMissionEnemy('thug', 0, 12.1, -52);
      setWaypoint(36, -34, 0x38bdf8); showToast('🔭 أسقط 4 قناصين فوق أسطح المباني!');
    } else if (mId === 'beach_bust') {
      for (let i = 0; i < 5; i++) spawnMissionEnemy('thug', -30 + i * 15, 0, 152);
      setWaypoint(0, 152, 0xfbbf24); showToast('🏖️ داهم صفقة الشاطئ عند النخيل!');
    } else if (mId === 'demolition') {
      for (let i = 0; i < 4; i++) { spawnProp('barrel', 75 + i * 5, 0, 26); spawnMissionEnemy('thug', 74 + i * 5, 0, 24); }
      setWaypoint(82, 26, 0xef4444); showToast('💣 فجّر البراميل واقضِ على الحراس!');
    } else if (mId === 'race') {
      state.racePts = [[0, -60], [60, -60], [60, 60], [-60, 60], [-60, 0]];
      state.raceIdx = 0;
      const [rx, rz] = state.racePts[0]; setWaypoint(rx, rz, 0x10b981);
      showToast('🏁 اعبر نقاط التفتيش الـ 5 بسيارتك!');
    } else if (mId === 'stealth') {
      state.timeOfDay = 23.0; applyEnvironment();
      for (let i = 0; i < 4; i++) spawnMissionEnemy('thug', -42 + i * 6, 0, 42);
      setWaypoint(-34, 32, 0x6366f1); showToast('🌙 ليل! صفِّ الـ 4 حراس حول الفيلا الآمنة!');
    } else if (mId === 'survival') {
      for (let i = 0; i < 7; i++) spawnMissionEnemy(i%3===0?'swordsman':'thug', -34 + (Math.random()-0.5)*34, 0, 44 + Math.random()*14);
      setWaypoint(-34, 32, 0xf97316); showToast('🔥 دافع عن الفيلا الآمنة ضد 7 مهاجمين!');
    } else if (mId === 'catch_cats') {
      spawnAnimals('cat', 5);
      showToast('🐱 5 قطط طليقة وسريعة جداً! اقترب منها وأمسكها (صعبة جداً!)');
    } else if (mId === 'catch_dogs') {
      spawnAnimals('dog', 5);
      showToast('🐕 5 كلاب هاربة بسرعة خارقة! احشرهم بالحي أو العربية لإمساكهم!');
    } else if (mId === 'gp_lap') {
      state.playerPos.set(355, 0, -40);
      state.racePts = [[MEGA_TRACK_CX+MEGA_TRACK_RX, MEGA_TRACK_CZ-250], [MEGA_TRACK_CX, MEGA_TRACK_CZ-MEGA_TRACK_RZ], [MEGA_TRACK_CX-MEGA_TRACK_RX, MEGA_TRACK_CZ], [MEGA_TRACK_CX, MEGA_TRACK_CZ+MEGA_TRACK_RZ], [MEGA_TRACK_CX+MEGA_TRACK_RX, MEGA_TRACK_CZ]];
      state.raceIdx = 0; setWaypoint(355, -135, 0x00e5ff);
      showToast('🏁 أنت الآن على الحلبة الكبرى! أكمل لفتين!');
    } else if (mId === 'rooftop_vip') {
      spawnMissionEnemy('boss', 0, 12.1, -52); spawnMissionEnemy('thug', 36, 9.6, -34); spawnMissionEnemy('thug', -34, 8.1, 32);
      setWaypoint(0, -52, 0xa855f7); showToast('🏢 اصعد سلالم الأبراج وصفِّ الزعيم فوق السطح!');
    } else if (mId === 'mega_heist') {
      spawnMissionEnemy('boss', 0, 0, -25);
      for (let i = 0; i < 10; i++) spawnMissionEnemy(i%3===0?'swordsman':'cop', (Math.random()-0.5)*42, 0, -35 + Math.random()*28);
      state.wanted = 5; setWaypoint(0, -25, 0xf5b700); showToast('👑 السطو الأسطوري: زعيم + 10 حراس!');
    } else if (mId === 'turf_war') { toggleStormHUD(true);
      spawnMissionEnemy('boss', -12, 0, -10); spawnMissionEnemy('boss', 12, 0, -10);
      for (let i = 0; i < 8; i++) spawnMissionEnemy('thug', (Math.random()-0.5)*38, 0, -20 + Math.random()*25);
      setWaypoint(0, -10, 0xec4899); showToast('☠️ حرب العصابات الكبرى: زعيمين + 8 مقاتلين!');
    }
  }

  function completeMission() {
    if (!state.activeMission) return;
    const m = state.activeMission;
    state.cash += m.reward; state.score += m.reward; safeStorage.set('gm2_cash', state.cash);
    AudioEngine.pickup(); spawnShockwave(state.playerPos, 0xf5b700, 18);
    showToast(`🏆 نجحت المهمة: ${m.name}! +$${m.reward}`);
    clearMissionEntities(); $('mission-banner').textContent = '📋 اضغط J لاختيار مهمة جديدة!';
  }

  function toggleViewMode() {
    state.viewMode = state.viewMode === 3 ? 1 : 3;
    playerMesh.visible = !state.currentCar && state.viewMode === 3;
    fpGroup.visible = !state.currentCar && state.viewMode === 1;
    showToast(state.viewMode === 1 ? '👁 منظور أول (FPS)' : '🎥 منظور ثالث (TPS)');
  }

  // =========================================================================
  // 9. HOTBAR & MODALS
  // =========================================================================
  function renderHotbar() {
    const bar = $('weapon-bar'); bar.innerHTML = '';
    const sw = ANIME_SWORDS[state.equippedSwordIdx];
    const sd = document.createElement('div'); sd.className = `w-slot ${state.activeSlot === 0 ? 'active' : ''}`;
    sd.innerHTML = `<img class="sw-thumb" src="${SWORD_IMAGES[sw.id]}" alt="${sw.name}" /><div class="w-name">${sw.name}</div><div class="w-ammo">1 • ${sw.dmg}⚔</div>`;
    sd.addEventListener('click', () => selectSlot(0)); bar.appendChild(sd);
    GUN_DEFS.forEach((g, idx) => {
      if (!g.owned) return;
      const d = document.createElement('div'); d.className = `w-slot ${state.activeSlot === idx + 1 ? 'active' : ''}`;
      d.innerHTML = `<div class="w-ico">${g.ico}</div><div class="w-name">${g.name}</div><div class="w-ammo">${g.ammo}/${g.maxAmmo}</div>`;
      d.addEventListener('click', () => selectSlot(idx + 1)); bar.appendChild(d);
    });
  }
  function selectSlot(idx) {
    if (idx > 0 && (!GUN_DEFS[idx-1] || !GUN_DEFS[idx-1].owned)) return;
    state.activeSlot = idx; state.reloading = false; state.scoping = false;
    $('sniper-scope').style.display = 'none'; $('scope-ring').style.display = 'none'; $('scope-info').style.display = 'none';
    const isSword = idx === 0;
    if (!isSword) rebuildPlayerGun(GUN_DEFS[idx-1]);
    playerMesh.userData.swordObj.visible = isSword; playerMesh.userData.gunObj.visible = !isSword;
    fpSword.visible = isSword; fpGun.visible = !isSword;
    $('t-fire').textContent = isSword ? '⚔️' : '🔥';
    renderHotbar();
  }

  let activeTab = 'missions';
  function openModal(tab = 'missions') {
    activeTab = tab; $('modal').style.display = 'flex';
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
    renderModal();
  }
  function closeModal() { $('modal').style.display = 'none'; }

  function renderModal() {
    const grid = $('modal-grid'); grid.innerHTML = ''; $('modal-cash').textContent = `$${state.cash.toLocaleString()}`;
    if (activeTab === 'missions') {
      MISSIONS.forEach(m => {
        const c = document.createElement('div'); c.className = 'card'; c.style.borderColor = m.color;
        c.innerHTML = `<div class="card-swatch">${m.ico}</div><div class="card-title">${m.name}</div><div class="card-stat">${m.desc}</div><div style="color:var(--green);font-weight:900;font-size:12px;">$${m.reward}</div><button class="card-btn">ابدأ ▶</button>`;
        c.querySelector('button').addEventListener('click', () => startMission(m.id)); grid.appendChild(c);
      });
    } else if (activeTab === 'swords') {
      ANIME_SWORDS.forEach((s, i) => {
        const hex = '#' + s.edge.toString(16).padStart(6,'0'), isEq = state.equippedSwordIdx === i;
        const c = document.createElement('div'); c.className = `card ${s.owned?'owned':''} ${isEq?'equipped':''}`;
        c.innerHTML = `<div class="card-swatch" style="border:1px solid ${hex};"><img src="${SWORD_IMAGES[s.id]}" alt="${s.name}" /></div><div class="card-title" style="color:${hex}">${s.name}</div><div class="card-stat">ضرر ${s.dmg} • ${s.skill}</div><button class="card-btn ${s.owned?'equip':'buy'}">${isEq?'مُجهَّز ✓':s.owned?'تجهيز':`شراء $${s.price}`}</button>`;
        c.querySelector('button').addEventListener('click', () => {
          if (s.owned) { state.equippedSwordIdx = i; rebuildPlayerSword(i); selectSlot(0); renderModal(); }
          else if (state.cash >= s.price) { state.cash -= s.price; safeStorage.set('gm2_cash', state.cash); s.owned = true; AudioEngine.buy(); state.equippedSwordIdx = i; rebuildPlayerSword(i); selectSlot(0); renderModal(); showToast(`⚔️ تم شراء ${s.name}!`); }
          else showToast('الأموال غير كافية!');
        });
        grid.appendChild(c);
      });
    } else if (activeTab === 'guns') {
      GUN_DEFS.forEach((g, i) => {
        const c = document.createElement('div'); c.className = `card ${g.owned?'owned':''}`;
        if (g.isSniper) c.style.borderColor = '#38bdf8';
        c.innerHTML = `<div class="card-swatch">${g.ico}</div><div class="card-title">${g.name}</div><div class="card-stat">${g.cat} • ضرر ${g.dmg} • ذخيرة ${g.maxAmmo}</div><button class="card-btn ${g.owned?'equip':'buy'}">${g.owned?'تجهيز':`شراء $${g.price}`}</button>`;
        c.querySelector('button').addEventListener('click', () => {
          if (g.owned) { selectSlot(i + 1); closeModal(); }
          else if (state.cash >= g.price) { state.cash -= g.price; safeStorage.set('gm2_cash', state.cash); g.owned = true; AudioEngine.buy(); selectSlot(i + 1); renderModal(); showToast(`تم شراء ${g.name}!`); }
          else showToast('الأموال غير كافية!');
        });
        grid.appendChild(c);
      });
    } else if (activeTab === 'cars') {
      const imp = document.createElement('div'); imp.className = 'card'; imp.style.cssText = 'border-color:var(--cyan);grid-column:1/-1;flex-direction:row;justify-content:space-between;padding:10px 14px;';
      imp.innerHTML = `<div style="text-align:right;"><div class="card-title" style="color:var(--cyan);">🏎️ 28 عربية 3D حقيقية (+ Bugatti Bolide / Chiron 300+ / R34!) (+ BMW M4 CSL!) (+ Corvette!) (مثبتة بالأرض + تحميل عند الطلب)</div><div class="card-stat">3 عربيات جاهزة قدامك، والباقي يتحمّل فوراً بضغطة زر لتوفير الرام!</div></div><button class="card-btn" style="width:auto;padding:8px 16px;">+ إضافة .GLB</button>`;
      imp.querySelector('button').addEventListener('click', () => $('glb-file-input').click());
      grid.appendChild(imp);
      if (typeof EMBEDDED_GLB_CARS !== 'undefined') {
        EMBEDDED_GLB_CARS.forEach((item, idx) => {
          const gc = document.createElement('div'); gc.className = 'card owned';
          gc.style.borderColor = item.loaded ? '#4ade80' : '#38bdf8';
          gc.innerHTML = `<div class="card-swatch" style="font-size:28px;">${item.loaded ? '✅' : '🏎️'}</div><div class="card-title">${item.name}</div><div class="card-stat">${item.loaded ? 'جاهزة على الأرض' : 'تحميل عند الطلب'}</div><button class="card-btn ${item.loaded ? 'equip' : ''}">${item.loaded ? 'استدعاء وركوب' : 'تحميل وركوب'}</button>`;
          gc.querySelector('button').addEventListener('click', () => {
            if (typeof spawnLazyGLBCar === 'function') { spawnLazyGLBCar(idx, true); closeModal(); }
          });
          grid.appendChild(gc);
        });
      }
      CAR_PRESETS.forEach(p => {
        const hex = '#' + p.body.toString(16).padStart(6,'0');
        const c = document.createElement('div'); c.className = `card ${p.owned?'owned':''}`;
        const logoHtml = p.brand && BRAND_LOGOS[p.brand] ? `<img src="${BRAND_LOGOS[p.brand]}" style="max-height:58px;" alt="${p.brand}" />` : '🏎️';
        c.innerHTML = `<div class="card-swatch" style="background:${hex}33;border:1px solid ${hex};">${logoHtml}</div><div class="card-title">${p.name}</div><div class="card-stat">سرعة ${p.topSpeed*3} كم/س</div><button class="card-btn ${p.owned?'':'buy'}">${p.owned?'استدعاء وركوب':`شراء $${p.price}`}</button>`;
        c.querySelector('button').addEventListener('click', () => {
          if (p.owned || state.cash >= p.price) {
            if (!p.owned) { state.cash -= p.price; safeStorage.set('gm2_cash', state.cash); p.owned = true; AudioEngine.buy(); }
            const sc = createCarMesh(p, state.playerPos.x + 5, state.playerPos.z + 5, state.playerYaw); closeModal(); enterCar(sc);
          } else showToast('الأموال غير كافية!');
        });
        grid.appendChild(c);
      });
    } else if (activeTab === 'modes') {
      closeModal(); openModesSelector(); return;
    } else if (activeTab === 'tracks') {
      closeModal(); openTrackSelector(); return;
    } else {
      [
        { name: 'صحة كاملة', ico: '💚', price: 200, fn: () => state.hp = state.maxHp },
        { name: 'درع كامل', ico: '🛡️', price: 250, fn: () => state.armor = state.maxArmor },
        { name: 'ذخيرة لكل الأسلحة', ico: '📦', price: 150, fn: () => GUN_DEFS.forEach(g => g.ammo = g.maxAmmo) },
        { name: 'إزالة نجوم الشرطة', ico: '🕶️', price: 400, fn: () => state.wanted = 0 }
      ].forEach(u => {
        const c = document.createElement('div'); c.className = 'card';
        c.innerHTML = `<div class="card-swatch">${u.ico}</div><div class="card-title">${u.name}</div><button class="card-btn buy">شراء $${u.price}</button>`;
        c.querySelector('button').addEventListener('click', () => {
          if (state.cash >= u.price) { state.cash -= u.price; safeStorage.set('gm2_cash', state.cash); u.fn(); AudioEngine.buy(); renderHotbar(); renderModal(); showToast(`تم شراء ${u.name}!`); }
        });
        grid.appendChild(c);
      });
    }
  }

  // =========================================================================
  // 10. COMBAT: REALISTIC SWORD COMBO + KILLABLE HUMANS + SNIPER BALLISTICS
  // =========================================================================
  function damagePlayer(dmg) {
    if (state.mode !== 'playing') return;
    if (state.currentCar) dmg *= 0.4;
    if (state.armor > 0) { const a = Math.min(state.armor, dmg*0.65); state.armor -= a; dmg -= a; }
    state.hp -= dmg; state.shake = Math.min(0.8, state.shake + 0.22);
    $('damage-vignette').style.opacity = '0.85'; setTimeout(() => { $('damage-vignette').style.opacity = '0'; }, 140);
    if (state.hp <= 0) { state.hp = 0; endGame(); }
  }

  function damagePed(p, dmg, hitDir, crit = false) {
    if (p.dead) return;
    p.hp -= dmg; p.hpBg.visible = true; p.fleeTimer = 8;
    hitFlash(crit); AudioEngine.hit(crit);
    floatDmg(p.mesh.position, `${crit?'HEADSHOT ':''}${Math.round(dmg)}`, crit ? '#ff3b5c' : '#fde047');
    burstParticles(p.mesh.position.clone().add(new THREE.Vector3(0, 1.7, 0)), 0xdc2626, 8, 9);
    p.hpBar.scale.x = Math.max(0.01, p.hp / p.maxHp);
    if (hitDir) { p.mesh.position.x += hitDir.x * 0.55; p.mesh.position.z += hitDir.z * 0.55; }
    if (p.hp <= 0) {
      p.dead = true;
      if (typeof registerCivilianKillForPolice === 'function') registerCivilianKillForPolice(); p.deathTimer = 7.0; p.hpBg.visible = false;
      p.mesh.rotation.x = Math.PI / 2; p.mesh.position.y = 0.28;
      state.wanted = Math.min(5, state.wanted + 1); state.wantedDecay = 18;
      state.combo++; state.comboTimer = 4.0;
      spawnPickup('cash', p.mesh.position.x, 0, p.mesh.position.z, 65 + Math.floor(Math.random()*90));
      showToast('💀 تم قتل أحد البشر! +1 نجمة شرطة');
    }
  }

  function damageEnemy(e, dmg, knockDir, crit = false, isSword = false) {
    e.hp -= dmg; hitFlash(crit);
    if (isSword) { AudioEngine.swordHit(); state.hitstop = 0.045; }
    else AudioEngine.hit(crit);
    floatDmg(e.mesh.position, `${isSword ? (state.slashStep===2?'EXECUTION ':state.slashStep===1?'CLEAVE ':'SLASH ') : (crit?'CRIT ':'')}${Math.round(dmg)}`, isSword ? '#e879f9' : (crit ? '#ff3b5c' : '#f5b700'));
    burstParticles(e.mesh.position.clone().add(new THREE.Vector3(0, 1.7, 0)), isSword ? 0xffe066 : 0xdc2626, isSword ? 11 : 7, 11);
    if (knockDir) { e.mesh.position.x += knockDir.x * (isSword ? 1.45 : 0.8); e.mesh.position.z += knockDir.z * (isSword ? 1.45 : 0.8); resolveWallCollisions(e.mesh.position, 0.85); }
    if (e.hp <= 0) {
      state.combo++; state.comboTimer = 4.2;
      state.score += Math.round((e.isBoss ? 650 : 140) * Math.min(3, 1 + Math.floor(state.combo/3)*0.5));
      spawnPickup('cash', e.mesh.position.x, e.mesh.position.y, e.mesh.position.z, e.isBoss ? 400 : 120);
      burstParticles(e.mesh.position.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xf5b700, 14, 14);
      scene.remove(e.mesh);
      const idx = enemies.indexOf(e); if (idx >= 0) enemies.splice(idx, 1);
      if (state.activeMission) {
        const id = state.activeMission.id;
        if (id === 'sniper_vip' && e.type === 'vip') completeMission();
        else if (['gang','arena','convoy','sniper_run','beach_bust','demolition','stealth','survival','turf_war','rooftop_vip','mega_heist'].includes(id) && enemies.length === 0) completeMission();
      }
    }
  }

  function triggerExplosion(pos, radius = 16, dmg = 190) {
    AudioEngine.explosion(); state.shake = Math.min(1.15, state.shake + 0.7);
    spawnShockwave(pos, 0xff6d00, radius); burstParticles(pos, 0xffb703, 26, 20);
    for (let i = enemies.length - 1; i >= 0; i--) { const d = enemies[i].mesh.position.distanceTo(pos); if (d < radius) damageEnemy(enemies[i], dmg*(1-d/(radius*1.2)), enemies[i].mesh.position.clone().sub(pos).normalize(), true); }
    for (const p of peds) { if (!p.dead && p.mesh.position.distanceTo(pos) < radius) damagePed(p, dmg, p.mesh.position.clone().sub(pos).normalize(), true); }
    if (state.playerPos.distanceTo(pos) < radius*0.65) damagePlayer(20);
  }

  function performAttack() {
    if (state.mode !== 'playing' || state.currentCar || state.attackCd > 0 || state.reloading) return;
    const fwd = new THREE.Vector3(Math.sin(state.camYaw), 0, Math.cos(state.camYaw)).normalize();
    const right = new THREE.Vector3(-Math.cos(state.camYaw), 0, Math.sin(state.camYaw));
    state.playerYaw = state.camYaw;
    peds.forEach(p => { if (!p.dead && p.mesh.position.distanceTo(state.playerPos) < 28) p.fleeTimer = 6; });

    if (state.activeSlot === 0) {
      const sw = ANIME_SWORDS[state.equippedSwordIdx];
      state.attackCd = sw.cd; state.swingAnim = 1.0; state.slashStep = (state.slashStep + 1) % 3;
      AudioEngine.slash(state.slashStep);
      state.shake = Math.min(0.45, state.shake + 0.14);
      // Realistic forward combat lunge + anti-clipping!
      state.playerPos.addScaledVector(fwd, state.slashStep === 2 ? 1.55 : 0.9);
      resolveWallCollisions(state.playerPos, 0.9);
      const tilt = state.slashStep === 1 ? 0.42 : state.slashStep === 2 ? -0.45 : 0;
      spawnSlashArc(state.playerPos, state.playerYaw, sw.edge, tilt, sw.range * 0.72);
      const dmg = state.slashStep === 2 ? sw.dmg * 1.55 : sw.dmg;
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i], toE = e.mesh.position.clone().sub(state.playerPos), d = toE.length();
        if (d <= sw.range) { toE.normalize(); if (toE.dot(fwd) > 0.12 || d < 3.0) damageEnemy(e, dmg, toE, state.slashStep === 2, true); }
      }
      for (const p of peds) {
        if (p.dead) continue;
        const toP = p.mesh.position.clone().sub(state.playerPos), d = toP.length();
        if (d <= sw.range) { toP.normalize(); if (toP.dot(fwd) > 0.12 || d < 3.0) damagePed(p, dmg, toP, state.slashStep === 2); }
      }
      return;
    }

    const g = GUN_DEFS[state.activeSlot - 1]; if (!g) return;
    if (g.ammo <= 0) { reloadWeapon(); return; }
    g.ammo--; renderHotbar();
    state.attackCd = g.cd; state.recoilAnim = 1.0; state.muzzleTimer = 0.065;
    state.shake = Math.min(0.7, state.shake + g.recoil * 2.2);
    AudioEngine.shoot(g);
    $('crosshair').style.transform = 'translate(-50%, -50%) scale(1.4)'; setTimeout(() => { $('crosshair').style.transform = 'translate(-50%, -50%) scale(1)'; }, 65);
    $('muzzle-vignette').style.opacity = '1'; setTimeout(() => { $('muzzle-vignette').style.opacity = '0'; }, 55);

    const origin = state.viewMode === 1
      ? camera.position.clone().addScaledVector(fwd, 0.9).addScaledVector(right, 0.22).add(new THREE.Vector3(0, -0.2, 0))
      : state.playerPos.clone().add(new THREE.Vector3(0, 1.95, 0)).addScaledVector(fwd, 1.15);
    muzzleLight.position.copy(origin); muzzleLight.intensity = 4.6;
    ejectCasing(origin, right);

    const aimDir = new THREE.Vector3(); camera.getWorldDirection(aimDir);
      if (typeof checkPvPShotHit === 'function') checkPvPShotHit(camera.position.clone(), aimDir, (typeof curGun !== 'undefined' && curGun) ? curGun.dmg : 35);
      if (typeof checkLWBotShotHit === 'function') checkLWBotShotHit(camera.position.clone(), aimDir, (typeof curGun !== 'undefined' && curGun) ? curGun.dmg : 35);
    for (let p = 0; p < g.pellets; p++) {
      const sp = state.scoping ? g.spread * 0.08 : g.spread;
      const dir = aimDir.clone().add(new THREE.Vector3((Math.random()-0.5)*sp, (Math.random()-0.5)*sp, (Math.random()-0.5)*sp)).normalize();
      if (g.explosive) {
        const pm = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), new THREE.MeshBasicMaterial({ color: g.color }));
        pm.position.copy(origin); scene.add(pm);
        projectiles.push({ mesh: pm, pos: origin.clone(), dir, speed: 68, dmg: g.dmg, life: 1.6, explosive: true, fromEnemy: false });
      } else {
        const maxDist = g.isSniper ? 240 : 125;
        let endPt = origin.clone().addScaledVector(dir, maxDist), hit = false;
        const tp = origin.clone();
        for (let d = 1.6; d < maxDist; d += 1.5) {
          tp.copy(origin).addScaledVector(dir, d);
          // Check enemies
          for (let j = enemies.length - 1; j >= 0; j--) {
            const e = enemies[j], ep = e.mesh.position;
            if ((tp.x-ep.x)**2 + (tp.z-ep.z)**2 < (e.isBoss?1.9:1.25) && tp.y > ep.y && tp.y < ep.y + (e.isBoss?4.2:3.1)) {
              const crit = tp.y > ep.y + (e.isBoss?2.8:2.1);
              damageEnemy(e, crit ? g.dmg * (g.isSniper ? 2.2 : 1.75) : g.dmg, dir, crit, false);
              endPt.copy(tp); hit = true; break;
            }
          }
          if (hit) break;
          // Check KILLABLE Pedestrians!
          for (const pd of peds) {
            if (pd.dead) continue;
            const pp = pd.mesh.position;
            if ((tp.x-pp.x)**2 + (tp.z-pp.z)**2 < 1.15 && tp.y > pp.y && tp.y < pp.y + 3.0) {
              const crit = tp.y > pp.y + 2.05;
              damagePed(pd, crit ? g.dmg * 2.0 : g.dmg, dir, crit);
              endPt.copy(tp); hit = true; break;
            }
          }
          if (hit) break;
          // Destructible props & explosive barrels
          for (let k = props.length - 1; k >= 0; k--) {
            const pr = props[k];
            if (pr.mesh.position.distanceTo(tp) < 1.35) {
              pr.hp -= g.dmg; burstParticles(tp, 0xffd166, 6, 9);
              if (pr.hp <= 0) { if (pr.type==='barrel') triggerExplosion(pr.mesh.position.clone(), 16, 190); else spawnPickup('cash', pr.mesh.position.x, pr.mesh.position.y, pr.mesh.position.z, 90); scene.remove(pr.mesh); props.splice(k,1); }
              endPt.copy(tp); hit = true; break;
            }
          }
          if (hit) break;
          if (tp.y <= 0.1 || pointInsideWall(tp.x, tp.y, tp.z, 0.05)) { burstParticles(tp, 0xffe082, 5, 6); endPt.copy(tp); break; }
        }
        spawnTracer(origin, endPt, g.color);
      }
    }
    if (g.ammo === 0) reloadWeapon();
  }

  function reloadWeapon() {
    if (state.activeSlot === 0 || state.reloading) return;
    const g = GUN_DEFS[state.activeSlot - 1]; if (!g || g.ammo === g.maxAmmo) return;
    state.reloading = true; AudioEngine.reload(); showToast(`إعادة تعبئة ${g.name}...`);
    setTimeout(() => { g.ammo = g.maxAmmo; state.reloading = false; renderHotbar(); }, 500);
  }

  function performOverdrive() {
    if (state.mode !== 'playing' || state.stamina < 55) { showToast('تحتاج 55% لياقة!'); return; }
    state.stamina -= 55;
    const sw = ANIME_SWORDS[state.equippedSwordIdx];
    $('flash-overlay').style.opacity = '0.65'; setTimeout(() => { $('flash-overlay').style.opacity = '0'; }, 160);
    spawnShockwave(state.playerPos, sw.edge, 22); spawnSlashArc(state.playerPos, state.playerYaw, sw.edge, 0, 11);
    AudioEngine.slash(2); AudioEngine.explosion(); state.shake = 0.72; showToast(`🌀 ${sw.skill}!`);
    for (let i = enemies.length - 1; i >= 0; i--) { if (enemies[i].mesh.position.distanceTo(state.playerPos) < 22) damageEnemy(enemies[i], sw.dmg*1.95, enemies[i].mesh.position.clone().sub(state.playerPos).normalize(), true, true); }
    for (const p of peds) { if (!p.dead && p.mesh.position.distanceTo(state.playerPos) < 20) damagePed(p, sw.dmg*1.8, p.mesh.position.clone().sub(state.playerPos).normalize(), true); }
  }



  function toggleFlightMode() {
    if (typeof broadcastCoopMode === 'function') broadcastCoopMode('fly', {});
    state.flying = !state.flying;
    if (state.flying) { state.playerVelY = 6; state.onGround = false; }
    $('btn-fly').textContent = state.flying ? '🪽 طيران ON' : '🪽 طيران';
    showToast(state.flying ? '🪽 وضع الطيران: Space للصعود / C للهبوط!' : 'وضع الأرض العادي');
  }
  function stormMutilationWeb() {
    if (state.mode !== 'playing' || state.currentCar) return;
    AudioEngine.lightning(); AudioEngine.clashRing();
    const center = state.playerPos.clone().add(new THREE.Vector3(Math.sin(state.camYaw)*6, 2.0, Math.cos(state.camYaw)*6));
    // Spawn 12 criss-crossing Jinwoo blue laser slashes!
    for (let i = 0; i < 12; i++) {
      const a = new THREE.Vector3((Math.random()-0.5)*14, (Math.random()-0.5)*6, (Math.random()-0.5)*14).add(center);
      const b = center.clone().multiplyScalar(2).sub(a);
      spawnTracer(a, b, i % 2 === 0 ? 0x00e5ff : 0x3b82f6);
    }
    // Plus 6 Sukuna crimson dismantle slashes!
    for (let i = 0; i < 6; i++) {
      const a = new THREE.Vector3((Math.random()-0.5)*12, (Math.random()-0.5)*5, (Math.random()-0.5)*12).add(center);
      const b = center.clone().multiplyScalar(2).sub(a);
      spawnTracer(a, b, 0xff2244);
    }
    spawnShockwave(center, 0x38bdf8, 16);
    state.hitstop = 0.055; state.shake = 0.85;
    for (let i = enemies.length - 1; i >= 0; i--) {
      if (enemies[i].mesh.position.distanceTo(center) < 18) {
        damageEnemy(enemies[i], 210, enemies[i].mesh.position.clone().sub(center).normalize(), true, true);
      }
    }
    pushChain('MUTILATION × CLEAVE');
  }

  const comboBuf = [];
  function recordComboInput(sym) {
    comboBuf.push(sym);
    if (comboBuf.length > 4) comboBuf.shift();
    $('combo-seq-bar').textContent = 'تسلسل الكومبو: ' + comboBuf.join(' → ');
    const seq = comboBuf.slice(-3).join('');
    if (seq === '⚔⚔💥') { comboBuf.length = 0; triggerSecretFinisher('TENGEN: SOUND EXPLOSION!', 0xff6d00, 290, 20); }
    else if (seq === '🤸⚡⚔') { comboBuf.length = 0; triggerSecretFinisher('JINWOO: SHADOW MUTILATION!', 0x00e5ff, 340, 22); }
    else if (seq === '⚡💥👑') { comboBuf.length = 0; triggerSecretFinisher('GOJO: HOLLOW PURPLE!', 0xa855f7, 420, 28); }
    else if (seq === '⚔⚡💥') { comboBuf.length = 0; triggerSecretFinisher('SUKUNA: MALEVOLENT CLEAVE!', 0xff2244, 360, 24); }
    else if (seq === '✦⚔✦') { comboBuf.length = 0; triggerSecretFinisher('NARUTO × SASUKE: SHURIKEN BLITZ!', 0xf5b700, 310, 21); }
  }
  function triggerSecretFinisher(title, colorHex, dmg, radius) {
    AudioEngine.explosion(); AudioEngine.lightning(); AudioEngine.clashRing();
    $('flash-overlay').style.opacity = '0.88'; setTimeout(() => { $('flash-overlay').style.opacity = '0'; }, 220);
    state.hitstop = 0.07; state.shake = 1.15; state.flipTimer = 0.5;
    showToast(`🔥 ${title}`);
    pushChain(title);
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(2.2, 16, 16), new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 0.72 }));
    sphere.position.copy(state.playerPos).add(new THREE.Vector3(0, 2.2, 0)); scene.add(sphere);
    shockwaves.push({ mesh: sphere, maxR: radius * 0.45, life: 0.48, maxLife: 0.48 });
    spawnShockwave(state.playerPos, colorHex, radius);
    for (let i = 0; i < 16; i++) {
      const a = new THREE.Vector3((Math.random()-0.5)*radius*1.1, Math.random()*7, (Math.random()-0.5)*radius*1.1).add(state.playerPos);
      const b = state.playerPos.clone().multiplyScalar(2).add(new THREE.Vector3(0, 4, 0)).sub(a);
      spawnTracer(a, b, colorHex);
    }
    burstParticles(state.playerPos.clone().add(new THREE.Vector3(0, 2, 0)), colorHex, 34, 22);
    for (let i = enemies.length - 1; i >= 0; i--) {
      if (enemies[i].mesh.position.distanceTo(state.playerPos) < radius) damageEnemy(enemies[i], dmg, enemies[i].mesh.position.clone().sub(state.playerPos).normalize(), true, true);
    }
  }
  
  const policeChasers = [];
  function togglePoliceChase() {
    setTimeout(() => { if (typeof updateAllPoliceBlueCars === 'function') updateAllPoliceBlueCars(!!state.policeChase); }, 60);
    if (typeof broadcastCoopMode === 'function') broadcastCoopMode('police', {});
    state.policeChaseOn = !state.policeChaseOn;
    if (state.policeChaseOn) {
      state.wanted = 5; state.wantedDecay = 999;
      for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const pc = createCarMesh(CAR_PRESETS[26], state.playerPos.x + Math.cos(ang)*42, state.playerPos.z + Math.sin(ang)*42, 0);
        pc.isPolice = true;
        policeChasers.push(pc);
      }
      showToast('🚓 مطاردة الشرطة 5 نجوم! 3 دوريات تلاحقك الآن!');
    } else {
      state.wanted = 0;
      policeChasers.forEach(c => { scene.remove(c.mesh); const idx = cars.indexOf(c); if (idx>=0) cars.splice(idx,1); });
      policeChasers.length = 0;
      showToast('تم إيقاف مطاردة الشرطة.');
    }
  }

  function toggleStormHUD(forceOn) {
    state.stormMode = typeof forceOn === 'boolean' ? forceOn : !state.stormMode;
    $('storm-combat-hud').style.display = state.stormMode ? 'flex' : 'none';
    // Always keep left movement zone active & visible — only swap the RIGHT action buttons!
    $('pubg-touch').style.display = 'block';
    const rCluster = document.querySelector('.pubg-btn-cluster');
    if (rCluster) rCluster.style.display = state.stormMode ? 'none' : 'grid';
    showToast(state.stormMode ? '⚔️ وضع القتال (Storm 3): 6 أزرار كومبو!' : '🔫 وضع العالم المفتوح / ببجي');
  }
  function pushChain(label) {
    state.chainSeq++; state.chainTimer = 2.6;
    $('chain-display').style.display = 'block';
    $('chain-display').textContent = `CHAIN x${state.chainSeq} • ${label}`;
  }
  function stormFlipDash() {
    if (state.mode !== 'playing' || state.currentCar) return;
    AudioEngine.flipWhoosh();
    const fwd = new THREE.Vector3(Math.sin(state.camYaw), 0, Math.cos(state.camYaw)).normalize();
    state.playerPos.addScaledVector(fwd, 5.2);
    state.playerVelY = 12.2; state.onGround = false;
    state.flipTimer = 0.42; state.flipType = (state.flipType + 1) % 2;
    spawnShockwave(state.playerPos, 0x00e5ff, 6.5);
    burstParticles(state.playerPos.clone().add(new THREE.Vector3(0, 1.0, 0)), 0x38bdf8, 8, 9);
    resolveWallCollisions(state.playerPos, 0.9);
    pushChain('FLIP DASH');
  }
  function stormExplosionSlash() {
    if (state.mode !== 'playing' || state.currentCar) return;
    AudioEngine.explosion(); AudioEngine.clashRing();
    const fwd = new THREE.Vector3(Math.sin(state.camYaw), 0, Math.cos(state.camYaw)).normalize();
    const blastPos = state.playerPos.clone().addScaledVector(fwd, 4.2);
    spawnSlashArc(state.playerPos, state.camYaw, 0xff6d00, 0.25, 7.5);
    spawnShockwave(blastPos, 0xff3b5c, 16);
    burstParticles(blastPos.clone().add(new THREE.Vector3(0, 1.2, 0)), 0xffbe0b, 26, 18);
    state.shake = 0.72; state.flipTimer = 0.36; state.flipType = 0;
    for (let i = enemies.length - 1; i >= 0; i--) {
      if (enemies[i].mesh.position.distanceTo(blastPos) < 16) damageEnemy(enemies[i], 145, enemies[i].mesh.position.clone().sub(blastPos).normalize(), true, true);
    }
    pushChain('SOUND EXPLOSION');
  }
  function stormSwapBehind() {
    if (state.mode !== 'playing' || state.currentCar) return;
    if (enemies.length === 0) { stormFlipDash(); return; }
    let nearest = enemies[0], minD = 9999;
    enemies.forEach(e => { const d = e.mesh.position.distanceTo(state.playerPos); if (d < minD) { minD = d; nearest = e; } });
    const ep = nearest.mesh.position;
    const back = new THREE.Vector3(-Math.sin(nearest.mesh.rotation.y), 0, -Math.cos(nearest.mesh.rotation.y)).normalize();
    burstParticles(state.playerPos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xc026d3, 12, 11);
    state.playerPos.copy(ep).addScaledVector(back, 3.2); state.playerPos.y = ep.y;
    resolveWallCollisions(state.playerPos, 0.9);
    state.camYaw = Math.atan2(ep.x - state.playerPos.x, ep.z - state.playerPos.z);
    state.playerYaw = state.camYaw;
    AudioEngine.lightning();
    burstParticles(state.playerPos.clone().add(new THREE.Vector3(0, 1.4, 0)), 0xe879f9, 14, 12);
    pushChain('SWAP STEP');
  }
  function stormThrowShuriken() {
    if (state.mode !== 'playing' || state.currentCar) return;
    AudioEngine.shuriken();
    const fwd = new THREE.Vector3(Math.sin(state.camYaw), 0, Math.cos(state.camYaw)).normalize();
    const orig = state.playerPos.clone().add(new THREE.Vector3(0, 1.9, 0)).addScaledVector(fwd, 1.1);
    const sh = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshBasicMaterial({ color: 0x00e5ff }));
    sh.scale.set(1.6, 0.2, 1.6); sh.position.copy(orig); scene.add(sh);
    projectiles.push({ mesh: sh, pos: orig.clone(), dir: fwd, speed: 68, dmg: 95, life: 1.5, explosive: true, fromEnemy: false });
    pushChain('ENERGY SHURIKEN');
  }
  function stormUltimate() {
    if (state.mode !== 'playing' || state.currentCar) return;
    AudioEngine.explosion(); AudioEngine.lightning(); AudioEngine.clashRing();
    $('flash-overlay').style.opacity = '0.82'; setTimeout(() => { $('flash-overlay').style.opacity = '0'; }, 200);
    state.shake = 1.05; state.flipTimer = 0.52; state.playerVelY = 14.0; state.onGround = false;
    spawnShockwave(state.playerPos, 0xf5b700, 26);
    spawnShockwave(state.playerPos, 0xc026d3, 24);
    stormMutilationWeb();
    spawnSlashArc(state.playerPos, state.camYaw, 0x00e5ff, 0, 14);
    burstParticles(state.playerPos.clone().add(new THREE.Vector3(0, 2.0, 0)), 0xfde047, 36, 22);
    for (let i = enemies.length - 1; i >= 0; i--) {
      if (enemies[i].mesh.position.distanceTo(state.playerPos) < 28) damageEnemy(enemies[i], 260, enemies[i].mesh.position.clone().sub(state.playerPos).normalize(), true, true);
    }
    pushChain('ULTIMATE FINISHER!');
  }

  function enterCar(car) {
    state.currentCar = car; playerMesh.visible = false; fpGroup.visible = false;
    $('speedometer').style.display = 'block'; $('weapon-bar').style.display = 'none';
    $('car-name').textContent = car.name;
    const bl = $('hud-brand-logo');
    if (car.brand && BRAND_LOGOS[car.brand]) { bl.src = BRAND_LOGOS[car.brand]; bl.style.display = 'block'; } else { bl.style.display = 'none'; } $('crosshair').style.display = 'none';
    $('sniper-scope').style.display = 'none'; $('scope-ring').style.display = 'none'; $('scope-info').style.display = 'none';
    AudioEngine.carDoor();
    if (car.isTarget) { setWaypoint(-34, -34, 0xf5b700); showToast('🚗 معك السيارة المطلوبة! سلّمها للكراج (-34, -34)!'); }
  }
  function exitCar() {
    if (!state.currentCar) return;
    const c = state.currentCar;
    state.playerPos.copy(c.mesh.position).add(new THREE.Vector3(-Math.cos(c.rotY)*3.3, 0, Math.sin(c.rotY)*3.3));
    state.playerPos.y = getFloorHeight(state.playerPos.x, state.playerPos.z, 0.5);
    resolveWallCollisions(state.playerPos, 0.9);
    state.currentCar = null; playerMesh.visible = state.viewMode === 3; fpGroup.visible = state.viewMode === 1;
    $('speedometer').style.display = 'none'; $('weapon-bar').style.display = 'flex'; $('crosshair').style.display = 'block';
    AudioEngine.carDoor();
  }
  function handleInteract() {
    if (state.mode !== 'playing') return;
    if (state.currentCar) { exitCar(); return; }
    if (state.nearbyLandmark) {
      if (state.nearbyLandmark.type === 'shop') openModal('guns');
      else if (state.nearbyLandmark.type === 'garage') openModal('cars');
      else if (state.nearbyLandmark.type === 'arena') startMission('arena');
      else if (state.nearbyLandmark.type === 'bank') startMission(state.nearbyLandmark.id);
      else if (state.nearbyLandmark.type === 'house') { state.hp = state.maxHp; state.wanted = 0; AudioEngine.pickup(); showToast('🏠 استرحت بالفيلا! دمك كامل.'); }
      return;
    }
    if (state.nearbyCar) enterCar(state.nearbyCar);
  }

  // =========================================================================
  // 11. PUBG-STYLE CONTROLS (FLOATING TOUCH MOVE + FREE SWIPE LOOK + POINTER LOCK)
  // =========================================================================
  const keys = {};
  let firing = false, dragging = false, lastX = 0, lastY = 0;
  let pubgMoveX = 0, pubgMoveY = 0, moveTouchId = null, moveStartX = 0, moveStartY = 0;
  let lookTouchId = null, lookPrevX = 0, lookPrevY = 0;

  const moveZone = $('pubg-move-zone'), lookZone = $('pubg-look-zone');
  const floatRing = $('pubg-float-ring'), floatDot = $('pubg-float-dot');

  moveZone.addEventListener('touchstart', e => {
    e.preventDefault(); AudioEngine.unlock();
    const t = e.changedTouches[0]; moveTouchId = t.identifier;
    moveStartX = t.clientX; moveStartY = t.clientY;
    floatRing.style.display = 'block'; floatDot.style.display = 'block';
    floatRing.style.left = `${moveStartX}px`; floatRing.style.top = `${moveStartY}px`;
    floatDot.style.left = `${moveStartX}px`; floatDot.style.top = `${moveStartY}px`;
  }, { passive: false });
  moveZone.addEventListener('touchmove', e => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier !== moveTouchId) continue;
      let dx = t.clientX - moveStartX, dy = t.clientY - moveStartY;
      const maxR = 45, d = Math.hypot(dx, dy);
      if (d > maxR) { dx = dx/d*maxR; dy = dy/d*maxR; }
      floatDot.style.left = `${moveStartX + dx}px`; floatDot.style.top = `${moveStartY + dy}px`;
      pubgMoveX = dx / maxR; pubgMoveY = dy / maxR;
    }
  }, { passive: false });
  const endMoveTouch = () => { moveTouchId = null; pubgMoveX = 0; pubgMoveY = 0; floatDot.style.left = floatRing.style.left; floatDot.style.top = floatRing.style.top; };
  const endMoveSafe = e => {
    if (!e || !e.changedTouches) { endMoveTouch(); return; }
    for (const t of e.changedTouches) if (t.identifier === moveTouchId) endMoveTouch();
  };
  moveZone.addEventListener('touchend', endMoveSafe);
  moveZone.addEventListener('touchcancel', endMoveSafe);
  window.addEventListener('touchend', endMoveSafe);
  window.addEventListener('touchcancel', endMoveSafe);
  window.addEventListener('blur', endMoveTouch);

  lookZone.addEventListener('touchstart', e => {
    e.preventDefault(); AudioEngine.unlock();
    const t = e.changedTouches[0]; lookTouchId = t.identifier; lookPrevX = t.clientX; lookPrevY = t.clientY;
  }, { passive: false });
  lookZone.addEventListener('touchmove', e => {
    e.preventDefault();
    for (const t of e.changedTouches) {
      if (t.identifier !== lookTouchId) continue;
      const sens = state.scoping ? 0.0024 : 0.0065;
      state.camYaw -= (t.clientX - lookPrevX) * sens;
      state.camPitch = Math.max(-0.48, Math.min(0.68, state.camPitch + (t.clientY - lookPrevY) * sens * 0.78));
      lookPrevX = t.clientX; lookPrevY = t.clientY;
    }
  }, { passive: false });
  lookZone.addEventListener('touchend', () => { lookTouchId = null; });


  let mMoveDown = false;
  moveZone.addEventListener('mousedown', e => {
    e.stopPropagation(); AudioEngine.unlock(); mMoveDown = true;
    moveStartX = e.clientX; moveStartY = e.clientY;
    floatRing.style.display = 'block'; floatDot.style.display = 'block';
    floatRing.style.left = moveStartX + 'px'; floatRing.style.top = moveStartY + 'px';
    floatDot.style.left = moveStartX + 'px'; floatDot.style.top = moveStartY + 'px';
  });
  window.addEventListener('mousemove', e => {
    if (!mMoveDown) return;
    let dx = e.clientX - moveStartX, dy = e.clientY - moveStartY;
    const maxR = 45, d = Math.hypot(dx, dy);
    if (d > maxR) { dx = dx/d*maxR; dy = dy/d*maxR; }
    floatDot.style.left = (moveStartX + dx) + 'px'; floatDot.style.top = (moveStartY + dy) + 'px';
    pubgMoveX = dx / maxR; pubgMoveY = dy / maxR;
  });
  window.addEventListener('mouseup', () => { if (mMoveDown) { mMoveDown = false; endMoveTouch(); } });

  function toggleADS() {
    if (state.activeSlot === 0) return;
    state.scoping = !state.scoping;
    const g = GUN_DEFS[state.activeSlot - 1];
    const isSn = !!g?.isSniper;
    $('sniper-scope').style.display = state.scoping && isSn ? 'block' : 'none';
    $('scope-ring').style.display = state.scoping && isSn ? 'block' : 'none';
    $('scope-info').style.display = state.scoping && isSn ? 'block' : 'none';
    if (state.scoping && state.viewMode !== 1) toggleViewMode();
  }

  $('t-fire').addEventListener('touchstart', e => { e.preventDefault(); firing = true; performAttack(); }, { passive: false });
  $('t-fire').addEventListener('touchend', () => firing = false);
  $('t-fire').addEventListener('mousedown', e => { e.stopPropagation(); firing = true; performAttack(); });
  window.addEventListener('mouseup', () => { firing = false; dragging = false; });
  $('t-ads').addEventListener('click', toggleADS);
  $('t-jump').addEventListener('click', () => { if (state.onGround || state.coyote > 0) { state.playerVelY = 14.8; state.onGround = false; } });
  $('t-crouch').addEventListener('click', () => { state.crouching = !state.crouching; });
  $('t-reload').addEventListener('click', reloadWeapon);
  $('t-interact').addEventListener('click', handleInteract);
  $('t-lean-l').addEventListener('click', () => { state.lean = state.lean === -1 ? 0 : -1; });
  $('t-lean-r').addEventListener('click', () => { state.lean = state.lean === 1 ? 0 : 1; });

  window.addEventListener('keydown', e => {
    const k = e.code; keys[k] = true;
    if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(k)) e.preventDefault();
    AudioEngine.unlock();
    if (k === 'KeyM') AudioEngine.setMuted(!AudioEngine.muted);
    if (k === 'KeyP' || k === 'Escape') {
      if ($('modal').style.display === 'flex') closeModal();
      else if (state.mode === 'playing') pauseGame();
      else if (state.mode === 'paused') resumeGame();
    }
    if (state.mode !== 'playing' || $('modal').style.display === 'flex') return;
    if (k === 'KeyV') toggleViewMode();
    if (k === 'KeyK') $('btn-track').click();
    if (k === 'KeyM') openModesSelector();
    if (k === 'KeyZ' && typeof toggleProne === 'function') toggleProne();
    if (k === 'KeyG' && typeof deployGlooWall === 'function') deployGlooWall();
    if (pes.active) { if (k === 'KeyJ') pesPassBall(); if (k === 'KeyK') pesShootBall(0.9); if (k === 'KeyL') pesSwitchPlayer(); if (k === 'KeyX') pesTackle(); }
    if (k === 'KeyH' && !state.currentCar) toggleFlightMode();
    if (k === 'KeyJ') openModal('missions');
    if (k === 'KeyT') openModal('swords');
    if (k === 'KeyU') openModal('guns');
    if (k === 'KeyG') openModal('cars');
    if (k === 'KeyE' || k === 'KeyF') handleInteract();
    if (k === 'KeyQ') state.lean = state.lean === -1 ? 0 : -1;
    if (k === 'KeyR') reloadWeapon();
    if (k === 'KeyX') performOverdrive();
    if (k === 'KeyC') state.crouching = !state.crouching;
    if (k === 'KeyZ') toggleADS();
    if (k === 'KeyL' && canvas.requestPointerLock) { try { canvas.requestPointerLock(); } catch {} }
    if (k === 'Space' && !state.currentCar && (state.onGround || state.coyote > 0)) { state.playerVelY = 14.8; state.onGround = false; }
    if (k.startsWith('Digit')) selectSlot(parseInt(k.replace('Digit',''), 10) - 1);
  });
  window.addEventListener('keyup', e => { keys[e.code] = false; });

  canvas.addEventListener('mousedown', e => {
    AudioEngine.unlock(); if (state.mode !== 'playing' || $('modal').style.display === 'flex') return;
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    if (e.button === 2) toggleADS();
    else if (e.button === 0 && !state.currentCar) { firing = true; performAttack(); }
  });
  window.addEventListener('mousemove', e => {
    if (state.mode !== 'playing') return;
    const locked = document.pointerLockElement === canvas;
    if (!dragging && !locked) return;
    const dx = locked ? e.movementX : (e.clientX - lastX);
    const dy = locked ? e.movementY : (e.clientY - lastY);
    const sens = state.scoping ? 0.0020 : 0.0056;
    state.camYaw -= dx * sens;
    state.camPitch = Math.max(-0.48, Math.min(0.68, state.camPitch + dy * sens * 0.78));
    lastX = e.clientX; lastY = e.clientY;
  });
  canvas.addEventListener('contextmenu', e => e.preventDefault());

  $('btn-start').addEventListener('click', startGame);
  $('btn-missions').addEventListener('click', () => openModal('missions'));
  $('btn-shop').addEventListener('click', () => openModal('swords'));
  $('btn-guns').addEventListener('click', () => openModal('guns'));
  $('btn-garage').addEventListener('click', () => openModal('cars'));
  $('btn-track').addEventListener('click', () => openTrackSelector());
  if ($('btn-modes')) $('btn-modes').addEventListener('click', () => openModesSelector());
  if ($('btn-lone-wolf')) $('btn-lone-wolf').addEventListener('click', () => openLoneWolfLobby());
  if ($('btn-vd-hub')) $('btn-vd-hub').addEventListener('click', () => openVoidDriveHub());
  if ($('gloo-btn')) $('gloo-btn').addEventListener('click', () => deployGlooWall());
  if ($('btn-pes-mode')) $('btn-pes-mode').addEventListener('click', () => openPESLobby());
  if ($('btn-car-skins')) $('btn-car-skins').addEventListener('click', () => openCarSkinPanel());
  if ($('btn-br-mode')) $('btn-br-mode').addEventListener('click', () => startBattleRoyaleMode('ff_clock_tower'));
  if ($('btn-cs-mode')) $('btn-cs-mode').addEventListener('click', () => startClashSquadMode('ff_clock_tower'));
  if ($('btn-weapons-3d')) $('btn-weapons-3d').addEventListener('click', () => openReal3DWeaponsModal());
  if ($('t-prone')) $('t-prone').addEventListener('click', () => toggleProne());
  
  $('btn-fly').addEventListener('click', toggleFlightMode);
  $('sb-fly').addEventListener('click', toggleFlightMode);
  $('sb-mutil').addEventListener('click', () => { stormMutilationWeb(); recordComboInput('⚡'); });
  $('btn-police').addEventListener('click', togglePoliceChase);
  $('btn-storm').addEventListener('click', () => toggleStormHUD());
  $('sb-atk').addEventListener('click', () => { selectSlot(0); performAttack(); pushChain('COMBO SLASH'); recordComboInput('⚔'); });
  $('sb-flip').addEventListener('click', () => { stormFlipDash(); recordComboInput('🤸'); });
  $('sb-boom').addEventListener('click', () => { stormExplosionSlash(); recordComboInput('💥'); });
  $('sb-swap').addEventListener('click', () => { stormSwapBehind(); recordComboInput('🌀'); });
  $('sb-shur').addEventListener('click', () => { stormThrowShuriken(); recordComboInput('✦'); });
  $('sb-ult').addEventListener('click', () => { stormUltimate(); recordComboInput('👑'); });

  minimapCanvas.addEventListener('click', () => { state.mapWide = !state.mapWide; showToast(state.mapWide ? '🗺️ خريطة كاملة (Wide)' : '🗺️ خريطة قريبة'); });
  
  $('btn-import-glb').addEventListener('click', () => $('glb-file-input').click());
  $('glb-file-input').addEventListener('change', e => { if (e.target.files.length) handleGLBFiles(e.target.files); e.target.value = ''; });
  window.addEventListener('dragover', e => e.preventDefault());
  window.addEventListener('drop', e => {
    e.preventDefault();
    const glbs = Array.from(e.dataTransfer.files || []).filter(f => /\.(glb|gltf)$/i.test(f.name));
    if (glbs.length) handleGLBFiles(glbs);
  });

  $('btn-cam').addEventListener('click', toggleViewMode);
  $('btn-touch-ui').addEventListener('click', () => { const el = $('pubg-touch'); el.style.display = el.style.display === 'block' ? 'none' : 'block'; });
  $('btn-weather').addEventListener('click', () => { state.weather = state.weather==='clear'?'rain':'clear'; applyEnvironment(); });
  $('btn-time').addEventListener('click', () => { state.timeOfDay = (state.timeOfDay + 6) % 24; applyEnvironment(); });
  $('btn-mute').addEventListener('click', () => { AudioEngine.unlock(); AudioEngine.setMuted(!AudioEngine.muted); });
  $('btn-pause').addEventListener('click', pauseGame);
  $('btn-resume').addEventListener('click', resumeGame);
  $('btn-restart').addEventListener('click', restartGame);
  $('btn-restart-pause').addEventListener('click', restartGame);
  $('btn-close-modal').addEventListener('click', closeModal);
  document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => openModal(b.dataset.tab)));
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) $('pubg-touch').style.display = 'block';

  // =========================================================================
  // 12. MINIMAP & COMPASS
  // =========================================================================
  function drawMinimap() {
    const ctx = minimapCtx, w = minimapCanvas.width, h = minimapCanvas.height;
    ctx.fillStyle = '#0f172a'; ctx.fillRect(0, 0, w, h);
    const scale = state.mapWide ? 0.16 : 0.34, cx = w/2, cy = h/2;
    const px = state.currentCar ? state.currentCar.mesh.position.x : state.playerPos.x;
    const pz = state.currentCar ? state.currentCar.mesh.position.z : state.playerPos.z;
    const toM = (wx, wz) => [cx + (wx - px)*scale, cy + (wz - pz)*scale];

    ctx.strokeStyle = 'rgba(255,255,255,0.12)'; ctx.lineWidth = 5;
    [-120,-60,0,60,120].forEach(r => {
      const [rx1,ry1]=toM(r,-220), [rx2,ry2]=toM(r,220); ctx.beginPath(); ctx.moveTo(rx1,ry1); ctx.lineTo(rx2,ry2); ctx.stroke();
      const [ex1,ey1]=toM(-220,r), [ex2,ey2]=toM(220,r); ctx.beginPath(); ctx.moveTo(ex1,ey1); ctx.lineTo(ex2,ey2); ctx.stroke();
    });
    if (state.waypoint) {
      let [wx, wy] = toM(state.waypoint.x, state.waypoint.z);
      ctx.strokeStyle = '#'+state.waypoint.color.toString(16).padStart(6,'0'); ctx.lineWidth = 2.5; ctx.setLineDash([4,4]);
      ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(wx,wy); ctx.stroke(); ctx.setLineDash([]);
      wx = Math.max(8, Math.min(w-8, wx)); wy = Math.max(8, Math.min(h-8, wy)); ctx.beginPath(); ctx.arc(wx,wy,6,0,Math.PI*2); ctx.stroke();
    }
    LANDMARKS.forEach(L => { let [mx,my]=toM(L.x,L.z); mx=Math.max(7,Math.min(w-7,mx)); my=Math.max(7,Math.min(h-7,my)); ctx.fillStyle='#'+L.color.toString(16).padStart(6,'0'); ctx.beginPath(); ctx.arc(mx,my,4,0,Math.PI*2); ctx.fill(); });
    enemies.forEach(e => { const [mx,my]=toM(e.mesh.position.x,e.mesh.position.z); if(mx<0||mx>w||my<0||my>h)return; ctx.fillStyle=e.type==='vip'?'#00e676':e.isBoss?'#f5b700':'#ff3b5c'; ctx.beginPath(); ctx.arc(mx,my,3.2,0,Math.PI*2); ctx.fill(); });
    ctx.save(); ctx.translate(cx,cy); ctx.rotate(-(state.currentCar?state.currentCar.rotY:state.camYaw)+Math.PI); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.moveTo(0,-6); ctx.lineTo(4.5,5); ctx.lineTo(-4.5,5); ctx.closePath(); ctx.fill(); ctx.restore();
  }

  // =========================================================================
  // 13. MAIN LOOP
  // =========================================================================
  let lastTime = performance.now(), menuOrbit = 0, gpsTick = 0;
  function startGame() { AudioEngine.unlock(); $('menu-screen').style.display='none'; $('hud').style.display='block'; $('crosshair').style.display='block'; state.mode='playing'; renderHotbar(); applyEnvironment(); showToast('تحكم ببجي جاهز • اضغط J لـ 15 مهمة • U للسنايبرات!'); }
  function pauseGame() { if(state.mode!=='playing')return; state.mode='paused'; $('pause-screen').style.display='flex'; }
  function resumeGame() { if(state.mode!=='paused')return; state.mode='playing'; $('pause-screen').style.display='none'; lastTime=performance.now(); }
  function endGame() {
    state.mode='gameover'; if(state.score>state.bestScore){state.bestScore=state.score; safeStorage.set('gm2_best',state.bestScore);}
    $('go-score').textContent=state.score.toLocaleString(); $('go-cash').textContent=`$${state.cash.toLocaleString()}`; $('go-best').textContent=state.bestScore.toLocaleString();
    $('hud').style.display='none'; $('crosshair').style.display='none'; $('sniper-scope').style.display='none'; $('scope-ring').style.display='none'; $('scope-info').style.display='none'; $('gameover-screen').style.display='flex';
  }
  function restartGame() {
    clearMissionEntities(); cars.forEach(c=>scene.remove(c.mesh)); cars.length=0; npcTraffic.length=0;
    state.playerPos.set(0,0,14); state.playerVelY=0; state.hp=state.maxHp; state.armor=70; state.stamina=100; state.nitro=100;
    state.score=0; state.currentCar=null; state.scoping=false; state.combo=0;
    playerMesh.visible=state.viewMode===3; fpGroup.visible=state.viewMode===1;
    $('speedometer').style.display='none'; $('weapon-bar').style.display='flex'; GUN_DEFS.forEach(g=>g.ammo=g.maxAmmo);
    spawnInitialCars(); renderHotbar(); $('gameover-screen').style.display='none'; $('pause-screen').style.display='none';
    $('hud').style.display='block'; $('crosshair').style.display='block'; state.mode='playing'; lastTime=performance.now();
  }


  // =========================================================================
  // INFINITE PROCEDURAL CITY CHUNK STREAMING (140m × 140m chunks forever!)
  // =========================================================================
  const CHUNK_SIZE = 140;
  const loadedChunks = new Map();
  function chunkHash(cx, cz) {
    const n = Math.sin(cx * 127.1 + cz * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }
  const _chFloorGeo = new THREE.PlaneGeometry(CHUNK_SIZE, CHUNK_SIZE);
  const _chRoadNSGeo = new THREE.BoxGeometry(16, 0.14, CHUNK_SIZE);
  const _chRoadEWGeo = new THREE.BoxGeometry(CHUNK_SIZE, 0.15, 16);
  const _chUnitBox = new THREE.BoxGeometry(1, 1, 1);
  const _chFloorMat = new THREE.MeshStandardMaterial({ color: 0x2a2f38, roughness: 0.9 });
  const _chRoadMat = new THREE.MeshStandardMaterial({ color: 0x1e222a, roughness: 0.85 });
  const _chBldgMats = [0x334155, 0x4b5563, 0x374151, 0x1e293b, 0x57534e].map(c => new THREE.MeshStandardMaterial({ color: c, roughness: 0.45, metalness: 0.25 }));
  const _chCapCyan = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const _chCapGold = new THREE.MeshBasicMaterial({ color: 0xf5b700 });

  function updateInfiniteChunks(px, pz) {
    const viewDist = QUALITY_PRESETS[qualityIdx].chunkDist;
    const curX = Math.floor(px / CHUNK_SIZE), curZ = Math.floor(pz / CHUNK_SIZE);
    const keep = new Set();
    for (let dx = -viewDist; dx <= viewDist; dx++) {
      for (let dz = -viewDist; dz <= viewDist; dz++) {
        const cx = curX + dx, cz = curZ + dz;
        const key = `${cx},${cz}`;
        keep.add(key);
        if (loadedChunks.has(key)) continue;
        const wx = cx * CHUNK_SIZE + CHUNK_SIZE / 2, wz = cz * CHUNK_SIZE + CHUNK_SIZE / 2;
        if (Math.abs(wx) < 220 && Math.abs(wz) < 220) continue;
        if (Math.hypot((wx - MEGA_TRACK_CX) / (MEGA_TRACK_RX + 140), (wz - MEGA_TRACK_CZ) / (MEGA_TRACK_RZ + 140)) < 1.08) continue;

        const grp = new THREE.Group();
        const floor = new THREE.Mesh(_chFloorGeo, _chFloorMat);
        floor.rotation.x = -Math.PI / 2; floor.position.set(wx, 0.02, wz); grp.add(floor);
        const rNS = new THREE.Mesh(_chRoadNSGeo, _chRoadMat);
        rNS.position.set(wx, 0.06, wz); grp.add(rNS);
        const rEW = new THREE.Mesh(_chRoadEWGeo, _chRoadMat);
        rEW.position.set(wx, 0.07, wz); grp.add(rEW);

        [[-38,-38],[38,-38],[-38,38],[38,38]].forEach(([ox, oz], idx) => {
          const h = 24 + chunkHash(cx * 5 + idx, cz * 7) * 58;
          const bw = 28 + chunkHash(cx + idx, cz * 3) * 14;
          const mat = _chBldgMats[Math.floor(chunkHash(cx * 11, cz + idx) * _chBldgMats.length)];
          const bldg = new THREE.Mesh(_chUnitBox, mat);
          bldg.scale.set(bw, h, bw); bldg.position.set(wx + ox, h/2, wz + oz); grp.add(bldg);
          const cap = new THREE.Mesh(_chUnitBox, idx % 2 === 0 ? _chCapCyan : _chCapGold);
          cap.scale.set(bw + 0.6, 0.7, bw + 0.6); cap.position.set(wx + ox, h + 0.3, wz + oz); grp.add(cap);
          wallColliders.push({ minX: wx+ox-bw/2, maxX: wx+ox+bw/2, minZ: wz+oz-bw/2, maxZ: wz+oz+bw/2, minY: 0, maxY: h+1, chunkKey: key });
        });
        scene.add(grp); loadedChunks.set(key, grp);
      }
    }
    for (const [key, grp] of loadedChunks.entries()) {
      if (!keep.has(key)) {
        scene.remove(grp); loadedChunks.delete(key);
        for (let i = wallColliders.length - 1; i >= 0; i--) {
          if (wallColliders[i].chunkKey === key) wallColliders.splice(i, 1);
        }
      }
    }
  }

  function update(dt) {
    // Hitstop micro-freeze on heavy sword strikes!
    if (state.hitstop > 0) { state.hitstop -= dt; return; }

    state.timeOfDay = (state.timeOfDay + dt * 0.03) % 24;
    const sunA = ((state.timeOfDay - 6)/24)*Math.PI*2;
    sunMesh.position.set(Math.cos(sunA)*260, Math.sin(sunA)*190 + 25, -260);
    dirLight.position.set(Math.cos(sunA)*110, Math.max(25, Math.sin(sunA)*130 + 30), -80);

    state.fpsFrames++; const nowMs = performance.now();
    if (nowMs - state.fpsLast > 600) {
      state.fpsVal = Math.round((state.fpsFrames*1000)/(nowMs-state.fpsLast));
      $('fps-txt').textContent = `${state.fpsVal} FPS`; state.fpsFrames=0; state.fpsLast=nowMs; applyEnvironment();
    }

    if (state.mode === 'menu') {
      menuOrbit += dt*0.18; camera.position.set(Math.sin(menuOrbit)*54, 22+Math.sin(menuOrbit*1.3)*3, Math.cos(menuOrbit)*54); camera.lookAt(0,7,-15); return;
    }
    if (state.mode !== 'playing' || $('modal').style.display === 'flex') return;

    AudioEngine.tickAmbient(dt, state.wanted);
    if (state.attackCd > 0) state.attackCd -= dt;
    if (state.comboTimer > 0) { state.comboTimer -= dt; if (state.comboTimer <= 0) state.combo = 0; }
    $('combo-badge').style.display = state.combo >= 2 ? 'block' : 'none'; $('combo-badge').textContent = `x${state.combo} COMBO`;
    const deg = ((Math.round(-state.camYaw * 180 / Math.PI) % 360) + 360) % 360;
    const dirs = ['N','NE','E','SE','S','SW','W','NW'];
    $('compass-dir').textContent = `${dirs[Math.round(deg/45)%8]} ${deg}°`;

    if (state.muzzleTimer > 0) {
      state.muzzleTimer -= dt; const on = state.muzzleTimer > 0;
      if (playerMesh.userData.gunObj.userData.muzzleFlash) playerMesh.userData.gunObj.userData.muzzleFlash.visible = on && state.viewMode===3;
      if (fpGun.userData.muzzleFlash) fpGun.userData.muzzleFlash.visible = on && state.viewMode===1;
      if (!on) muzzleLight.intensity = 0;
    }
    state.swingAnim = Math.max(0, state.swingAnim - dt*4.8);
    state.recoilAnim = Math.max(0, state.recoilAnim - dt*8.0);
    if (state.wanted > 0 && !state.activeMission) { state.wantedDecay -= dt; if (state.wantedDecay <= 0) state.wanted = Math.max(0, state.wanted - dt*0.2); }
    if (!state.currentCar && (keys.ArrowLeft || keys.ArrowRight)) state.camYaw += ((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*dt*2.2;

    const _isTyping = (typeof mpState !== 'undefined' && mpState.typing);
    const inputFwd = _isTyping ? 0 : (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0) - pubgMoveY;
    const inputSide = _isTyping ? 0 : (keys.KeyD ? 1 : 0) - (keys.KeyA ? 1 : 0) + pubgMoveX;
    const sprinting = (keys.ShiftLeft || keys.ShiftRight) && state.stamina > 5 && !state.crouching;

    if (state.currentCar) {
      const car = state.currentCar;
      const steerIn = (keys.KeyA || keys.ArrowLeft ? 1 : 0) - (keys.KeyD || keys.ArrowRight ? 1 : 0) - pubgMoveX;
      const nitroOn = (keys.ShiftLeft || keys.ShiftRight) && state.nitro > 4 && Math.abs(inputFwd) > 0.1;
      if (nitroOn) { state.nitro = Math.max(0, state.nitro - dt*28); $('speed-lines').style.opacity='0.7'; burstParticles(car.mesh.position.clone().add(new THREE.Vector3(-Math.sin(car.rotY)*2.8,0.5,-Math.cos(car.rotY)*2.8)), 0xffaa00, 1, 4); }
      else { state.nitro = Math.min(state.maxNitro, state.nitro + dt*11); $('speed-lines').style.opacity='0'; }
      const maxSpd = car.topSpeed * (nitroOn ? 1.45 : 1);
      // Realistic progressive torque curve (punchy launch, smooth high-speed pull!)
      const spdRatio = Math.min(1, Math.abs(car.speed) / Math.max(10, maxSpd));
      const torqueMult = 1.18 - spdRatio * 0.58;
      if (inputFwd > 0.05) car.speed += car.accel * torqueMult * inputFwd * (nitroOn ? 1.48 : 1) * dt;
      else if (inputFwd < -0.05) car.speed += car.accel * (car.speed > 2 ? 1.45 : 0.72) * inputFwd * dt;
      else car.speed *= Math.pow(0.42, dt);
      if (keys.Space) car.speed *= Math.pow(0.08, dt);
      car.speed = Math.max(-maxSpd*0.4, Math.min(maxSpd, car.speed));
      car.rotY += steerIn * (keys.Space?2.85:2.15) * Math.min(1, Math.abs(car.speed)/10) * (car.speed>=0?1:-1) * dt;
      const fx = Math.sin(car.rotY), fz = Math.cos(car.rotY);
      const carColR = car.hitRadius || 3.4;
      const sub = Math.max(3, Math.min(8, Math.ceil(Math.abs(car.speed) * dt / 0.75)));
      for (let s = 0; s < sub; s++) {
        car.mesh.position.x += fx * car.speed * (dt/sub);
        car.mesh.position.z += fz * car.speed * (dt/sub);
        if (resolveWallCollisions(car.mesh.position, carColR, 2.4)) { car.speed *= -0.32; break; }
      }
      car.mesh.position.y = getFloorHeight(car.mesh.position.x, car.mesh.position.z, car.mesh.position.y);
      const accelDelta = (car.speed - (car.prevSpd || 0)) / Math.max(0.01, dt);
      car.prevSpd = car.speed;
      car.mesh.rotation.order = 'YXZ';
      car.mesh.rotation.y = car.rotY;
      car.mesh.rotation.x += (Math.max(-0.045, Math.min(0.045, -accelDelta * 0.0012)) - car.mesh.rotation.x) * Math.min(1, dt * 8);
      car.mesh.rotation.z += (Math.max(-0.06, Math.min(0.06, steerIn * (car.speed / 60) * 0.05)) - car.mesh.rotation.z) * Math.min(1, dt * 8);
      if (accelDelta < -25 && Math.abs(car.speed) > 18 && Math.random() < 0.28) {
        burstParticles(car.mesh.position.clone().add(new THREE.Vector3(-Math.sin(car.rotY)*2.95, 0.52, -Math.cos(car.rotY)*2.95)), 0x38bdf8, 2, 5);
      }
      if (car.exFlame) car.exFlame.visible = nitroOn || Math.abs(car.speed) > 42;
      car.wheels.forEach(w => w.rotation.x += car.speed*dt*0.5);
      state.playerPos.copy(car.mesh.position); state.camYaw += (car.rotY - state.camYaw)*Math.min(1, dt*4.5);
      const kmh = Math.min(Math.round(car.realTopKmh || 340), Math.round(Math.abs(car.speed)*3.4)); $('speed-val').textContent=kmh; $('gear-val').textContent=car.speed<-1?'R':kmh<2?'N':String(Math.min(6,1+Math.floor(kmh/38)));
      AudioEngine.updateEngine(Math.abs(car.speed), true, nitroOn);
      const _nfov = nitroOn?84:68; if (Math.abs(_nfov - camera.fov) > 0.05) { camera.fov += (_nfov - camera.fov)*Math.min(1,dt*6); camera.updateProjectionMatrix(); }
      camera.position.lerp(new THREE.Vector3(car.mesh.position.x-fx*11.5, car.mesh.position.y+4.9, car.mesh.position.z-fz*11.5), Math.min(1, dt*8.5));
      camera.lookAt(car.mesh.position.x+fx*6, car.mesh.position.y+1.8, car.mesh.position.z+fz*6);
            // REAL CAR RUN-OVER PHYSICS: Hit pedestrians & enemies straight with your car!
      if (Math.abs(car.speed) > 5) {
        const hitDir = new THREE.Vector3(fx, 0, fz);
        for (const p of peds) {
          if (!p.dead && p.mesh.position.distanceTo(car.mesh.position) < 3.6) {
            damagePed(p, 120, hitDir, true);
            AudioEngine.clashRing();
            state.shake = Math.min(0.75, state.shake + 0.25);
          }
        }
        for (let i = enemies.length - 1; i >= 0; i--) {
          if (enemies[i].mesh.position.distanceTo(car.mesh.position) < 3.8) {
            damageEnemy(enemies[i], 140, hitDir, true, false);
            AudioEngine.clashRing();
            state.shake = Math.min(0.85, state.shake + 0.3);
          }
        }
      }
      if (car.isTarget && Math.hypot(car.mesh.position.x+34, car.mesh.position.z+34) < 12) completeMission();
    } else {
      AudioEngine.updateEngine(0, false, false);
      const curGun = state.activeSlot > 0 ? GUN_DEFS[state.activeSlot - 1] : null;
      const targetFov = state.scoping ? (curGun?.zoom || 45) : (sprinting ? 74 : 68);
      if (Math.abs(targetFov - camera.fov) > 0.05) { camera.fov += (targetFov - camera.fov)*Math.min(1,dt*11); camera.updateProjectionMatrix(); }
      if (firing && state.activeSlot > 0) performAttack();

      const _netSlow = (typeof arrestState !== 'undefined' && arrestState.netTimer > 0) ? 0.22 : (typeof arrestState !== 'undefined' ? (1 - (arrestState.tranqLevel / 100) * 0.45) : 1);
      const speedBase = _netSlow * (state.stormMode || state.flying ? 1.48 : 1.0) * (state.crouching ? 8.5 : sprinting ? 25.0 : 15.5);
      const fwd = new THREE.Vector3(Math.sin(state.camYaw), 0, Math.cos(state.camYaw));
      const right = new THREE.Vector3(-Math.cos(state.camYaw), 0, Math.sin(state.camYaw));
      const mv = new THREE.Vector3().addScaledVector(fwd, inputFwd).addScaledVector(right, inputSide);
      const mag = Math.min(1, mv.length()), moving = mag > 0.08;
      if (moving) {
        mv.normalize();
        const sub = 2;
        for (let s = 0; s < sub; s++) {
          state.playerPos.addScaledVector(mv, speedBase * mag * (dt/sub));
          resolveWallCollisions(state.playerPos, 0.9, state.crouching ? 1.5 : 2.3);
        }
        if (sprinting) state.stamina = Math.max(0, state.stamina - dt*14);
        if (state.viewMode === 1) state.playerYaw = state.camYaw;
        else { const ty = Math.atan2(mv.x, mv.z); let d = ty - state.playerYaw; while(d>Math.PI)d-=Math.PI*2; while(d<-Math.PI)d+=Math.PI*2; state.playerYaw += d*Math.min(1, dt*14); }
        state.walkPhase += dt * (sprinting?14:9.5) * mag;
      } else { state.walkPhase = 0; state.stamina = Math.min(state.maxStamina, state.stamina + dt*16); }

      if (state.flying) {
        const flyUp = (keys.Space ? 1 : 0) - (keys.KeyC ? 1 : 0);
        state.playerPos.y = Math.max(0.8, state.playerPos.y + flyUp * 26 * dt);
        state.playerVelY = 0; state.onGround = false;
        if (Math.random() < 0.35) burstParticles(state.playerPos.clone().add(new THREE.Vector3(0, 0.2, 0)), 0x38bdf8, 1, 3);
      } else {
        state.playerVelY -= 36 * dt; state.playerPos.y += state.playerVelY * dt;
        const fY = getFloorHeight(state.playerPos.x, state.playerPos.z, state.playerPos.y);
        if (state.playerPos.y <= fY) { state.playerPos.y = fY; state.playerVelY = 0; state.onGround = true; state.coyote = 0.14; }
        else { state.onGround = false; state.coyote = Math.max(0, state.coyote - dt); }
      }

      if (state.chainTimer > 0) { state.chainTimer -= dt; if (state.chainTimer <= 0) { state.chainSeq = 0; $('chain-display').style.display = 'none'; } }
      // Sleek upright anime forward dash lean (NO goofy somersault!)
      playerMesh.rotation.x = 0;
      if (state.flipTimer > 0) {
        state.flipTimer -= dt;
        playerMesh.userData.torso.rotation.x = 0.36;
        if (Math.random() < 0.7) {
          burstParticles(state.playerPos.clone().add(new THREE.Vector3(0, 1.3, 0)), 0xc026d3, 2, 7);
        }
      }
      playerMesh.position.copy(state.playerPos); playerMesh.rotation.y = state.playerYaw;
      const ud = playerMesh.userData, swg = moving ? Math.sin(state.walkPhase)*0.72 : 0;
      ud.legLPivot.rotation.x = swg; ud.legRPivot.rotation.x = -swg;
      ud.armLPivot.rotation.x = -swg*0.7;
      if (state.swingAnim > 0) {
        const t = 1 - state.swingAnim; // 0 -> 1 through the strike
        const sweep = Math.sin(t * Math.PI);
        if (state.slashStep === 0) { // Wide horizontal right-to-left slash
          ud.armRPivot.rotation.set(-1.15, -1.3 + t * 2.7, -0.85);
          ud.torso.rotation.y = 0.35 - t * 0.72;
          ud.swordObj.rotation.set(1.25, 0, -0.35 + t * 0.9);
        } else if (state.slashStep === 1) { // Diagonal upward backhand
          ud.armRPivot.rotation.set(-0.6 - t * 1.35, 1.15 - t * 2.3, 0.75);
          ud.torso.rotation.y = -0.35 + t * 0.72;
          ud.swordObj.rotation.set(0.95 + sweep * 0.5, 0, 0.4 - t * 0.9);
        } else { // Heavy overhead slam
          ud.armRPivot.rotation.set(-2.45 + t * 2.75, 0, 0);
          ud.torso.rotation.y = 0; ud.torso.rotation.x = t * 0.28;
          ud.swordObj.rotation.set(0.35 + t * 1.35, 0, 0);
        }
      } else {
        ud.torso.rotation.y *= 0.85; ud.torso.rotation.x *= 0.85;
        ud.armRPivot.rotation.set(state.activeSlot>0 ? -1.35 + state.recoilAnim*0.25 : -0.35 + swg*0.3, 0, 0);
        ud.swordObj.rotation.set(0.65, 0, 0);
      }
      if (ud.kairosAura) {
        ud.kairosAura.rotation.y += dt * (state.stormMode || state.flying ? 4.8 : 2.1);
        const auraPulse = 1 + Math.sin(nowMs * 0.012) * 0.08 + (state.swingAnim > 0 || state.flipTimer > 0 ? 0.35 : 0);
        ud.kairosAura.scale.set(auraPulse, 1 + (state.swingAnim > 0 ? 0.22 : 0), auraPulse);
        if (Math.random() < (state.stormMode || state.flying ? 0.28 : 0.06)) {
          const ap = state.playerPos.clone().add(new THREE.Vector3((Math.random()-0.5)*1.6, 0.2 + Math.random()*0.6, (Math.random()-0.5)*1.6));
          burstParticles(ap, Math.random() > 0.35 ? 0xc026d3 : 0x00e5ff, 1, 4.5);
        }
      }
      ud.torso.position.y = (state.proning?0.28:(state.crouching?0.65:1.02)) + (moving?Math.abs(Math.sin(state.walkPhase))*0.12:0);
      if (state.proning) ud.torso.rotation.x = 1.25;
      ud.torso.rotation.z = state.lean * 0.22;

      const eyeH = state.proning ? 0.78 : (state.crouching ? 1.85 : 2.55);
      const leanVec = right.clone().multiplyScalar(state.lean * 0.85);
      if (state.viewMode === 1) {
        const bob = moving ? Math.sin(state.walkPhase*2)*0.08 : 0;
        camera.position.set(state.playerPos.x + leanVec.x, state.playerPos.y + eyeH + bob, state.playerPos.z + leanVec.z);
        camera.lookAt(camera.position.x + Math.sin(state.camYaw)*Math.cos(state.camPitch)*10, camera.position.y - Math.sin(state.camPitch)*10, camera.position.z + Math.cos(state.camYaw)*Math.cos(state.camPitch)*10);
        fpGroup.visible = !(state.scoping && curGun?.isSniper);
        if (state.swingAnim > 0) {
          const t = 1 - state.swingAnim;
          if (state.slashStep === 0) {
            fpGroup.position.set(0.82 - t * 1.45, -0.42 + Math.sin(t * Math.PI) * 0.18, -0.82);
            fpSword.rotation.set(0.85, 0.4 - t * 1.6, 1.15);
          } else if (state.slashStep === 1) {
            fpGroup.position.set(-0.62 + t * 1.38, -0.68 + t * 0.52, -0.82);
            fpSword.rotation.set(0.55, -0.6 + t * 1.4, -0.95);
          } else {
            fpGroup.position.set(0.15, 0.35 - t * 1.1, -0.76 - Math.sin(t * Math.PI) * 0.22);
            fpSword.rotation.set(-0.4 + t * 1.85, 0, 0);
          }
        } else {
          fpGroup.position.set(0.56, -0.48 + state.recoilAnim*0.04, -0.9 + state.recoilAnim*0.18);
          fpSword.rotation.set(-0.18, 0.12, 0.25);
        }
      } else {
        // Spring-arm camera collision check so camera never clips inside buildings!
        const desiredDist = state.scoping ? 4.6 : 9.6;
        let safeDist = desiredDist;
        const headP = new THREE.Vector3(state.playerPos.x + leanVec.x, state.playerPos.y + (state.crouching?2.4:3.1), state.playerPos.z + leanVec.z);
        const dirB = new THREE.Vector3(-Math.sin(state.camYaw)*Math.cos(state.camPitch), Math.sin(state.camPitch), -Math.cos(state.camYaw)*Math.cos(state.camPitch));
        for (let r = 1.2; r <= desiredDist; r += 0.6) {
          const cx = headP.x + dirB.x*r, cy = headP.y + dirB.y*r, cz = headP.z + dirB.z*r;
          if (pointInsideWall(cx, cy, cz, 0.35)) { safeDist = Math.max(1.2, r - 0.5); break; }
        }
        const targetCam = headP.clone().addScaledVector(dirB, safeDist);
        camera.position.lerp(targetCam, Math.min(1, dt*14));
        camera.lookAt(state.playerPos.x + Math.sin(state.camYaw)*5, state.playerPos.y + 2.2, state.playerPos.z + Math.cos(state.camYaw)*5);
      }
    }

    if (state.shake > 0) { camera.position.x += (Math.random()-0.5)*state.shake; camera.position.y += (Math.random()-0.5)*state.shake; state.shake = Math.max(0, state.shake - dt*2.8); }

    // SUPER-FAST EVASIVE CATS & DOGS AI!
    for (let i = animals.length - 1; i >= 0; i--) {
      const a = animals[i];
      const toA = a.mesh.position.clone().sub(state.playerPos); toA.y = 0;
      const dist = toA.length();
      if (dist < (state.currentCar ? 4.4 : 2.6)) {
        AudioEngine.pickup();
        burstParticles(a.mesh.position.clone().add(new THREE.Vector3(0, 0.8, 0)), a.kind==='cat'?0xf472b6:0xfbbf24, 12, 10);
        scene.remove(a.mesh); animals.splice(i, 1);
        showToast(a.kind==='cat' ? `🐱 أمسكت بقطة! المتبقي: ${animals.length}` : `🐕 أمسكت بكلب! المتبقي: ${animals.length}`);
        if (animals.length === 0) completeMission();
        continue;
      }
      if (dist < 38) {
        // Sprint away FAST with erratic zig-zag dodging!
        toA.normalize();
        a.zigzag -= dt;
        if (a.zigzag <= 0) {
          a.zigzag = 0.32 + Math.random() * 0.45;
          const turn = (Math.random() - 0.5) * 1.45;
          a.dir.set(toA.x * Math.cos(turn) - toA.z * Math.sin(turn), 0, toA.x * Math.sin(turn) + toA.z * Math.cos(turn)).normalize();
        }
        a.mesh.position.addScaledVector(a.dir, a.speed * dt);
        setWaypoint(a.mesh.position.x, a.mesh.position.z, a.kind==='cat'?0xf472b6:0xfbbf24);
      } else {
        a.zigzag -= dt;
        if (a.zigzag <= 0) { a.zigzag = 1.6; a.dir.set(Math.random()-0.5, 0, Math.random()-0.5).normalize(); }
        a.mesh.position.addScaledVector(a.dir, a.speed * 0.42 * dt);
      }
      resolveWallCollisions(a.mesh.position, 0.65);
      a.mesh.rotation.y = Math.atan2(a.dir.x, a.dir.z);
      a.phase += dt * 18;
      a.legs.forEach((l, li) => l.rotation.x = Math.sin(a.phase + (li%2)*Math.PI) * 0.85);
      a.tail.rotation.y = Math.sin(a.phase * 0.8) * 0.4;
    }
    // Check street race checkpoints
    if (state.activeMission && (state.activeMission.id === 'race' || state.activeMission.id === 'gp_lap') && state.racePts.length) {
      const [rx, rz] = state.racePts[state.raceIdx];
      if (Math.hypot(state.playerPos.x - rx, state.playerPos.z - rz) < 12) {
        AudioEngine.pickup(); state.raceIdx++;
        if (state.raceIdx >= state.racePts.length) completeMission();
        else { const [nx, nz] = state.racePts[state.raceIdx]; setWaypoint(nx, nz, 0x10b981); showToast(`🏁 نقطة ${state.raceIdx}/${state.racePts.length}!`); }
      }
    }

    // Rain & Traffic
    if (rainPoints.visible) {
      const rp = rainGeo.attributes.position.array;
      for (let i = 0; i < rainCount; i++) { rp[i*3+1]-=48*dt; if (rp[i*3+1]<0) { rp[i*3]=state.playerPos.x+(Math.random()-0.5)*130; rp[i*3+1]=state.playerPos.y+42+Math.random()*14; rp[i*3+2]=state.playerPos.z+(Math.random()-0.5)*130; } }
      rainGeo.attributes.position.needsUpdate = true;
    }
    npcTraffic.forEach(t => {
      if (t.car === state.currentCar) return;
      const fx = Math.sin(t.car.rotY), fz = Math.cos(t.car.rotY);
      if (t.car.mesh.position.distanceTo(state.playerPos) > 10) {
        t.car.mesh.position.x += fx*t.speed*dt; t.car.mesh.position.z += fz*t.speed*dt;
        if (Math.abs(t.car.mesh.position.x) > 165) t.car.mesh.position.x *= -0.95;
        if (Math.abs(t.car.mesh.position.z) > 145) t.car.mesh.position.z *= -0.95;
        t.car.wheels.forEach(w => w.rotation.x += t.speed*dt*0.4);
      }
    });
    // ACTIVE POLICE CHASE AI!
    policeChasers.forEach(pc => {
      const toP = state.playerPos.clone().sub(pc.mesh.position); toP.y = 0;
      const dist = toP.length();
      if (dist > 6.5) {
        toP.normalize();
        const targetRot = Math.atan2(toP.x, toP.z);
        pc.rotY = targetRot;
        const chaseSpd = state.currentCar ? Math.min(72, Math.abs(state.currentCar.speed) * 0.96 + 18) : 26;
        pc.mesh.position.addScaledVector(toP, chaseSpd * dt);
        resolveWallCollisions(pc.mesh.position, 2.5);
        pc.mesh.rotation.y = pc.rotY;
        pc.wheels.forEach(w => w.rotation.x += chaseSpd * dt * 0.45);
      } else {
        if (Math.random() < 0.05) { damagePlayer(4); state.shake = Math.min(0.6, state.shake + 0.16); }
      }
    });
    // Police lightbar flashing
    const pBlink = Math.floor(nowMs/180)%2===0;
    cars.forEach(c => { if(c.isPolice && c.lightR && c.lightB){ c.lightR.material.color.setHex(pBlink?0xff1744:0x3b0010); c.lightB.material.color.setHex(pBlink?0x001845:0x2979ff); } });

    // Killable Pedestrians update & respawn
    for (let i = 0; i < peds.length; i++) {
      const p = peds[i];
      if (p.dead) {
        p.deathTimer -= dt;
        if (p.deathTimer <= 0) { scene.remove(p.mesh); peds[i] = spawnOnePed(i); }
        continue;
      }
      if (p.fleeTimer > 0) {
        p.fleeTimer -= dt;
        const away = p.mesh.position.clone().sub(state.playerPos); away.y = 0; if (away.lengthSq()>0.1) away.normalize();
        p.mesh.position.addScaledVector(away, p.speed*2.1*dt); p.mesh.rotation.y = Math.atan2(away.x, away.z);
        resolveWallCollisions(p.mesh.position, 0.75);
      } else {
        p.mesh.position.addScaledVector(p.dir, p.speed*dt);
        if (Math.abs(p.mesh.position.x)>120 || Math.abs(p.mesh.position.z)>120) p.dir.multiplyScalar(-1);
        p.mesh.rotation.y = Math.atan2(p.dir.x, p.dir.z);
      }
      p.walkPhase += dt*(p.fleeTimer>0?12:6.5);
      p.mesh.userData.legLPivot.rotation.x = Math.sin(p.walkPhase)*0.5; p.mesh.userData.legRPivot.rotation.x = -Math.sin(p.walkPhase)*0.5;
      p.hpBg.lookAt(camera.position);
    }

    // Pickups & prompts
    for (let i = pickups.length - 1; i >= 0; i--) {
      const pk = pickups[i]; pk.bob += dt*3; pk.mesh.rotation.y += dt*2.2; pk.mesh.position.y += Math.sin(pk.bob)*0.005;
      if (pk.mesh.position.distanceTo(state.playerPos.clone().add(new THREE.Vector3(0,1,0))) < 2.8) {
        if (pk.type==='cash') { state.cash+=pk.value; safeStorage.set('gm2_cash',state.cash); showToast(`+$${pk.value}`); }
        else if (pk.type==='med') { state.hp=Math.min(state.maxHp,state.hp+60); showToast('+60 دم'); }
        else if (pk.type==='armor') { state.armor=Math.min(state.maxArmor,state.armor+50); showToast('+50 درع'); }
        else { GUN_DEFS.forEach(g=>g.ammo=g.maxAmmo); renderHotbar(); showToast('ذخيرة كاملة!'); }
        AudioEngine.pickup(); scene.remove(pk.mesh); pickups.splice(i,1);
      }
    }

    state.nearbyLandmark = null; state.nearbyCar = null;
    for (const L of LANDMARKS) if (Math.hypot(state.playerPos.x-L.x, state.playerPos.z-L.z) < 13) { state.nearbyLandmark=L; break; }
    $('zone-txt').textContent = state.nearbyLandmark ? state.nearbyLandmark.name.split(' ')[0] + (state.playerPos.y>5?' (سطح)':'') : (state.playerPos.z>130?'الشاطئ':'وسط المدينة');
    if (!state.currentCar) { let minD=6.2; for (const c of cars) { const d=c.mesh.position.distanceTo(state.playerPos); if(d<minD){minD=d; state.nearbyCar=c;} } }
    if (state.nearbyLandmark && !state.currentCar) { $('context-prompt').textContent=`اضغط E — ${state.nearbyLandmark.name}`; $('context-prompt').style.display='block'; }
    else if (state.nearbyCar && !state.currentCar) { $('context-prompt').textContent=`اضغط E لركوب ${state.nearbyCar.name}`; $('context-prompt').style.display='block'; }
    else $('context-prompt').style.display='none';

    if (state.activeMission && (state.activeMission.id==='bank1' || state.activeMission.id==='bank2')) {
      const b = LANDMARKS.find(L=>L.id===state.activeMission.id);
      if (Math.hypot(state.playerPos.x-b.x, state.playerPos.z-b.z) < 11) {
        if (state.heistTimer===0) { for(let i=0;i<4;i++) spawnMissionEnemy('cop', b.x+(Math.random()-0.5)*14, 0.2, b.z+18); showToast('🚨 داخل الخزنة!'); }
        $('heist-bar-wrap').style.display='block'; state.heistTimer+=dt; $('heist-fill').style.width=`${Math.min(100,(state.heistTimer/b.dur)*100)}%`;
        if (state.heistTimer >= b.dur) completeMission();
      }
    }

    enemies.forEach(e => {
      const toP = state.playerPos.clone().sub(e.mesh.position); toP.y = 0; const dist = toP.length(); if (dist>0.1) toP.normalize();
      e.mesh.rotation.y = Math.atan2(toP.x, toP.z);
      if (e.isSwordsman) {
        if (dist > 3.8 && Math.abs(e.mesh.position.y - state.playerPos.y) < 3) { e.mesh.position.addScaledVector(toP, e.speed*dt); resolveWallCollisions(e.mesh.position, 0.85); }
        e.fireCd -= dt; if (dist < 5.2 && Math.abs(e.mesh.position.y - state.playerPos.y) < 3 && e.fireCd<=0) { e.fireCd=1.25; spawnSlashArc(e.mesh.position, e.mesh.rotation.y, 0xff3b5c, 0, 4.4); damagePlayer(e.isBoss?15:9); }
      } else {
        if (dist > 16 && dist < 72 && Math.abs(e.mesh.position.y - state.playerPos.y) < 4) { e.mesh.position.addScaledVector(toP, e.speed*dt); resolveWallCollisions(e.mesh.position, 0.85); }
        e.fireCd -= dt;
        if (dist < 54 && e.fireCd<=0) {
          e.fireCd=1.5; const orig=e.mesh.position.clone().add(new THREE.Vector3(0,1.9,0)), dir=state.playerPos.clone().add(new THREE.Vector3(0,1.6,0)).sub(orig).normalize();
          spawnTracer(orig, orig.clone().addScaledVector(dir,26), 0xff5252);
          const pm = new THREE.Mesh(new THREE.BoxGeometry(0.2,0.2,0.8), new THREE.MeshBasicMaterial({color:0xff3b5c})); pm.position.copy(orig); pm.lookAt(orig.clone().add(dir)); scene.add(pm);
          projectiles.push({ mesh:pm, pos:orig, dir, speed:38, dmg:7, life:1.5, fromEnemy:true });
        }
      }
      e.walkPhase += dt*8.5; e.mesh.userData.legLPivot.rotation.x=Math.sin(e.walkPhase)*0.45; e.mesh.userData.legRPivot.rotation.x=-Math.sin(e.walkPhase)*0.45;
      e.hpBg.lookAt(camera.position); e.hpBar.scale.x=Math.max(0.01, e.hp/e.maxHp);
    });

    for (let i=projectiles.length-1;i>=0;i--) {
      const p=projectiles[i]; p.life-=dt; p.pos.addScaledVector(p.dir, p.speed*dt); p.mesh.position.copy(p.pos); let rem=p.life<=0;
      if(!rem && p.fromEnemy) { if(p.pos.distanceTo(state.playerPos.clone().add(new THREE.Vector3(0,1.5,0)))<(state.currentCar?3.2:1.3)){damagePlayer(p.dmg); rem=true;} }
      else if(!rem && p.explosive) {
        if(p.pos.y<=0.2 || pointInsideWall(p.pos.x,p.pos.y,p.pos.z,0.2)){triggerExplosion(p.pos,16,p.dmg); rem=true;}
        else for(const e of enemies) if(p.pos.distanceTo(e.mesh.position.clone().add(new THREE.Vector3(0,1.6,0)))<2.2){triggerExplosion(p.pos,16,p.dmg); rem=true; break;}
      }
      if(rem){scene.remove(p.mesh); projectiles.splice(i,1);}
    }

    for(let i=tracers.length-1;i>=0;i--){const t=tracers[i];t.life-=dt;t.line.material.opacity=Math.max(0,t.life/t.maxLife);if(t.life<=0){scene.remove(t.line);tracers.splice(i,1);}}
    for(let i=casings.length-1;i>=0;i--){const c=casings[i];c.life-=dt;c.vy-=22*dt;c.mesh.position.x+=c.vx*dt;c.mesh.position.y=Math.max(0.08,c.mesh.position.y+c.vy*dt);c.mesh.position.z+=c.vz*dt;c.mesh.rotation.x+=12*dt;if(c.life<=0){scene.remove(c.mesh);casings.splice(i,1);}}
    for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.life-=dt;p.vy-=26*dt;p.mesh.position.x+=p.vx*dt;p.mesh.position.y=Math.max(0.15,p.mesh.position.y+p.vy*dt);p.mesh.position.z+=p.vz*dt;if(p.life<=0){scene.remove(p.mesh);if(!p.sharedGeo&&p.mesh.geometry)p.mesh.geometry.dispose();particles.splice(i,1);}}
    for(let i=slashArcs.length-1;i>=0;i--){const s=slashArcs[i];s.life-=dt;s.mesh.scale.multiplyScalar(1.06);s.mesh.material.opacity=Math.max(0,s.life/s.maxLife);if(s.life<=0){scene.remove(s.mesh);slashArcs.splice(i,1);}}
    for(let i=shockwaves.length-1;i>=0;i--){const s=shockwaves[i];s.life-=dt;const t=1-s.life/s.maxLife;s.mesh.scale.setScalar(1+t*s.maxR);s.mesh.material.opacity=Math.max(0,1-t);if(s.life<=0){scene.remove(s.mesh);shockwaves.splice(i,1);}}

    gpsTick -= dt; if (gpsTick <= 0) { gpsTick = 0.35; updateGpsLine(); updateInfiniteChunks(state.playerPos.x, state.playerPos.z); drawMinimap(); }
    if (typeof updateMultiplayer === 'function') updateMultiplayer(dt, nowMs);
    if (typeof updateActiveModes === 'function') updateActiveModes(dt, nowMs);
    if (typeof updatePrisonEscape === 'function') updatePrisonEscape(dt);
    if (typeof resolveAllCarCollisions === 'function') resolveAllCarCollisions();
    if (typeof updateV8Modes === 'function') updateV8Modes(dt, nowMs);
    if (typeof updatePoliceGadgetsAndArrest === 'function') updatePoliceGadgetsAndArrest(dt);
    if (typeof updateLivingTraffic === 'function') updateLivingTraffic(dt);
    if (typeof updateLoneWolf === 'function') updateLoneWolf(dt);
    if (typeof updateBattleRoyale === 'function') updateBattleRoyale(dt);
    if (typeof updateClashSquad === 'function') updateClashSquad(dt);
    if (typeof updatePESMatch === 'function') updatePESMatch(dt);
    if (typeof updateVoidDrive === 'function') updateVoidDrive(dt);
    if (typeof calibrateCarsToRealSpecs === 'function') calibrateCarsToRealSpecs();
    if (typeof stylizePedestriansAsAnime === 'function') stylizePedestriansAsAnime();
    if (typeof updateDynamicCrosshair === 'function') updateDynamicCrosshair(typeof moving !== 'undefined' && moving, typeof firing !== 'undefined' && firing);
    // Guarantee NO car ever floats above ground level when parked!
    for (let ci = 0; ci < cars.length; ci++) {
      const cc = cars[ci];
      if (cc !== state.currentCar && cc.mesh) {
        const gy = getFloorHeight(cc.mesh.position.x, cc.mesh.position.z, cc.mesh.position.y);
        if (Math.abs(cc.mesh.position.y - gy) > 0.02) cc.mesh.position.y = gy;
      }
    }
    $('hp-fill').style.width=`${Math.max(0,(state.hp/state.maxHp)*100)}%`;
    $('armor-fill').style.width=`${Math.max(0,(state.armor/state.maxArmor)*100)}%`;
    $('stamina-fill').style.width=`${Math.max(0,(state.stamina/state.maxStamina)*100)}%`;
    $('nitro-fill').style.width=`${Math.max(0,(state.nitro/state.maxNitro)*100)}%`;
    $('cash-val').textContent=`$${state.cash.toLocaleString()}`; $('score-val').textContent=state.score.toLocaleString();
    const _wInt = Math.floor(state.wanted);
    if (state._lastWInt !== _wInt) {
      state._lastWInt = _wInt;
      const wEl=$('wanted-stars'); wEl.classList.toggle('flashing', state.wanted>=1);
      wEl.innerHTML=Array.from({length:5},(_,i)=>`<span class="${i<_wInt?'active':''}">★</span>`).join('');
    }
  }

  function animate(now) { requestAnimationFrame(animate); const dt = Math.min(0.05, (now-lastTime)/1000); lastTime = now; update(dt); renderer.render(scene, camera); }
  window.addEventListener('resize', () => { camera.aspect=window.innerWidth/window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });


  // =========================================================================
  // REAL 3D .GLB CAR LOADER (Supports Embedded + Multi-File Import + Drag&Drop)
  // =========================================================================
  const EMBEDDED_GLB_CARS = window.EMBEDDED_GLB_CARS || [];
  const gltfLoader = typeof THREE.GLTFLoader !== 'undefined' ? new THREE.GLTFLoader() : null;
  if (gltfLoader && typeof THREE.DRACOLoader !== 'undefined') {
    const dracoLoader = new THREE.DRACOLoader();
    dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.4.3/');
    gltfLoader.setDRACOLoader(dracoLoader);
  }
  let glbSpawnCount = 0;

  // VERTEX-ACCURATE PERCENTILE GROUNDING: ignores stray helper/shadow/bone vertices that make cars float!
  function computeTrueCarBounds(root) {
    root.updateMatrixWorld(true);
    const ignoreRe = /shadow|plane|ground|floor|grid|helper|dummy|rig|flare|glow|collider/i;
    const ys = [];
    const v = new THREE.Vector3();
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    let rawMinY = Infinity, rawMaxY = -Infinity;

    root.traverse(obj => {
      if (!obj.isMesh || !obj.visible || !obj.geometry) return;
      if (ignoreRe.test(obj.name || '')) return;
      const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
      if (mat && mat.transparent && typeof mat.opacity === 'number' && mat.opacity < 0.08) return;
      const pos = obj.geometry.attributes && obj.geometry.attributes.position;
      if (!pos || pos.count === 0) return;
      const step = Math.max(1, Math.floor(pos.count / 120));
      for (let i = 0; i < pos.count; i += step) {
        v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld);
        if (!Number.isFinite(v.x) || !Number.isFinite(v.y) || !Number.isFinite(v.z)) continue;
        ys.push(v.y);
        if (v.x < minX) minX = v.x; if (v.x > maxX) maxX = v.x;
        if (v.z < minZ) minZ = v.z; if (v.z > maxZ) maxZ = v.z;
        if (v.y < rawMinY) rawMinY = v.y; if (v.y > rawMaxY) rawMaxY = v.y;
      }
    });

    if (ys.length < 4) {
      const fb = new THREE.Box3().setFromObject(root);
      return { minX: fb.min.x, maxX: fb.max.x, minY: fb.min.y, maxY: fb.max.y, minZ: fb.min.z, maxZ: fb.max.z };
    }
    ys.sort((a, b) => a - b);
    const pLow = ys[Math.floor(ys.length * 0.005)];
    const pHigh = ys[Math.min(ys.length - 1, Math.floor(ys.length * 0.995))];
    return { minX, maxX, minY: pLow, maxY: pHigh, minZ, maxZ };
  }

  function loadGLBCarFromBuffer(arrayBuffer, name, sx, sz, rotY = Math.PI, autoDrive = false, metaItem = null) {
    if (!gltfLoader) { showToast('GLTFLoader غير متاح حالياً'); return; }
    gltfLoader.parse(arrayBuffer, '', gltf => {
      const root = gltf.scene;
      let b1 = computeTrueCarBounds(root);
      let sx1 = b1.maxX - b1.minX, sz1 = b1.maxZ - b1.minZ;
      if (sx1 > sz1 * 1.15) {
        root.rotation.y = Math.PI / 2;
        b1 = computeTrueCarBounds(root);
        sx1 = b1.maxX - b1.minX; sz1 = b1.maxZ - b1.minZ;
      }

      const maxDim = Math.max(sx1, sz1, 0.001);
      const lw = name.toLowerCase();
      let targetLen = 9.4, topSpd = 82, accel = 26;
      if (lw.includes('gallardo')) { targetLen = 8.9; topSpd = 76; accel = 24; }
      else if (lw.includes('gt-r') || lw.includes('gtr')) { targetLen = 9.4; topSpd = 80; accel = 29; }
      else if (lw.includes('terzo') || lw.includes('egoista')) { targetLen = 10.2; topSpd = 95; accel = 32; }
      else if (lw.includes('veneno') || lw.includes('venevo')) { targetLen = 10.4; topSpd = 94; accel = 31; }
      else if (lw.includes('aventador') || lw.includes('ferzor')) { targetLen = 9.8; topSpd = 88; accel = 28; }
      else if (lw.includes('laferrari') || lw.includes('ferrari')) { targetLen = 9.6; topSpd = 92; accel = 30; }
      else if (lw.includes('invencible')) { targetLen = 10.0; topSpd = 90; accel = 29; }
      else if (lw.includes('huracan')) { targetLen = 9.3; topSpd = 89; accel = 29; }
      else if (lw.includes('mclaren') || lw.includes('p1')) { targetLen = 9.5; topSpd = 94; accel = 31; }

      root.scale.setScalar(targetLen / maxDim);
      // Re-measure true percentile vertex bottom AFTER scaling & rotation!
      const b2 = computeTrueCarBounds(root);
      const cx = (b2.minX + b2.maxX) / 2;
      const cz = (b2.minZ + b2.maxZ) / 2;
      const fw = b2.maxX - b2.minX;
      const fl = b2.maxZ - b2.minZ;

      const wrapper = new THREE.Group();
      // Slight -0.02 sink so tires kiss the road with ZERO floating gap!
      root.position.set(-cx, -b2.minY - 0.02, -cz);
      root.traverse(obj => {
        if (obj.isMesh) {
          obj.castShadow = false; obj.receiveShadow = false;
          if (obj.material && obj.material.isMeshStandardMaterial) obj.material.envMapIntensity = 1.05;
        }
      });
      wrapper.add(root);
      addContactShadow(wrapper, Math.max(2.4, fw * 0.56), Math.max(4.0, fl * 0.56));
      const spawnY = getFloorHeight(sx, sz, 0);
      wrapper.position.set(sx, spawnY, sz);
      wrapper.rotation.y = rotY;
      scene.add(wrapper);

      const brand = lw.includes('nissan') || lw.includes('gtr') || lw.includes('gt-r') ? 'nissan'
                  : lw.includes('mclaren') ? 'mclaren'
                  : lw.includes('lambo') || lw.includes('veneno') || lw.includes('venevo') || lw.includes('aventador') || lw.includes('gallardo') || lw.includes('terzo') || lw.includes('invencible') || lw.includes('ferzor') || lw.includes('huracan') ? 'lambo' : null;
      const carObj = {
        mesh: wrapper, name: name.replace(/\.glb$/i, '').replace(/_/g, ' '),
        brand, topSpeed: topSpd, accel, speed: 0, rotY,
        wheels: [], lightR: null, lightB: null, isPolice: false, isTarget: false, prevSpd: 0,
        hitRadius: Math.min(4.8, Math.max(2.9, Math.max(fw, fl) * 0.42))
      };
      cars.push(carObj);
      if (metaItem) { metaItem.loaded = true; metaItem.carRef = carObj; }
      showToast(`✅ جاهزة ومثبتة: ${carObj.name}`);
      if (autoDrive) enterCar(carObj);
    }, err => {
      console.error('GLB parse error:', err);
      showToast('تعذّر قراءة ملف GLB: ' + name);
    });
  }

  function handleGLBFiles(files) {
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = ev => {
        const col = (glbSpawnCount % 3) * 11 - 11;
        const row = Math.floor(glbSpawnCount / 3) * 12 + 16;
        glbSpawnCount++;
        loadGLBCarFromBuffer(ev.target.result, file.name, state.playerPos.x + col, state.playerPos.z - row, Math.PI, glbSpawnCount === 1);
      };
      reader.readAsArrayBuffer(file);
    });
  }

  function spawnLazyGLBCar(idx, autoDrive = false) {
    const item = EMBEDDED_GLB_CARS[idx];
    if (!item) return;
    if (item.carRef) {
      const sx = state.playerPos.x + Math.sin(state.playerYaw) * 8;
      const sz = state.playerPos.z + Math.cos(state.playerYaw) * 8;
      item.carRef.mesh.position.set(sx, getFloorHeight(sx, sz, 0), sz);
      item.carRef.rotY = state.playerYaw; item.carRef.mesh.rotation.y = state.playerYaw;
      item.carRef.speed = 0;
      if (autoDrive) enterCar(item.carRef);
      showToast(`🚗 تم استدعاء ${item.name}`);
      return;
    }
    const sx = autoDrive ? state.playerPos.x + Math.sin(state.playerYaw) * 8 : item.x;
    const sz = autoDrive ? state.playerPos.z + Math.cos(state.playerYaw) * 8 : item.z;
    const ry = autoDrive ? state.playerYaw : Math.PI;
    if (item.file) {
      showToast(`⏳ جاري تحميل ${item.name}...`);
      fetch(item.file)
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
        .then(buf => loadGLBCarFromBuffer(buf, item.name, sx, sz, ry, autoDrive, item))
        .catch(e => { console.warn('GLB fetch error:', item.file, e); showToast('⚠️ تعذّر تحميل ' + item.name); });
      return;
    }
    if (item.b64 && !item.b64.startsWith('GLB_')) {
      try {
        const bin = atob(item.b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        item.b64 = null;
        loadGLBCarFromBuffer(bytes.buffer, item.name, sx, sz, ry, autoDrive, item);
      } catch (e) { console.warn('Embedded GLB load error:', item.name, e); }
    }
  }

  function loadEmbeddedRealCars() {
    [0, 9, 15].forEach(idx => {
      if (EMBEDDED_GLB_CARS[idx]) spawnLazyGLBCar(idx, false);
    });
  }


  // =========================================================================
  // V6 MULTIPLAYER: FIREBASE CLOUD CHAT + CO-OP MODES + PEERJS P2P + VOICE MIC
  // =========================================================================
  const mpState = {
    peer: null,
    myId: null,
    myName: 'Kairos-' + Math.floor(100 + Math.random() * 900),
    roomCode: 'GENERAL',
    isHost: false,
    conns: new Map(),
    mediaCalls: new Map(),
    remotePlayers: new Map(),
    localStream: null,
    micEnabled: false,
    unread: 0,
    lastSync: 0,
    typing: false
  };
  window._mpMyName = mpState.myName;

  function makeNameSprite(name) {
    const cv = document.createElement('canvas');
    cv.width = 256; cv.height = 64;
    const ctx = cv.getContext('2d');
    ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(12, 10, 232, 44, 14) : ctx.rect(12, 10, 232, 44);
    ctx.fill();
    ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 26px sans-serif'; ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name.slice(0, 14), 128, 33);
    const tex = new THREE.CanvasTexture(cv);
    const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false }));
    spr.scale.set(3.8, 0.95, 1);
    spr.position.set(0, 3.65, 0);
    return spr;
  }

  function mpLog(msg, who = '', isMe = false, isSys = false) {
    const log = $('mp-chat-log');
    if (!log) return;
    const div = document.createElement('div');
    div.className = 'chat-msg' + (isSys ? ' sys' : '') + (isMe ? ' me' : '');
    if (isSys) { div.textContent = msg; }
    else {
      const sp = document.createElement('span'); sp.className = 'who'; sp.textContent = who + ':';
      div.appendChild(sp); div.appendChild(document.createTextNode(' ' + msg));
    }
    log.appendChild(div);
    while (log.children.length > 80) log.removeChild(log.firstChild);
    log.scrollTop = log.scrollHeight;
    const panel = $('mp-panel');
    if (panel && !panel.classList.contains('open') && !isMe) {
      mpState.unread++;
      const badge = $('mp-unread-badge');
      if (badge) { badge.textContent = mpState.unread; badge.style.display = 'inline-block'; }
    }
  }

  function mpUpdateStatus() {
    const st = $('mp-status');
    if (!st) return;
    const total = mpState.conns.size + (mpState.peer ? 1 : 0);
    if (mpState.peer && mpState.roomCode && mpState.roomCode !== 'GENERAL') {
      st.textContent = `متصل • ${total} P2P`;
      st.classList.add('online');
      $('mp-room-badge').style.display = 'flex';
      $('mp-code-txt').textContent = mpState.roomCode;
    } else if (window.FirebaseMP && window.FirebaseMP.ready) {
      st.textContent = 'سحابي ✓';
      st.classList.add('online');
      $('mp-room-badge').style.display = mpState.roomCode !== 'GENERAL' ? 'flex' : 'none';
    } else {
      st.textContent = 'غير متصل';
      st.classList.remove('online');
      $('mp-room-badge').style.display = 'none';
    }
  }

  // CO-OP MODE SYNC: pull all friends in the room into the same mode together!
  let _suppressCoopBroadcast = false;
  function broadcastCoopMode(kind, payload = {}) {
    if (_suppressCoopBroadcast) return;
    const toggle = $('mp-coop-toggle');
    if (!toggle || !toggle.checked) return;
    mpState.myName = ($('mp-name')?.value || '').trim() || mpState.myName;
    mpBroadcast({ type: 'mode', kind, payload, name: mpState.myName });
    if (window.FirebaseMP && window.FirebaseMP.ready) {
      window.FirebaseMP.pushModeEvent(kind, payload, mpState.myName);
    }
  }

  function applyRemoteCoopMode(ev) {
    if (!ev || !ev.kind) return;
    const toggle = $('mp-coop-toggle');
    if (toggle && !toggle.checked) return;
    _suppressCoopBroadcast = true;
    try {
      const who = ev.senderName || ev.name || 'صاحبك';
      if (ev.kind === 'lone_wolf_invite') { openLoneWolfLobby(); } else if (ev.kind === 'busted_prison') {
        executePoliceArrestToPrison(true);
      } else if (ev.kind === 'police_arrest_hunt') {
        if (!arrestState.manhuntActive) triggerManhuntFromKills();
      } else if (ev.kind === 'custom_mode' && ev.payload && ev.payload.modeId) {
        startMultiplayerMode(ev.payload.modeId, true);
        showToast(`🎮 ${who} شغّل مود جماعي معاكم!`);
      } else if (ev.kind === 'select_track' && ev.payload && ev.payload.trackId) {
        loadAndEnterTrack(ev.payload.trackId, true);
        showToast(`🏁 ${who} نقلكم جميعاً لمضمار جديد!`);
      } else if (ev.kind === 'track') {
        const tx = MEGA_TRACK_CX + MEGA_TRACK_RX, tz = MEGA_TRACK_CZ + 10;
        if (state.currentCar) { state.currentCar.mesh.position.set(tx, getFloorHeight(tx, tz, 0), tz); state.currentCar.rotY = Math.PI; state.currentCar.speed = 0; }
        else { state.playerPos.set(tx, getFloorHeight(tx, tz, 0), tz); }
        showToast(`🤝 ${who} نقلكم جميعاً للحلبة الكبرى!`);
        mpLog(`🏁 ${who} دخل الحلبة الكبرى — انتقلتم معاً!`, '', false, true);
      } else if (ev.kind === 'police') {
        togglePoliceChase();
        showToast(`🚓 ${who} فعّل مطاردة الشرطة الجماعية!`);
        mpLog(`🚓 ${who} بدأ مطاردة الشرطة معاً!`, '', false, true);
      } else if (ev.kind === 'mission' && ev.payload && ev.payload.mId) {
        startMission(ev.payload.mId);
        showToast(`📋 ${who} بدأ مهمة جماعية معكم!`);
        mpLog(`📋 ${who} بدأ مهمة جماعية!`, '', false, true);
      } else if (ev.kind === 'fly') {
        toggleFlightMode();
        showToast(`🪽 ${who} فعّل وضع الطيران الجماعي!`);
      }
    } finally {
      _suppressCoopBroadcast = false;
    }
  }

  function ensureRemoteAvatar(peerId, name) {
    let rp = mpState.remotePlayers.get(peerId);
    if (rp) {
      if (name && rp.name !== name) {
        rp.name = name;
        if (rp.label) { rp.mesh.remove(rp.label); rp.label.material.map.dispose(); rp.label.material.dispose(); }
        rp.label = makeNameSprite(name); rp.mesh.add(rp.label);
      }
      return rp;
    }
    const mesh = createHeroMesh({ shirt: 0x1b152a, skin: 0xe5b89a, hair: 0xebd89b, pants: 0x24173c, eyes: 0xe879f9, swordIdx: 0 }, 1.06, true);
    const label = makeNameSprite(name || 'Player');
    mesh.add(label);
    scene.add(mesh);
    rp = { mesh, label, name: name || 'Player', targetPos: new THREE.Vector3(0, 0, 0), targetYaw: 0, inCar: false };
    mpState.remotePlayers.set(peerId, rp);
    return rp;
  }

  function removeRemotePlayer(peerId) {
    const rp = mpState.remotePlayers.get(peerId);
    if (rp) { scene.remove(rp.mesh); mpState.remotePlayers.delete(peerId); }
    mpState.conns.delete(peerId);
    const mc = mpState.mediaCalls.get(peerId);
    if (mc) { try { mc.close(); } catch(e){} mpState.mediaCalls.delete(peerId); }
    mpUpdateStatus();
  }

  function attachRemoteAudio(peerId, stream) {
    const sink = $('mp-audio-sink');
    if (!sink) return;
    let el = document.getElementById('aud-' + peerId);
    if (!el) {
      el = document.createElement('audio');
      el.id = 'aud-' + peerId; el.autoplay = true; el.playsInline = true;
      sink.appendChild(el);
    }
    el.srcObject = stream; el.play().catch(() => {});
  }

  function bindDataConn(conn) {
    conn.on('open', () => {
      mpState.conns.set(conn.peer, conn);
      mpUpdateStatus();
      conn.send({ type: 'hello', name: mpState.myName });
      mpLog(`انضم لاعب P2P للغرفة (تزامن 3D + صوت جاهز)!`, '', false, true);
      if (mpState.localStream && mpState.micEnabled && mpState.peer) {
        try {
          const call = mpState.peer.call(conn.peer, mpState.localStream);
          if (call) { mpState.mediaCalls.set(conn.peer, call); call.on('stream', s => attachRemoteAudio(conn.peer, s)); }
        } catch (e) {}
      }
    });
    conn.on('data', data => {
      if (!data || typeof data !== 'object') return;
      if (data.type === 'hello') {
        ensureRemoteAvatar(conn.peer, data.name || 'Player');
        mpLog(`${data.name || 'لاعب'} متصل الآن في العالم!`, '', false, true);
      } else if (data.type === 'state') {
        const rp = ensureRemoteAvatar(conn.peer, data.n || 'Player');
        rp.targetPos.set(data.x || 0, data.y || 0, data.z || 0);
        rp.targetYaw = data.ry || 0; rp.inCar = !!data.c;
      } else if (data.type === 'chat') {
        if (!(window.FirebaseMP && window.FirebaseMP.ready)) {
          mpLog(String(data.text || '').slice(0, 180), data.name || 'لاعب', false, false);
        }
      } else if (data.type === 'pvp_hit') {
        if (data.targetId === mpState.myId) {
          damagePlayer(data.dmg || 22);
          showToast(`💥 ${data.from || 'صاحبك'} أصابك!`);
          if (state.hp <= 0) { pvpState.deaths++; state.hp = state.maxHp; state.armor = 50; showToast('🔄 تم قتلك في PvP — عدت للمواجهة!'); }
        }
      } else if (data.type === 'mode') {
        applyRemoteCoopMode(data);
      }
    });
    conn.on('close', () => { mpLog(`غادر أحد اللاعبين الغرفة.`, '', false, true); removeRemotePlayer(conn.peer); });
    conn.on('error', () => removeRemotePlayer(conn.peer));
  }

  function mpBroadcast(obj) {
    mpState.conns.forEach(c => { if (c.open) { try { c.send(obj); } catch(e){} } });
  }

  function initPeerWithId(peerId, isHost, targetJoinId = null) {
    mpState.roomCode = isHost ? peerId : (targetJoinId || 'GENERAL');
    mpState.myName = ($('mp-name').value || '').trim() || mpState.myName;
    window._mpMyName = mpState.myName;
    if (window.FirebaseMP) window.FirebaseMP.subscribeRoom(mpState.roomCode);

    if (typeof Peer === 'undefined') {
      mpLog('تم تفعيل غرفة Firebase السحابية (الصوت/3D يحتاج PeerJS من الإنترنت).', '', false, true);
      mpUpdateStatus();
      return;
    }
    if (mpState.peer) { try { mpState.peer.destroy(); } catch(e){} mpState.peer = null; }
    mpState.isHost = isHost;
    try {
      const peer = new Peer(peerId, { debug: 0 });
      mpState.peer = peer;
      peer.on('open', id => {
        mpState.myId = id;
        mpUpdateStatus();
        if (isHost) {
          mpLog(`تم إنشاء الغرفة! الكود: ${id} (شات Firebase + مايك جاهز)`, '', false, true);
          showToast(`🌐 غرفة جديدة: ${id}`);
        } else if (targetJoinId) {
          const conn = peer.connect(targetJoinId, { reliable: true });
          bindDataConn(conn);
        }
      });
      peer.on('connection', conn => bindDataConn(conn));
      peer.on('call', call => {
        call.answer(mpState.localStream || undefined);
        mpState.mediaCalls.set(call.peer, call);
        call.on('stream', s => attachRemoteAudio(call.peer, s));
      });
      peer.on('error', err => {
        mpLog(`تنبيه اتصال P2P: ${err.type || 'مؤقت'} (الشات السحابي شغّال).`, '', false, true);
        mpUpdateStatus();
      });
    } catch (e) {}
  }

  async function toggleMic() {
    const btn = $('mp-mic-btn');
    if (mpState.micEnabled) {
      if (mpState.localStream) mpState.localStream.getAudioTracks().forEach(t => t.enabled = false);
      mpState.micEnabled = false;
      btn.textContent = '🔇 المايك'; btn.classList.remove('mic-on');
      mpLog('تم كتم المايكروفون.', '', false, true);
      return;
    }
    try {
      if (!mpState.localStream) {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          mpLog('المايكروفون يحتاج HTTPS (ارفع اللعبة على GitHub Pages لتشغيله).', '', false, true);
          return;
        }
        mpState.localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
      } else {
        mpState.localStream.getAudioTracks().forEach(t => t.enabled = true);
      }
      mpState.micEnabled = true;
      btn.textContent = '🎤 شغال'; btn.classList.add('mic-on');
      mpLog('تم تشغيل المايك! اللاعبون في الغرفة يسمعونك الآن.', '', false, true);
      if (mpState.peer) {
        mpState.conns.forEach((c, pid) => {
          if (!mpState.mediaCalls.has(pid)) {
            try {
              const call = mpState.peer.call(pid, mpState.localStream);
              if (call) { mpState.mediaCalls.set(pid, call); call.on('stream', s => attachRemoteAudio(pid, s)); }
            } catch (e) {}
          }
        });
      }
    } catch (e) {
      mpLog('تم رفض إذن المايكروفون أو لا يوجد ميكروفون متصل.', '', false, true);
      showToast('⚠️ لم يتم منح إذن المايك');
    }
  }

  function sendChatMessage() {
    const inp = $('mp-chat-input');
    const txt = (inp.value || '').trim();
    if (!txt) return;
    mpState.myName = ($('mp-name').value || '').trim() || mpState.myName;
    window._mpMyName = mpState.myName;
    inp.value = '';
    mpLog(txt, mpState.myName, true, false);
    // Send to Firebase Cloud (persists + broadcasts to everyone in room!)
    if (window.FirebaseMP && window.FirebaseMP.ready) {
      window.FirebaseMP.sendChat(mpState.myName, txt);
    } else {
      mpBroadcast({ type: 'chat', name: mpState.myName, text: txt });
    }
  }

  function updateMultiplayer(dt, nowMs) {
    if (mpState.conns.size > 0 && nowMs - mpState.lastSync > 90) {
      mpState.lastSync = nowMs;
      mpBroadcast({
        type: 'state', n: mpState.myName,
        x: Math.round(state.playerPos.x * 100) / 100,
        y: Math.round(state.playerPos.y * 100) / 100,
        z: Math.round(state.playerPos.z * 100) / 100,
        ry: Math.round(state.playerYaw * 100) / 100,
        c: state.currentCar ? 1 : 0
      });
    }
    const lerpF = Math.min(1, dt * 12);
    mpState.remotePlayers.forEach(rp => {
      rp.mesh.position.lerp(rp.targetPos, lerpF);
      let d = rp.targetYaw - rp.mesh.rotation.y;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      rp.mesh.rotation.y += d * lerpF;
    });
  }

  function hookFirebaseBridge() {
    const check = () => {
      if (!window.FirebaseMP) { setTimeout(check, 250); return; }
      const fb = window.FirebaseMP;
      fb.onStatus = (st, label) => {
        const el = $('fb-conn-lbl'); if (el) el.textContent = label;
        mpUpdateStatus();
      };
      fb.onPresenceCount = (cnt) => {
        const el = $('fb-online-lbl'); if (el) el.textContent = `متصلين: ${cnt}`;
      };
      fb.onMessage = (m) => {
        if (!m || (fb.uid && m.senderUid === fb.uid)) return;
        mpLog(m.text || '', m.senderName || 'لاعب', false, false);
      };
      fb.onModeEvent = (ev) => applyRemoteCoopMode(ev);
    };
    check();
  }

  function wireMultiplayerUI() {
    if ($('mp-name')) $('mp-name').value = mpState.myName;
    const togglePanel = () => {
      const p = $('mp-panel'); p.classList.toggle('open');
      if (p.classList.contains('open')) {
        mpState.unread = 0; const b = $('mp-unread-badge'); if (b) b.style.display = 'none';
      }
    };
    if ($('btn-multiplayer')) $('btn-multiplayer').addEventListener('click', togglePanel);
    if ($('mp-close')) $('mp-close').addEventListener('click', togglePanel);
    if ($('mp-create-btn')) $('mp-create-btn').addEventListener('click', () => {
      const code = 'MIRAGE-' + Math.floor(1000 + Math.random() * 9000);
      initPeerWithId(code, true, null);
    });
    if ($('mp-join-btn')) $('mp-join-btn').addEventListener('click', () => {
      const code = ($('mp-join-code').value || '').trim().toUpperCase();
      if (!code) { showToast('أدخل كود الغرفة أولاً'); return; }
      const myPeer = 'MRG-' + Math.random().toString(36).slice(2, 8).toUpperCase();
      initPeerWithId(myPeer, false, code);
    });
    if ($('mp-copy-btn')) $('mp-copy-btn').addEventListener('click', () => {
      const code = mpState.roomCode || ''; if (!code) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(() => showToast('📋 تم نسخ كود الغرفة: ' + code)).catch(() => {});
      } else {
        const ta = document.createElement('textarea'); ta.value = code; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); showToast('📋 تم نسخ كود الغرفة'); } catch(e){}
        document.body.removeChild(ta);
      }
    });
    if ($('mp-mic-btn')) $('mp-mic-btn').addEventListener('click', toggleMic);
    if ($('mp-send-btn')) $('mp-send-btn').addEventListener('click', sendChatMessage);
    ['mp-chat-input', 'mp-name', 'mp-join-code'].forEach(id => {
      const el = $(id); if (!el) return;
      el.addEventListener('focus', () => mpState.typing = true);
      el.addEventListener('blur', () => mpState.typing = false);
      el.addEventListener('keydown', e => {
        e.stopPropagation();
        if (id === 'mp-chat-input' && e.key === 'Enter') sendChatMessage();
      });
    });
    hookFirebaseBridge();
  }
  wireMultiplayerUI();


  // =========================================================================
  // V6.1 MULTI-TRACK SELECTOR (4 TRACKS + SOLID BOUNDARIES + CO-OP SYNC!)
  // =========================================================================
  let _activeCustomTrackGrp = null;
  let _activeCustomTrackId = 'mega_gp';
  let _activeTrackLoading = false;

  function clearCustomTrack() {
    if (_activeCustomTrackGrp) {
      scene.remove(_activeCustomTrackGrp);
      _activeCustomTrackGrp.traverse(obj => {
        if (obj.geometry && obj.geometry.dispose) obj.geometry.dispose();
        if (obj.material) {
          const ms = Array.isArray(obj.material) ? obj.material : [obj.material];
          ms.forEach(m => { if (m && m.dispose) m.dispose(); });
        }
      });
      _activeCustomTrackGrp = null;
    }
    for (let i = wallColliders.length - 1; i >= 0; i--) {
      if (wallColliders[i].trackTag) wallColliders.splice(i, 1);
    }
  }

  function addTrackBoundaryFence(grp, cx, cz, halfW, halfD, tag) {
    const wallH = 6.5, thick = 4.0;
    const fMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.28 });
    const walls = [
      [cx, wallH/2, cz - halfD, halfW*2 + thick, wallH, thick],
      [cx, wallH/2, cz + halfD, halfW*2 + thick, wallH, thick],
      [cx - halfW, wallH/2, cz, thick, wallH, halfD*2 + thick],
      [cx + halfW, wallH/2, cz, thick, wallH, halfD*2 + thick]
    ];
    walls.forEach(([x, y, z, w, h, d]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), fMat);
      m.position.set(x, y, z);
      grp.add(m);
      wallColliders.push({ minX: x - w/2, maxX: x + w/2, minZ: z - d/2, maxZ: z + d/2, minY: 0, maxY: 22, trackTag: tag });
    });
  }

  function teleportToPoint(tx, tz, rotY = Math.PI) {
    const ty = getFloorHeight(tx, tz, 0) + 0.35;
    if (state.currentCar) {
      state.currentCar.mesh.position.set(tx, ty, tz);
      state.currentCar.rotY = rotY;
      state.currentCar.mesh.rotation.y = rotY;
      state.currentCar.speed = 0;
    } else {
      state.playerPos.set(tx, ty, tz);
    }
  }

  function loadAndEnterTrack(trackId, fromRemote = false) {
    const list = window.RACE_TRACKS_MANIFEST || [];
    const tr = list.find(x => x.id === trackId) || list[0];
    if (!tr) return;

    if (!fromRemote && typeof broadcastCoopMode === 'function') {
      broadcastCoopMode('select_track', { trackId: tr.id });
    }

    if (tr.builtin) {
      clearCustomTrack();
      _activeCustomTrackId = tr.id;
      const tx = MEGA_TRACK_CX + MEGA_TRACK_RX, tz = MEGA_TRACK_CZ + 10;
      teleportToPoint(tx, tz, Math.PI);
      showToast(`🏁 تم نقلك إلى: ${tr.name}`);
      return;
    }

    if (_activeCustomTrackId === tr.id && _activeCustomTrackGrp) {
      teleportToPoint(tr.cx, tr.cz + 18, Math.PI);
      showToast(`🏁 عدت إلى: ${tr.name}`);
      return;
    }

    if (_activeTrackLoading || !gltfLoader) {
      showToast('⏳ جاري تحميل مضمار آخر...');
      return;
    }
    _activeTrackLoading = true;
    showToast(`⏳ جاري تحميل المضمار: ${tr.name}...`);

    const onArrayBuffer = (buf) => {
      gltfLoader.parse(buf, '', gltf => {
        clearCustomTrack();
        const root = gltf.scene;
        const b1 = computeTrueCarBounds(root);
        const w1 = Math.max(0.01, b1.maxX - b1.minX);
        const d1 = Math.max(0.01, b1.maxZ - b1.minZ);
        const scale = (tr.span || 920) / Math.max(w1, d1);
        root.scale.setScalar(scale);

        const b2 = computeTrueCarBounds(root);
        const cxMid = (b2.minX + b2.maxX) / 2;
        const czMid = (b2.minZ + b2.maxZ) / 2;
        const halfW = (b2.maxX - b2.minX) / 2 + 12;
        const halfD = (b2.maxZ - b2.minZ) / 2 + 12;

        const grp = new THREE.Group();
        root.position.set(tr.cx - cxMid, -b2.minY + 0.08, tr.cz - czMid);
        root.traverse(obj => {
          if (obj.isMesh) { obj.castShadow = false; obj.receiveShadow = false; }
        });
        grp.add(root);

        // Glowing solid boundary perimeter around the loaded 3D track!
        addTrackBoundaryFence(grp, tr.cx, tr.cz, halfW, halfD, tr.id);

        // Tall sky beacon so the track is visible across the 100x city
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(3, 3, 420, 8),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.2 })
        );
        beam.position.set(tr.cx, 210, tr.cz);
        grp.add(beam);

        scene.add(grp);
        _activeCustomTrackGrp = grp;
        _activeCustomTrackId = tr.id;
        _activeTrackLoading = false;
        teleportToPoint(tr.cx, tr.cz, 0);
        showToast(`✅ جاهز على مضمار: ${tr.name}`);
      }, err => {
        console.error('Track GLB parse error:', err);
        _activeTrackLoading = false;
        showToast('تعذّر قراءة ملف المضمار: ' + tr.name);
      });
    };

    if (tr.b64) {
      try {
        const bin = atob(tr.b64);
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        onArrayBuffer(bytes.buffer);
      } catch (e) { _activeTrackLoading = false; showToast('خطأ في فك بيانات المضمار'); }
    } else if (tr.file) {
      fetch(tr.file)
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
        .then(onArrayBuffer)
        .catch(e => {
          console.warn('Track fetch err:', e);
          _activeTrackLoading = false;
          showToast('⚠️ تعذّر تحميل ملف المضمار (ارفع اللعبة على GitHub Pages)');
        });
    } else {
      _activeTrackLoading = false;
    }
  }

  function openTrackSelector() {
    const list = window.RACE_TRACKS_MANIFEST || [];
    const modal = $('modal');
    const grid = $('modal-grid');
    if (!modal || !grid) return;
    modal.style.display = 'flex';
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === 'tracks'));
    grid.innerHTML = '';
    list.forEach(tr => {
      const isCur = _activeCustomTrackId === tr.id;
      const c = document.createElement('div');
      c.className = `card ${isCur ? 'owned equipped' : 'owned'}`;
      c.style.borderColor = isCur ? '#4ade80' : '#38bdf8';
      c.innerHTML = `<div class="card-swatch" style="font-size:34px;">${tr.ico || '🏁'}</div>
        <div class="card-title">${tr.name}</div>
        <div class="card-stat">${tr.desc}</div>
        <button class="card-btn ${isCur ? 'equip' : ''}">${isCur ? 'دخول المضمار الحالي ✓' : 'اختيار ودخول 🚀'}</button>`;
      c.querySelector('button').addEventListener('click', () => {
        closeModal();
        loadAndEnterTrack(tr.id, false);
      });
      grid.appendChild(c);
    });
  }


  // =========================================================================
  // V6.2 — 30 MULTIPLAYER MODES + ULTRA-HARD DOG SHELTER RESCUE + POLICE RUN
  // =========================================================================
  const MULTIPLAYER_MODES = [
  {"id": "clash_squad_4v4", "ico": "⚔️", "cat": "كلاش سكواد", "name": "كلاش سكواد (Firing Industry)", "desc": "انتقال لخريطة كلاش سكواد الحقيقية لمواجهة تكتيكية شرسة!", "reward": 14000, "color": "#06b6d4", "hard": true},
  {"id": "br_slum_village", "ico": "🪂", "cat": "باتل رويال", "name": "باتل رويال (Slum Village)", "desc": "دخول قرية الباتل رويال الواسعة مع أعداء وأسلحة 3D!", "reward": 18000, "color": "#22c55e", "hard": true},
  {"id": "gta6_vice_night", "ico": "🌴", "cat": "GTA 6", "name": "ليالي فايس سيتي (Vice Neon)", "desc": "أجواء نيون ليلية ساحرة ومطاردة عربيات سوبر عبر المدينة.", "reward": 7500, "color": "#f472b6"},
  {"id": "gta6_bonnie_clyde", "ico": "💎", "cat": "GTA 6", "name": "سرقة الثنائي الأسطوري", "desc": "اقتحام البنك + 5 نجوم شرطة وهروب جماعي أنت وصاحبك!", "reward": 18000, "color": "#a855f7", "hard": true},
  {"id": "gta6_swamp_chase", "ico": "🐊", "cat": "GTA 6", "name": "هروب المستنقع الليلي", "desc": "مطاردة ممطرة ومكثفة في الظلام وسط شباك الشرطة ومخدراتها.", "reward": 11500, "color": "#10b981", "hard": true},
  {"id": "gta6_ocean_drive", "ico": "🏖️", "cat": "GTA 6", "name": "استعراض أوشن درايف", "desc": "غروب ذهبي وصفر شرطة لاستعراض أفخم الـ 17 عربية سوبر.", "reward": 2500, "color": "#fb923c"},
  {"id": "gta6_6star_lock", "ico": "⭐", "cat": "GTA 6", "name": "الإغلاق الكامل (6 نجوم)", "desc": "كل عربيات المدينة تتحول لشرطة زرقاء وترمي شباك ومخدر عليك!", "reward": 24000, "color": "#dc2626", "hard": true},
  {"id": "gta6_street_drift", "ico": "🏁", "cat": "GTA 6", "name": "دوري الشوارع تحت الأضواء", "desc": "انتقال فوري لمضمار الدريفت مع نيترو مشحون دائماً.", "reward": 9000, "color": "#38bdf8"},
  {"id": "gta6_yacht_heist", "ico": "🛥️", "cat": "GTA 6", "name": "سطو اليخت الفاخر", "desc": "غارة مسلحة سريعة + 4 نجوم شرطة وحزم كاش حولكم.", "reward": 16000, "color": "#0ea5e9", "hard": true},
  {"id": "gta6_narco_intercept", "ico": "🚨", "cat": "GTA 6", "name": "اعتراض شحنة التهريب", "desc": "اشتباك ناري ضخم ضد 10 مهربين مسلحين وشرطة تراقب.", "reward": 14500, "color": "#f59e0b", "hard": true},
  {"id": "gta6_rooftop_escape", "ico": "🚁", "cat": "GTA 6", "name": "هروب الأسطح بالطيران", "desc": "تفعيل الطيران + مطاردة جوية ضد 5 نجوم شرطة.", "reward": 12000, "color": "#60a5fa"},
  {"id": "gta6_bounty_hunt", "ico": "🎯", "cat": "GTA 6", "name": "صيد الجوائز العالمي", "desc": "تصفية زعيم ومرافقيه المسلحين مقابل مكافأة ضخمة.", "reward": 19000, "color": "#e11d48", "hard": true},
  {"id": "gta6_blackout_riot", "ico": "🌑", "cat": "GTA 6", "name": "فوضى انقطاع الكهرباء", "desc": "مدينة مظلمة + مطر + قتال عصابات وشرطة شباك ومخدر!", "reward": 22000, "color": "#475569", "hard": true},
  {"id": "gta6_legend_finale", "ico": "👑", "cat": "GTA 6", "name": "ملحمة فايس سيتي الختامية", "desc": "أقوى تحدي: شرطة زرقاء + زعماء + شباك + مخدر + مكافأة أسطورية!", "reward": 35000, "color": "#facc15", "hard": true},
  {"id": "pvp_duel", "ico": "🔫", "cat": "ضرب نار PvP", "name": "روم مواجهة ضد صاحبك (1v1/FFA)", "desc": "اضرب نار على أصحابك مباشرة! كل طلقة تحسب ضرر + عداد قتلات وريبورن فوري.", "reward": 10000, "color": "#ef4444", "hard": true},
  {"id": "gang_wipeout", "ico": "🔥", "cat": "عصابة Co-op", "name": "تصفية العصابة الكبرى", "desc": "أنت وصاحبك تقتحموا معسكر العصابة وتخلصوا على 3 موجات + الزعيم!", "reward": 20000, "color": "#f97316", "hard": true},
  {"id": "gun_team_death", "ico": "💥", "cat": "ضرب نار PvP", "name": "حرب فرق ضرب نار مفتوحة", "desc": "قنابل وسنايبرات ورشاشات مفتوحة مع أصحابك وسط المدينة!", "reward": 8500, "color": "#e11d48", "hard": true},
  {"id": "sniper_pvp_arena", "ico": "🎯", "cat": "ضرب نار PvP", "name": "مواجهة القناصة (Snipers Only)", "desc": "معركة قناصات بينك وبين أصحابك في جو ضبابي مثير!", "reward": 9000, "color": "#38bdf8", "hard": true},
  {"id": "cartel_raid", "ico": "🏚️", "cat": "عصابة Co-op", "name": "مداهمة مخبأ الكارتل", "desc": "اقتحام ليلي ممطر لمخبأ مسلح مع 12 عدو مسلح.", "reward": 14000, "color": "#a855f7", "hard": true},
  {"id": "gun_heist_rush", "ico": "💼", "cat": "ضرب نار", "name": "اشتباك السطو المسلح", "desc": "إطلاق نار كثيف في الشارع الرئيسي وسط 4 نجوم شرطة.", "reward": 11000, "color": "#22c55e", "hard": true},
  {"id": "last_man_gun", "ico": "👑", "cat": "ضرب نار PvP", "name": "آخر صامد (Battle Royale)", "desc": "مواجهة ضرب نار شاملة — آخر واحد عايش يكسب التحدي!", "reward": 15000, "color": "#facc15", "hard": true},
  {
    "id": "prison_escape",
    "ico": "⛓️",
    "cat": "صعب نار",
    "name": "الهروب من السجن (جماعي)",
    "desc": "أنت وصاحبك جوه سجن ميراج — افتح البوابة الخضراء واهرب وسط سيارات شرطة زرقاء!",
    "reward": 18000,
    "color": "#ef4444",
    "hard": true
  },
  {
    "id": "dog_rescue",
    "ico": "🐕",
    "cat": "صعب نار",
    "name": "إنقاذ الكلاب للملاجئ (نار)",
    "desc": "امسك 5 كلاب هاربة بسرعة خارقة ووصّلها للملجأ وسط مطاردة 5 نجوم شرطة!",
    "reward": 15000,
    "color": "#f97316",
    "hard": true
  },
  {
    "id": "police_run",
    "ico": "🚓",
    "cat": "مطاردة",
    "name": "جري الشرطة ورانا (هروب جماعي)",
    "desc": "موجات شرطة متوحشة تطاردك أنت وأصحابك — انجُ لمدة 90 ثانية!",
    "reward": 6500,
    "color": "#ef4444",
    "hard": true
  },
  {
    "id": "gp_race",
    "ico": "🏁",
    "cat": "سباق",
    "name": "سباق الجراند بري العملاق",
    "desc": "سباق سرعة قصوى على الحلبة العملاقة (4.2 كم) مع أصحابك.",
    "reward": 4000,
    "color": "#38bdf8"
  },
  {
    "id": "drift_kings",
    "ico": "🔥",
    "cat": "سباق",
    "name": "ملوك الدريفت",
    "desc": "انتقال فوري لمضمار الدريفت مع نيترو لا نهائي!",
    "reward": 3500,
    "color": "#f59e0b"
  },
  {
    "id": "moto_chaos",
    "ico": "🏍️",
    "cat": "سباق",
    "name": "فوضى الموتوكروس",
    "desc": "سباق وعر على مضمار الموتوكروس بالقفز والانزلاق.",
    "reward": 3500,
    "color": "#eab308"
  },
  {
    "id": "lowpoly_cup",
    "ico": "🏆",
    "cat": "سباق",
    "name": "كأس حلبة السباق 3D",
    "desc": "منافسة مفتوحة داخل حلبة السباق Low Poly مع أصحابك.",
    "reward": 4200,
    "color": "#0ea5e9"
  },
  {
    "id": "zombie_horde",
    "ico": "🧟",
    "cat": "بقاء",
    "name": "غزو المدينة الليلي",
    "desc": "ليلة عاصفة وموجات أعداء تهاجمكم من كل اتجاه!",
    "reward": 5500,
    "color": "#10b981",
    "hard": true
  },
  {
    "id": "boss_rush",
    "ico": "👑",
    "cat": "قتال",
    "name": "تحدي الزعماء (Boss Rush)",
    "desc": "3 زعماء عمالقة ينزلون وسط المدينة في وقت واحد.",
    "reward": 8000,
    "color": "#a855f7",
    "hard": true
  },
  {
    "id": "katana_duel",
    "ico": "⚔️",
    "cat": "قتال",
    "name": "مبارزة السيوف والأنمي",
    "desc": "وضع العاصفة مفعّل بالكامل مع أعداء بسيوف في الميدان.",
    "reward": 4500,
    "color": "#ec4899"
  },
  {
    "id": "sniper_rooftops",
    "ico": "🎯",
    "cat": "قتال",
    "name": "قناصة الأسطح",
    "desc": "ذخيرة كاملة وقتال بعيد المدى وسط المدينة في جو ضبابي.",
    "reward": 4000,
    "color": "#6366f1"
  },
  {
    "id": "sky_war",
    "ico": "🪽",
    "cat": "أكشن",
    "name": "حرب السماء (طيران جماعي)",
    "desc": "تفعيل الطيران للجميع مع قتال جوي ومطاردات فوق ناطحات السحاب.",
    "reward": 3800,
    "color": "#38bdf8"
  },
  {
    "id": "bank_mega",
    "ico": "🏦",
    "cat": "سرقة",
    "name": "السطو الكبير على البنك",
    "desc": "مهمة اقتحام الخزنة مع تعزيزات شرطة مضاعفة.",
    "reward": 7500,
    "color": "#22c55e",
    "hard": true
  },
  {
    "id": "swat_lockdown",
    "ico": "🛡️",
    "cat": "مطاردة",
    "name": "حصار القوات الخاصة (5 نجوم)",
    "desc": "المدينة بالكامل مغلقة بـ 5 نجوم شرطة وهجوم من كل زاوية!",
    "reward": 9000,
    "color": "#dc2626",
    "hard": true
  },
  {
    "id": "nitro_madness",
    "ico": "⚡",
    "cat": "سباق",
    "name": "جنون النيترو",
    "desc": "نيترو مشحون 100% دائماً لمطاردات بسرعات جنونية.",
    "reward": 3000,
    "color": "#facc15"
  },
  {
    "id": "midnight_cruise",
    "ico": "🌙",
    "cat": "استرخاء",
    "name": "جولة منتصف الليل",
    "desc": "إزالة نجوم الشرطة وليلة هادئة للتجول والتصوير مع أصحابك.",
    "reward": 1000,
    "color": "#60a5fa"
  },
  {
    "id": "rain_showdown",
    "ico": "🌧️",
    "cat": "أكشن",
    "name": "معركة تحت المطر",
    "desc": "أمطار غزيرة وأعداء مسلحون في الشوارع الرئيسية.",
    "reward": 4800,
    "color": "#06b6d4"
  },
  {
    "id": "hide_seek",
    "ico": "👀",
    "cat": "مرح",
    "name": "غميضة في المدينة الـ 100×",
    "desc": "بدون شرطة — اختبئ بين ناطحات السحاب في المدينة العملاقة.",
    "reward": 2000,
    "color": "#8b5cf6"
  },
  {
    "id": "tag_cars",
    "ico": "💥",
    "cat": "مرح",
    "name": "مسكة العربيات (Car Tag)",
    "desc": "طاردوا بعض بأسرع عربيات سوبر في قلب المدينة!",
    "reward": 2500,
    "color": "#f43f5e"
  },
  {
    "id": "vip_escort",
    "ico": "🚘",
    "cat": "مهمة",
    "name": "حماية الموكب الملكي",
    "desc": "رافقوا عربياتكم عبر الشارع الرئيسي مع تصدي لمحاولات الإيقاف.",
    "reward": 5000,
    "color": "#fbbf24"
  },
  {
    "id": "dog_night_hard",
    "ico": "🐺",
    "cat": "صعب نار",
    "name": "إنقاذ الكلاب الليلي (جحيم)",
    "desc": "نفس مود الكلاب المرعب لكن في ليل ممطر وشرطة أشرس!",
    "reward": 22000,
    "color": "#ea580c",
    "hard": true
  },
  {
    "id": "free_roam_party",
    "ico": "🎉",
    "cat": "استرخاء",
    "name": "حفلة المدينة الحرة",
    "desc": "دم ودرع كاملين وصفر شرطة للعب والاستكشاف بالمايك والشات.",
    "reward": 1200,
    "color": "#ec4899"
  },
  {
    "id": "money_rain",
    "ico": "💰",
    "cat": "مرح",
    "name": "مطر الفلوس واللوت",
    "desc": "إسقاط حزم كاش وذخيرة ودروع حول مكانكم الآن!",
    "reward": 3000,
    "color": "#4ade80"
  },
  {
    "id": "highway_chase",
    "ico": "🛣️",
    "cat": "مطاردة",
    "name": "مطاردة الطريق السريع",
    "desc": "سرعة قصوى على المحور الرئيسي مع 3 نجوم ومطاردة شرسة.",
    "reward": 4500,
    "color": "#3b82f6"
  },
  {
    "id": "ninja_escape",
    "ico": "🥷",
    "cat": "بقاء",
    "name": "هروب النينجا",
    "desc": "قفزات عالية وطاقة عاصفة وأعداء سيوف في كل شارع.",
    "reward": 5200,
    "color": "#c026d3"
  },
  {
    "id": "golden_sunset",
    "ico": "🌇",
    "cat": "استرخاء",
    "name": "غروب ميراج الذهبي",
    "desc": "أجواء غروب ذهبية هادئة لاستعراض العربيات السوبر.",
    "reward": 1000,
    "color": "#fb923c"
  },
  {
    "id": "demolition_city",
    "ico": "💣",
    "cat": "قتال",
    "name": "مدينة الانفجارات",
    "desc": "حشود أعداء كثيرة مع ذخيرة كاملة للتفجير والقتال!",
    "reward": 6000,
    "color": "#f87171",
    "hard": true
  },
  {
    "id": "police_vs_gang",
    "ico": "⚖️",
    "cat": "مطاردة",
    "name": "شرطة ضد عصابة",
    "desc": "4 نجوم شرطة وأعداء مسلحين يتقاتلون حولكم في الميدان.",
    "reward": 6800,
    "color": "#2563eb",
    "hard": true
  },
  {
    "id": "supercar_meet",
    "ico": "🏎️",
    "cat": "استرخاء",
    "name": "تجمع العربيات السوبر",
    "desc": "جو مشمس صافي وصفر شرطة لاستعراض الـ 17 عربية الحقيقية.",
    "reward": 1500,
    "color": "#14b8a6"
  },
  {
    "id": "desert_storm",
    "ico": "🌪️",
    "cat": "بقاء",
    "name": "عاصفة الليل العنيفة",
    "desc": "ظلام دامس ومطر غزير ومطاردة شرطة مفاجئة.",
    "reward": 7000,
    "color": "#64748b",
    "hard": true
  },
  {
    "id": "all_out_chaos",
    "ico": "☠️",
    "cat": "صعب نار",
    "name": "الفوضى الشاملة (أسطوري)",
    "desc": "شرطة + زعماء + مطر + ليل + كل الأخطار معاً لأقوى تحدي!",
    "reward": 25000,
    "color": "#e11d48",
    "hard": true
  }
];

  const modeState = {
    activeId: null,
    timer: 0,
    dogs: [],
    carryingDog: false,
    rescued: 0,
    targetDogs: 5,
    shelterPos: new THREE.Vector3(-42, 0, -48),
    shelterGrp: null,
    policeRunTimer: 0,
    policeWaveTick: 0,
    nightHard: false
  };

  function ensureModeBanner() {
    let el = document.getElementById('mode-status-hud');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mode-status-hud';
      el.style.cssText = 'position:fixed;top:62px;left:50%;transform:translateX(-50%);z-index:45;display:none;padding:7px 16px;border-radius:999px;background:rgba(15,23,42,0.9);border:1.5px solid #f97316;color:#fff;font-size:13px;font-weight:800;box-shadow:0 8px 24px rgba(0,0,0,0.45);backdrop-filter:blur(8px);white-space:nowrap;';
      document.body.appendChild(el);
    }
    return el;
  }

  function clearActiveCustomMode() {
    modeState.activeId = null;
    modeState.carryingDog = false;
    modeState.policeRunTimer = 0;
    if (typeof pvpState !== 'undefined') pvpState.active = false;
    if (typeof gangState !== 'undefined') gangState.active = false;
    modeState.dogs.forEach(d => { if (d.mesh) scene.remove(d.mesh); });
    modeState.dogs = [];
    if (modeState.shelterGrp) { scene.remove(modeState.shelterGrp); modeState.shelterGrp = null; }
    const b = document.getElementById('mode-status-hud');
    if (b) b.style.display = 'none';
  }

  function create3DDogMesh() {
    const g = new THREE.Group();
    const furMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.8 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.9 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 1.35), furMat);
    body.position.y = 0.65; g.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.48, 0.58), furMat);
    head.position.set(0, 0.92, 0.78); g.add(head);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.22, 0.34), darkMat);
    snout.position.set(0, 0.82, 1.12); g.add(snout);
    [-0.22, 0.22].forEach(ex => {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.14), darkMat);
      ear.position.set(ex, 1.24, 0.72); g.add(ear);
    });
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.12), furMat);
    tail.position.set(0, 0.92, -0.72); tail.rotation.x = -0.45; g.add(tail);
    [[-0.22, 0.45], [0.22, 0.45], [-0.22, -0.45], [0.22, -0.45]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.52, 0.18), darkMat);
      leg.position.set(lx, 0.26, lz); g.add(leg);
    });
    // Glowing orange marker beacon above the stray dog so you can spot it while it flees!
    const marker = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
    marker.position.y = 2.3; g.add(marker);
    g.userData.marker = marker;
    return g;
  }

  function buildAnimalShelter() {
    if (modeState.shelterGrp) scene.remove(modeState.shelterGrp);
    const grp = new THREE.Group();
    const p = modeState.shelterPos;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(7.5, 9.2, 32),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
    );
    ring.rotation.x = -Math.PI / 2; ring.position.set(p.x, 0.18, p.z); grp.add(ring);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.6, 1.6, 140, 12, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.22, side: THREE.DoubleSide })
    );
    beam.position.set(p.x, 70, p.z); grp.add(beam);
    const house = new THREE.Mesh(
      new THREE.BoxGeometry(10, 5.5, 8),
      new THREE.MeshStandardMaterial({ color: 0x0e7490, roughness: 0.6 })
    );
    house.position.set(p.x, 2.75, p.z - 12); grp.add(house);
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(11.5, 1.2, 9.5),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
    );
    roof.position.set(p.x, 6.0, p.z - 12); grp.add(roof);
    scene.add(grp);
    modeState.shelterGrp = grp;
  }

  function spawnHardDog(idx) {
    const angle = (idx / modeState.targetDogs) * Math.PI * 2 + Math.random() * 0.5;
    const dist = 55 + Math.random() * 110;
    const dx = Math.cos(angle) * dist, dz = Math.sin(angle) * dist;
    const mesh = create3DDogMesh();
    mesh.position.set(dx, 0, dz);
    scene.add(mesh);
    return {
      mesh,
      speed: 19.5 + Math.random() * 5.0, // SUPER FAST fleeing speed!
      dir: new THREE.Vector3(Math.random()-0.5, 0, Math.random()-0.5).normalize(),
      changeTick: 0.6 + Math.random() * 0.9,
      captured: false,
      panicTimer: 0
    };
  }

  function startDogRescueMode(isNightHard = false) {
    clearActiveCustomMode();
    modeState.activeId = isNightHard ? 'dog_night_hard' : 'dog_rescue';
    modeState.nightHard = isNightHard;
    modeState.rescued = 0;
    modeState.carryingDog = false;
    modeState.targetDogs = 5;
    modeState.timer = isNightHard ? 140 : 180; // STRICT brutal countdown!
    buildAnimalShelter();
    for (let i = 0; i < modeState.targetDogs; i++) {
      modeState.dogs.push(spawnHardDog(i));
    }
    if (isNightHard) { state.timeOfDay = 23.0; state.weather = 'rain'; applyEnvironment(); }
    state.wanted = Math.max(state.wanted, isNightHard ? 4 : 3);
    if (typeof setWaypoint === 'function') setWaypoint(modeState.shelterPos.x, modeState.shelterPos.z, 0x22d3ee);
    showToast(isNightHard
      ? '🐺 مود إنقاذ الكلاب الجحيم: امسك 5 كلاب هاربة ووصّلها للملجأ السماوي (E للخطف)!'
      : '🐕 مود خطف الكلاب الصعب نار: الحق الكلاب السريعة ودوس E عشان تمسكها وتوديها الملجأ!');
    mpLog && mpLog('🐕 بدأ مود إنقاذ الكلاب للملاجئ (صعوبة قصوى)!', '', false, true);
  }

  function startPoliceRunMode() {
    clearActiveCustomMode();
    modeState.activeId = 'police_run';
    modeState.policeRunTimer = 90;
    modeState.policeWaveTick = 12;
    state.wanted = 5;
    if (!state.policeChase) togglePoliceChase();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      spawnMissionEnemy('cop', state.playerPos.x + Math.cos(a)*45, 0.2, state.playerPos.z + Math.sin(a)*45);
    }
    showToast('🚓 جري الشرطة ورانا! اهرب ونجُ لمدة 90 ثانية ضد 5 نجوم شرطة!');
    mpLog && mpLog('🚓 بدأ مود جري الشرطة ورانا (هروب جماعي)!', '', false, true);
  }

  function startMultiplayerMode(modeId, fromRemote = false) {
    const def = MULTIPLAYER_MODES.find(m => m.id === modeId);
    if (!def) return;
    if (!fromRemote && typeof broadcastCoopMode === 'function') {
      broadcastCoopMode('custom_mode', { modeId });
    }
    clearActiveCustomMode();
        if (modeId === 'gta6_vice_night') { state.timeOfDay = 0.2; state.weather = 'clear'; state.wanted = 2; applyEnvironment(); showToast('🌴 ليالي فايس سيتي! استمتع بالنيون والسرعة!'); return; }
    if (modeId === 'gta6_bonnie_clyde') { startMission('bank1'); state.wanted = 5; updateAllPoliceBlueCars(true); return; }
    if (modeId === 'gta6_swamp_chase') { state.timeOfDay = 23.0; state.weather = 'rain'; applyEnvironment(); triggerManhuntFromKills(); return; }
    if (modeId === 'gta6_ocean_drive') { state.timeOfDay = 17.6; state.weather = 'clear'; state.wanted = 0; applyEnvironment(); updateAllPoliceBlueCars(false); return; }
    if (modeId === 'gta6_6star_lock') { triggerManhuntFromKills(); arrestState.arrestMeter = 20; return; }
    if (modeId === 'gta6_street_drift') { state.nitro = state.maxNitro; loadAndEnterTrack('drift_tracks', true); return; }
    if (modeId === 'gta6_yacht_heist') { state.wanted = 4; for(let i=0;i<6;i++) spawnPickup('cash', state.playerPos.x+(Math.random()-0.5)*30, 1.2, state.playerPos.z+(Math.random()-0.5)*30, 800); return; }
    if (modeId === 'gta6_narco_intercept') { startGangWipeoutMode(true); return; }
    if (modeId === 'gta6_rooftop_escape') { if(!state.flying) toggleFlightMode(); state.wanted = 5; return; }
    if (modeId === 'gta6_bounty_hunt') { spawnMissionEnemy('boss', state.playerPos.x, 0.2, state.playerPos.z - 42); state.wanted = 4; return; }
    if (modeId === 'gta6_blackout_riot') { state.timeOfDay = 1.0; state.weather = 'rain'; applyEnvironment(); triggerManhuntFromKills(); return; }
    if (modeId === 'gta6_legend_finale') { state.timeOfDay = 23.5; state.weather = 'rain'; applyEnvironment(); triggerManhuntFromKills(); spawnMissionEnemy('boss', state.playerPos.x, 0.2, state.playerPos.z - 38); return; }
    if (modeId === 'clash_squad_4v4') { startClashSquadMode('clash_squad_ind'); return; } //  state.wanted = 0; GUN_DEFS.forEach(gg=>gg.ammo=gg.maxAmmo); for(let i=0;i<4;i++) spawnMissionEnemy('bandit', 3200+(Math.random()-0.5)*60, 0.4, 2200+(Math.random()-0.5)*60); return; }
    if (modeId === 'br_slum_village') { startBattleRoyaleMode('battle_royale_slum'); return; } //  state.wanted = 0; GUN_DEFS.forEach(gg=>gg.ammo=gg.maxAmmo); for(let i=0;i<8;i++) spawnMissionEnemy('bandit', -3200+(Math.random()-0.5)*90, 0.4, -2400+(Math.random()-0.5)*90); return; }
    if (modeId === 'prison_escape') { jailbreakState.keycardPicked = false; startPrisonEscapeMode(); ensureJailbreakProps(); return; }
    if (modeId === 'pvp_duel' || modeId === 'gun_team_death' || modeId === 'sniper_pvp_arena' || modeId === 'last_man_gun') { startPvPMode(modeId); return; }
    if (modeId === 'gang_wipeout') { startGangWipeoutMode(false); return; }
    if (modeId === 'cartel_raid') { startGangWipeoutMode(true); return; }
    if (modeId === 'dog_rescue') { startDogRescueMode(false); return; }
    if (modeId === 'dog_night_hard') { startDogRescueMode(true); return; }
    if (modeId === 'police_run') { startPoliceRunMode(); return; }
    if (modeId === 'gp_race') { loadAndEnterTrack('mega_gp', true); return; }
    if (modeId === 'drift_kings') { state.nitro = state.maxNitro; loadAndEnterTrack('drift_tracks', true); return; }
    if (modeId === 'moto_chaos') { loadAndEnterTrack('motocross', true); return; }
    if (modeId === 'lowpoly_cup') { loadAndEnterTrack('low_poly_race', true); return; }

    modeState.activeId = modeId;
    if (modeId === 'zombie_horde') {
      state.timeOfDay = 0.5; state.weather = 'rain'; applyEnvironment();
      for (let i = 0; i < 8; i++) spawnMissionEnemy('bandit', state.playerPos.x + (Math.random()-0.5)*70, 0.2, state.playerPos.z + (Math.random()-0.5)*70);
    } else if (modeId === 'boss_rush') {
      for (let i = 0; i < 3; i++) spawnMissionEnemy('boss', state.playerPos.x + (i-1)*28, 0.2, state.playerPos.z - 40);
    } else if (modeId === 'katana_duel') {
      state.stormMode = true; toggleStormHUD(true);
      for (let i = 0; i < 6; i++) spawnMissionEnemy('samurai', state.playerPos.x + (Math.random()-0.5)*50, 0.2, state.playerPos.z + (Math.random()-0.5)*50);
    } else if (modeId === 'sniper_rooftops') {
      GUN_DEFS.forEach(g => g.ammo = g.maxAmmo); state.weather = 'fog'; applyEnvironment();
    } else if (modeId === 'sky_war') {
      if (!state.flying) toggleFlightMode();
      state.wanted = 3;
    } else if (modeId === 'bank_mega') {
      startMission('bank1'); state.wanted = 5;
    } else if (modeId === 'swat_lockdown') {
      state.wanted = 5; if (!state.policeChase) togglePoliceChase();
      for (let i = 0; i < 6; i++) spawnMissionEnemy('cop', state.playerPos.x + (Math.random()-0.5)*60, 0.2, state.playerPos.z + (Math.random()-0.5)*60);
    } else if (modeId === 'nitro_madness') {
      state.nitro = state.maxNitro;
    } else if (modeId === 'midnight_cruise') {
      state.wanted = 0; state.timeOfDay = 0.0; state.weather = 'clear'; applyEnvironment();
    } else if (modeId === 'rain_showdown') {
      state.weather = 'rain'; applyEnvironment();
      for (let i = 0; i < 5; i++) spawnMissionEnemy('bandit', state.playerPos.x + (Math.random()-0.5)*55, 0.2, state.playerPos.z + (Math.random()-0.5)*55);
    } else if (modeId === 'money_rain') {
      for (let i = 0; i < 8; i++) spawnPickup(i % 2 === 0 ? 'cash' : 'armor', state.playerPos.x + (Math.random()-0.5)*28, 1.2, state.playerPos.z + (Math.random()-0.5)*28, 500);
    } else if (modeId === 'highway_chase') {
      state.wanted = 3; if (!state.policeChase) togglePoliceChase();
    } else if (modeId === 'ninja_escape') {
      state.stormMode = true; state.stamina = state.maxStamina;
      for (let i = 0; i < 5; i++) spawnMissionEnemy('samurai', state.playerPos.x + (Math.random()-0.5)*48, 0.2, state.playerPos.z + (Math.random()-0.5)*48);
    } else if (modeId === 'golden_sunset') {
      state.timeOfDay = 17.8; state.weather = 'clear'; state.wanted = 0; applyEnvironment();
    } else if (modeId === 'demolition_city') {
      GUN_DEFS.forEach(g => g.ammo = g.maxAmmo);
      for (let i = 0; i < 9; i++) spawnMissionEnemy('bandit', state.playerPos.x + (Math.random()-0.5)*65, 0.2, state.playerPos.z + (Math.random()-0.5)*65);
    } else if (modeId === 'police_vs_gang') {
      state.wanted = 4; if (!state.policeChase) togglePoliceChase();
      for (let i = 0; i < 5; i++) spawnMissionEnemy('cop', state.playerPos.x + 35, 0.2, state.playerPos.z + (i-2)*12);
      for (let i = 0; i < 5; i++) spawnMissionEnemy('bandit', state.playerPos.x - 35, 0.2, state.playerPos.z + (i-2)*12);
    } else if (modeId === 'supercar_meet' || modeId === 'free_roam_party' || modeId === 'hide_seek' || modeId === 'tag_cars' || modeId === 'vip_escort') {
      state.hp = state.maxHp; state.armor = state.maxArmor; state.wanted = 0; state.weather = 'clear'; state.timeOfDay = 14.0; applyEnvironment();
    } else if (modeId === 'desert_storm') {
      state.timeOfDay = 22.5; state.weather = 'rain'; state.wanted = 4; applyEnvironment();
    } else if (modeId === 'all_out_chaos') {
      state.timeOfDay = 23.5; state.weather = 'rain'; state.wanted = 5; applyEnvironment();
      if (!state.policeChase) togglePoliceChase();
      for (let i = 0; i < 4; i++) spawnMissionEnemy('cop', state.playerPos.x + (Math.random()-0.5)*50, 0.2, state.playerPos.z + (Math.random()-0.5)*50);
      spawnMissionEnemy('boss', state.playerPos.x, 0.2, state.playerPos.z - 45);
    }
    showToast(`${def.ico} تم تفعيل مود: ${def.name}`);
    mpLog && mpLog(`${def.ico} بدأ مود جماعي: ${def.name}`, '', false, true);
  }

  function updateActiveModes(dt, nowMs) {
    if (modeState.activeId === 'nitro_madness') state.nitro = state.maxNitro;

    // 1. POLICE RUN ESCAPE MODE
    if (modeState.activeId === 'police_run') {
      modeState.policeRunTimer -= dt;
      modeState.policeWaveTick -= dt;
      state.wanted = 5;
      const b = ensureModeBanner();
      b.style.display = 'block';
      b.style.borderColor = '#ef4444';
      b.textContent = `🚓 جري الشرطة ورانا! الصمود المتبقي: ${Math.max(0, Math.ceil(modeState.policeRunTimer))} ث`;
      if (modeState.policeWaveTick <= 0) {
        modeState.policeWaveTick = 18;
        spawnMissionEnemy('cop', state.playerPos.x + (Math.random()-0.5)*70, 0.2, state.playerPos.z + (Math.random()-0.5)*70);
      }
      if (modeState.policeRunTimer <= 0) {
        state.cash += 6500; state.score += 3000;
        clearActiveCustomMode();
        showToast('🏆 هربت من الشرطة بنجاح! +$6,500!');
      }
      return;
    }

    // 2. ULTRA-HARD DOG SHELTER RESCUE MODE
    if (modeState.activeId === 'dog_rescue' || modeState.activeId === 'dog_night_hard') {
      modeState.timer -= dt;
      const b = ensureModeBanner();
      b.style.display = 'block';
      b.style.borderColor = modeState.carryingDog ? '#22d3ee' : '#f97316';
      b.textContent = modeState.carryingDog
        ? `🐕 معاك كلب! اهرب بسرعة للملجأ السماوي • (${modeState.rescued}/${modeState.targetDogs}) • ⏱ ${Math.max(0, Math.ceil(modeState.timer))}ث`
        : `🐕 امسك الكلاب الهاربة (E) ووديها الملجأ • (${modeState.rescued}/${modeState.targetDogs}) • ⏱ ${Math.max(0, Math.ceil(modeState.timer))}ث`;

      if (modeState.carryingDog) {
        state.wanted = 5; // Brutal 5-star police ambush while holding a dog!
        if (!state.policeChase) togglePoliceChase();
        const dShelter = Math.hypot(state.playerPos.x - modeState.shelterPos.x, state.playerPos.z - modeState.shelterPos.z);
        if (dShelter < 10.5) {
          modeState.carryingDog = false;
          modeState.rescued++;
          state.cash += 2500;
          showToast(`✅ تم تسليم كلب للملجأ! (${modeState.rescued}/${modeState.targetDogs}) +$2,500`);
          if (modeState.rescued >= modeState.targetDogs) {
            const bonus = modeState.nightHard ? 22000 : 15000;
            state.cash += bonus; state.score += 8000;
            clearActiveCustomMode();
            showToast(`🏆 أسطورة! أنقذت كل الكلاب الـ 5 وربحت +$${bonus.toLocaleString()}!`);
            return;
          }
        }
      }

      for (let i = modeState.dogs.length - 1; i >= 0; i--) {
        const d = modeState.dogs[i];
        if (d.captured) continue;
        if (d.mesh.userData.marker) {
          d.mesh.userData.marker.rotation.y += dt * 4;
          d.mesh.userData.marker.position.y = 2.3 + Math.sin(nowMs * 0.008 + i) * 0.35;
        }
        const dist = d.mesh.position.distanceTo(state.playerPos);
        // Ultra-hard fleeing AI: bolts away erratically from 28m away!
        if (dist < 28) {
          const away = d.mesh.position.clone().sub(state.playerPos); away.y = 0;
          if (away.lengthSq() > 0.01) away.normalize();
          d.changeTick -= dt;
          if (d.changeTick <= 0) {
            d.changeTick = 0.45 + Math.random() * 0.55;
            const perp = new THREE.Vector3(-away.z, 0, away.x).multiplyScalar(Math.random() > 0.5 ? 0.55 : -0.55);
            d.dir.copy(away).add(perp).normalize();
          }
          d.mesh.position.addScaledVector(d.dir, d.speed * (dist < 11 ? 1.25 : 1.0) * dt);
        } else {
          d.changeTick -= dt;
          if (d.changeTick <= 0) {
            d.changeTick = 1.4 + Math.random() * 1.2;
            d.dir.set(Math.random()-0.5, 0, Math.random()-0.5).normalize();
          }
          d.mesh.position.addScaledVector(d.dir, 6.5 * dt);
        }
        resolveWallCollisions(d.mesh.position, 0.7, 1.2);
        d.mesh.rotation.y = Math.atan2(d.dir.x, d.dir.z);
        if (Math.hypot(d.mesh.position.x, d.mesh.position.z) > 260) {
          d.dir.set(-d.mesh.position.x, 0, -d.mesh.position.z).normalize();
        }

        // Capture dog if player is very close (< 4.5m) & NOT already carrying one!
        if (!modeState.carryingDog && dist < 4.5 && (keys.KeyE || keys.KeyF || dist < 2.6)) {
          d.captured = true;
          scene.remove(d.mesh);
          modeState.carryingDog = true;
          state.wanted = 5;
          if (!state.policeChase) togglePoliceChase();
          // Immediate fierce police ambush on dog grab!
          for (let k = 0; k < (modeState.nightHard ? 4 : 3); k++) {
            const a = (k / 3) * Math.PI * 2;
            spawnMissionEnemy('cop', state.playerPos.x + Math.cos(a)*28, 0.2, state.playerPos.z + Math.sin(a)*28);
          }
          if (typeof setWaypoint === 'function') setWaypoint(modeState.shelterPos.x, modeState.shelterPos.z, 0x22d3ee);
          showToast('🚨 مسكت الكلب!! الشرطة كلها هاجمتك 5 نجوم — اهرب للملجأ السماوي!');
        }
      }

      if (modeState.timer <= 0) {
        clearActiveCustomMode();
        showToast('⏰ انتهى الوقت! هربت الكلاب — جرّب المود مرة تانية!');
      }
    }
  }

  function openModesSelector() {
    const modal = $('modal');
    const grid = $('modal-grid');
    if (!modal || !grid) return;
    modal.style.display = 'flex';
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === 'modes'));
    grid.innerHTML = '';
    MULTIPLAYER_MODES.forEach(m => {
      const isActive = modeState.activeId === m.id;
      const c = document.createElement('div');
      c.className = `card ${isActive ? 'owned equipped' : 'owned'}`;
      c.style.borderColor = m.hard ? '#f97316' : (m.color || '#38bdf8');
      c.innerHTML = `<div class="card-swatch" style="font-size:32px;background:${m.color}22;border:1px solid ${m.color}88;">${m.ico}</div>
        <div class="card-title" style="color:${m.color}">${m.name}</div>
        <div class="card-stat">${m.cat} • جائزة $${m.reward.toLocaleString()}<br/>${m.desc}</div>
        <button class="card-btn ${isActive ? 'equip' : ''}">${isActive ? 'شغّال الآن ✓' : 'دخول جماعي 🚀'}</button>`;
      c.querySelector('button').addEventListener('click', () => {
        closeModal();
        startMultiplayerMode(m.id, false);
      });
      grid.appendChild(c);
    });
  }

  
  // =========================================================================
  // V7.0 — PRISON ESCAPE CO-OP + POLICE-BLUE REAL 3D INTERCEPTORS + TUNED PHYSICS
  // =========================================================================
  const PRISON_POS = { x: -480, z: 420, w: 96, d: 88 };
  const PRISON_EXIT_POS = { x: -480, z: 420 + 48 };
  const PRISON_SAFE_POS = { x: 180, z: 180 };
  let _prisonBuilt = false;
  let _prisonEscapeActive = false;
  let _prisonPhase = 'breakout'; // 'breakout' -> 'extract'
  let _prisonHackTimer = 0;

  function buildMiragePrison() {
    if (_prisonBuilt) return;
    _prisonBuilt = true;
    const { x, z, w, d } = PRISON_POS;
    const wallH = 14, t = 2.6;
    const cMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 });
    const barMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 });
    const redMat = new THREE.MeshBasicMaterial({ color: 0xff1e3c });
    const blueMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
    const exitMat = new THREE.MeshBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.55 });

    // Courtyard concrete floor
    const floor = new THREE.Mesh(new THREE.BoxGeometry(w, 0.25, d), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 }));
    floor.position.set(x, 0.12, z); scene.add(floor);

    // 4 perimeter fortified walls (South wall has a 14m wide steel escape gate!)
    const addPWall = (cx, cz, ww, dd) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(ww, wallH, dd), cMat);
      m.position.set(cx, wallH/2, cz); scene.add(m);
      wallColliders.push({ minX: cx - ww/2, maxX: cx + ww/2, minZ: cz - dd/2, maxZ: cz + dd/2, minY: 0, maxY: wallH + 2 });
    };
    addPWall(x, z - d/2, w, t); // North
    addPWall(x - w/2, z, t, d); // West
    addPWall(x + w/2, z, t, d); // East
    const sideW = (w - 14) / 2;
    addPWall(x - 7 - sideW/2, z + d/2, sideW, t); // South-left
    addPWall(x + 7 + sideW/2, z + d/2, sideW, t); // South-right

    // 4 Corner Guard Watchtowers with flashing Police Red/Blue lights
    [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([sx, sz], idx) => {
      const tx = x + sx * (w/2 - 2), tz = z + sz * (d/2 - 2);
      const tower = new THREE.Mesh(new THREE.BoxGeometry(10, 22, 10), darkMat);
      tower.position.set(tx, 11, tz); scene.add(tower);
      const beacon = new THREE.Mesh(new THREE.BoxGeometry(4, 1.4, 4), idx % 2 === 0 ? redMat : blueMat);
      beacon.position.set(tx, 23, tz); scene.add(beacon);
    });

    // Cell block bars inside the yard
    for (let i = -3; i <= 3; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7, 0.45), barMat);
      bar.position.set(x + i * 2.1, 3.5, z - 12); scene.add(bar);
    }

    // Glowing green escape gate marker
    const gateRing = new THREE.Mesh(new THREE.BoxGeometry(14, 0.35, 6), exitMat);
    gateRing.position.set(x, 0.25, z + d/2 + 2); scene.add(gateRing);

    // Tall prison beacon so you can spot it across the 100x city!
    const pBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(1.8, 1.8, 320, 8),
      new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.22 })
    );
    pBeam.position.set(x, 160, z); scene.add(pBeam);
  }

  // PAINT REAL 3D GLB CARS INTO GLOSSY POLICE INTERCEPTOR BLUE + ROOF SIREN LIGHTBAR!
  const POLICE_BLUE_HEX = 0x0d47a1;
  function applyPolicePaintToCar(car, enable) {
    if (!car || !car.mesh) return;
    if (enable) {
      car.mesh.traverse(obj => {
        if (!obj.isMesh || !obj.material) return;
        const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
        if (!mat || !mat.color) return;
        // Skip transparent glass / black tires
        const name = (obj.name || '').toLowerCase() + ' ' + (mat.name || '').toLowerCase();
        if (name.includes('glass') || name.includes('window') || name.includes('tire') || name.includes('tyre') || name.includes('wheel') || name.includes('rubber')) return;
        if (mat.transparent && mat.opacity < 0.7) return;
        if (obj.userData._origColor === undefined) {
          obj.userData._origColor = mat.color.getHex();
          // Clone material once so different cars keep independent state
          if (!obj.userData._clonedMat) {
            obj.material = mat.clone();
            obj.userData._clonedMat = true;
          }
        }
        const mUse = Array.isArray(obj.material) ? obj.material[0] : obj.material;
        // Paint body/exterior panels glossy Police Blue!
        if (mUse.color) {
          mUse.color.setHex(POLICE_BLUE_HEX);
          if (mUse.metalness !== undefined) mUse.metalness = 0.72;
          if (mUse.roughness !== undefined) mUse.roughness = 0.22;
        }
      });
      if (!car._policeBar) {
        const barGrp = new THREE.Group();
        const lR = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.28, 0.42), new THREE.MeshBasicMaterial({ color: 0xff1744 }));
        lR.position.set(-0.55, 0, 0); barGrp.add(lR);
        const lB = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.28, 0.42), new THREE.MeshBasicMaterial({ color: 0x2979ff }));
        lB.position.set(0.55, 0, 0); barGrp.add(lB);
        // Place cleanly on roof height
        const b = computeTrueCarBounds(car.mesh);
        barGrp.position.set(0, Math.max(2.1, (b.maxY - car.mesh.position.y) + 0.08), 0);
        car.mesh.add(barGrp);
        car._policeBar = barGrp;
        car.lightR = lR;
        car.lightB = lB;
      }
      car._policeBar.visible = true;
      car.isPolice = true;
    } else {
      car.mesh.traverse(obj => {
        if (!obj.isMesh || obj.userData._origColor === undefined) return;
        const mUse = Array.isArray(obj.material) ? obj.material[0] : obj.material;
        if (mUse && mUse.color) mUse.color.setHex(obj.userData._origColor);
      });
      if (car._policeBar) car._policeBar.visible = false;
      car.isPolice = false;
    }
  }

  function updateAllPoliceBlueCars(active) {
    // Paint ALL loaded real cars into Police Blue interceptors during Police Chase!
    cars.forEach(c => {
      if (c === state.currentCar) return;
      applyPolicePaintToCar(c, active);
    });
  }

  function startPrisonEscapeMode() {
    clearActiveCustomMode();
    buildMiragePrison();
    _prisonEscapeActive = true;
    _prisonPhase = 'breakout';
    _prisonHackTimer = 0;
    modeState.activeId = 'prison_escape';
    // Teleport player INSIDE the prison courtyard (exit car if driving)
    if (state.currentCar) exitCar();
    state.playerPos.set(PRISON_POS.x, 0.25, PRISON_POS.z);
    state.wanted = 5;
    if (!state.policeChase) togglePoliceChase();
    updateAllPoliceBlueCars(true);
    if (typeof setWaypoint === 'function') setWaypoint(PRISON_EXIT_POS.x, PRISON_EXIT_POS.z, 0x22c55e);
    showToast('⛓️ أنت وصاحبك داخل سجن ميراج! اهرب من البوابة الخضراء ثم للمكان الآمن وسط شرطة 5 نجوم!');
    mpLog && mpLog('🔓 بدأ مود الهروب من السجن الجماعي (5 نجوم + شرطة زرقاء)!', '', false, true);
  }

  function updatePrisonEscape(dt) {
    if (!_prisonEscapeActive || modeState.activeId !== 'prison_escape') return;
    const b = ensureModeBanner();
    b.style.display = 'block';
    b.style.borderColor = '#ef4444';
    if (_prisonPhase === 'breakout') {
      const dGate = Math.hypot(state.playerPos.x - PRISON_EXIT_POS.x, state.playerPos.z - PRISON_EXIT_POS.z);
      b.textContent = `⛓️ الهروب من السجن! اتجه للبوابة الخضراء (${Math.round(dGate)}م) — شرطة 5 نجوم!`;
      if (dGate < 10) {
        _prisonHackTimer += dt;
        b.textContent = `🔓 جاري فتح بوابة السجن... ${Math.min(100, Math.round(_prisonHackTimer * 33))}%`;
        if (_prisonHackTimer >= 3.0) {
          _prisonPhase = 'extract';
          if (typeof setWaypoint === 'function') setWaypoint(PRISON_SAFE_POS.x, PRISON_SAFE_POS.z, 0x22c55e);
          showToast('🚨 فتحت البوابة!! اركب عربية واهرب لنقطة الأمان!');
        }
      }
    } else {
      const dSafe = Math.hypot(state.playerPos.x - PRISON_SAFE_POS.x, state.playerPos.z - PRISON_SAFE_POS.z);
      b.textContent = `🚓 اهرب من الشرطة الزرقاء إلى نقطة الأمان (${Math.round(dSafe)}م)!`;
      if (dSafe < 20) {
        _prisonEscapeActive = false;
        state.wanted = 0;
        updateAllPoliceBlueCars(false);
        state.cash += 18000; state.score += 10000;
        clearActiveCustomMode();
        showToast('🏆 أسطورة!! هربت أنت وصاحبك من السجن وربحت +$18,000!');
      }
    }
  }


  // =========================================================================
  // V8.0 — PvP SHOOTOUT + GANG WIPEOUT + CAR-VS-CAR COLLISION + JAILBREAK PRO
  // =========================================================================
  const pvpState = { active: false, kills: 0, deaths: 0 };
  const gangState = { active: false, wave: 0, maxWaves: 3, remaining: 0 };
  const jailbreakState = { keycardPicked: false, routeChosen: null };
  let _keycardMesh = null, _tunnelMesh = null;

  // SOLID CAR-VS-CAR & HARD WORLD BOUNDARY COLLISION (ZERO GHOSTING!)
  function resolveAllCarCollisions() {
    const n = cars.length;
    for (let i = 0; i < n; i++) {
      const a = cars[i];
      if (!a || !a.mesh) continue;
      const ra = Math.max(2.9, a.hitRadius || 3.4);
      // Hard outer world boundary clamp
      const bound = WORLD_HALF - 40;
      if (a.mesh.position.x > bound) { a.mesh.position.x = bound; a.speed *= -0.3; }
      else if (a.mesh.position.x < -bound) { a.mesh.position.x = -bound; a.speed *= -0.3; }
      if (a.mesh.position.z > bound) { a.mesh.position.z = bound; a.speed *= -0.3; }
      else if (a.mesh.position.z < -bound) { a.mesh.position.z = -bound; a.speed *= -0.3; }

      for (let j = i + 1; j < n; j++) {
        const b = cars[j];
        if (!b || !b.mesh) continue;
        const rb = Math.max(2.9, b.hitRadius || 3.4);
        const dx = b.mesh.position.x - a.mesh.position.x;
        const dz = b.mesh.position.z - a.mesh.position.z;
        const minDist = (ra + rb) * 0.92;
        const dSq = dx*dx + dz*dz;
        if (dSq < minDist * minDist && dSq > 0.0001) {
          const d = Math.sqrt(dSq);
          const overlap = (minDist - d) * 0.52;
          const nx = dx / d, nz = dz / d;
          a.mesh.position.x -= nx * overlap;
          a.mesh.position.z -= nz * overlap;
          b.mesh.position.x += nx * overlap;
          b.mesh.position.z += nz * overlap;
          // Bounce speed on impact
          if (Math.abs(a.speed) > 4 || Math.abs(b.speed) > 4) {
            a.speed *= -0.35;
            b.speed *= -0.35;
            state.shake = Math.min(0.45, (state.shake || 0) + 0.12);
          }
          // Re-verify neither car got pushed into a building wall!
          resolveWallCollisions(a.mesh.position, ra, 2.4);
          resolveWallCollisions(b.mesh.position, rb, 2.4);
        }
      }
    }
  }

  // PvP HIT DETECTION: hit your friends in the room when firing guns!
  function checkPvPShotHit(origin, dir, dmg) {
    if (!pvpState.active && (!mpState || mpState.conns.size === 0)) return;
    if (!mpState || !mpState.remotePlayers) return;
    const hitVec = new THREE.Vector3();
    mpState.remotePlayers.forEach((rp, peerId) => {
      if (!rp || !rp.mesh) return;
      const targetCenter = rp.mesh.position.clone(); targetCenter.y += 1.5;
      hitVec.copy(targetCenter).sub(origin);
      const proj = hitVec.dot(dir);
      if (proj < 0 || proj > 160) return;
      const perpSq = hitVec.lengthSq() - proj * proj;
      if (perpSq < 2.2 * 2.2) {
        pvpState.kills++;
        burstParticles(targetCenter, 0xff1e3c, 8, 12);
        hitFlash(true);
        showToast(`🎯 أصبت ${rp.name || 'صاحبك'}! (-${dmg} دم)`);
        mpBroadcast({ type: 'pvp_hit', targetId: peerId, dmg: Math.min(45, Math.max(12, Math.round(dmg * 0.45))), from: mpState.myName });
        if (window.FirebaseMP && window.FirebaseMP.ready) {
          window.FirebaseMP.pushModeEvent('pvp_hit', { targetName: rp.name, dmg: 25, from: mpState.myName }, mpState.myName);
        }
      }
    });
  }

  function startPvPMode(modeId) {
    clearActiveCustomMode();
    pvpState.active = true;
    modeState.activeId = modeId;
    state.hp = state.maxHp; state.armor = state.maxArmor; state.wanted = 0;
    GUN_DEFS.forEach(g => g.ammo = g.maxAmmo);
    if (modeId === 'sniper_pvp_arena') { state.weather = 'fog'; applyEnvironment(); }
    else { state.weather = 'clear'; applyEnvironment(); }
    showToast('🔫 روم مواجهة PvP مفعّل! اضرب نار على أصحابك في الغرفة! (عدّاد القتلات شغّال)');
    mpLog && mpLog('🔫 بدأ روم ضرب نار PvP ضد الأصحاب!', '', false, true);
  }

  function spawnGangWave(wave) {
    gangState.wave = wave;
    const count = 4 + wave * 2;
    gangState.remaining = count;
    const cx = state.playerPos.x + 10, cz = state.playerPos.z - 10;
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = 32 + Math.random() * 24;
      spawnMissionEnemy(i === 0 && wave === gangState.maxWaves ? 'boss' : 'bandit', cx + Math.cos(a)*r, 0.2, cz + Math.sin(a)*r);
    }
    showToast(`🔥 موجة العصابة ${wave}/${gangState.maxWaves} (${count} مسلحين)! صفّوهم كلهم!`);
  }

  function startGangWipeoutMode(isCartel = false) {
    clearActiveCustomMode();
    gangState.active = true;
    gangState.maxWaves = isCartel ? 2 : 3;
    modeState.activeId = isCartel ? 'cartel_raid' : 'gang_wipeout';
    GUN_DEFS.forEach(g => g.ammo = g.maxAmmo);
    state.hp = state.maxHp; state.armor = state.maxArmor;
    if (isCartel) { state.timeOfDay = 23.0; state.weather = 'rain'; applyEnvironment(); }
    spawnGangWave(1);
    mpLog && mpLog('🔥 بدأ مود تصفية العصابة الجماعي!', '', false, true);
  }

  // Enhanced Prison Escape Props (Keycard Desk + Secret Stealth Tunnel!)
  function ensureJailbreakProps() {
    buildMiragePrison();
    if (!_keycardMesh) {
      _keycardMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, 0.25, 1.0),
        new THREE.MeshBasicMaterial({ color: 0xfacc15 })
      );
      _keycardMesh.position.set(PRISON_POS.x - 16, 1.6, PRISON_POS.z - 18);
      scene.add(_keycardMesh);
    }
    _keycardMesh.visible = true;
    if (!_tunnelMesh) {
      _tunnelMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(3.2, 3.2, 0.5, 16),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.7 })
      );
      _tunnelMesh.position.set(PRISON_POS.x + 32, 0.25, PRISON_POS.z - 22);
      scene.add(_tunnelMesh);
    }
    _tunnelMesh.visible = true;
  }

  function updateV8Modes(dt, nowMs) {
    // PvP Scoreboard HUD
    if (pvpState.active) {
      const b = ensureModeBanner();
      b.style.display = 'block';
      b.style.borderColor = '#ef4444';
      b.textContent = `🔫 روم PvP ضد الأصحاب • دمك: ${Math.round(state.hp)} | قتلت: ${pvpState.kills} | مت: ${pvpState.deaths}`;
    }

    // Gang Wipeout Wave Progression
    if (gangState.active) {
      const b = ensureModeBanner();
      b.style.display = 'block';
      b.style.borderColor = '#f97316';
      b.textContent = `🔥 تصفية العصابة • موجة ${gangState.wave}/${gangState.maxWaves} • باقي أعداء: ${enemies.length}`;
      if (enemies.length === 0) {
        if (gangState.wave < gangState.maxWaves) {
          spawnGangWave(gangState.wave + 1);
        } else {
          gangState.active = false;
          state.cash += 20000; state.score += 12000;
          clearActiveCustomMode();
          showToast('🏆 صفّيتوا العصابة كلها!! مبروك +$20,000!');
        }
      }
    }

    // Enhanced Multi-Stage Jailbreak / Prison Escape!
    if (_prisonEscapeActive && modeState.activeId === 'prison_escape') {
      ensureJailbreakProps();
      if (_keycardMesh) _keycardMesh.rotation.y += dt * 3;
      const b = ensureModeBanner();
      if (!jailbreakState.keycardPicked) {
        const dKey = Math.hypot(state.playerPos.x - _keycardMesh.position.x, state.playerPos.z - _keycardMesh.position.z);
        b.textContent = `🔑 المرحلة 1: خد بطاقة الحارس الصفراء (${Math.round(dKey)}م) عشان تفتح الأبواب!`;
        if (dKey < 4.5) {
          jailbreakState.keycardPicked = true;
          _keycardMesh.visible = false;
          showToast('🔑 معاك البطاقة! اختر طريقك: البوابة الخضراء أو النفق السري السماوي!');
        }
      } else if (_prisonPhase === 'breakout') {
        const dTun = Math.hypot(state.playerPos.x - _tunnelMesh.position.x, state.playerPos.z - _tunnelMesh.position.z);
        if (dTun < 5.0) {
          // Stealth Tunnel Instant Escape outside prison!
          _prisonPhase = 'extract';
          state.playerPos.set(PRISON_POS.x + 62, 0.25, PRISON_POS.z - 22);
          if (typeof setWaypoint === 'function') setWaypoint(PRISON_SAFE_POS.x, PRISON_SAFE_POS.z, 0x22c55e);
          showToast('🕳️ خرجت من النفق السري! اهرب الآن لنقطة الأمان وسط الشرطة الزرقاء!');
        }
      }
    }
  }


  // =========================================================================
  // V9.0 — POLICE CAPTURE NETS + TRANQUILIZER DARTS + ARREST & JAIL SYSTEM
  // =========================================================================
  const arrestState = {
    civKills: 0,
    manhuntActive: false,
    netTimer: 0,         // > 0 means entangled in a Police Capture Net!
    tranqLevel: 0,       // 0..100 drowsiness from tranquilizer darts!
    arrestMeter: 0,      // 0..100 -> BUSTED & thrown in prison!
    gadgetCd: 4.5,
    activeNets: [],      // flying 3D capture nets
    activeDarts: []      // flying 3D tranquilizer darts
  };

  function ensureArrestOverlay() {
    let el = document.getElementById('arrest-hud-bar');
    if (!el) {
      el = document.createElement('div');
      el.id = 'arrest-hud-bar';
      el.style.cssText = 'position:fixed;bottom:145px;left:50%;transform:translateX(-50%);z-index:47;display:none;min-width:260px;padding:8px 14px;border-radius:12px;background:rgba(15,23,42,0.92);border:2px solid #ef4444;color:#fff;font-size:12px;font-weight:800;text-align:center;box-shadow:0 10px 28px rgba(0,0,0,0.55);backdrop-filter:blur(8px);';
      el.innerHTML = `<div id="arrest-msg">🚨 الشرطة تطاردك!</div>
        <div style="height:6px;background:rgba(255,255,255,0.16);border-radius:99px;margin-top:5px;overflow:hidden;">
          <div id="arrest-fill" style="height:100%;width:0%;background:linear-gradient(90deg,#f59e0b,#ef4444);transition:width 0.1s;"></div>
        </div>`;
      document.body.appendChild(el);
    }
    return el;
  }

  function triggerManhuntFromKills() {
    if (arrestState.manhuntActive) return;
    arrestState.manhuntActive = true;
    state.wanted = 5;
    if (!state.policeChase) togglePoliceChase();
    if (typeof updateAllPoliceBlueCars === 'function') updateAllPoliceBlueCars(true);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      spawnMissionEnemy('cop', state.playerPos.x + Math.cos(a)*34, 0.2, state.playerPos.z + Math.sin(a)*34);
    }
    showToast('🚨 قتلت أكتر من 2! الشرطة كلها بتطاردك بعربيات زرقاء وشباك ومخدر للقبض عليك!');
    mpLog && mpLog('🚨 بدأت مطاردة الشرطة القصوى للقبض عليكم (شباك + مخدر)!', '', false, true);
    if (typeof broadcastCoopMode === 'function') broadcastCoopMode('police_arrest_hunt', {});
  }

  function registerCivilianKillForPolice() {
    arrestState.civKills++;
    if (arrestState.civKills > 2 && !arrestState.manhuntActive) {
      triggerManhuntFromKills();
    } else if (arrestState.civKills <= 2) {
      showToast(`⚠️ تنبيه شرطة (${arrestState.civKills}/2) — لو قتلت أكتر من 2 الشرطة هتقبض عليك!`);
    }
  }

  function spawnPoliceNet(origin) {
    const dir = state.playerPos.clone().add(new THREE.Vector3(0, 1.2, 0)).sub(origin).normalize();
    const netMesh = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 1.35, 8),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide, wireframe: true })
    );
    netMesh.position.copy(origin);
    scene.add(netMesh);
    arrestState.activeNets.push({ mesh: netMesh, pos: origin.clone(), dir, speed: 34, life: 2.2 });
    showToast('🕸️ احذر!! الشرطة رمت عليك شبكة إمساك!');
  }

  function spawnTranquilizerDart(origin) {
    const dir = state.playerPos.clone().add(new THREE.Vector3(0, 1.3, 0)).sub(origin).normalize();
    const dartMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.9, 6),
      new THREE.MeshBasicMaterial({ color: 0xd946ef })
    );
    dartMesh.position.copy(origin);
    dartMesh.rotation.x = Math.PI / 2;
    scene.add(dartMesh);
    arrestState.activeDarts.push({ mesh: dartMesh, pos: origin.clone(), dir, speed: 46, life: 1.8 });
  }

  function executePoliceArrestToPrison(fromRemote = false) {
    arrestState.manhuntActive = false;
    arrestState.civKills = 0;
    arrestState.netTimer = 0;
    arrestState.tranqLevel = 0;
    arrestState.arrestMeter = 0;
    document.body.style.filter = '';
    const bar = document.getElementById('arrest-hud-bar');
    if (bar) bar.style.display = 'none';
    if (!fromRemote && typeof broadcastCoopMode === 'function') {
      broadcastCoopMode('busted_prison', {});
    }
    showToast('⛓️ BUSTED! تم القبض عليك وإيداعك أنت وصاحبك في سجن ميراج! اهرب الآن!');
    mpLog && mpLog('⛓️ تم القبض عليكم وإرسالكـم لسجن ميراج — ابدأوا الهروب!', '', false, true);
    if (typeof startPrisonEscapeMode === 'function') {
      jailbreakState.keycardPicked = false;
      startPrisonEscapeMode();
      if (typeof ensureJailbreakProps === 'function') ensureJailbreakProps();
    }
  }

  function updatePoliceGadgetsAndArrest(dt) {
    // Allow rapid Space tapping to break free of a capture net faster!
    if (arrestState.netTimer > 0) {
      arrestState.netTimer = Math.max(0, arrestState.netTimer - dt * (keys.Space ? 3.2 : 1.0));
      state.stamina = Math.max(0, state.stamina - dt * 10);
      if (state.currentCar) state.currentCar.speed *= Math.pow(0.25, dt);
    }
    // Slowly recover tranquilizer drowsiness
    if (arrestState.tranqLevel > 0) {
      arrestState.tranqLevel = Math.max(0, arrestState.tranqLevel - dt * 6.5);
      const blurPx = (arrestState.tranqLevel / 100) * 3.5;
      document.body.style.filter = blurPx > 0.25 ? `blur(${blurPx.toFixed(1)}px) saturate(0.75)` : '';
    } else if (document.body.style.filter) {
      document.body.style.filter = '';
    }

    // Fire police capture nets & tranquilizer darts while Wanted >= 3 or Manhunt active!
    if ((arrestState.manhuntActive || state.wanted >= 4) && modeState.activeId !== 'prison_escape') {
      arrestState.gadgetCd -= dt;
      if (arrestState.gadgetCd <= 0 && enemies.length > 0) {
        arrestState.gadgetCd = Math.max(2.6, 5.2 - Math.random() * 1.4);
        const shooter = enemies[Math.floor(Math.random() * enemies.length)];
        if (shooter && shooter.mesh) {
          const orig = shooter.mesh.position.clone().add(new THREE.Vector3(0, 1.8, 0));
          if (Math.random() < 0.55) spawnPoliceNet(orig);
          else spawnTranquilizerDart(orig);
        }
      }
    }

    // Update flying capture nets
    for (let i = arrestState.activeNets.length - 1; i >= 0; i--) {
      const n = arrestState.activeNets[i];
      n.life -= dt;
      n.pos.addScaledVector(n.dir, n.speed * dt);
      n.mesh.position.copy(n.pos);
      n.mesh.rotation.z += dt * 8;
      if (n.pos.distanceTo(state.playerPos) < (state.currentCar ? 4.2 : 2.3)) {
        arrestState.netTimer = 3.5;
        arrestState.arrestMeter = Math.min(100, arrestState.arrestMeter + 24);
        scene.remove(n.mesh); arrestState.activeNets.splice(i, 1);
        showToast('🕸️ تم إمساكك بشبكة الشرطة! اضغط Space بسرعة للفك!');
        continue;
      }
      if (n.life <= 0) { scene.remove(n.mesh); arrestState.activeNets.splice(i, 1); }
    }

    // Update flying tranquilizer darts
    for (let i = arrestState.activeDarts.length - 1; i >= 0; i--) {
      const d = arrestState.activeDarts[i];
      d.life -= dt;
      d.pos.addScaledVector(d.dir, d.speed * dt);
      d.mesh.position.copy(d.pos);
      if (d.pos.distanceTo(state.playerPos) < (state.currentCar ? 3.8 : 1.9)) {
        arrestState.tranqLevel = Math.min(100, arrestState.tranqLevel + 32);
        arrestState.arrestMeter = Math.min(100, arrestState.arrestMeter + 18);
        scene.remove(d.mesh); arrestState.activeDarts.splice(i, 1);
        showToast('💉 أصابتك طلقة مخدر! الرؤية تشوّشت — اهرب قبل ما يقبضوا عليك!');
        continue;
      }
      if (d.life <= 0) { scene.remove(d.mesh); arrestState.activeDarts.splice(i, 1); }
    }

    // Increment Arrest Meter if cops get close or player is netted/tranqed
    let copNear = false;
    for (const e of enemies) {
      if (e && e.mesh && e.mesh.position.distanceTo(state.playerPos) < 11) { copNear = true; break; }
    }
    const bar = ensureArrestOverlay();
    if (arrestState.manhuntActive || arrestState.arrestMeter > 1 || arrestState.netTimer > 0 || arrestState.tranqLevel > 5) {
      if (copNear && (arrestState.netTimer > 0 || arrestState.tranqLevel > 35)) {
        arrestState.arrestMeter += dt * 26;
      } else if (copNear) {
        arrestState.arrestMeter += dt * 11;
      } else if (arrestState.netTimer <= 0 && arrestState.tranqLevel < 30) {
        arrestState.arrestMeter = Math.max(0, arrestState.arrestMeter - dt * 5);
      }
      bar.style.display = 'block';
      const msgEl = document.getElementById('arrest-msg');
      const fillEl = document.getElementById('arrest-fill');
      if (fillEl) fillEl.style.width = `${Math.min(100, arrestState.arrestMeter)}%`;
      if (msgEl) {
        msgEl.textContent = arrestState.netTimer > 0
          ? `🕸️ محبوس في الشبكة (${arrestState.netTimer.toFixed(1)}ث)! اضغط Space • قبض: ${Math.round(arrestState.arrestMeter)}%`
          : arrestState.tranqLevel > 25
            ? `💉 تأثير المخدر: ${Math.round(arrestState.tranqLevel)}% • خطر القبض: ${Math.round(arrestState.arrestMeter)}%`
            : `🚨 مطاردة قبض الشرطة • خطر القبض: ${Math.round(arrestState.arrestMeter)}%`;
      }
      if (arrestState.arrestMeter >= 100) {
        executePoliceArrestToPrison(false);
      }
    } else {
      bar.style.display = 'none';
    }
  }


  // =========================================================================
  // V10.0 — LIVING TRAFFIC + PRONE + DYNAMIC AIM + 9 3D WEAPONS + LONE WOLF PRO
  // =========================================================================
  state.proning = false;

  // 1. LIVING NPC TRAFFIC: Cars drive smoothly along lanes instead of sitting dumped!
  function assignTrafficLanes() {
    cars.forEach((c, idx) => {
      if (c === state.currentCar || c._trafficAssigned) return;
      c._trafficAssigned = true;
      c.isTraffic = true;
      c.trafficSpeed = 14 + (idx % 4) * 3.5;
      // Place cleanly on road lanes
      c.trafficDir = idx % 2 === 0 ? -1 : 1;
      c.trafficAxis = 'z';
      c.rotY = c.trafficDir < 0 ? Math.PI : 0;
      if (c.mesh) c.mesh.rotation.y = c.rotY;
    });
  }

  function updateLivingTraffic(dt) {
    assignTrafficLanes();
    for (let i = 0; i < cars.length; i++) {
      const c = cars[i];
      if (!c || !c.mesh || c === state.currentCar || !c.isTraffic || c.isPolice) continue;
      // Pause politely if player stands very close to hijack with E!
      if (c.mesh.position.distanceTo(state.playerPos) < 9.5) continue;
      const move = c.trafficSpeed * dt;
      if (c.trafficAxis === 'z') {
        c.mesh.position.z += c.trafficDir * move;
        if (c.mesh.position.z > 220) c.mesh.position.z = -220;
        if (c.mesh.position.z < -220) c.mesh.position.z = 220;
        c.rotY = c.trafficDir < 0 ? Math.PI : 0;
        c.mesh.rotation.y = c.rotY;
      }
      c.mesh.position.y = getFloorHeight(c.mesh.position.x, c.mesh.position.z, c.mesh.position.y);
      if (c.wheels && c.wheels.length) c.wheels.forEach(w => w.rotation.x += move * 0.45);
    }
  }

  // 2. PRONE TOGGLE (انبطاح — Key Z or touch button!)
  function toggleProne() {
    state.proning = !state.proning;
    if (state.proning) state.crouching = false;
    showToast(state.proning ? '🛌 وضع الانبطاح (دوس Z للقيام)' : '🧍 تم القيام');
  }

  // 3. DYNAMIC CROSSHAIR (الأيم المتحرك)
  function updateDynamicCrosshair(moving, firing) {
    const ch = document.getElementById('dyn-crosshair');
    if (!ch) return;
    ch.style.display = (state.mode === 'playing' && !state.currentCar) ? 'flex' : 'none';
    ch.classList.toggle('spread', !!(moving || firing || (!state.scoping && !state.proning)));
  }

  // 4. REAL 3D WEAPON .GLB LOADER (9 Uploaded Free Fire / Tactical Weapons!)
  const loadedWeaponCache = new Map();
  let _active3DWeaponId = null;

  function equipReal3DWeapon(weaponId) {
    const list = window.WEAPONS_3D_MANIFEST || [];
    const w = list.find(x => x.id === weaponId);
    if (!w || !gltfLoader) return;
    const attach = (template) => {
      try {
        if (fpGroup) {
          fpGroup.remove(fpGun);
          const fpClone = template.clone();
          fpClone.scale.setScalar(w.scale * 0.65);
          fpClone.position.set(-0.08, 0.06, -0.18);
          fpClone.rotation.set(0, Math.PI, 0);
          fpGroup.add(fpClone);
          fpGun = fpClone;
          fpGun.visible = true;
          fpSword.visible = false;
        }
        if (playerMesh && playerMesh.userData && playerMesh.userData.weaponMount) {
          playerMesh.userData.weaponMount.remove(playerMesh.userData.gunObj);
          const tpClone = template.clone();
          tpClone.scale.setScalar(w.scale * 0.72);
          playerMesh.userData.weaponMount.add(tpClone);
          playerMesh.userData.gunObj = tpClone;
          tpClone.visible = true;
          playerMesh.userData.swordObj.visible = false;
        }
        _active3DWeaponId = weaponId;
        state.activeSlot = Math.max(1, state.activeSlot);
        showToast(`${w.ico} تم تجهيز السلاح 3D الحقيقي: ${w.name}!`);
      } catch (e) { console.warn('Attach weapon err:', e); }
    };

    if (loadedWeaponCache.has(weaponId)) { attach(loadedWeaponCache.get(weaponId)); return; }
    if (w.file) {
      showToast(`⏳ جاري تحميل سلاح ${w.name}...`);
      fetch(w.file)
        .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.arrayBuffer(); })
        .then(buf => gltfLoader.parse(buf, '', gltf => {
          const root = gltf.scene;
          const b = computeTrueCarBounds(root);
          const span = Math.max(0.01, b.maxX - b.minX, b.maxY - b.minY, b.maxZ - b.minZ);
          root.scale.setScalar(1.1 / span);
          root.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
          loadedWeaponCache.set(weaponId, root);
          attach(root);
        }))
        .catch(() => showToast('⚠️ تعذّر تحميل ملف السلاح (ارفعها على GitHub Pages)'));
    }
  }

  function openReal3DWeaponsModal() {
    const list = window.WEAPONS_3D_MANIFEST || [];
    const modal = $('modal'), grid = $('modal-grid');
    if (!modal || !grid) return;
    modal.style.display = 'flex';
    grid.innerHTML = '';
    list.forEach(w => {
      const c = document.createElement('div');
      c.className = 'card owned';
      c.style.borderColor = _active3DWeaponId === w.id ? '#4ade80' : '#38bdf8';
      c.innerHTML = `<div class="card-swatch" style="font-size:32px;">${w.ico}</div>
        <div class="card-title">${w.name}</div>
        <div class="card-stat">${w.cat} • ضرر ${w.dmg}</div>
        <button class="card-btn ${_active3DWeaponId === w.id ? 'equip' : ''}">${_active3DWeaponId === w.id ? 'مُجهَّز ✓' : 'تجهيز السلاح 3D'}</button>`;
      c.querySelector('button').addEventListener('click', () => { equipReal3DWeapon(w.id); closeModal(); });
      grid.appendChild(c);
    });
  }

  // =========================================================================
  // 5. FULL LONE WOLF MODE (Iron Cage 1v1 / 2v2 — First to 5 Rounds!)
  // States: WAITING | MATCHMAKING | PREPARATION | COUNTDOWN | IN_GAME | ROUND_FINISHED | NEXT_ROUND | MATCH_FINISHED
  // =========================================================================
  const LW_ARENA = { x: -2400, z: 2400, w: 68, d: 52 };
  const LW_STATS_KEY = 'mirage_lone_wolf_stats_v1';
  const lw = {
    state: 'WAITING',
    format: '1v1',
    scoreP1: 0,
    scoreP2: 0,
    round: 1,
    targetWins: 5,
    timer: 90,
    countdown: 3,
    pickerTurn: 1, // alternates every 2 rounds!
    selectedPreset: 'awm_ff',
    arenaBuilt: false,
    botMesh: null,
    botHp: 100,
    botMaxHp: 100,
    botFireCd: 1.4,
    opponentName: 'Iron Bot',
    usingBot: true,
    stats: { matches: 0, wins: 0, losses: 0, roundsWon: 0, roundsLost: 0, history: [] }
  };

  try {
    const saved = localStorage.getItem(LW_STATS_KEY);
    if (saved) lw.stats = { ...lw.stats, ...JSON.parse(saved) };
  } catch (e) {}

  function saveLWStats() {
    try { localStorage.setItem(LW_STATS_KEY, JSON.stringify(lw.stats)); } catch (e) {}
  }

  function buildIronCageArena() {
    if (lw.arenaBuilt) return;
    lw.arenaBuilt = true;
    const { x, z, w, d } = LW_ARENA;
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(w, 0.4, d),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78 })
    );
    floor.position.set(x, 0.2, z); scene.add(floor);

    const cageMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75, roughness: 0.3 });
    const neonR = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    const neonC = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const addCWall = (cx, cz, ww, dd, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(ww, 10, dd), mat);
      m.position.set(cx, 5, cz); scene.add(m);
      wallColliders.push({ minX: cx - ww/2, maxX: cx + ww/2, minZ: cz - dd/2, maxZ: cz + dd/2, minY: 0, maxY: 16 });
    };
    addCWall(x, z - d/2, w, 2, cageMat);
    addCWall(x, z + d/2, w, 2, cageMat);
    addCWall(x - w/2, z, 2, d, cageMat);
    addCWall(x + w/2, z, 2, d, cageMat);
    // Glowing top cage trim
    const trim = new THREE.Mesh(new THREE.BoxGeometry(w + 1, 0.6, 0.8), neonC); trim.position.set(x, 10.2, z - d/2); scene.add(trim);
    const trim2 = new THREE.Mesh(new THREE.BoxGeometry(w + 1, 0.6, 0.8), neonR); trim2.position.set(x, 10.2, z + d/2); scene.add(trim2);

    // Tactical Iron Cage Shipping Containers / Cover Boxes
    [[-14, -8], [14, 8], [0, 0]].forEach(([ox, oz]) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(6, 3.6, 4), new THREE.MeshStandardMaterial({ color: ox === 0 ? 0x0f766e : 0x334155, roughness: 0.5 }));
      box.position.set(x + ox, 1.8, z + oz); scene.add(box);
      wallColliders.push({ minX: x+ox-3, maxX: x+ox+3, minZ: z+oz-2, maxZ: z+oz+2, minY: 0, maxY: 4 });
    });

    // Spawn opponent Duel Bot inside arena
    lw.botMesh = createHeroMesh({ shirt: 0x7f1d1d, skin: 0xe5b89a, hair: 0x111827, pants: 0x18181b, eyes: 0xfacc15, swordIdx: 0 }, 1.06, false);
    lw.botMesh.position.set(x, 0.4, z - 18);
    lw.botMesh.visible = false;
    scene.add(lw.botMesh);
  }

  function showLWBanner(txt, cls = 'win', ms = 1600) {
    const b = document.getElementById('lw-banner');
    if (!b) return;
    b.className = 'lw-banner ' + cls;
    b.textContent = txt;
    b.style.display = 'block';
    setTimeout(() => { b.style.display = 'none'; }, ms);
  }

  function renderLWOverlay() {
    const ov = document.getElementById('lw-overlay');
    const body = document.getElementById('lw-card-body');
    if (!ov || !body) return;
    const winRate = lw.stats.matches ? Math.round((lw.stats.wins / lw.stats.matches) * 100) : 0;

    if (lw.state === 'WAITING') {
      ov.style.display = 'flex';
      body.innerHTML = `<div class="lw-title">🐺 LONE WOLF • الذئب الوحيد</div>
        <div style="font-size:12px;color:#cbd5e1;">ساحة Iron Cage المغلقة • أول من يصل إلى <b>5 جولات</b> يفوز!</div>
        <div class="lw-stats-row">
          <div>مباريات: <b>${lw.stats.matches}</b></div>
          <div>فوز: <b style="color:#4ade80">${lw.stats.wins}</b></div>
          <div>خسارة: <b style="color:#f87171">${lw.stats.losses}</b></div>
          <div>نسبة الفوز: <b style="color:#facc15">${winRate}%</b></div>
        </div>
        <div class="lw-grid">
          <button class="lw-opt ${lw.format==='1v1'?'sel':''}" id="lw-fmt-1">⚔️ 1v1 فردي</button>
          <button class="lw-opt ${lw.format==='2v2'?'sel':''}" id="lw-fmt-2">👥 2v2 ثنائي</button>
        </div>
        <div>
          <button class="lw-btn" id="lw-start-mm">🔍 بحث عن خصم (Matchmaking)</button>
          <button class="lw-btn sec" id="lw-start-priv">🤝 مواجهة صديق في الغرفة</button>
          <button class="lw-btn sec" id="lw-close-ov">رجوع للمدينة</button>
        </div>`;
      $('lw-fmt-1').onclick = () => { lw.format = '1v1'; renderLWOverlay(); };
      $('lw-fmt-2').onclick = () => { lw.format = '2v2'; renderLWOverlay(); };
      $('lw-start-mm').onclick = () => startLWMatchmaking(true);
      $('lw-start-priv').onclick = () => startLWMatchmaking(false);
      $('lw-close-ov').onclick = () => { ov.style.display = 'none'; };
    } else if (lw.state === 'MATCHMAKING') {
      ov.style.display = 'flex';
      body.innerHTML = `<div class="lw-title">🔍 جاري البحث عن خصم (${lw.format})...</div>
        <div style="font-size:13px;color:#94a3b8;margin:16px 0;">انتظر لحظة — جاري تجهيز ساحة Iron Cage...</div>`;
    } else if (lw.state === 'PREPARATION') {
      ov.style.display = 'flex';
      const presets = (window.WEAPONS_3D_MANIFEST || []).slice(0, 6);
      body.innerHTML = `<div class="lw-title">🎯 مرحلة اختيار السلاح — جولة ${lw.round}</div>
        <div style="font-size:12px;color:#fde047;">دور الاختيار: ${lw.pickerTurn === 1 ? 'أنت!' : lw.opponentName} (يتبادل كل جولتين)</div>
        <div class="lw-grid">${presets.map(p => `<button class="lw-opt ${lw.selectedPreset===p.id?'sel':''}" data-wp="${p.id}">${p.ico} ${p.name}</button>`).join('')}</div>
        <button class="lw-btn" id="lw-confirm-prep">تأكيد وبدء الجولة ▶</button>`;
      body.querySelectorAll('[data-wp]').forEach(btn => {
        btn.onclick = () => { lw.selectedPreset = btn.dataset.wp; renderLWOverlay(); };
      });
      $('lw-confirm-prep').onclick = () => beginLWRound();
    } else if (lw.state === 'MATCH_FINISHED') {
      const won = lw.scoreP1 >= lw.targetWins;
      ov.style.display = 'flex';
      body.innerHTML = `<div class="lw-title">${won ? '👑 VICTORY • فزت بالمباراة!' : '💀 DEFEAT • خسرت المباراة'}</div>
        <div style="font-size:32px;font-weight:900;margin:8px 0;color:${won?'#4ade80':'#f87171'};">${lw.scoreP1} - ${lw.scoreP2}</div>
        <div class="lw-stats-row">
          <div>الجولات الفائزة: <b>${lw.scoreP1}</b></div>
          <div>نسبة الفوز الكلية: <b>${winRate}%</b></div>
        </div>
        <div>
          <button class="lw-btn" id="lw-rematch">🔄 إعادة المباراة (Rematch)</button>
          <button class="lw-btn sec" id="lw-back-city">العودة للمدينة</button>
        </div>`;
      $('lw-rematch').onclick = () => resetLWMatch();
      $('lw-back-city').onclick = () => exitLWMode();
    } else {
      ov.style.display = 'none';
    }
  }

  function startLWMatchmaking(isPublic) {
    buildIronCageArena();
    lw.state = 'MATCHMAKING';
    lw.scoreP1 = 0; lw.scoreP2 = 0; lw.round = 1; lw.pickerTurn = 1;
    renderLWOverlay();
    const hasPeer = (typeof mpState !== 'undefined' && mpState.conns.size > 0);
    lw.usingBot = isPublic || !hasPeer;
    lw.opponentName = lw.usingBot ? 'LoneWolf Bot' : 'صاحبك';
    if (!isPublic && typeof broadcastCoopMode === 'function') {
      broadcastCoopMode('lone_wolf_invite', { format: lw.format });
    }
    setTimeout(() => {
      lw.state = 'PREPARATION';
      renderLWOverlay();
    }, 1200);
  }

  function beginLWRound() {
    if (state.currentCar) exitCar();
    equipReal3DWeapon(lw.selectedPreset);
    lw.state = 'COUNTDOWN';
    lw.countdown = 3;
    lw.timer = 90;
    lw.botHp = lw.botMaxHp;
    state.hp = state.maxHp; state.armor = 50; state.wanted = 0;
    state.playerPos.set(LW_ARENA.x, 0.4, LW_ARENA.z + 18);
    state.playerYaw = Math.PI; state.camYaw = Math.PI;
    if (lw.botMesh) {
      lw.botMesh.visible = lw.usingBot;
      lw.botMesh.position.set(LW_ARENA.x, 0.4, LW_ARENA.z - 18);
    }
    document.getElementById('lw-overlay').style.display = 'none';
    document.getElementById('lw-hud').style.display = 'flex';
    showLWBanner(`جولة ${lw.round} — استعد!`, 'win', 1100);
  }

  function finishLWRound(playerWon) {
    if (lw.state !== 'IN_GAME') return;
    lw.state = 'ROUND_FINISHED';
    if (playerWon) { lw.scoreP1++; lw.stats.roundsWon++; showLWBanner('WINNER! +1', 'win', 1400); }
    else { lw.scoreP2++; lw.stats.roundsLost++; showLWBanner('DEFEAT!', 'lose', 1400); }
    saveLWStats();
    setTimeout(() => {
      if (lw.scoreP1 >= lw.targetWins || lw.scoreP2 >= lw.targetWins) {
        lw.state = 'MATCH_FINISHED';
        lw.stats.matches++;
        if (lw.scoreP1 >= lw.targetWins) { lw.stats.wins++; state.cash += 12000; }
        else lw.stats.losses++;
        lw.stats.history.unshift({ date: Date.now(), score: `${lw.scoreP1}-${lw.scoreP2}`, won: lw.scoreP1 >= lw.targetWins });
        lw.stats.history = lw.stats.history.slice(0, 15);
        saveLWStats();
        document.getElementById('lw-hud').style.display = 'none';
        if (lw.botMesh) lw.botMesh.visible = false;
        renderLWOverlay();
      } else {
        lw.round++;
        lw.pickerTurn = (Math.floor((lw.round - 1) / 2) % 2) + 1;
        lw.state = 'PREPARATION';
        renderLWOverlay();
      }
    }, 1500);
  }

  function resetLWMatch() {
    lw.scoreP1 = 0; lw.scoreP2 = 0; lw.round = 1; lw.pickerTurn = 1;
    lw.state = 'PREPARATION';
    renderLWOverlay();
  }

  function exitLWMode() {
    lw.state = 'WAITING';
    document.getElementById('lw-overlay').style.display = 'none';
    document.getElementById('lw-hud').style.display = 'none';
    if (lw.botMesh) lw.botMesh.visible = false;
    state.playerPos.set(0, 0.2, 0);
  }

  function openLoneWolfLobby() {
    buildIronCageArena();
    if (typeof loadAndEnterTrack === 'function' && _activeCustomTrackId !== 'lone_wolf_ff') { loadAndEnterTrack('lone_wolf_ff', true); }
    lw.state = 'WAITING';
    renderLWOverlay();
  }

  function updateLoneWolf(dt) {
    const hud = document.getElementById('lw-hud');
    if (lw.state === 'COUNTDOWN') {
      lw.countdown -= dt;
      if (hud) {
        document.getElementById('lw-score').textContent = `${lw.scoreP1} - ${lw.scoreP2}`;
        document.getElementById('lw-round-lbl').textContent = `جولة ${lw.round}`;
        document.getElementById('lw-timer-lbl').textContent = `${Math.ceil(lw.countdown)}ث`;
        document.getElementById('lw-state-lbl').textContent = 'COUNTDOWN';
      }
      if (lw.countdown <= 0) {
        lw.state = 'IN_GAME';
        showLWBanner('FIGHT! ⚔️', 'win', 700);
      }
      return;
    }
    if (lw.state !== 'IN_GAME') return;
    lw.timer -= dt;
    // Clamp player strictly inside Iron Cage!
    state.playerPos.x = Math.max(LW_ARENA.x - LW_ARENA.w/2 + 3, Math.min(LW_ARENA.x + LW_ARENA.w/2 - 3, state.playerPos.x));
    state.playerPos.z = Math.max(LW_ARENA.z - LW_ARENA.d/2 + 3, Math.min(LW_ARENA.z + LW_ARENA.d/2 - 3, state.playerPos.z));

    if (hud) {
      document.getElementById('lw-p1-name').textContent = (typeof mpState !== 'undefined' ? mpState.myName : 'أنت');
      document.getElementById('lw-p2-name').textContent = lw.opponentName;
      document.getElementById('lw-p1-hp').textContent = `HP ${Math.max(0, Math.round(state.hp))}`;
      document.getElementById('lw-p2-hp').textContent = `HP ${Math.max(0, Math.round(lw.botHp))}`;
      document.getElementById('lw-score').textContent = `${lw.scoreP1} - ${lw.scoreP2}`;
      document.getElementById('lw-round-lbl').textContent = `جولة ${lw.round}`;
      document.getElementById('lw-timer-lbl').textContent = `${Math.max(0, Math.ceil(lw.timer))}ث`;
      document.getElementById('lw-state-lbl').textContent = 'IN_GAME';
    }

    // Smart Duel Bot AI
    if (lw.usingBot && lw.botMesh) {
      const toP = state.playerPos.clone().sub(lw.botMesh.position); toP.y = 0;
      const dist = toP.length();
      if (dist > 0.1) toP.normalize();
      lw.botMesh.rotation.y = Math.atan2(toP.x, toP.z);
      if (dist > 14) lw.botMesh.position.addScaledVector(toP, 8.5 * dt);
      lw.botFireCd -= dt;
      if (lw.botFireCd <= 0 && dist < 56) {
        lw.botFireCd = 1.1 + Math.random() * 0.7;
        damagePlayer(10);
      }
      if (lw.botHp <= 0) finishLWRound(true);
    }
    if (state.hp <= 0) finishLWRound(false);
    if (lw.timer <= 0) finishLWRound(lw.botHp >= state.hp ? false : true);
  }

  function checkLWBotShotHit(origin, dir, dmg) {
    if (lw.state !== 'IN_GAME' || !lw.usingBot || !lw.botMesh) return;
    const target = lw.botMesh.position.clone(); target.y += 1.5;
    const hv = target.sub(origin);
    const proj = hv.dot(dir);
    if (proj < 0 || proj > 140) return;
    const perpSq = hv.lengthSq() - proj * proj;
    if (perpSq < 2.1 * 2.1) {
      lw.botHp -= Math.max(18, Math.round(dmg * 0.65));
      const ch = document.getElementById('dyn-crosshair');
      if (ch) { ch.classList.add('hit'); setTimeout(() => ch.classList.remove('hit'), 140); }
      hitFlash(true);
    }
  }

  const lwExitEl = document.getElementById('lw-exit-btn');
  if (lwExitEl) lwExitEl.addEventListener('click', exitLWMode);


  // =========================================================================
  // V12.0 — FULL BATTLE ROYALE (BOOYAH!) + CLASH SQUAD (4v4 + CS CASH SHOP)
  // =========================================================================
  const brState = {
    active: false, alive: 16, kills: 0, ep: 100,
    phase: 1, zoneRadius: 240, targetRadius: 150, timer: 45,
    center: new THREE.Vector3(2600, 0, -3400),
    zoneMesh: null, parachuting: false
  };

  const csState = {
    active: false, round: 1, scoreBlue: 0, scoreRed: 0, targetWins: 4,
    cash: 1200, blueAlive: 4, redAlive: 4, mapId: 'ff_clock_tower',
    inShop: false, bots: []
  };

  const CS_SHOP_ITEMS = [
    { id: 'kriss_vector_tac', name: 'Kriss Vector Tactical', price: 1100, ico: '⚡', type: 'weapon' },
    { id: 'mp40_3d',          name: 'MP40 SMG 3D',           price: 900,  ico: '🔥', type: 'weapon' },
    { id: 'p90_chrome',       name: 'P90 Chrome 3D',         price: 1300, ico: '✨', type: 'weapon' },
    { id: 'awm_ff',           name: 'AWM (Free Fire 3D)',    price: 2200, ico: '🎯', type: 'weapon' },
    { id: 'ac80_3d',          name: 'AC-80 Marksman',        price: 1600, ico: '🏆', type: 'weapon' },
    { id: 'rengoku_katana',   name: 'Rengoku Katana',        price: 1000, ico: '⚔️', type: 'weapon' },
    { id: 'vest',             name: 'درع مستوى 3 + خوذة',    price: 800,  ico: '🛡️', type: 'armor' },
    { id: 'medkit',           name: 'حقيبة علاج كاملة',      price: 500,  ico: '💊', type: 'med' }
  ];

  function clearBRZone() {
    if (brState.zoneMesh) { scene.remove(brState.zoneMesh); brState.zoneMesh = null; }
  }

  function startBattleRoyaleMode(mapId = 'ff_clock_tower') {
    clearActiveCustomMode(); clearBRZone(); csState.active = false;
    $('cs-hud').style.display = 'none'; $('cs-shop-overlay').style.display = 'none';
    const mapCfg = (window.RACE_TRACKS_MANIFEST || []).find(m => m.id === mapId) || { cx: 2600, cz: -3400 };
    brState.active = true; brState.alive = 16; brState.kills = 0; brState.ep = 100;
    brState.phase = 1; brState.zoneRadius = 210; brState.targetRadius = 120; brState.timer = 40;
    brState.center.set(mapCfg.cx, 0, mapCfg.cz);
    brState.parachuting = true;

    loadAndEnterTrack(mapId, true);
    state.hp = state.maxHp; state.armor = 50; state.wanted = 0;
    // Drop from sky with parachute!
    state.playerPos.set(mapCfg.cx, 95, mapCfg.cz);

    // Glowing 3D shrinking Safe Zone wall
    brState.zoneMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 1, 90, 36, 1, true),
      new THREE.MeshBasicMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
    );
    brState.zoneMesh.position.set(mapCfg.cx, 45, mapCfg.cz);
    brState.zoneMesh.scale.set(brState.zoneRadius, 1, brState.zoneRadius);
    scene.add(brState.zoneMesh);

    // Spawn Loot & AI Survivors across the BR map
    for (let i = 0; i < 10; i++) {
      spawnPickup(i % 2 === 0 ? 'armor' : 'med', mapCfg.cx + (Math.random()-0.5)*130, 1.0, mapCfg.cz + (Math.random()-0.5)*130, 60);
    }
    for (let i = 0; i < 12; i++) {
      spawnMissionEnemy('bandit', mapCfg.cx + (Math.random()-0.5)*150, 0.4, mapCfg.cz + (Math.random()-0.5)*150);
    }
    $('br-hud').style.display = 'flex';
    showToast('🪂 باتل رويال! اهبط بالمظلة وابق داخل المنطقة الآمنة للفوز بـ BOOYAH!');
    if (typeof broadcastCoopMode === 'function') broadcastCoopMode('custom_mode', { modeId: 'br_slum_village' });
  }

  function updateBattleRoyale(dt) {
    if (!brState.active) return;
    if (brState.parachuting) {
      if (state.playerPos.y > 1.2) { state.playerPos.y -= 18 * dt; state.playerVelY = 0; }
      else { brState.parachuting = false; showToast('🪂 هبطت على الأرض! اجمع الموارد وابق في الزون!'); }
    }
    // EP converts gradually to HP
    if (brState.ep > 0 && state.hp < state.maxHp) {
      const heal = Math.min(brState.ep, dt * 3.5);
      brState.ep -= heal; state.hp = Math.min(state.maxHp, state.hp + heal);
    }
    // Shrinking Safe Zone timer & phases
    brState.timer -= dt;
    if (brState.timer <= 0 && brState.phase < 5) {
      brState.phase++; brState.timer = 35;
      brState.targetRadius = Math.max(24, brState.zoneRadius * 0.58);
      showToast(`⚠️ المنطقة الآمنة تتقلص! المرحلة ${brState.phase}`);
    }
    if (brState.zoneRadius > brState.targetRadius) {
      brState.zoneRadius = Math.max(brState.targetRadius, brState.zoneRadius - dt * 6.5);
      if (brState.zoneMesh) brState.zoneMesh.scale.set(brState.zoneRadius, 1, brState.zoneRadius);
    }
    // Outside-zone damage
    const distC = Math.hypot(state.playerPos.x - brState.center.x, state.playerPos.z - brState.center.z);
    if (distC > brState.zoneRadius) {
      damagePlayer(dt * (2.5 + brState.phase * 1.4));
    }
    // Update alive count from remaining enemies
    brState.alive = Math.max(1, Math.min(100, enemies.length * 8 + 1));
    $('br-alive-lbl').textContent = `أحياء: ${brState.alive}`;
    $('br-kills-lbl').textContent = `قتلات: ${brState.kills}`;
    $('br-zone-lbl').textContent = `زون مرحلة ${brState.phase}${distC > brState.zoneRadius ? ' ⚠️ خارج الزون!' : ''}`;
    $('br-timer-lbl').textContent = `${Math.max(0, Math.ceil(brState.timer))}ث`;
    $('br-ep-fill').style.width = `${Math.max(0, brState.ep)}%`;

    if (enemies.length === 0) {
      brState.active = false; clearBRZone(); $('br-hud').style.display = 'none';
      state.cash += 20000; state.score += 12000;
      showLWBanner('BOOYAH! 👑', 'win', 2600);
      showToast('👑 BOOYAH!! فزت بالمركز الأول في باتل رويال! +$20,000!');
    }
  }

  function exitBRMode() {
    brState.active = false; clearBRZone();
    $('br-hud').style.display = 'none';
  }

  // CLASH SQUAD (4v4 • First to 4 Wins • CS Cash Shop!)
  function renderCSShop() {
    $('cs-shop-round').textContent = csState.round;
    $('cs-shop-cash').textContent = `$${csState.cash.toLocaleString()}`;
    const box = $('cs-shop-items');
    box.innerHTML = CS_SHOP_ITEMS.map(it => `
      <div class="cs-item" data-csid="${it.id}">
        <div style="font-size:26px;">${it.ico}</div>
        <div>${it.name}</div>
        <div class="cs-price">$${it.price}</div>
      </div>`).join('');
    box.querySelectorAll('.cs-item').forEach(el => {
      el.onclick = () => {
        const it = CS_SHOP_ITEMS.find(x => x.id === el.dataset.csid);
        if (!it) return;
        if (csState.cash < it.price) { showToast('الرصيد غير كافٍ!'); return; }
        csState.cash -= it.price;
        if (it.type === 'weapon') equipReal3DWeapon(it.id);
        else if (it.type === 'armor') { state.armor = state.maxArmor; showToast('🛡️ درع كامل!'); }
        else if (it.type === 'med') { state.hp = state.maxHp; showToast('💊 صحة كاملة!'); }
        renderCSShop();
      };
    });
  }

  function openCSRoundShop() {
    csState.inShop = true;
    renderCSShop();
    $('cs-shop-overlay').style.display = 'flex';
  }

  function startCSRound() {
    csState.inShop = false;
    $('cs-shop-overlay').style.display = 'none';
    const mapCfg = (window.RACE_TRACKS_MANIFEST || []).find(m => m.id === csState.mapId) || { cx: 2600, cz: -3400 };
    if (state.currentCar) exitCar();
    state.playerPos.set(mapCfg.cx, 0.4, mapCfg.cz + 38);
    state.hp = state.maxHp; state.wanted = 0;
    // Clear old enemies & spawn 4 Red Team enemies!
    while (enemies.length > 0) { const e = enemies.pop(); if (e.mesh) scene.remove(e.mesh); }
    for (let i = 0; i < 4; i++) {
      spawnMissionEnemy('bandit', mapCfg.cx + (i - 1.5) * 14, 0.4, mapCfg.cz - 34);
    }
    csState.blueAlive = 4; csState.redAlive = 4;
    showLWBanner(`كلاش سكواد — جولة ${csState.round}`, 'win', 1100);
  }

  function startClashSquadMode(mapId = 'ff_clock_tower') {
    clearActiveCustomMode(); clearBRZone(); brState.active = false;
    $('br-hud').style.display = 'none';
    csState.active = true; csState.round = 1; csState.scoreBlue = 0; csState.scoreRed = 0;
    csState.cash = 1500; csState.mapId = mapId;
    loadAndEnterTrack(mapId, true);
    $('cs-hud').style.display = 'flex';
    openCSRoundShop();
  }

  function updateClashSquad(dt) {
    if (!csState.active) return;
    $('cs-score-blue').textContent = csState.scoreBlue;
    $('cs-score-red').textContent = csState.scoreRed;
    $('cs-round-lbl').textContent = `جولة ${csState.round}`;
    $('cs-cash-lbl').textContent = `CS $${csState.cash.toLocaleString()}`;
    $('cs-blue-alive').textContent = csState.blueAlive;
    $('cs-red-alive').textContent = enemies.length;

    if (csState.inShop) return;
    if (enemies.length === 0) {
      csState.scoreBlue++;
      csState.cash += 1800; // Round win CS Cash bonus!
      if (csState.scoreBlue >= csState.targetWins) {
        csState.active = false; $('cs-hud').style.display = 'none';
        state.cash += 18000; showLWBanner('VICTORY 4-X! 👑', 'win', 2200);
      } else {
        csState.round++; showLWBanner('فزت بالجولة! +$1,800', 'win', 1300);
        setTimeout(() => openCSRoundShop(), 1400);
      }
    } else if (state.hp <= 0) {
      csState.scoreRed++;
      csState.cash += 1100;
      state.hp = state.maxHp;
      if (csState.scoreRed >= csState.targetWins) {
        csState.active = false; $('cs-hud').style.display = 'none';
        showLWBanner('DEFEAT!', 'lose', 2200);
      } else {
        csState.round++; showLWBanner('خسرت الجولة!', 'lose', 1300);
        setTimeout(() => openCSRoundShop(), 1400);
      }
    }
  }

  if ($('br-exit-btn')) $('br-exit-btn').addEventListener('click', exitBRMode);
  if ($('cs-exit-btn')) $('cs-exit-btn').addEventListener('click', () => { csState.active = false; $('cs-hud').style.display = 'none'; $('cs-shop-overlay').style.display = 'none'; });
  if ($('cs-start-round-btn')) $('cs-start-round-btn').addEventListener('click', startCSRound);


  // =========================================================================
  // V13.0 — FULL PES / eFootball FOOTBALL ENGINE (IN METASIBERIA 3D STADIUM!)
  // =========================================================================
  const PES_CENTER = { x: 0, z: 4200 };
  const PES_PITCH = { halfW: 36, halfL: 52, goalW: 11, goalH: 4.4 };
  const PES_FORMATIONS = {
    '4-3-3': [[-20,-26],[20,-26],[-8,-30],[8,-30],[-14,-6],[0,-10],[14,-6],[-20,16],[0,20],[20,16]],
    '4-4-2': [[-20,-28],[20,-28],[-8,-30],[8,-30],[-22,-4],[-7,-8],[7,-8],[22,-4],[-10,18],[10,18]],
    '3-5-2': [[-16,-28],[0,-31],[16,-28],[-24,-6],[-11,-12],[0,-4],[11,-12],[24,-6],[-10,18],[10,18]]
  };

  const pes = {
    active: false,
    phase: 'SETUP', // SETUP | KICKOFF | PLAYING | HALFTIME | FULLTIME
    half: 1,
    clock: 0,
    halfDur: 60, // real seconds per half (displays 0..45 / 45..90!)
    scoreBlue: 0,
    scoreRed: 0,
    shotsBlue: 0,
    shotsRed: 0,
    possBlue: 0,
    possTotal: 1,
    formation: '4-3-3',
    difficulty: 'normal', // easy | normal | legend
    pitchBuilt: false,
    pitchGrp: null,
    ball: null,
    ballVel: new THREE.Vector3(),
    ballOwner: null,
    players: [], // { mesh, team:'blue'|'red', role:'gk'|'out', homeX, homeZ, speed, isUser }
    userIdx: 0,
    shotCharge: 0,
    charging: false,
    stats: { matches: 0, wins: 0, goals: 0 }
  };

  try {
    const ps = localStorage.getItem('mirage_pes_stats_v1');
    if (ps) pes.stats = { ...pes.stats, ...JSON.parse(ps) };
  } catch (e) {}

  function savePESStats() {
    try { localStorage.setItem('mirage_pes_stats_v1', JSON.stringify(pes.stats)); } catch (e) {}
  }

  function buildPESPitchAndTeams() {
    if (pes.pitchBuilt) return;
    pes.pitchBuilt = true;
    const grp = new THREE.Group();
    const { x: cx, z: cz } = PES_CENTER;
    const { halfW, halfL, goalW, goalH } = PES_PITCH;

    // Lush striped football pitch sitting cleanly inside the stadium
    const turf = new THREE.Mesh(
      new THREE.BoxGeometry(halfW * 2 + 8, 0.3, halfL * 2 + 8),
      new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.92 })
    );
    turf.position.set(cx, 0.15, cz); grp.add(turf);

    const stripeMat = new THREE.MeshBasicMaterial({ color: 0x16a34a, transparent: true, opacity: 0.45 });
    for (let i = -4; i <= 4; i += 2) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2, 0.05, halfL / 5), stripeMat);
      st.position.set(cx, 0.32, cz + i * (halfL / 5)); grp.add(st);
    }

    // Crisp White Pitch Markings (Border, Center Line, Center Circle, Penalty Boxes!)
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const addLine = (lx, lz, lw, ld) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(lw, 0.06, ld), lineMat);
      m.position.set(cx + lx, 0.34, cz + lz); grp.add(m);
    };
    addLine(0, -halfL, halfW * 2, 0.45);
    addLine(0, halfL, halfW * 2, 0.45);
    addLine(-halfW, 0, 0.45, halfL * 2);
    addLine(halfW, 0, 0.45, halfL * 2);
    addLine(0, 0, halfW * 2, 0.4); // Midline
    // Center Circle
    const cc = new THREE.Mesh(new THREE.RingGeometry(8.6, 9.0, 36), lineMat);
    cc.rotation.x = -Math.PI / 2; cc.position.set(cx, 0.35, cz); grp.add(cc);
    // Penalty boxes (North & South)
    [-1, 1].forEach(s => {
      const bz = s * (halfL - 12);
      addLine(0, s * (halfL - 16), 34, 0.4);
      addLine(-17, s * (halfL - 8), 0.4, 16);
      addLine(17, s * (halfL - 8), 0.4, 16);
      // 3D Goalposts + Crossbar + Netting!
      const postMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.5, roughness: 0.3 });
      const netMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, wireframe: true, transparent: true, opacity: 0.45 });
      [-goalW/2, goalW/2].forEach(px => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, goalH, 8), postMat);
        post.position.set(cx + px, 0.3 + goalH/2, cz + s * halfL); grp.add(post);
      });
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, goalW + 0.4, 8), postMat);
      bar.rotation.z = Math.PI / 2;
      bar.position.set(cx, 0.3 + goalH, cz + s * halfL); grp.add(bar);
      const net = new THREE.Mesh(new THREE.BoxGeometry(goalW, goalH, 3.2), netMat);
      net.position.set(cx, 0.3 + goalH/2, cz + s * (halfL + 1.6)); grp.add(net);
    });

    // Realistic Black/White Match Ball
    pes.ball = new THREE.Mesh(
      new THREE.SphereGeometry(0.58, 16, 14),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, metalness: 0.1 })
    );
    pes.ball.position.set(cx, 0.9, cz);
    grp.add(pes.ball);

    scene.add(grp);
    pes.pitchGrp = grp;

    // Build 11v11 style mini squads (GK + 5 outfield per team for ultra-smooth 60 FPS!)
    pes.players = [];
    const spawnTeamPlayer = (team, role, hx, hz, isUser = false) => {
      const shirt = team === 'blue' ? 0x0284c7 : 0xdc2626;
      const pants = team === 'blue' ? 0x0f172a : 0x450a0a;
      const m = createHeroMesh({ shirt, skin: 0xe2b494, hair: 0x111827, pants, eyes: 0xffffff, swordIdx: 0 }, isUser ? 0.98 : 0.92, false);
      if (isUser) {
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.25, 20), new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2; ring.position.y = 0.08; m.add(ring);
      }
      m.position.set(cx + hx, 0.3, cz + hz);
      grp.add(m);
      pes.players.push({ mesh: m, team, role, homeX: hx, homeZ: hz, speed: role === 'gk' ? 11.5 : (isUser ? 16.5 : 12.0), isUser });
    };

    // Blue Team (attacks towards -Z / North goal)
    spawnTeamPlayer('blue', 'gk', 0, halfL - 3.2, false);
    spawnTeamPlayer('blue', 'out', -16, 20, false);
    spawnTeamPlayer('blue', 'out', 16, 20, false);
    spawnTeamPlayer('blue', 'out', 0, 12, false);
    spawnTeamPlayer('blue', 'out', -14, 2, false);
    spawnTeamPlayer('blue', 'out', 0, 3, true); // Initial user striker!
    pes.userIdx = pes.players.length - 1;
    setTimeout(() => { if (typeof applyPESRealPlayerStats === 'function') applyPESRealPlayerStats(); }, 40);

    // Red Team (attacks towards +Z / South goal)
    spawnTeamPlayer('red', 'gk', 0, -halfL + 3.2, false);
    spawnTeamPlayer('red', 'out', -16, -20, false);
    spawnTeamPlayer('red', 'out', 16, -20, false);
    spawnTeamPlayer('red', 'out', 0, -12, false);
    spawnTeamPlayer('red', 'out', 14, -4, false);
    spawnTeamPlayer('red', 'out', 0, -4, false);
  }

  function applyFormationPositions() {
    const f = PES_FORMATIONS[pes.formation] || PES_FORMATIONS['4-3-3'];
    const blues = pes.players.filter(p => p.team === 'blue' && p.role === 'out');
    blues.forEach((p, idx) => {
      const pt = f[(idx * 2) % f.length];
      p.homeX = pt[0];
      p.homeZ = -pt[1] * 0.72 + 12; // keep on blue side defending +Z
    });
  }

  function resetPESKickoff() {
    const { x: cx, z: cz } = PES_CENTER;
    pes.ball.position.set(cx, 0.9, cz);
    pes.ballVel.set(0, 0, 0);
    pes.ballOwner = null;
    pes.players.forEach(p => {
      p.mesh.position.set(cx + p.homeX, 0.3, cz + p.homeZ);
    });
  }

  function pesPassBall() {
    if (!pes.active || pes.phase !== 'PLAYING') return;
    const u = pes.players[pes.userIdx];
    if (!u || pes.ball.position.distanceTo(u.mesh.position) > 5.0) return;
    // Find best forward blue teammate
    let best = null, bestD = Infinity;
    pes.players.forEach(p => {
      if (p.team === 'blue' && p !== u && p.role === 'out') {
        const d = p.mesh.position.distanceTo(u.mesh.position);
        if (d < bestD) { bestD = d; best = p; }
      }
    });
    const dir = best
      ? best.mesh.position.clone().sub(pes.ball.position).setY(0).normalize()
      : new THREE.Vector3(Math.sin(state.playerYaw), 0, Math.cos(state.playerYaw));
    pes.ballVel.copy(dir).multiplyScalar(28);
    pes.ballVel.y = 2.2;
    pes.ballOwner = null;
    showToast('⚡ تمريرة!');
  }

  function pesShootBall(power = 0.85) {
    if (!pes.active || pes.phase !== 'PLAYING') return;
    const u = pes.players[pes.userIdx];
    if (!u || pes.ball.position.distanceTo(u.mesh.position) > 5.5) return;
    const targetGoal = new THREE.Vector3(PES_CENTER.x + (Math.random()-0.5)*7, 1.5, PES_CENTER.z - PES_PITCH.halfL);
    const dir = targetGoal.sub(pes.ball.position).normalize();
    const spd = 28 + power * 24;
    pes.ballVel.copy(dir).multiplyScalar(spd);
    pes.ballVel.y = 3.2 + power * 4.5;
    pes.ballOwner = null;
    pes.shotsBlue++;
    showToast('🎯 تسديدة صاروخية!!');
  }

  function pesSwitchPlayer() {
    if (!pes.active) return;
    let bestIdx = pes.userIdx, bestD = Infinity;
    pes.players.forEach((p, idx) => {
      if (p.team === 'blue' && p.role === 'out' && idx !== pes.userIdx) {
        const d = p.mesh.position.distanceTo(pes.ball.position);
        if (d < bestD) { bestD = d; bestIdx = idx; }
      }
    });
    if (bestIdx !== pes.userIdx) {
      pes.players[pes.userIdx].isUser = false;
      pes.userIdx = bestIdx;
      pes.players[pes.userIdx].isUser = true;
      state.playerPos.copy(pes.players[pes.userIdx].mesh.position);
      showToast('🔄 تم تبديل اللاعب!');
    }
  }

  function pesTackle() {
    if (!pes.active) return;
    const u = pes.players[pes.userIdx];
    if (!u) return;
    const dBall = pes.ball.position.distanceTo(u.mesh.position);
    if (dBall < 6.5) {
      pes.ballOwner = u;
      pes.ballVel.set(0, 0, 0);
      showToast('🛡️ قطعت الكرة بنجاح!');
    }
  }

  function renderPESOverlay() {
    const ov = $('pes-overlay'), body = $('pes-card-body');
    if (!ov || !body) return;
    if (pes.phase === 'SETUP') {
      ov.style.display = 'flex';
      body.innerHTML = `<div class="lw-title">⚽ دوري ميراج — نظام PES / eFootball</div>
        <div style="font-size:12px;color:#cbd5e1;">ملعب Metasiberia 3D • شوطان • حراس ذكاء اصطناعي • خطط وتشكيلات!</div>
        <div style="font-size:12px;color:#7dd3fc;font-weight:800;margin-top:10px;">اختر التشكيلة:</div>
        <div class="pes-opt-grid">
          ${['4-3-3','4-4-2','3-5-2'].map(fm => `<button class="pes-opt ${pes.formation===fm?'sel':''}" data-fm="${fm}">${fm}</button>`).join('')}
        </div>
        <div style="font-size:12px;color:#fde047;font-weight:800;">الصعوبة:</div>
        <div class="pes-opt-grid">
          <button class="pes-opt ${pes.difficulty==='easy'?'sel':''}" data-df="easy">سهل</button>
          <button class="pes-opt ${pes.difficulty==='normal'?'sel':''}" data-df="normal">متوازن</button>
          <button class="pes-opt ${pes.difficulty==='legend'?'sel':''}" data-df="legend">أسطوري</button>
        </div>
        <div style="margin-top:10px;">
          <button class="lw-btn" id="pes-kickoff-btn">⚽ ابدأ المباراة الآن!</button>
          <button class="lw-btn sec" id="pes-close-btn">رجوع للمدينة</button>
        </div>`;
      body.querySelectorAll('[data-fm]').forEach(b => b.onclick = () => { pes.formation = b.dataset.fm; renderPESOverlay(); });
      body.querySelectorAll('[data-df]').forEach(b => b.onclick = () => { pes.difficulty = b.dataset.df; renderPESOverlay(); });
      $('pes-kickoff-btn').onclick = () => startPESMatch();
      $('pes-close-btn').onclick = () => { ov.style.display = 'none'; };
    } else if (pes.phase === 'HALFTIME') {
      ov.style.display = 'flex';
      body.innerHTML = `<div class="lw-title">⏱️ استراحة ما بين الشوطين</div>
        <div style="font-size:34px;font-weight:900;color:#facc15;margin:10px 0;">${pes.scoreBlue} - ${pes.scoreRed}</div>
        <div class="pes-stats-grid">
          <div class="pes-stat-box">التسديدات: <b>${pes.shotsBlue} - ${pes.shotsRed}</b></div>
          <div class="pes-stat-box">الاستحواذ: <b>${Math.round((pes.possBlue/pes.possTotal)*100)}%</b></div>
        </div>
        <button class="lw-btn" id="pes-start-h2">بدء الشوط الثاني ▶</button>`;
      $('pes-start-h2').onclick = () => { pes.half = 2; pes.clock = 0; pes.phase = 'PLAYING'; ov.style.display = 'none'; resetPESKickoff(); showLWBanner('الشوط الثاني ⚽', 'win', 1200); };
    } else if (pes.phase === 'FULLTIME') {
      const won = pes.scoreBlue > pes.scoreRed;
      const draw = pes.scoreBlue === pes.scoreRed;
      ov.style.display = 'flex';
      body.innerHTML = `<div class="lw-title">${won ? '🏆 فوز تاريخي!' : (draw ? '🤝 تعادل مثير!' : '😔 نهاية المباراة')}</div>
        <div style="font-size:38px;font-weight:900;color:${won?'#4ade80':'#facc15'};margin:8px 0;">${pes.scoreBlue} - ${pes.scoreRed}</div>
        <div class="pes-stats-grid">
          <div class="pes-stat-box">تسديداتك: <b>${pes.shotsBlue}</b></div>
          <div class="pes-stat-box">تسديدات الخصم: <b>${pes.shotsRed}</b></div>
          <div class="pes-stat-box">الاستحواذ: <b>${Math.round((pes.possBlue/pes.possTotal)*100)}%</b></div>
          <div class="pes-stat-box">إجمالي أهدافك: <b>${pes.stats.goals}</b></div>
        </div>
        <button class="lw-btn" id="pes-rematch-btn">🔄 مباراة جديدة</button>
        <button class="lw-btn sec" id="pes-leave-btn">العودة للمدينة</button>`;
      $('pes-rematch-btn').onclick = () => startPESMatch();
      $('pes-leave-btn').onclick = () => exitPESMode();
    } else {
      ov.style.display = 'none';
    }
  }

  function openPESLobby() {
    buildPESPitchAndTeams();
    pes.phase = 'SETUP';
    renderPESOverlay();
  }

  function startPESMatch() {
    if (state.currentCar) exitCar();
    clearActiveCustomMode();
    if (typeof loadAndEnterTrack === 'function') loadAndEnterTrack('pes_stadium', true);
    buildPESPitchAndTeams();
    applyFormationPositions();
    pes.active = true;
    pes.phase = 'PLAYING';
    pes.half = 1;
    pes.clock = 0;
    pes.scoreBlue = 0; pes.scoreRed = 0;
    pes.shotsBlue = 0; pes.shotsRed = 0;
    pes.possBlue = 0; pes.possTotal = 1;
    resetPESKickoff();
    state.playerPos.set(PES_CENTER.x, 0.3, PES_CENTER.z + 3);
    state.playerYaw = Math.PI; state.camYaw = Math.PI;
    $('pes-overlay').style.display = 'none';
    $('pes-hud').style.display = 'flex';
    $('pes-controls').style.display = 'flex';
    $('pes-form-lbl').textContent = (pes.players[pes.userIdx]?.name || 'مبابي') + ' (' + (pes.players[pes.userIdx]?.stats?.ovr || 94) + ')';
    $('pes-diff-lbl').textContent = pes.difficulty === 'easy' ? 'سهل' : pes.difficulty === 'legend' ? 'أسطوري' : 'متوازن';
    showLWBanner('صافرة البداية! ⚽', 'win', 1300);
  }

  function exitPESMode() {
    pes.active = false;
    pes.phase = 'SETUP';
    $('pes-overlay').style.display = 'none';
    $('pes-hud').style.display = 'none';
    $('pes-controls').style.display = 'none';
    $('pes-power-wrap').style.display = 'none';
    state.playerPos.set(0, 0.2, 0);
  }

  function updatePESMatch(dt) {
    if (!pes.active || pes.phase !== 'PLAYING') return;
    pes.clock += dt;
    const matchMin = Math.floor((pes.clock / pes.halfDur) * 45) + (pes.half === 2 ? 45 : 0);
    $('pes-score').textContent = `${pes.scoreBlue} - ${pes.scoreRed}`;
    $('pes-half-lbl').textContent = pes.half === 1 ? 'الشوط 1' : 'الشوط 2';
    $('pes-clock-lbl').textContent = `${String(matchMin).padStart(2,'0')}:00`;

    // Sync user mesh position with controllable football player!
    const u = pes.players[pes.userIdx];
    if (u) {
      u.mesh.position.set(state.playerPos.x, 0.3, state.playerPos.z);
      u.mesh.rotation.y = state.playerYaw;
      // Keep user inside stadium pitch bounds
      state.playerPos.x = Math.max(PES_CENTER.x - PES_PITCH.halfW, Math.min(PES_CENTER.x + PES_PITCH.halfW, state.playerPos.x));
      state.playerPos.z = Math.max(PES_CENTER.z - PES_PITCH.halfL, Math.min(PES_CENTER.z + PES_PITCH.halfL, state.playerPos.z));
    }

    // Dribble attachment if player touches ball closely
    if (u && pes.ball.position.distanceTo(u.mesh.position) < 2.2 && pes.ballVel.length() < 9) {
      const fwdX = Math.sin(state.playerYaw), fwdZ = Math.cos(state.playerYaw);
      pes.ball.position.set(u.mesh.position.x + fwdX * 1.3, 0.88, u.mesh.position.z + fwdZ * 1.3);
      pes.ballOwner = u;
      pes.possBlue += dt; pes.possTotal += dt;
    } else {
      pes.possTotal += dt;
    }

    // Physics update for ball (gravity, bounce, grass friction, goalposts!)
    if (!pes.ballOwner) {
      pes.ballVel.y -= 18 * dt;
      pes.ball.position.addScaledVector(pes.ballVel, dt);
      if (pes.ball.position.y < 0.88) {
        pes.ball.position.y = 0.88;
        pes.ballVel.y *= -0.45;
        pes.ballVel.x *= Math.pow(0.28, dt);
        pes.ballVel.z *= Math.pow(0.28, dt);
      }
      pes.ball.rotation.x += pes.ballVel.z * dt * 0.8;
      pes.ball.rotation.z -= pes.ballVel.x * dt * 0.8;
    }

    // GOAL DETECTION (North = Blue scores! South = Red scores!)
    const bx = pes.ball.position.x - PES_CENTER.x;
    const bz = pes.ball.position.z - PES_CENTER.z;
    if (Math.abs(bx) < PES_PITCH.goalW / 2) {
      if (bz < -PES_PITCH.halfL) {
        pes.scoreBlue++; pes.stats.goals++; savePESStats();
        showLWBanner('GOOOOOAL! ⚽🔵', 'win', 1800);
        resetPESKickoff();
      } else if (bz > PES_PITCH.halfL) {
        pes.scoreRed++;
        showLWBanner('GOAL للخصم! 🔴', 'lose', 1800);
        resetPESKickoff();
      }
    }
    // Sideline bounce clamp
    if (Math.abs(bx) > PES_PITCH.halfW) {
      pes.ball.position.x = PES_CENTER.x + Math.sign(bx) * PES_PITCH.halfW;
      pes.ballVel.x *= -0.65;
    }
    if (Math.abs(bz) > PES_PITCH.halfL + 1 && Math.abs(bx) >= PES_PITCH.goalW / 2) {
      pes.ball.position.z = PES_CENTER.z + Math.sign(bz) * PES_PITCH.halfL;
      pes.ballVel.z *= -0.65;
    }

    // AI teammates, defenders, attackers & Goalkeepers!
    const aiSpdMult = pes.difficulty === 'easy' ? 0.78 : pes.difficulty === 'legend' ? 1.22 : 1.0;
    pes.players.forEach(p => {
      if (p.isUser) return;
      if (p.role === 'gk') {
        const targetX = Math.max(PES_CENTER.x - PES_PITCH.goalW/2 + 1, Math.min(PES_CENTER.x + PES_PITCH.goalW/2 - 1, pes.ball.position.x));
        p.mesh.position.x += (targetX - p.mesh.position.x) * Math.min(1, dt * 4.5 * aiSpdMult);
        if (pes.ball.position.distanceTo(p.mesh.position) < 2.2) {
          pes.ballVel.z = p.team === 'blue' ? -22 : 22;
          pes.ballVel.y = 4.0; pes.ballOwner = null;
        }
        return;
      }
      const dBall = p.mesh.position.distanceTo(pes.ball.position);
      let tx = PES_CENTER.x + p.homeX, tz = PES_CENTER.z + p.homeZ;
      if (dBall < 22) { tx = pes.ball.position.x; tz = pes.ball.position.z; }
      const dx = tx - p.mesh.position.x, dz = tz - p.mesh.position.z;
      const dist = Math.hypot(dx, dz);
      if (dist > 0.6) {
        p.mesh.position.x += (dx / dist) * p.speed * aiSpdMult * dt * 0.75;
        p.mesh.position.z += (dz / dist) * p.speed * aiSpdMult * dt * 0.75;
        p.mesh.rotation.y = Math.atan2(dx, dz);
      }
      if (p.team === 'red' && dBall < 1.9 && pes.ballOwner !== p) {
        // Red AI shoots towards Blue's South goal!
        pes.shotsRed++;
        pes.ballVel.set((Math.random()-0.5)*10, 3.0, 26 * aiSpdMult);
        pes.ballOwner = null;
      }
    });

    // Halftime / Fulltime transitions
    if (pes.clock >= pes.halfDur) {
      if (pes.half === 1) {
        pes.phase = 'HALFTIME'; renderPESOverlay();
      } else {
        pes.phase = 'FULLTIME';
        pes.stats.matches++;
        if (pes.scoreBlue > pes.scoreRed) { pes.stats.wins++; state.cash += 15000; }
        savePESStats();
        renderPESOverlay();
      }
    }
  }

  // Wire PES UI Buttons
  if ($('pes-exit-btn')) $('pes-exit-btn').addEventListener('click', exitPESMode);
  if ($('pes-btn-pass')) $('pes-btn-pass').addEventListener('click', pesPassBall);
  if ($('pes-btn-shoot')) $('pes-btn-shoot').addEventListener('click', () => pesShootBall(0.9));
  if ($('pes-btn-switch')) $('pes-btn-switch').addEventListener('click', pesSwitchPlayer);
  if ($('pes-btn-tackle')) $('pes-btn-tackle').addEventListener('click', pesTackle);


  // =========================================================================
  // V14.0 — REAL-WORLD SUPERCAR SPECS (EXACT KM/H & 0-100 KM/H PHYSICS!)
  // =========================================================================
  const REAL_CAR_DATABASE = [
    { match: 'bolide',       realTopKmh: 500, zero100: 2.1 },
    { match: '300',          realTopKmh: 490, zero100: 2.3 },
    { match: 'chiron sport', realTopKmh: 420, zero100: 2.4 },
    { match: 'chiron',       realTopKmh: 420, zero100: 2.4 },
    { match: 'veyron',       realTopKmh: 431, zero100: 2.5 },
    { match: 'skyline',      realTopKmh: 310, zero100: 3.5 },
    { match: 'r34',          realTopKmh: 310, zero100: 3.5 },
    { match: 'rennsport',    realTopKmh: 330, zero100: 2.8 },
    { match: '992',          realTopKmh: 320, zero100: 2.9 },
    { match: '911',          realTopKmh: 320, zero100: 2.9 },

    { match: 'veneno',       realTopKmh: 355, zero100: 2.8 },
    { match: 'laferrari',    realTopKmh: 350, zero100: 2.6 },
    { match: 'p1',           realTopKmh: 350, zero100: 2.8 },
    { match: 'aventador',    realTopKmh: 350, zero100: 2.9 },
    { match: 'invencible',   realTopKmh: 355, zero100: 2.8 },
    { match: 'huracan',      realTopKmh: 325, zero100: 2.9 },
    { match: 'superleggera', realTopKmh: 325, zero100: 3.4 },
    { match: 'tecnica',      realTopKmh: 325, zero100: 3.2 },
    { match: 'balboni',      realTopKmh: 320, zero100: 3.9 },
    { match: 'gallardo',     realTopKmh: 320, zero100: 3.6 },
    { match: 'terzo',        realTopKmh: 365, zero100: 2.4 },
    { match: 'egoista',      realTopKmh: 350, zero100: 2.5 },
    { match: 'ferzor',       realTopKmh: 345, zero100: 2.7 },
    { match: 'n-attack',     realTopKmh: 318, zero100: 2.7 },
    { match: 'gt-r',         realTopKmh: 315, zero100: 2.7 },
    { match: 'gtr',          realTopKmh: 315, zero100: 2.7 },
    { match: 'corvette',     realTopKmh: 312, zero100: 2.9 },
    { match: 'm4',           realTopKmh: 307, zero100: 3.7 },
    { match: 'bmw',          realTopKmh: 307, zero100: 3.7 }
  ];

  function getRealCarSpec(name) {
    const lw = (name || '').toLowerCase();
    for (const s of REAL_CAR_DATABASE) {
      if (lw.includes(s.match)) return s;
    }
    return { realTopKmh: 310, zero100: 3.4 };
  }

  // Upgrade every spawned GLB car to match its REAL km/h & 0-100 acceleration curve!
  function calibrateCarsToRealSpecs() {
    cars.forEach(c => {
      if (!c || c._calibratedV14) return;
      const spec = getRealCarSpec(c.name);
      // Speedometer uses km/h = abs(speed) * 3.4
      c.realTopKmh = spec.realTopKmh;
      c.zero100 = spec.zero100;
      c.topSpeed = spec.realTopKmh / 3.4;
      // Realistic acceleration in game units/sec^2 to hit 100 km/h (29.4 units/s) in ~zero100 seconds
      c.accel = Math.max(8.5, Math.min(18, 29.4 / Math.max(2.2, spec.zero100)));
      c._calibratedV14 = true;
    });
  }

  // 2. PES SQUAD WITH DISTINCT VARIED PLAYER STATS (OVR / PACE / SHOOT / PASS / DEF!)
  const PES_BLUE_FULL_11 = ['كاسياس','فان دايك','حكيمي','كانسيلو','روديجر','دي بروين','مودريتش','بيلينجهام','صلاح','مبابي','هالاند'];
  const PES_BLUE_ROSTER = [
    { name: 'كاسياس (GK)',   pos: 'GK', ovr: 91, spd: 11.8, sho: 45, pas: 78, def: 94 },
    { name: 'فان دايك',      pos: 'CB', ovr: 90, spd: 13.4, sho: 62, pas: 79, def: 93 },
    { name: 'أشرف حكيمي',    pos: 'RB', ovr: 89, spd: 16.4, sho: 76, pas: 84, def: 82 },
    { name: 'دي بروين',      pos: 'CM', ovr: 92, spd: 14.2, sho: 88, pas: 96, def: 68 },
    { name: 'محمد صلاح',     pos: 'RW', ovr: 93, spd: 16.8, sho: 92, pas: 86, def: 52 },
    { name: 'كيليان مبابي',  pos: 'ST', ovr: 94, spd: 17.6, sho: 93, pas: 83, def: 46 }
  ];
  const PES_RED_ROSTER = [
    { name: 'كورتوا (GK)',   pos: 'GK', ovr: 90, spd: 11.5, sho: 40, pas: 74, def: 93 },
    { name: 'سيرخيو راموس',  pos: 'CB', ovr: 88, spd: 13.0, sho: 70, pas: 76, def: 91 },
    { name: 'ثيو هيرنانديز', pos: 'LB', ovr: 87, spd: 16.2, sho: 73, pas: 80, def: 81 },
    { name: 'بيدري',         pos: 'CM', ovr: 89, spd: 14.5, sho: 76, pas: 92, def: 68 },
    { name: 'فينيسيوس',      pos: 'LW', ovr: 92, spd: 17.2, sho: 87, pas: 84, def: 48 },
    { name: 'إيرلينج هالاند',pos: 'ST', ovr: 93, spd: 16.2, sho: 95, pas: 70, def: 50 }
  ];

  function applyPESRealPlayerStats() {
    if (typeof pes === 'undefined' || !pes.players || pes.players.length < 12) return;
    pes.players.forEach((p, idx) => {
      const roster = p.team === 'blue' ? PES_BLUE_ROSTER : PES_RED_ROSTER;
      const rIdx = idx % roster.length;
      const info = roster[rIdx];
      p.stats = info;
      p.name = info.name;
      p.speed = info.spd;
    });
  }

  // 3. MORE LIVELY STREET PEDESTRIANS (City feels alive & crowded!)
  let _extraPedsSpawned = false;
  function spawnExtraStreetPedestrians(count = 24) {
    if (_extraPedsSpawned || typeof spawnOnePed !== 'function') return;
    _extraPedsSpawned = true;
    const baseLen = peds.length;
    for (let i = 0; i < count; i++) {
      try {
        const p = spawnOnePed(baseLen + i);
        if (p && p.mesh) {
          // Place smoothly along sidewalks & city avenues
          const lane = (i % 2 === 0 ? 1 : -1) * (20 + (i % 5) * 28);
          const posZ = -200 + (i / count) * 400;
          p.mesh.position.set(lane, 0, posZ);
        }
      } catch (e) {}
    }
  }


  // =========================================================================
  // V15.0 — CAR SKIN/PAINT GARAGE + ANIME STREET NPCS + HYPERCAR SPECS
  // =========================================================================
  const SKIN_COLORS = [
    { name: 'أحمر فيراري', hex: '#dc2626' },
    { name: 'أزرق شرطة',   hex: '#0d47a1' },
    { name: 'بنفسجي كايروس', hex: '#9333ea' },
    { name: 'أسود مطفي',   hex: '#111827' },
    { name: 'كروم فضي',    hex: '#e2e8f0' },
    { name: 'ذهبي فاخر',   hex: '#eab308' },
    { name: 'سماوي نيون',  hex: '#06b6d4' },
    { name: 'أخضر سباق',   hex: '#16a34a' }
  ];
  let _skinFinish = 'gloss'; // gloss | matte | chrome

  function applyCarSkinPaint(car, hexStr, finish = 'gloss') {
    if (!car || !car.mesh) return;
    const hex = parseInt(String(hexStr).replace('#', ''), 16);
    const rough = finish === 'matte' ? 0.85 : finish === 'chrome' ? 0.08 : 0.22;
    const metal = finish === 'matte' ? 0.12 : finish === 'chrome' ? 0.96 : 0.72;
    car.mesh.traverse(obj => {
      if (!obj.isMesh || !obj.material) return;
      const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
      if (!mat || !mat.color) return;
      const n = ((obj.name || '') + ' ' + (mat.name || '')).toLowerCase();
      if (n.includes('glass') || n.includes('window') || n.includes('tire') || n.includes('tyre') || n.includes('wheel') || n.includes('rubber')) return;
      if (mat.transparent && mat.opacity < 0.7) return;
      if (!obj.userData._clonedMat) { obj.material = mat.clone(); obj.userData._clonedMat = true; }
      const mUse = Array.isArray(obj.material) ? obj.material[0] : obj.material;
      if (mUse.color) mUse.color.setHex(hex);
      if (mUse.roughness !== undefined) mUse.roughness = rough;
      if (mUse.metalness !== undefined) mUse.metalness = metal;
    });
    showToast(`🎨 تم طلاء ${car.name} (${finish === 'matte' ? 'مطفي' : finish === 'chrome' ? 'كروم' : 'لامع'})!`);
  }

  function openCarSkinPanel() {
    if (!state.currentCar && cars.length === 0) { showToast('اركب عربية الأول عشان تغيّر لونها!'); return; }
    const panel = $('skin-panel');
    const box = $('skin-swatches');
    if (!panel || !box) return;
    box.innerHTML = SKIN_COLORS.map(s => `<div class="skin-sw" title="${s.name}" data-hex="${s.hex}" style="background:${s.hex};"></div>`).join('');
    box.querySelectorAll('.skin-sw').forEach(el => {
      el.onclick = () => {
        const target = state.currentCar || cars[0];
        if (target) applyCarSkinPaint(target, el.dataset.hex, _skinFinish);
      };
    });
    panel.style.display = 'block';
  }

  if ($('skin-finish-gloss')) $('skin-finish-gloss').onclick = () => { _skinFinish = 'gloss'; showToast('✨ خامة لامعة جاهزة'); };
  if ($('skin-finish-matte')) $('skin-finish-matte').onclick = () => { _skinFinish = 'matte'; showToast('🖤 خامة مطفية جاهزة'); };
  if ($('skin-finish-chrome')) $('skin-finish-chrome').onclick = () => { _skinFinish = 'chrome'; showToast('🪞 خامة كروم جاهزة'); };
  if ($('skin-custom-color')) $('skin-custom-color').oninput = e => {
    const target = state.currentCar || cars[0];
    if (target) applyCarSkinPaint(target, e.target.value, _skinFinish);
  };
  if ($('skin-close-btn')) $('skin-close-btn').onclick = () => { $('skin-panel').style.display = 'none'; };

  // Upgrade Street NPCs with lively stylized ANIME hair spikes & vibrant jackets!
  let _animeStyled = false;
  function stylizePedestriansAsAnime() {
    if (_animeStyled || !peds || !peds.length) return;
    _animeStyled = true;
    const animeHairColors = [0xf43f5e, 0x38bdf8, 0xfacc15, 0xa855f7, 0x10b981, 0xf97316, 0xe2e8f0, 0xec4899];
    const animeJacketColors = [0x1e1b4b, 0x0f172a, 0x7f1d1d, 0x064e3b, 0x3b0764, 0x1e3a8a];
    peds.forEach((p, idx) => {
      if (!p || !p.mesh || p.mesh.userData._animeStyled) return;
      p.mesh.userData._animeStyled = true;
      const hc = animeHairColors[idx % animeHairColors.length];
      const jc = animeJacketColors[idx % animeJacketColors.length];
      const hMat = new THREE.MeshStandardMaterial({ color: hc, roughness: 0.45 });
      const jMat = new THREE.MeshStandardMaterial({ color: jc, roughness: 0.5 });
      // Add stylized anime spiky hair crown on top of the head!
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.55, 5), hMat);
      spike.position.set(0, 2.95, -0.05); spike.rotation.x = -0.35;
      p.mesh.add(spike);
      [-0.22, 0.22].forEach(sx => {
        const s = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.42, 4), hMat);
        s.position.set(sx, 2.82, 0.02); s.rotation.z = sx > 0 ? -0.65 : 0.65;
        p.mesh.add(s);
      });
      // Subtle glowing anime shoulder scarf/accent
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.07, 6, 12), hMat);
      scarf.rotation.x = Math.PI / 2; scarf.position.y = 2.25;
      p.mesh.add(scarf);
      // Vibrant anime coat color
      if (p.mesh.userData.torso && p.mesh.userData.torso.children[1]) {
        p.mesh.userData.torso.children[1].material = jMat;
      }
    });
  }


  // =========================================================================
  // VOIDDRIVE REMAKE REWORKED REMASTERED — UPGRADES, GLOO WALL, AURAS, 11v11, 100 BR
  // =========================================================================
  const vdState = {
    carUpgrades: { engine: 1, accel: 1, grip: 1, nitro: 1, armor: 1 },
    wpnUpgrades: { dmg: 1, rof: 1, mag: 1, reload: 1 },
    activeAura: 'none', // none | sharingan | fire | crown | neon
    auraMesh: null,
    glooWalls: [],
    dirtyMoney: 0,
    cleanMoney: 950
  };
  try {
    const saved = localStorage.getItem('voiddrive_upgrades_v1');
    if (saved) Object.assign(vdState, JSON.parse(saved));
  } catch (e) {}
  function saveVD() {
    try { localStorage.setItem('voiddrive_upgrades_v1', JSON.stringify({ carUpgrades: vdState.carUpgrades, wpnUpgrades: vdState.wpnUpgrades, activeAura: vdState.activeAura })); } catch (e) {}
  }

  // FREE FIRE GLOO WALL (🧊 Instant tactical curved shield!)
  function deployGlooWall() {
    const fx = Math.sin(state.camYaw), fz = Math.cos(state.camYaw);
    const gx = state.playerPos.x + fx * 4.2, gz = state.playerPos.z + fz * 4.2;
    const mat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, transparent: true, opacity: 0.78, emissive: 0x0891b2, roughness: 0.25 });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.6, 0.7), mat);
    wall.position.set(gx, state.playerPos.y + 1.8, gz);
    wall.rotation.y = state.camYaw;
    scene.add(wall);
    const col = { minX: gx - 2.8, maxX: gx + 2.8, minZ: gz - 2.0, maxZ: gz + 2.0, minY: state.playerPos.y, maxY: state.playerPos.y + 4 };
    wallColliders.push(col);
    vdState.glooWalls.push({ mesh: wall, col, life: 16 });
    showToast('🧊 تم رمي جدار الجلو (Gloo Wall)!');
  }

  // ANIME EFFECTS: SHARINGAN / FIRE / GOLDEN CROWN / VOID NEON AURAS!
  function setAnimeAura(auraId) {
    vdState.activeAura = auraId;
    saveVD();
    if (vdState.auraMesh) { playerMesh.remove(vdState.auraMesh); vdState.auraMesh = null; }
    const badge = $('vd-aura-badge');
    if (auraId === 'none') { if (badge) badge.style.display = 'none'; showToast('تم إخفاء الهالة'); return; }
    const grp = new THREE.Group();
    if (auraId === 'crown') {
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.08, 8, 6), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
      crown.rotation.x = Math.PI / 2; crown.position.y = 3.25; grp.add(crown);
      if (badge) { badge.textContent = '👑 ملك الساحة (CROWN)'; badge.style.display = 'block'; badge.style.borderColor = '#facc15'; }
    } else if (auraId === 'sharingan') {
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.45, 24), new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide }));
      ring.rotation.x = -Math.PI / 2; ring.position.y = 0.14; grp.add(ring);
      const eyeRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.05, 6, 20), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
      eyeRing.position.set(0, 2.75, 0.1); grp.add(eyeRing);
      if (badge) { badge.textContent = '👁️ SHARINGAN ACTIVE'; badge.style.display = 'block'; badge.style.borderColor = '#ef4444'; }
    } else if (auraId === 'fire') {
      const fRing = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.12, 8, 24), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
      fRing.rotation.x = Math.PI / 2; fRing.position.y = 0.4; grp.add(fRing);
      const fTop = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.9, 6), new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.7 }));
      fTop.position.y = 3.3; grp.add(fTop);
      if (badge) { badge.textContent = '🔥 هالة النار الأسطورية'; badge.style.display = 'block'; badge.style.borderColor = '#f97316'; }
    } else if (auraId === 'neon') {
      const nRing = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.09, 8, 28), new THREE.MeshBasicMaterial({ color: 0xc026d3 }));
      nRing.rotation.x = Math.PI / 2; nRing.position.y = 0.25; grp.add(nRing);
      if (badge) { badge.textContent = '💜 VOIDDRIVE NEON'; badge.style.display = 'block'; badge.style.borderColor = '#c026d3'; }
    }
    playerMesh.add(grp);
    vdState.auraMesh = grp;
    showToast(`✨ تم تفعيل هالة: ${auraId.toUpperCase()}!`);
  }

  // CAR UPGRADE GARAGE (Engine / Accel / Grip / Nitro / Armor)
  function openCarUpgradeGarage() {
    const ov = $('vd-upgrade-overlay'), body = $('vd-upgrade-body');
    const items = [
      { k: 'engine', label: '⚡ المحرك والسرعة القصوى', cost: 1800 },
      { k: 'accel',  label: '🚀 التسارع والتيربو',       cost: 1600 },
      { k: 'grip',   label: '🛞 الثبات والفرامل',        cost: 1400 },
      { k: 'nitro',  label: '🔥 سعة وقوة النيترو',       cost: 1500 },
      { k: 'armor',  label: '🛡️ درع وهيكل العربية',      cost: 2000 }
    ];
    body.innerHTML = `<div class="lw-title">🔧 جراج تطوير السيارات</div>
      <div style="font-size:13px;color:#4ade80;margin-bottom:8px;">رصيدك: $${state.cash.toLocaleString()}</div>
      ${items.map(it => {
        const lvl = vdState.carUpgrades[it.k] || 1;
        return `<div class="vd-upg-row">
          <div style="min-width:160px;text-align:right;font-weight:800;">${it.label} (Lv.${lvl})</div>
          <div class="vd-bar"><div class="vd-bar-fill" style="width:${Math.min(100, lvl*20)}%;"></div></div>
          <button class="lw-btn" data-cupg="${it.k}" data-cost="${it.cost * lvl}" style="padding:5px 12px;font-size:11px;">${lvl>=5?'MAX ✓':`ترقية $${(it.cost*lvl).toLocaleString()}`}</button>
        </div>`;
      }).join('')}
      <button class="lw-btn sec" id="vd-upg-close" style="margin-top:10px;">إغلاق</button>`;
    body.querySelectorAll('[data-cupg]').forEach(b => b.onclick = () => {
      const k = b.dataset.cupg, cost = Number(b.dataset.cost);
      if ((vdState.carUpgrades[k] || 1) >= 5) return;
      if (state.cash < cost) { showToast('الأموال غير كافية!'); return; }
      state.cash -= cost; vdState.carUpgrades[k] = (vdState.carUpgrades[k] || 1) + 1;
      saveVD();
      cars.forEach(c => {
        if (k === 'engine') c.topSpeed *= 1.06;
        if (k === 'accel') c.accel *= 1.08;
      });
      showToast(`🔧 تم تطوير ${k} إلى المستوى ${vdState.carUpgrades[k]}!`);
      openCarUpgradeGarage();
    });
    $('vd-upg-close').onclick = () => ov.style.display = 'none';
    ov.style.display = 'flex';
  }

  // WEAPON UPGRADE SHOP (Damage / ROF / Mag / Reload + Full Stats Viewer!)
  function openWeaponUpgradeShop() {
    const ov = $('vd-upgrade-overlay'), body = $('vd-upgrade-body');
    const items = [
      { k: 'dmg',    label: '💥 الضرر (Damage)',          cost: 1500 },
      { k: 'rof',    label: '⚡ معدل الإطلاق (ROF)',       cost: 1700 },
      { k: 'mag',    label: '📦 سعة المخزن (Magazine)',   cost: 1300 },
      { k: 'reload', label: '🔄 سرعة التلقيم (Reload)',   cost: 1400 }
    ];
    const wList = (window.WEAPONS_3D_MANIFEST || []).slice(0, 6);
    body.innerHTML = `<div class="lw-title">🔫 متجر تطوير الأسلحة (وإحصائياتها)</div>
      <div style="font-size:13px;color:#4ade80;margin-bottom:8px;">رصيدك: $${state.cash.toLocaleString()}</div>
      ${items.map(it => {
        const lvl = vdState.wpnUpgrades[it.k] || 1;
        return `<div class="vd-upg-row">
          <div style="min-width:160px;text-align:right;font-weight:800;">${it.label} (Lv.${lvl})</div>
          <div class="vd-bar"><div class="vd-bar-fill" style="width:${Math.min(100, lvl*20)}%;"></div></div>
          <button class="lw-btn" data-wupg="${it.k}" data-cost="${it.cost * lvl}" style="padding:5px 12px;font-size:11px;">${lvl>=5?'MAX ✓':`ترقية $${(it.cost*lvl).toLocaleString()}`}</button>
        </div>`;
      }).join('')}
      <div style="font-size:12px;color:#7dd3fc;font-weight:800;margin:10px 0 4px;">عينة من إحصائيات الأسلحة الحقيقية (26 سلاح):</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:6px;font-size:11px;">
        ${wList.map(w => `<div style="background:rgba(2,6,23,0.65);border-radius:10px;padding:7px;border:1px solid rgba(255,255,255,0.1);">
          <b>${w.ico} ${w.name}</b><br/>ضرر: ${w.dmg} • ROF: ${w.rof} • مخزن: ${w.mag}<br/>مدى: ${w.range}م • تلقيم: ${w.reload}ث • اختراق: ${w.armorPen}%
        </div>`).join('')}
      </div>
      <button class="lw-btn sec" id="vd-upg-close" style="margin-top:10px;">إغلاق</button>`;
    body.querySelectorAll('[data-wupg]').forEach(b => b.onclick = () => {
      const k = b.dataset.wupg, cost = Number(b.dataset.cost);
      if ((vdState.wpnUpgrades[k] || 1) >= 5) return;
      if (state.cash < cost) { showToast('الأموال غير كافية!'); return; }
      state.cash -= cost; vdState.wpnUpgrades[k] = (vdState.wpnUpgrades[k] || 1) + 1;
      saveVD();
      showToast(`🔫 تم تطوير ${k} إلى المستوى ${vdState.wpnUpgrades[k]}!`);
      openWeaponUpgradeShop();
    });
    $('vd-upg-close').onclick = () => ov.style.display = 'none';
    ov.style.display = 'flex';
  }

  function openAurasShop() {
    const ov = $('vd-upgrade-overlay'), body = $('vd-upgrade-body');
    const opts = [
      { id: 'sharingan', ico: '👁️', name: 'شارنجان أحمر (Sharingan)' },
      { id: 'crown',     ico: '👑', name: 'تاج الملك الذهبي (Crown)' },
      { id: 'fire',      ico: '🔥', name: 'هالة النار الأسطورية' },
      { id: 'neon',      ico: '💜', name: 'هالة VoidDrive نيون' },
      { id: 'none',      ico: '✖️', name: 'بدون هالة' }
    ];
    body.innerHTML = `<div class="lw-title">👁️ هالات الأنمي والتاج والشارنجان</div>
      <div class="vd-div-grid">${opts.map(o => `<div class="vd-div-card" data-aura="${o.id}"><div style="font-size:32px;">${o.ico}</div><div style="font-weight:800;">${o.name}</div></div>`).join('')}</div>
      <button class="lw-btn sec" id="vd-aura-close">إغلاق</button>`;
    body.querySelectorAll('[data-aura]').forEach(c => c.onclick = () => { setAnimeAura(c.dataset.aura); ov.style.display = 'none'; });
    $('vd-aura-close').onclick = () => ov.style.display = 'none';
    ov.style.display = 'flex';
  }

  function updateVoidDrive(dt) {
    if (vdState.auraMesh) vdState.auraMesh.rotation.y += dt * 2.2;
    for (let i = vdState.glooWalls.length - 1; i >= 0; i--) {
      const gw = vdState.glooWalls[i]; gw.life -= dt;
      if (gw.life <= 0) {
        scene.remove(gw.mesh);
        const ci = wallColliders.indexOf(gw.col); if (ci >= 0) wallColliders.splice(ci, 1);
        vdState.glooWalls.splice(i, 1);
      }
    }
    const sb = $('vd-scope-bar');
    if (sb) sb.style.display = (state.mode === 'playing' && !state.currentCar) ? 'flex' : 'none';
  }

  function openVoidDriveHub() { $('vd-hub-overlay').style.display = 'flex'; }

  // Wire Hub & Division buttons
  if ($('vd-close-hub')) $('vd-close-hub').onclick = () => $('vd-hub-overlay').style.display = 'none';
  if ($('vd-go-ff')) $('vd-go-ff').onclick = () => { $('vd-hub-overlay').style.display = 'none'; startClashSquadMode('ff_clock_tower'); };
  if ($('vd-go-pes')) $('vd-go-pes').onclick = () => { $('vd-hub-overlay').style.display = 'none'; openPESLobby(); };
  if ($('vd-go-pubg')) $('vd-go-pubg').onclick = () => { $('vd-hub-overlay').style.display = 'none'; startBattleRoyaleMode('battle_royale_slum'); if (typeof brState !== 'undefined') brState.alive = 100; showToast('🪖 PUBG Mobile • 100 لاعب على الخريطة!'); };
  if ($('vd-go-asphalt')) $('vd-go-asphalt').onclick = () => { $('vd-hub-overlay').style.display = 'none'; openTrackSelector(); };
  if ($('vd-go-mirage')) $('vd-go-mirage').onclick = () => { $('vd-hub-overlay').style.display = 'none'; openModesSelector(); };
  if ($('vd-open-car-upg')) $('vd-open-car-upg').onclick = () => { $('vd-hub-overlay').style.display = 'none'; openCarUpgradeGarage(); };
  if ($('vd-open-wpn-upg')) $('vd-open-wpn-upg').onclick = () => { $('vd-hub-overlay').style.display = 'none'; openWeaponUpgradeShop(); };
  if ($('vd-open-auras')) $('vd-open-auras').onclick = () => { $('vd-hub-overlay').style.display = 'none'; openAurasShop(); };

  document.querySelectorAll('.vd-scope-btn').forEach(b => {
    b.onclick = () => {
      document.querySelectorAll('.vd-scope-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      const fov = Number(b.dataset.fov || 68);
      camera.fov = fov; camera.updateProjectionMatrix();
      showToast(`🎯 منظار: ${b.textContent} (FOV ${fov})`);
    };
  });

  buildWorld(); buildMiragePrison(); buildIronCageArena(); spawnInitialCars(); spawnExtraStreetPedestrians(24); loadEmbeddedRealCars(); spawnPedestrians(); renderHotbar(); applyEnvironment(); requestAnimationFrame(animate);
})();
