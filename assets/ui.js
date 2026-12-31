/* ============================================================
   UI shell: i18n, header/footer, graffiti mark, animations
   ============================================================ */
(function () {
  var LK = "ya_lang";
  var D = {
    ar: {
      brand_name: "د. يوسف عزمي", brand_sub: "منصة التمريض",
      nav_home: "الرئيسية", nav_courses: "الكورسات", nav_videos: "الفيديوهات",
      nav_files: "الملفات", nav_account: "حسابي", nav_admin: "لوحة التحكم", nav_ai: "تيم AI",
      hero_pill: "منصة مجانية · محاضرات وملخصات وامتحانات",
      hero_title: "مذاكرة التمريض بقت أسهل",
      hero_sub: "المحاضرات وملازمها والامتحانات، مرتبة مادة مادة ومحاضرة محاضرة.",
      cta_courses: "ادخل على الكورسات", cta_videos: "الفيديوهات",
      sec_courses: "الكورسات", sec_videos: "فيديوهات", sec_files: "ملفات وامتحانات جاهزة",
      all_courses: "كل الكورسات", all_videos: "كل الفيديوهات",
      loading: "بيحمّل…", no_items: "لسه مفيش حاجة هنا", no_results: "مفيش نتائج",
      sem4: "السيمستر الرابع", sem5: "السيمستر الخامس", sem6: "السيمستر السادس",
      sem7: "السيمستر السابع", sem8: "السيمستر الثامن",
      subjects_count: "{n} مادة", videos_count: "{n} فيديو",
      search_ph: "ابحث باسم المادة أو الكود…",
      lectures: "المحاضرات", summaries: "الملخصات", exams: "الامتحانات",
      lecture: "محاضرة", summary: "ملخص", exam: "امتحان",
      lecture_n: "المحاضرة {n}", summary_n: "الملخص {n}", exam_n: "الامتحان {n}",
      upload: "ارفع", new_slot: "خانة جديدة",
      empty_slot: "خانة فاضية — ارفع المحتوى",
      open_item: "افتح", edit_item: "تعديل", delete_item: "مسح", move_up: "▲", move_down: "▼",
      signed_in: "مسجل دخول", sign_in: "تسجيل الدخول", sign_out: "خروج", sign_up: "حساب جديد",
      email: "الإيميل", password: "الباسورد",
      acc_note: "الحساب بيفتح لك كل المحتوى حتى لو مقفول.",
      first_time: "أول مرة؟ اعمل حساب", have_account: "عندك حساب؟ سجّل دخول",
      lock_title: "المحتوى مقفول دلوقتي",
      lock_text: "سجّل دخولك عشان تكمل المذاكرة.",
      admin_title: "لوحة التحكم", admin_accounts: "الحسابات", admin_visits: "الزيارات", admin_content: "المحتوى",
      content_state: "حالة المحتوى", content_open: "مفتوح للكل", content_locked: "مقفول لغير المسجلين",
      accounts_total: "إجمالي الحسابات", visits_total: "زيارات", banned_count: "محظور",
      ban: "احظر", unban: "فك الحظر", banned: "محظور", active: "نشط",
      created: "اتعمل", last_seen: "آخر دخول", visits: "الزيارات",
      export_csv: "نزّل CSV", copy_csv: "انسخ للشيت",
      add_subject: "إضافة مادة", save: "حفظ", cancel: "إلغاء", delete: "مسح",
      code: "الكود", name: "الاسم", add: "إضافة",
      confirm_delete: "متأكد إنك عايز تمسح؟",
      saved: "اتحفظ", error: "حصل خطأ",
      upload_title: "ارفع المحتوى", upload_sub: "ملف من جهازك أو لينك.",
      title: "العنوان", file: "ملف", link: "لينك",
      f_title: "عنوان المحاضرة", f_file: "اختار ملف (PDF أو غيره)", f_link: "أو حط لينك",
      upload_btn: "ارفع واحفظ", uploading: "بيرفع…",
      admin_hint: "انت داخل كأدمن، كل حاجة قابلة للتعديل من هنا.",
      bad_account: "الحساب ده محظور من المنصة.",
      welcome: "أهلاً بيك", back: "رجوع",
      accounts_hint: "كل حساب دخل المنصة بيتسجل تلقائي هنا.",
      visits_hint: "آخر الزيارات بالترتيب.",
      no_accounts: "لسه محدش سجل.",
      grade: "الفرقة", semester: "السيمستر",
      videos_note: "٢٦ فيديو قصير على قناة التمريض ببساطة، بالترتيب من الأقدم للأحدث.",
      soon: "قريبًا", available: "متاح الآن · افتح على يوتيوب",
      ready_title: "ملفات وامتحانات جاهزة",
      ready_note: "الامتحانات التفاعلية وصفحات المذاكرة اللي اتعملت، كلها هنا.",
      interactive_exams: "امتحانات تفاعلية", study_pages: "صفحات مذاكرة",
      vids_title: "فيديوهات القناة", vids_sub: "كل فيديوهات التمريض ببساطة، بتتفرج عليها هنا من غير ما تسيب المنصة.",
      vids_live: "نازل ومتاح", vids_soon: "لسه مش نازل", vids_count: "{n} فيديو",
      vids_watch: "شغّل", vids_play: "شغّل الفيديو", vids_open_yt: "افتح على يوتيوب",
      vids_upcoming: "اللي جاي", vids_upcoming_sub: "بينزل فيديو جديد كل يومين.",
      vids_channel: "القناة على يوتيوب", vids_add: "فيديو جديد", vids_add_title: "إضافة فيديو",
      vids_url: "لينك الفيديو على يوتيوب", vids_name: "عنوان الفيديو", vids_series: "السلسلة (اختياري)",
      vids_newest: "أحدث فيديو", vids_all: "كل الفيديوهات",
      brand_tag: "د. يوسف عزمي",
      tagline: "مذاكرة أذكى · تمريض أسهل",
      stat_subjects: "مادة", stat_sems: "سيمسترات", stat_videos: "فيديو", stat_files: "ملف وامتحان",
      band: "المذاكرة مش حفظ… نفهم الأول، وبعدين نحفظ.",
      footer_desc: "محاضرات وملازم وامتحانات التمريض في مكان واحد، مفتوحة من الموبايل أو الكمبيوتر.",
      footer_free: "✓ مجانية بالكامل، مفيش اشتراك ولا دفع",
      footer_bottom: "كل الملفات من محتوى الكلية، ومجمّعة للمذاكرة بس.",
      no_admin: "الصفحة دي للأدمن بس."
    },
    en: {
      brand_name: "Dr Youssef Azmy", brand_sub: "Nursing Platform",
      nav_home: "Home", nav_courses: "Courses", nav_videos: "Videos",
      nav_files: "Files", nav_account: "My account", nav_admin: "Control panel", nav_ai: "AI team",
      hero_pill: "Free platform · lectures, summaries, exams",
      hero_title: "Nursing study, made simple",
      hero_sub: "Lectures, their handouts and exams, arranged subject by subject, lecture by lecture.",
      cta_courses: "Browse the courses", cta_videos: "Videos",
      sec_courses: "Courses", sec_videos: "Videos", sec_files: "Ready files & exams",
      all_courses: "All courses", all_videos: "All videos",
      loading: "Loading…", no_items: "Nothing here yet", no_results: "No results",
      sem4: "Semester 4", sem5: "Semester 5", sem6: "Semester 6", sem7: "Semester 7", sem8: "Semester 8",
      subjects_count: "{n} subjects", videos_count: "{n} videos",
      search_ph: "Search by subject name or code…",
      lectures: "Lectures", summaries: "Summaries", exams: "Exams",
      lecture: "Lecture", summary: "Summary", exam: "Exam",
      lecture_n: "Lecture {n}", summary_n: "Summary {n}", exam_n: "Exam {n}",
      upload: "Upload", new_slot: "New slot",
      empty_slot: "Empty slot — upload content",
      open_item: "Open", edit_item: "Edit", delete_item: "Delete", move_up: "▲", move_down: "▼",
      signed_in: "Signed in", sign_in: "Sign in", sign_out: "Sign out", sign_up: "Create account",
      email: "Email", password: "Password",
      acc_note: "An account unlocks everything, even when content is locked.",
      first_time: "First time? Create an account", have_account: "Already have an account? Sign in",
      lock_title: "Content is locked right now",
      lock_text: "Sign in to keep studying.",
      admin_title: "Control panel", admin_accounts: "Accounts", admin_visits: "Visits", admin_content: "Content",
      content_state: "Content state", content_open: "Open to everyone", content_locked: "Locked for guests",
      accounts_total: "Accounts", visits_total: "Visits", banned_count: "Banned",
      ban: "Ban", unban: "Unban", banned: "Banned", active: "Active",
      created: "Created", last_seen: "Last seen", visits: "Visits",
      export_csv: "Download CSV", copy_csv: "Copy for Sheets",
      add_subject: "Add subject", save: "Save", cancel: "Cancel", delete: "Delete",
      code: "Code", name: "Name", add: "Add",
      confirm_delete: "Delete this for sure?",
      saved: "Saved", error: "Something went wrong",
      upload_title: "Upload content", upload_sub: "A file from your device or a link.",
      title: "Title", file: "File", link: "Link",
      f_title: "Title", f_file: "Pick a file (PDF or other)", f_link: "or paste a link",
      upload_btn: "Upload and save", uploading: "Uploading…",
      admin_hint: "You are signed in as admin — everything here is editable.",
      bad_account: "This account is banned from the platform.",
      welcome: "Welcome", back: "Back",
      accounts_hint: "Every account that enters the platform is logged here automatically.",
      visits_hint: "Latest visits, newest first.",
      no_accounts: "No accounts yet.",
      grade: "Year", semester: "Semester",
      videos_note: "26 short videos on the Al-Tamreed Basata channel, oldest to newest.",
      soon: "Coming soon", available: "Available now · open on YouTube",
      ready_title: "Ready files & exams",
      ready_note: "The interactive exams and study pages, all in one place.",
      interactive_exams: "Interactive exams", study_pages: "Study pages",
      vids_title: "Channel videos", vids_sub: "Every Al-Tamreed Basata video, watchable right here.",
      vids_live: "Live", vids_soon: "Coming", vids_count: "{n} videos",
      vids_watch: "Play", vids_play: "Play video", vids_open_yt: "Open on YouTube",
      vids_upcoming: "Coming up", vids_upcoming_sub: "A new video every two days.",
      vids_channel: "The channel on YouTube", vids_add: "New video", vids_add_title: "Add a video",
      vids_url: "YouTube link", vids_name: "Video title", vids_series: "Series (optional)",
      vids_newest: "Newest video", vids_all: "All videos",
      brand_tag: "Dr Youssef Azmy",
      tagline: "Study smarter · nurse better",
      stat_subjects: "subjects", stat_sems: "semesters", stat_videos: "videos", stat_files: "files & exams",
      band: "Studying is not memorising… understand first, then memorise.",
      footer_desc: "Nursing lectures, handouts and exams in one place, open from your phone or laptop.",
      footer_free: "✓ Completely free, no subscription, no payment",
      footer_bottom: "All files come from the college material, gathered for studying only.",
      no_admin: "This page is for the admin only."
    }
  };

  function lang() {
    var v = null;
    try { v = localStorage.getItem(LK); } catch (e) {}
    return v === "en" ? "en" : "ar";
  }
  function setLang(l) {
    try { localStorage.setItem(LK, l); } catch (e) {}
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    location.reload();
  }
  function t(key, vars) {
    var l = lang();
    var s = (D[l] && D[l][key]) || (D.ar[key]) || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace(new RegExp("\\{" + k + "\\}", "g"), vars[k]); });
    return s;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c];
    });
  }
  function digits(n) {
    if (lang() === "en") return String(n);
    return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  }
  function num(n) { return digits(n); }

  /* ---------- graffiti wordmark ---------- */
  function tag(uid) {
    uid = uid || "a";
    return '' +
'<svg class="tag" viewBox="0 0 900 230" role="img" aria-label="Dr Youssef Azmy">' +
'<defs>' +
'<linearGradient id="tg' + uid + '" x1="0" y1="0" x2="1" y2="1">' +
'<stop offset="0%" stop-color="#2ee6c5"><animate attributeName="stop-color" values="#2ee6c5;#3ad2ff;#a86bff;#2ee6c5" dur="9s" repeatCount="indefinite"/></stop>' +
'<stop offset="55%" stop-color="#3ad2ff"><animate attributeName="stop-color" values="#3ad2ff;#a86bff;#ff5ea8;#3ad2ff" dur="9s" repeatCount="indefinite"/></stop>' +
'<stop offset="100%" stop-color="#a86bff"><animate attributeName="stop-color" values="#a86bff;#2ee6c5;#3ad2ff;#a86bff" dur="9s" repeatCount="indefinite"/></stop>' +
'</linearGradient>' +
'<filter id="sp' + uid + '" x="-10%" y="-20%" width="120%" height="150%">' +
'<feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="7" result="n"/>' +
'<feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G"/>' +
'<feGaussianBlur stdDeviation="1.4"/>' +
'</filter>' +
'</defs>' +
'<g transform="translate(0,6) skewX(-7)">' +
'<text x="450" y="142" text-anchor="middle" font-family="Bungee, Permanent Marker, sans-serif" font-size="86" letter-spacing="1" textLength="820" lengthAdjust="spacingAndGlyphs" fill="url(#tg' + uid + ')" opacity="0.30" filter="url(#sp' + uid + ')">DR YOUSSEF AZMY</text>' +
'<text x="450" y="142" text-anchor="middle" font-family="Bungee, Permanent Marker, sans-serif" font-size="86" letter-spacing="1" textLength="820" lengthAdjust="spacingAndGlyphs" class="stroke" fill="none" stroke="#080c16" stroke-width="17" stroke-linejoin="round">DR YOUSSEF AZMY</text>' +
'<text x="450" y="142" text-anchor="middle" font-family="Bungee, Permanent Marker, sans-serif" font-size="86" letter-spacing="1" textLength="820" lengthAdjust="spacingAndGlyphs" fill="url(#tg' + uid + ')" stroke="#05080f" stroke-width="2">DR YOUSSEF AZMY</text>' +
'<text x="450" y="142" text-anchor="middle" font-family="Bungee, Permanent Marker, sans-serif" font-size="86" letter-spacing="1" textLength="820" lengthAdjust="spacingAndGlyphs" fill="none" stroke="rgba(255,255,255,.55)" stroke-width="0.9">DR YOUSSEF AZMY</text>' +
'</g>' +
'<g class="drips" fill="url(#tg' + uid + ')">' +
'<rect class="drip" x="118" y="150" width="9" height="34" rx="4.5"/>' +
'<rect class="drip" x="352" y="150" width="7" height="24" rx="3.5"/>' +
'<rect class="drip" x="606" y="150" width="10" height="42" rx="5"/>' +
'<rect class="drip" x="782" y="150" width="7" height="28" rx="3.5"/>' +
'</g>' +
'<g opacity=".85" fill="#b6ff3d">' +
'<circle cx="86" cy="86" r="3"><animate attributeName="opacity" values="0.2;1;0.2" dur="2.6s" repeatCount="indefinite"/></circle>' +
'<circle cx="828" cy="62" r="2.4"><animate attributeName="opacity" values="1;0.2;1" dur="3.4s" repeatCount="indefinite"/></circle>' +
'<circle cx="742" cy="176" r="2"><animate attributeName="opacity" values="0.3;1;0.3" dur="2.1s" repeatCount="indefinite"/></circle>' +
'<circle cx="158" cy="196" r="2.6" fill="#ff5ea8"><animate attributeName="opacity" values="0.4;1;0.4" dur="3s" repeatCount="indefinite"/></circle>' +
'</g>' +
'</svg>';
  }

  /* ---------- header ---------- */
  var NAV = [
    { id: "home", href: "index.html", k: "nav_home" },
    { id: "courses", href: "courses.html", k: "nav_courses" },
    { id: "videos", href: "videos.html", k: "nav_videos" },
    { id: "files", href: "ready.html", k: "nav_files" },
    { id: "account", href: "account.html", k: "nav_account" }
  ];

  function header(active, isAdmin) {
    var l = lang();
    var items = NAV.map(function (n) {
      return '<a href="' + n.href + '" class="' + (active === n.id ? "on" : "") + '">' + esc(t(n.k)) + "</a>";
    }).join("");
    if (isAdmin) {
      items += '<a href="ai.html" class="admin-link ' + (active === "ai" ? "on" : "") + '">✦ ' + esc(t("nav_ai")) + "</a>";
      items += '<a href="manage.html" class="admin-link ' + (active === "manage" ? "on" : "") + '">⚙ ' + esc(t("nav_admin")) + "</a>";
    }
    return '<div class="top-in">' +
      '<a class="brand" href="index.html">' +
      '<span class="brand-badge">YA</span>' +
      '<span class="brand-txt"><b>' + esc(t("brand_name")) + "</b><span>" + esc(t("brand_sub")) + "</span></span>" +
      "</a>" +
      '<div class="lang"><button type="button" class="lang-btn ' + (l === "ar" ? "on" : "") + '" data-lang="ar">AR</button>' +
      '<button type="button" class="lang-btn ' + (l === "en" ? "on" : "") + '" data-lang="en">EN</button></div>' +
      '<nav class="nav">' + items + "</nav></div>";
  }

  function footer() {
    return '<div class="wrap">' +
      '<div class="brand"><span class="brand-badge">YA</span>' +
      '<span class="brand-txt"><b>' + esc(t("brand_name")) + "</b><span>" + esc(t("brand_sub")) + "</span></span></div>" +
      "<p>" + esc(t("footer_desc")) + "</p>" +
      '<div class="free">' + esc(t("footer_free")) + "</div>" +
      '<div class="foot-links">' +
      '<a href="index.html">' + esc(t("nav_home")) + "</a>" +
      '<a href="courses.html">' + esc(t("nav_courses")) + "</a>" +
      '<a href="videos.html">' + esc(t("nav_videos")) + "</a>" +
      '<a href="https://www.youtube.com/@AlTamreedBasata" target="_blank" rel="noopener">YouTube</a>' +
      "</div>" +
      '<div class="foot-bottom">' + esc(t("footer_bottom")) + "</div></div>";
  }


  /* ---------- confirm dialog ---------- */
  function confirmBox(message, okText, cancelText) {
    return new Promise(function(resolve){
      var bg = document.createElement("div");
      bg.className = "sheet-bg";
      bg.innerHTML = '<div class="sheet" style="max-width:420px"><h3>' + esc(message) + '</h3>' +
        '<div class="btn-row" style="margin-top:18px">' +
        '<button class="btn" id="cy" style="flex:1">' + esc(okText || "OK") + '</button>' +
        '<button class="btn ghost" id="cn" style="flex:1">' + esc(cancelText || t("cancel")) + '</button></div></div>';
      document.body.appendChild(bg);
      function done(v){ bg.remove(); resolve(v); }
      bg.querySelector("#cy").onclick = function(){ done(true); };
      bg.querySelector("#cn").onclick = function(){ done(false); };
      bg.addEventListener("click", function(e){ if (e.target === bg) done(false); });
    });
  }

  /* ---------- reveal ---------- */
  function reveal() {
    var els = document.querySelectorAll(".rv:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- toast ---------- */
  var toastEl = null;
  function toast(msg, kind) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.style.cssText = "position:fixed;z-index:400;bottom:22px;left:50%;transform:translateX(-50%);padding:12px 18px;border-radius:14px;font-weight:800;font-size:13.5px;box-shadow:0 20px 50px -20px #000;transition:.25s;opacity:0;max-width:90vw;text-align:center";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.style.background = kind === "err" ? "linear-gradient(115deg,#ff5e6c,#ff2d55)" : "linear-gradient(115deg,#8ef0b4,#2ee6c5)";
    toastEl.style.color = kind === "err" ? "#fff" : "#04121a";
    toastEl.style.opacity = "1";
    toastEl.style.transform = "translateX(-50%) translateY(0)";
    clearTimeout(toastEl.__t);
    toastEl.__t = setTimeout(function () { toastEl.style.opacity = "0"; toastEl.style.transform = "translateX(-50%) translateY(10px)"; }, 2600);
  }

  /* ---------- blocked screen ---------- */
  function blocked() {
    document.body.innerHTML = '<div class="wrap" style="padding:80px 0;text-align:center">' +
      '<div style="font-size:44px">🚫</div><h1 class="page">' + esc(t("bad_account")) + "</h1>" +
      '<a class="btn" href="index.html">' + esc(t("nav_home")) + "</a></div>";
  }

  /* ---------- init ---------- */
  var state = { user: null, admin: false, open: true, ready: false };
  var cbs = [];

  function onAuth(cb) { cbs.push(cb); if (state.ready) cb(state); }

  async function init(opts) {
    opts = opts || {};
    document.documentElement.lang = lang();
    document.documentElement.dir = lang() === "ar" ? "rtl" : "ltr";

    var top = document.querySelector("header.top");
    if (top && !top.dataset.done) { top.innerHTML = header(opts.active, false); top.dataset.done = "1"; }
    var foot = document.querySelector("footer.foot");
    if (foot && !foot.dataset.done) { foot.innerHTML = footer(); foot.dataset.done = "1"; }

    if (!document.__langBound) {
      document.__langBound = true;
      document.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest("[data-lang]") : null;
        if (!b) return;
        e.preventDefault();
        setLang(b.getAttribute("data-lang"));
      });
    }
    reveal();

    window.SBReady(async function (c) {
      if (!c) { state.ready = true; cbs.forEach(function (f) { f(state); }); return; }
      var sess = await sbSession();
      state.user = sess ? sess.user : null;
      if (state.user) {
        var res = await sbLogVisit(location.pathname);
        if (res && res.banned) { await sbSignOut(); blocked(); return; }
        state.admin = await sbIsAdmin();
        if (!state.admin && state.user && (state.user.email || "").toLowerCase() === "azmyy42@gmail.com") state.admin = true;
      }
      state.open = await sbIsOpen();
      if (state.admin && top) top.innerHTML = header(opts.active, true);
      c.auth.onAuthStateChange(function (_e, s) {
        var was = !!state.user;
        state.user = s ? s.user : null;
        if (was && !state.user) location.reload();
      });
      state.ready = true;
      cbs.forEach(function (f) { f(state); });
    });
  }

  window.YA = {
    init: init, onAuth: onAuth, state: state,
    t: t, esc: esc, digits: digits, num: num, lang: lang, setLang: setLang,
    tag: tag, toast: toast, reveal: reveal, confirm: confirmBox
  };
  window.t = t;
})();
