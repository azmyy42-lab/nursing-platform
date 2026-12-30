(function(){
  var DICT = {
    ar: {
      brand_mark: "ت",
      brand_name: "التمريض ببساطة",
      brand_sub: "منصة المذاكرة",
      nav_home: "الرئيسية",
      nav_courses: "الكورسات",
      nav_videos: "الفيديوهات",
      hero_pill: "منصة مجانية · من غير تسجيل",
      hero_title: 'مذاكرة <span class="accent">التمريض</span><br>بقت أسهل',
      hero_sub: "المحاضرات وملازمها والامتحانات، مرتبة محاضرة محاضرة.",
      sec_courses: "الكورسات",
      link_all_courses: "كل الكورسات",
      btn_all_courses: "كل الكورسات",
      sec_videos: "فيديوهات",
      link_all_videos: "كل الفيديوهات",
      videos_row_t: "فيديوهات القناة",
      videos_row_s: "٢٦ فيديو قصير، بالترتيب من الأقدم للأحدث",
      sec_ready: "ملفات وامتحانات جاهزة",
      ready_row_t: "ملفات وامتحانات جاهزة",
      ready_row_s: "٤ امتحانات تفاعلية و٤ صفحات مذاكرة، في مكان واحد",
      band_text: "المذاكرة مش حفظ… نفهم الأول، وبعدين نحفظ.",
      footer_desc: "محاضرات وملازم وامتحانات التمريض في مكان واحد، مفتوحة من الموبايل أو من الملف على الكمبيوتر.",
      footer_free: "✓ مجانية بالكامل، مفيش اشتراك ولا دفع",
      footer_youtube: "يوتيوب",
      footer_bottom: "كل الملفات من محتوى الكلية، ومجمّعة للمذاكرة بس.",
      subjects_count: "{n} مواد",
      semester_label: "Semester {n}",
      sem4: "السيمستر الرابع",
      sem5: "السيمستر الخامس",
      sem6: "السيمستر السادس",
      sem7: "السيمستر السابع",
      sem8: "السيمستر الثامن",
      subjects_title: "المواد",
      lectures_title: "المحاضرات",
      notes_title: "الملازم",
      exams_title: "الامتحانات",
      empty_none: "لسه مفيش حاجة مضافة هنا.",
      chip_free: "مجاني",
      search_ph: "ابحث باسم المادة أو الكود…",
      no_results: "مفيش مادة بالاسم ده.",
      ready_title: "ملفات وامتحانات جاهزة",
      ready_note: "الامتحانات التفاعلية وصفحات المذاكرة اللي اتعملت، كلها هنا.",
      ready_exams: "امتحانات تفاعلية",
      ready_notes: "صفحات مذاكرة",
      videos_title: "فيديوهات القناة",
      videos_note: '٢٦ فيديو قصير على قناة <a href="https://www.youtube.com/@AlTamreedBasata" target="_blank" rel="noopener" style="color:#076973;font-weight:700">التمريض ببساطة</a>، بالترتيب من الأقدم للأحدث. اللي لسه مش نازل مكتوب جنبه تاريخه.',
      v_avail: "متاح الآن · افتح على يوتيوب",
      v_soon: "قريبًا · {d}",
      badge_quiz: "اختبار",
      badge_page: "صفحة",
      badge_vid: "فيديو",
      q1t: "امتحان التسع محاضرات",
      q1s: "٩ أجزاء أسئلة على محاضرات التمريض الباطني والجراحي",
      q2t: "VIP Final — أسئلة الامتحان النهائي",
      q2s: "أسئلة الامتحان النهائي على الكورس",
      q3t: "بنك أسئلة Fundamentals",
      q3s: "بنك أسئلة قابل للتعديل",
      q4t: "Joint by Joint — أسئلة الحركات",
      q4s: "أسئلة على الحركات ومفاصل الجسم",
      n1t: "ملخص آخر ليلة",
      n1s: "أهم النقاط قبل الامتحان",
      n2t: "الأفكار اللي ورا ١٦٢ سؤال",
      n2s: "الفكرة ورا كل سؤال في بنك الأسئلة",
      n3t: "شرح السوائل والأملاح والحمضية",
      n3s: "ملزمة · صفحة تفتح في المتصفح",
      n4t: "جملة واحدة على كل جزء",
      n4s: "ملزمة · صفحة تفتح في المتصفح",
      loading: "بيحمّل…",
      admin_title: "لوحة التحكم",
      admin_signin: "تسجيل الدخول",
      admin_email: "البريد الإلكتروني",
      admin_password: "كلمة السر",
      admin_signin_btn: "دخول",
      admin_signout: "خروج",
      admin_signup: "حساب جديد",
      admin_signed_as: "داخل باسم",
      admin_owner_note: "التعديل لصاحب الموقع بس.",
      admin_add: "إضافة",
      admin_edit: "تعديل",
      admin_delete: "حذف",
      admin_save: "حفظ",
      admin_cancel: "إلغاء",
      admin_up: "▲",
      admin_down: "▼",
      admin_new_subject: "مادة جديدة",
      admin_new_item: "إضافة عنصر",
      admin_kind: "النوع",
      admin_item_title: "العنوان",
      admin_link: "اللينك",
      admin_file: "ملف",
      admin_upload: "ارفع ملف",
      admin_uploading: "بيرفع…",
      admin_code: "الكود",
      admin_name: "الاسم",
      admin_semester: "السيمستر",
      admin_confirm_delete: "متأكد إنك عايز تحذف؟",
      admin_saved: "اتحفظ",
      admin_error: "حصل خطأ، جرّب تاني.",
      admin_wrong: "الإيميل أو كلمة السر غلط.",
      admin_subjects: "المواد",
      admin_items: "المحتوى",
      admin_back: "رجوع",
      admin_pick_semester: "اختار السيمستر",
      admin_or: "أو",
      admin_first_time: "أول مرة؟ اعمل حساب",
      admin_create_btn: "اعمل حساب",
      admin_have_account: "عندك حساب؟ سجّل دخول",
      admin_must_email: "الحساب لازم يكون azmyy42@gmail.com — أي إيميل تاني مش هيعرف يحفظ.",
      admin_signed_up: "اتعمل الحساب، تقدر تدخل دلوقتي.",
      admin_signing_up: "بيعمل الحساب…",
      admin_content: "المحتوى",
      admin_add_item: "إضافة",
      admin_save_item: "حفظ",
      admin_cancel_item: "إلغاء",
      admin_edit_subject: "تعديل المادة",
      admin_file_choose: "اختار ملف",

      admin_content_open: "المحتوى مفتوح",
      admin_content_locked: "المحتوى مقفول",
      admin_content_hint: "لما تقفله، الزائر اللي مش داخل يشوف شاشة قفل بدل المحتوى. اللي داخل بيفضل يشوف كل حاجة.",
      admin_accounts: "الحسابات",
      admin_accounts_title: "كل الحسابات",
      admin_created: "اتعمل",
      admin_last_seen: "آخر دخول",
      admin_never: "لسه مدخلش",
      admin_no_accounts: "مفيش حسابات لسه.",

      nav_account: "حسابي",
      acc_title: "حسابي",
      acc_signin: "تسجيل الدخول",
      acc_create: "اعمل حساب",
      acc_signin_btn: "دخول",
      acc_create_btn: "اعمل حساب",
      acc_signed_in: "إنت داخل باسم",
      acc_signout: "خروج",
      acc_note: "الحساب بيخليك تشوف كل حاجة، حتى لو المحتوى مقفول.",
      acc_first: "أول مرة؟ اعمل حساب",
      acc_have: "عندك حساب؟ سجّل دخول",
      acc_created: "اتعمل الحساب، تقدر تدخل دلوقتي.",
      lock_title: "المحتوى مقفول دلوقتي",
      lock_text: "سجّل دخول أو اعمل حساب عشان تشوف المحاضرات والملازم.",
      lock_signin: "تسجيل الدخول",
      lock_create: "اعمل حساب",

      kind_lecture: "محاضرة",
      kind_handout: "ملزمة",
      kind_exam: "امتحان",
      open_link: "افتح",
      download: "نزّل",
      no_items: "لسه مفيش حاجة مضافة هنا."
    },
    en: {
      brand_mark: "N",
      brand_name: "Nursing, Simply",
      brand_sub: "Study platform",
      nav_home: "Home",
      nav_courses: "Courses",
      nav_videos: "Videos",
      hero_pill: "Free · no sign-up",
      hero_title: 'Studying <span class="accent">nursing</span><br>just got easier',
      hero_sub: "Lectures, their notes and exams, arranged lecture by lecture.",
      sec_courses: "Courses",
      link_all_courses: "All courses",
      btn_all_courses: "All courses",
      sec_videos: "Videos",
      link_all_videos: "All videos",
      videos_row_t: "Channel videos",
      videos_row_s: "26 short videos, oldest first",
      sec_ready: "Ready files and exams",
      ready_row_t: "Ready files and exams",
      ready_row_s: "4 interactive exams and 4 study pages, all in one place",
      band_text: "Studying isn't memorising… understand first, then memorise.",
      footer_desc: "Nursing lectures, notes and exams in one place, open on your phone or from the file on your computer.",
      footer_free: "✓ Completely free, no subscription, no payment",
      footer_youtube: "YouTube",
      footer_bottom: "All files are the college's own material, gathered for study only.",
      subjects_count: "{n} subjects",
      semester_label: "Semester {n}",
      sem4: "Semester 4",
      sem5: "Semester 5",
      sem6: "Semester 6",
      sem7: "Semester 7",
      sem8: "Semester 8",
      subjects_title: "Subjects",
      lectures_title: "Lectures",
      notes_title: "Notes",
      exams_title: "Exams",
      empty_none: "Nothing added here yet.",
      chip_free: "Free",
      search_ph: "Search by subject name or code…",
      no_results: "No subject with that name.",
      ready_title: "Ready files and exams",
      ready_note: "The interactive exams and study pages made so far, all here.",
      ready_exams: "Interactive exams",
      ready_notes: "Study pages",
      videos_title: "Channel videos",
      videos_note: '26 short videos on the <a href="https://www.youtube.com/@AlTamreedBasata" target="_blank" rel="noopener" style="color:#076973;font-weight:700">Nursing, Simply</a> channel, oldest first. Anything not out yet shows its date.',
      v_avail: "Out now · open on YouTube",
      v_soon: "Soon · {d}",
      badge_quiz: "Quiz",
      badge_page: "Page",
      badge_vid: "Video",
      q1t: "The nine-lecture exam",
      q1s: "9 parts of questions on the medical-surgical lectures",
      q2t: "VIP Final — final exam questions",
      q2s: "Final exam questions on the course",
      q3t: "Fundamentals question bank",
      q3s: "An editable question bank",
      q4t: "Joint by Joint — movement questions",
      q4s: "Questions on movement and the body's joints",
      n1t: "Last-night summary",
      n1s: "The key points before the exam",
      n2t: "The ideas behind 162 questions",
      n2s: "The idea behind every question in the bank",
      n3t: "Fluids, electrolytes and acid-base explained",
      n3s: "Notes · opens in the browser",
      n4t: "One sentence per part",
      n4s: "Notes · opens in the browser",
      loading: "Loading…",
      admin_title: "Admin panel",
      admin_signin: "Sign in",
      admin_email: "Email",
      admin_password: "Password",
      admin_signin_btn: "Sign in",
      admin_signout: "Sign out",
      admin_signup: "Create account",
      admin_signed_as: "Signed in as",
      admin_owner_note: "Only the site owner can edit.",
      admin_add: "Add",
      admin_edit: "Edit",
      admin_delete: "Delete",
      admin_save: "Save",
      admin_cancel: "Cancel",
      admin_up: "▲",
      admin_down: "▼",
      admin_new_subject: "New subject",
      admin_new_item: "Add item",
      admin_kind: "Kind",
      admin_item_title: "Title",
      admin_link: "Link",
      admin_file: "File",
      admin_upload: "Upload file",
      admin_uploading: "Uploading…",
      admin_code: "Code",
      admin_name: "Name",
      admin_semester: "Semester",
      admin_confirm_delete: "Delete this for good?",
      admin_saved: "Saved",
      admin_error: "Something went wrong, try again.",
      admin_wrong: "Wrong email or password.",
      admin_subjects: "Subjects",
      admin_items: "Content",
      admin_back: "Back",
      admin_pick_semester: "Pick a semester",
      admin_or: "or",
      admin_first_time: "First time? Create an account",
      admin_create_btn: "Create account",
      admin_have_account: "Already have an account? Sign in",
      admin_must_email: "The account must be azmyy42@gmail.com — any other address cannot save anything.",
      admin_signed_up: "Account created, you can sign in now.",
      admin_signing_up: "Creating the account…",
      admin_content: "Content",
      admin_add_item: "Add",
      admin_save_item: "Save",
      admin_cancel_item: "Cancel",
      admin_edit_subject: "Edit subject",
      admin_file_choose: "Choose a file",

      admin_content_open: "Content is open",
      admin_content_locked: "Content is locked",
      admin_content_hint: "When locked, a visitor who is not signed in sees a lock screen instead of the content. Anyone signed in still sees everything.",
      admin_accounts: "Accounts",
      admin_accounts_title: "All accounts",
      admin_created: "Created",
      admin_last_seen: "Last sign-in",
      admin_never: "Never signed in",
      admin_no_accounts: "No accounts yet.",

      nav_account: "Account",
      acc_title: "Account",
      acc_signin: "Sign in",
      acc_create: "Create an account",
      acc_signin_btn: "Sign in",
      acc_create_btn: "Create account",
      acc_signed_in: "Signed in as",
      acc_signout: "Sign out",
      acc_note: "An account lets you read everything, even when the content is locked.",
      acc_first: "First time? Create an account",
      acc_have: "Already have an account? Sign in",
      acc_created: "Account created, you can sign in now.",
      lock_title: "The content is locked right now",
      lock_text: "Sign in or create an account to see the lectures and notes.",
      lock_signin: "Sign in",
      lock_create: "Create an account",

      kind_lecture: "Lecture",
      kind_handout: "Notes",
      kind_exam: "Exam",
      open_link: "Open",
      download: "Download",
      no_items: "Nothing added here yet."
    }
  };
  window.tbsT = get;
  window.tbsLang = function(){ return cur; };
  var ARD = "٠١٢٣٤٥٦٧٨٩";
  function toAr(s){ return String(s).replace(/[0-9]/g, function(d){ return ARD[+d]; }); }
  function get(k, lang){
    var d = DICT[lang] || {}, v = d[k];
    if (v === undefined) v = DICT.ar[k];
    return v === undefined ? null : v;
  }
  function fmt(s, lang, el){
    var n = el.getAttribute("data-i18n-n");
    if (n !== null) s = s.replace(/\{n\}/g, lang === "ar" ? toAr(n) : n);
    var d = el.getAttribute("data-i18n-d");
    if (d !== null) {
      var p = d.split("|"), dv = (lang === "en" && p[1]) ? p[1] : p[0];
      s = s.replace(/\{d\}/g, dv);
    }
    return s;
  }
  function apply(lang){
    var root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    if (lang === "en") { if (root.className.indexOf("lang-en") < 0) root.className = (root.className + " lang-en").trim(); }
    else root.className = root.className.replace(/\blang-en\b/g, "").trim();
    var els = document.querySelectorAll("[data-i18n]"), i, el, v;
    for (i = 0; i < els.length; i++) {
      el = els[i];
      v = get(el.getAttribute("data-i18n"), lang);
      if (v === null) continue;
      v = fmt(v, lang, el);
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = v;
      else el.textContent = v;
    }
    var ph = document.querySelectorAll("[data-i18n-ph]");
    for (i = 0; i < ph.length; i++) {
      v = get(ph[i].getAttribute("data-i18n-ph"), lang);
      if (v !== null) ph[i].setAttribute("placeholder", v);
    }
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-lang-btn") === lang;
      btns[i].className = "lang-btn" + (on ? " on" : "");
      btns[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }
  var cur = "ar";
  try { var saved = localStorage.getItem("tbs.lang"); if (saved === "en" || saved === "ar") cur = saved; } catch (e) {}
  var qm = (location.search || "").match(/[?&]lang=(en|ar)(?:&|$)/);
  if (qm) { cur = qm[1]; try { localStorage.setItem("tbs.lang", cur); } catch (e) {} }
  document.documentElement.setAttribute("lang", cur);
  document.documentElement.setAttribute("dir", cur === "ar" ? "rtl" : "ltr");
  if (cur === "en") document.documentElement.className = (document.documentElement.className + " lang-en").trim();
  function set(lang){
    cur = lang;
    try { localStorage.setItem("tbs.lang", lang); } catch (e) {}
    apply(lang);
  }
  function boot(){
    apply(cur);
    var btns = document.querySelectorAll("[data-lang-btn]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function(){ set(this.getAttribute("data-lang-btn")); });
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.tbsSetLang = set;
})();
