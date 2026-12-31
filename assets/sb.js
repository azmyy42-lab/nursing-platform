/* ============================================================
   Supabase config + data layer
   Dr Youssef Azmy nursing platform
   ============================================================ */
window.SB_URL = "https://wjwiechhoornazwjtgmu.supabase.co";
window.SB_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indqd2llY2hob29ybmF6d2p0Z211Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg2MzI3MzAsImV4cCI6MjExNDIwODczMH0.UwENgxsukYJOa9KjrB0NsGU4lEeos2iP5r4YADFCx0Q";
window.SB = null;

(function () {
  function boot(cb) {
    if (window.supabase && window.supabase.createClient) {
      return cb(window.supabase.createClient(window.SB_URL, window.SB_ANON, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      }));
    }
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
    s.onload = function () {
      window.SB = window.supabase.createClient(window.SB_URL, window.SB_ANON, {
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
      });
      cb(window.SB);
    };
    s.onerror = function () { cb(null); };
    document.head.appendChild(s);
  }

  window.SBReady = function (cb) {
    if (window.SB) return cb(window.SB);
    if (window.__sbWaiting) { window.__sbQueue.push(cb); return; }
    window.__sbWaiting = true;
    window.__sbQueue = [cb];
    boot(function (c) {
      window.SB = c;
      window.__sbWaiting = false;
      window.__sbQueue.forEach(function (f) { f(c); });
      window.__sbQueue = [];
    });
  };

  function db() { return window.SB; }

  /* ---------- session ---------- */
  window.sbSession = async function () {
    var s = await db().auth.getSession();
    return s && s.data ? s.data.session : null;
  };
  window.sbUser = async function () {
    var s = await window.sbSession();
    return s ? s.user : null;
  };
  window.sbSignIn = async function (email, password) {
    return db().auth.signInWithPassword({ email: email, password: password });
  };
  window.sbSignUp = async function (email, password) {
    return db().auth.signUp({ email: email, password: password });
  };
  window.sbSignOut = async function () { await db().auth.signOut(); };
  window.sbGoogle = async function () {
    return db().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: location.origin + location.pathname.replace(/[^/]*$/, "") + "index.html" }
    });
  };

  /* ---------- admin ---------- */
  window.sbIsAdmin = async function () {
    try {
      var r = await db().rpc("is_admin");
      return !r.error && r.data === true;
    } catch (e) { return false; }
  };

  /* ---------- visit log / ban gate ---------- */
  window.sbLogVisit = async function (page) {
    try {
      var r = await db().rpc("log_visit", { p_page: page || location.pathname });
      if (r.error) return { ok: false };
      return r.data || { ok: false };
    } catch (e) { return { ok: false }; }
  };

  /* ---------- content ---------- */
  window.sbGetSubjects = async function () {
    var r = await db().from("subjects").select("id,semester,code,name,slug,position")
      .order("semester", { ascending: true }).order("position", { ascending: true });
    if (r.error) throw r.error;
    return r.data || [];
  };
  window.sbGetSubject = async function (slug) {
    var r = await db().from("subjects").select("id,semester,code,name,slug").eq("slug", slug).maybeSingle();
    if (r.error) throw r.error;
    return r.data;
  };
  window.sbGetItems = async function (subjectId) {
    var r = await db().from("content_items").select("id,kind,title,url,file_path,position")
      .eq("subject_id", subjectId).order("position", { ascending: true });
    if (r.error) throw r.error;
    return r.data || [];
  };
  window.sbAddItem = async function (row) {
    var r = await db().from("content_items").insert(row).select().maybeSingle();
    if (r.error) throw r.error;
    return r.data;
  };
  window.sbUpdateItem = async function (id, patch) {
    var r = await db().from("content_items").update(patch).eq("id", id);
    if (r.error) throw r.error;
    return true;
  };
  window.sbDeleteItem = async function (id) {
    var r = await db().from("content_items").delete().eq("id", id);
    if (r.error) throw r.error;
    return true;
  };
  window.sbUpload = async function (path, file) {
    var r = await db().storage.from("files").upload(path, file, { upsert: false, cacheControl: "3600" });
    if (r.error) throw r.error;
    return path;
  };
  window.sbFileUrl = function (path) {
    if (!path) return null;
    var r = db().storage.from("files").getPublicUrl(path);
    return r && r.data ? r.data.publicUrl : null;
  };

  /* ---------- subjects admin ---------- */
  window.sbAddSubject = async function (row) {
    var r = await db().from("subjects").insert(row).select().maybeSingle();
    if (r.error) throw r.error;
    return r.data;
  };
  window.sbUpdateSubject = async function (id, patch) {
    var r = await db().from("subjects").update(patch).eq("id", id);
    if (r.error) throw r.error;
    return true;
  };
  window.sbDeleteSubject = async function (id) {
    var r = await db().from("subjects").delete().eq("id", id);
    if (r.error) throw r.error;
    return true;
  };

  /* ---------- settings ---------- */
  window.sbIsOpen = async function () {
    try {
      var r = await db().from("settings").select("value").eq("key", "content_open").maybeSingle();
      if (r.error || !r.data) return true;
      return r.data.value === "true";
    } catch (e) { return true; }
  };
  window.sbSetOpen = async function (open) {
    var r = await db().from("settings").upsert({ key: "content_open", value: open ? "true" : "false", updated_at: new Date().toISOString() });
    if (r.error) throw r.error;
    return true;
  };

  /* ---------- admin data ---------- */
  window.sbAccounts = async function () {
    var r = await db().rpc("admin_accounts");
    if (r.error) throw r.error;
    return r.data || [];
  };
  window.sbBan = async function (id, shouldBan) {
    var r = await db().rpc("admin_ban", { target: id, should_ban: !!shouldBan });
    if (r.error) throw r.error;
    return r.data;
  };
  window.sbVisits = async function (limit) {
    var r = await db().from("visits").select("email,page,at").order("at", { ascending: false }).limit(limit || 60);
    if (r.error) throw r.error;
    return r.data || [];
  };
  /* ---------- admin secrets (AI keys) ---------- */
  window.sbSecretHas = async function (key) {
    var r = await db().rpc("admin_secret_has", { p_key: key });
    if (r.error) return false;
    return r.data === true;
  };
  window.sbSecretSet = async function (key, value) {
    var r = await db().rpc("admin_secret_set", { p_key: key, p_value: value });
    if (r.error) throw r.error;
    return r.data === true;
  };
  window.sbSecretGet = async function (key) {
    var r = await db().rpc("admin_secret_get", { p_key: key });
    if (r.error) return null;
    return r.data || null;
  };
  window.sbSecretDel = async function (key) {
    var r = await db().rpc("admin_secret_del", { p_key: key });
    if (r.error) throw r.error;
    return true;
  };
  /* ---------- videos ---------- */
  window.sbGetVideos = async function () {
    var r = await db().from("videos")
      .select("id,youtube_id,title,description,published_at,planned_at,is_live,series,position")
      .order("is_live", { ascending: false })
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("planned_at", { ascending: true, nullsFirst: false });
    if (r.error) throw r.error;
    return r.data || [];
  };
  window.sbAddVideo = async function (row) {
    var r = await db().from("videos").insert(row).select().maybeSingle();
    if (r.error) throw r.error;
    return r.data;
  };
  window.sbDeleteVideo = async function (id) {
    var r = await db().from("videos").delete().eq("id", id);
    if (r.error) throw r.error;
    return true;
  };
})();
