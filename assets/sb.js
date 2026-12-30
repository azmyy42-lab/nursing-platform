/* Supabase config + small data layer for the public site and the admin panel */
window.SB_URL = "https://wjwiechhoornazwjtgmu.supabase.co";
window.SB_ANON = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indqd2llY2hob29ybmF6d2p0Z211Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg2MzI3MzAsImV4cCI6MjExNDIwODczMH0.UwENgxsukYJOa9KjrB0NsGU4lEeos2iP5r4YADFCx0Q";
window.SB = null;
(function(){
  function ready(cb){
    if (window.supabase && window.supabase.createClient) return cb(window.supabase.createClient(window.SB_URL, window.SB_ANON));
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js";
    s.onload = function(){ window.SB = window.supabase.createClient(window.SB_URL, window.SB_ANON); cb(window.SB); };
    s.onerror = function(){ cb(null); };
    document.head.appendChild(s);
  }
  window.SBReady = function(cb){
    if (window.SB) return cb(window.SB);
    ready(function(c){ window.SB = c; cb(c); });
  };
  window.sbGetSubjects = async function(){
    var c = window.SB;
    var r = await c.from("subjects").select("id,semester,code,name,slug,position").order("semester",{ascending:true}).order("position",{ascending:true});
    if (r.error) throw r.error;
    return r.data || [];
  };
  window.sbGetSubject = async function(slug){
    var c = window.SB;
    var r = await c.from("subjects").select("id,semester,code,name,slug").eq("slug", slug).maybeSingle();
    if (r.error) throw r.error;
    return r.data;
  };
  window.sbGetItems = async function(subjectId){
    var c = window.SB;
    var r = await c.from("content_items").select("id,kind,title,url,file_path,position").eq("subject_id", subjectId).order("position",{ascending:true});
    if (r.error) throw r.error;
    return r.data || [];
  };
  window.sbFileUrl = function(path){
    if (!path) return null;
    var r = window.SB.storage.from("files").getPublicUrl(path);
    return (r && r.data) ? r.data.publicUrl : null;
  };
  window.t = function(key, fallback){
    var lang = (window.tbsLang && window.tbsLang()) || "ar";
    var v = window.tbsT ? window.tbsT(key, lang) : null;
    return v === null || v === undefined ? (fallback || key) : v;
  };
  window.toArDigits = function(s){
    if ((window.tbsLang && window.tbsLang()) === "en") return String(s);
    return String(s).replace(/[0-9]/g, function(d){ return "٠١٢٣٤٥٦٧٨٩"[+d]; });
  };
})();
