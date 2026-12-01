(() => {
const E = window.__ENV || {};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const safe = u => /^https?:\/\//i.test(u) ? esc(u) : "#";
const fmt = d => new Date(d).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
const ini = n => (n || "?").split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase();
const ago = d => { const s = (Date.now() - new Date(d)) / 1e3; return s < 60 ? "just now" : s < 3600 ? Math.floor(s / 60) + "m ago" : s < 86400 ? Math.floor(s / 3600) + "h ago" : fmt(d) };
const days = d => Math.ceil((new Date(d + "T23:59:59") - Date.now()) / 864e5);
function toast(m, t = "ok") { const el = document.createElement("div"); el.className = "toast " + t; el.textContent = m; $("#toasts").append(el); setTimeout(() => el.classList.add("out"), 3000); setTimeout(() => el.remove(), 3500) }
function modal(html) { const m = document.createElement("div"); m.className = "modal"; m.innerHTML = `<div class="mbox">${html}</div>`; m.onclick = e => { if (e.target === m) m.remove() }; document.body.append(m); return m }
const head = (t, s = "", a = "") => `<div class="ph"><div><h2>${t}</h2>${s ? `<p class="muted">${s}</p>` : ""}</div><div class="row">${a}</div></div>`;
const empty = (i, t) => `<div class="empty"><div class="ei">${ic(i, 26)}</div><p>${t}</p></div>`;
const skel = n => '<div class="card sk"></div>'.repeat(n);
const IC = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>',
  book: '<path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 01-9 8.4 8.5 8.5 0 01-3.8-.9L3 21l1.9-5.7A8.4 8.4 0 1121 11.5z"/>',
  user: '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  users: '<path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8"/>',
  bell: '<path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/>',
  award: '<circle cx="12" cy="8" r="6"/><path d="M15.5 13.5L17 22l-5-3-5 3 1.5-8.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z"/>',
  download: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  left: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  down: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
  logout: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  checkc: '<circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  alert: '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1L2 12v6a2 2 0 002 2h16a2 2 0 002-2v-6l-3.5-6.9A2 2 0 0016.8 4H7.2a2 2 0 00-1.7 1.1z"/>',
  layers: '<path d="M12 2L2 7l10 5 10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  trend: '<path d="M23 6l-9.5 9.5-5-5L1 18"/><path d="M17 6h6v6"/>',
  phone: '<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/>'
};
const ic = (n, s = 20) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n] || ""}</svg>`;
$$("[data-i]").forEach(e => e.innerHTML = ic(e.dataset.i, +e.dataset.s || 20));


/* theme */
const themeBtn = $("#theme");
const paintTheme = () => themeBtn.innerHTML = ic(document.documentElement.dataset.theme === "dark" ? "sun" : "moon", 18);
themeBtn.onclick = () => { const n = document.documentElement.dataset.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = n; localStorage.setItem("theme", n); paintTheme() };
paintTheme();

/* ---------- PWA, install, notifications ---------- */
const BASE_TITLE = document.title;
const LS = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch { } } };
let dip = null;
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) && !window.MSStream;
if ("serviceWorker" in navigator) {
  addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => { }));
  navigator.serviceWorker.addEventListener("message", e => { const t = e.data && e.data.tab; if (t && $("#tc") && NAV().some(n => n[0] === t)) go(t) });
}
function installHtml() {
  if (standalone()) return '<p class="good"><b>App installed.</b> You’re using Seniors Circle as an app.</p>';
  if (dip) return '<p class="muted" style="margin-bottom:12px">Add Seniors Circle to your home screen for one-tap access and notifications.</p><button class="btn" data-install>Install app</button>';
  if (isIOS()) return '<p class="muted">On iPhone or iPad: tap the <b>Share</b> button in Safari, then choose <b>Add to Home Screen</b>.</p>';
  return '<p class="muted">Open your browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>. Use Chrome on Android or Safari on iPhone if you don’t see it.</p>';
}
function notifHtml() {
  if (!("Notification" in window)) return '<p class="muted">This browser doesn’t support notifications. On iPhone, install the app to your Home Screen first.</p>';
  const p = Notification.permission;
  if (p === "granted") return '<p class="good" style="margin-bottom:12px"><b>Notifications on.</b> You’ll be alerted about replies, jobs and announcements.</p><button class="btn g sm" id="testN">Send a test</button>';
  if (p === "denied") return '<p class="muted">Notifications are blocked. Allow them in your browser’s site settings, then reload.</p>';
  return '<p class="muted" style="margin-bottom:12px">Get alerted when a senior replies or a new job or announcement drops.</p><button class="btn" id="enN">Enable notifications</button>';
}
function paintInstall() {
  $("#nInstall").classList.toggle("hide", !dip || standalone());
  const c = $("#instCard"); if (c) c.innerHTML = installHtml(); wireInstall();
}
function wireInstall() { $$("[data-install]").forEach(b => b.onclick = doInstall) }
async function doInstall() {
  if (!dip) return toast("Use your browser menu → Install app");
  dip.prompt(); const r = await dip.userChoice; if (r.outcome === "accepted") toast("Installing…"); dip = null; paintInstall();
}
addEventListener("beforeinstallprompt", e => { e.preventDefault(); dip = e; paintInstall() });
addEventListener("appinstalled", () => { dip = null; paintInstall(); toast("App installed ") });
wireInstall();
async function enableNotif() {
  if (!("Notification" in window)) return toast("Notifications aren’t supported here", "bad");
  const p = await Notification.requestPermission(); if (p === "granted") toast("Notifications on "); return p;
}
async function sysNotify(title, body, tab) {
  if (!("Notification" in window) || Notification.permission !== "granted") return;
  try { const r = await navigator.serviceWorker?.ready; if (r) return r.showNotification(title, { body, icon: "/icon-192.png", badge: "/icon-192.png", tag: tab, renotify: true, data: { tab } }) } catch { }
  try { new Notification(title, { body, icon: "/icon-192.png" }) } catch { }
}
const notify = (title, body, tab) => document.hidden ? sysNotify(title, body, tab) : toast(title);

/* smooth anchor links */
document.addEventListener("click", e => {
  const a = e.target.closest("[data-s]"); if (!a) return;
  e.preventDefault(); if (/^#\/(dashboard|mentor)/.test(location.hash)) location.hash = "#/batch/" + curBatch;
  setTimeout(() => document.getElementById(a.dataset.s)?.scrollIntoView({ behavior: "smooth" }), 60);
});

if (!E.SUPABASE_URL || !E.SUPABASE_ANON_KEY) {
  document.body.innerHTML = '<div style="max-width:560px;margin:80px auto;padding:20px;font-family:system-ui"><h2>Setup needed</h2><p>Add <code>SUPABASE_URL</code> and <code>SUPABASE_ANON_KEY</code> in Vercel → Project → Settings → Environment Variables, then redeploy.</p></div>';
  return;
}
const sb = supabase.createClient(E.SUPABASE_URL, E.SUPABASE_ANON_KEY, { auth: { flowType: "pkce", detectSessionInUrl: true } });
let S = null, me = "", myName = "", isS = false, isA = false, myBatch = 0, myBranch = "", timer = null, uid = null;

/* ---------- routing & auth ---------- */
let rq = 0, shellFor = null;
const queueRoute = () => { clearTimeout(rq); rq = setTimeout(route, 20) };
async function route() {
  clearInterval(timer);
  const { data: { session } } = await sb.auth.getSession(); S = session;
  if (!S && rt) { sb.removeChannel(rt); rt = null; leaveThread(); shellFor = null }
  let h = location.hash, dash = h.startsWith("#/dashboard"); const men = h.startsWith("#/mentor");
  if (S && !dash && !men) { h = "#/dashboard"; history.replaceState(null, "", h); dash = true }
  $("#nOut").classList.toggle("hide", !S); $("#nIn").classList.toggle("hide", !!S); $("#nApply").classList.toggle("hide", !!S);
  $("#nDash").classList.toggle("hide", !(S && men));
  document.body.classList.toggle("in-app", !!S && dash);
  $("#v-home").classList.toggle("hide", dash || men); $("#v-mentor").classList.toggle("hide", !men); $("#v-dash").classList.toggle("hide", !dash);
  if (!dash && !men) setBatch(h.startsWith("#/batch/") ? +h.slice(8) : curBatch);
  if (!dash) { window.scrollTo(0, 0); return }
  if (!S) {
    $("#dash").innerHTML = `<div class="card ctr" style="max-width:440px;margin:60px auto;padding:38px"><div class="ei lg">${ic("lock", 30)}</div><h2>Sign in</h2><p class="muted" style="margin:6px 0 22px">Use the Google account you registered with.</p><button class="btn lg" id="gb">Continue with Google</button></div>`;
    $("#gb").onclick = googleIn; return;
  }
  if (shellFor === S.user.id && $("#tc")) { const t = h.split("/")[2]; if (t && NAV().some(n => n[0] === t)) go(t, false); return }
  dashboard();
}
addEventListener("hashchange", queueRoute); addEventListener("popstate", queueRoute);
sb.auth.onAuthStateChange((ev, s) => {
  if (ev === "SIGNED_IN" && sessionStorage.getItem("go")) { sessionStorage.removeItem("go"); location.hash = "#/dashboard" }
  const id = s?.user?.id || null; if (id !== uid) { uid = id; queueRoute() }
});
$("#nOut").onclick = async () => { await sb.auth.signOut(); location.hash = "#/"; toast("Signed out") };

/* ---------- landing ---------- */
const BATCHES = [2028, 2029, 2030]; let curBatch = 2028;
const BOPT = '<option value="">All batches</option>' + BATCHES.map(b => `<option value="${b}">Batch ${b}</option>`).join("");
const BTXT = {
  2028: "Internship season starts now. Build a resume that clears screening, ace the online assessments and avoid the mistakes we made.",
  2029: "Start early and stay ahead. A clear DSA and projects roadmap, plus guidance on your first internships.",
  2030: "Welcome to Thapar! Build the right habits from day one with advice on DSA, projects, societies and what actually matters."
};
async function setBatch(b) {
  if (!BATCHES.includes(b)) b = curBatch; curBatch = b;
  $$(".bn").forEach(e => e.textContent = b); $("#fbatch").value = b; $("#bLead").textContent = BTXT[b];
  $("#cgLbl").textContent = b <= 2028 ? "CGPA *" : "CGPA (optional)";
  $("#bpick").innerHTML = "<span>Your batch:</span>" + BATCHES.map(x => `<a class="chip ${x === b ? "on" : ""}" href="#/batch/${x}">${x}</a>`).join("");
}
const googleIn = () => { sessionStorage.setItem("go", "1"); sb.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } }) };
$("#goIn").onclick = googleIn;
$("#fbatch").onchange = e => location.hash = "#/batch/" + e.target.value;
$("#resume").onchange = e => $("#fname").textContent = e.target.files[0]?.name || "Choose a PDF…";
$("#f").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, d = new FormData(f), err = $("#err"), btn = $("#sub");
  const name = d.get("name").trim(), email = d.get("email").trim().toLowerCase(), phone = d.get("phone").trim(), cgpa = parseFloat(d.get("cgpa")), file = d.get("resume"), batch = +d.get("batch");
  err.textContent = "";
  if (!name) return err.textContent = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) return err.textContent = "Please enter a valid email.";
  if (!d.get("branch")) return err.textContent = "Please select your branch.";
  if ((batch <= 2028 || d.get("cgpa")) && (isNaN(cgpa) || cgpa < 0 || cgpa > 10)) return err.textContent = "Enter a CGPA between 0 and 10.";
  if (phone && !/^\d{10}$/.test(phone)) return err.textContent = "Contact number should be 10 digits.";
  if (!file || !file.size) return err.textContent = "Please attach your resume (PDF).";
  if (file.type !== "application/pdf") return err.textContent = "Resume must be a PDF.";
  if (file.size > 2 * 1024 * 1024) return err.textContent = "Resume must be under 2 MB.";
  btn.disabled = true; btn.textContent = "Submitting…";
  try {
    const path = crypto.randomUUID() + ".pdf";
    const up = await sb.storage.from("resumes").upload(path, file, { contentType: "application/pdf" });
    if (up.error) throw up.error;
    const ins = await sb.from("applications").insert({ name, email, batch, branch: d.get("branch"), cgpa: isNaN(cgpa) ? null : cgpa, phone: phone || null, goal: d.get("goal").trim() || null, resume_path: path });
    if (ins.error) throw ins.error;
    f.classList.add("hide"); $("#done").classList.remove("hide"); toast("Registration submitted ");
  } catch (x) {
    err.textContent = x.code === "23505" ? "This email has already applied." : "Something went wrong. Please try again.";
    btn.disabled = false; btn.textContent = "Submit application";
  }
});

/* ---------- mentor registration ---------- */
$("#mresume").onchange = e => $("#mfname").textContent = e.target.files[0]?.name || "Choose a PDF…";
$("#mf").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, d = new FormData(f), err = $("#merr"), btn = $("#msub"), v = k => (d.get(k) || "").trim();
  const email = v("email").toLowerCase(), phone = v("phone"), li = v("linkedin"), gh = v("github"), file = d.get("resume");
  err.textContent = "";
  if (!v("name")) return err.textContent = "Please enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(email)) return err.textContent = "Please enter a valid email.";
  if (!v("company")) return err.textContent = "Please enter your company.";
  if (!/^\d{10}$/.test(phone)) return err.textContent = "Enter a 10-digit mobile number.";
  if (!/^https?:\/\/([\w-]+\.)?linkedin\.com\//i.test(li)) return err.textContent = "Enter a valid LinkedIn profile link.";
  if (gh && !/^https?:\/\/(www\.)?github\.com\//i.test(gh)) return err.textContent = "Enter a valid GitHub profile link.";
  if (!file || !file.size) return err.textContent = "Please attach your resume (PDF).";
  if (file.type !== "application/pdf") return err.textContent = "Resume must be a PDF.";
  if (file.size > 2 * 1024 * 1024) return err.textContent = "Resume must be under 2 MB.";
  btn.disabled = true; btn.textContent = "Submitting…";
  try {
    const path = "mentors/" + crypto.randomUUID() + ".pdf";
    const up = await sb.storage.from("resumes").upload(path, file, { contentType: "application/pdf" });
    if (up.error) throw up.error;
    const ins = await sb.from("mentor_applications").insert({ name: v("name"), email, grad_batch: v("grad_batch"), company: v("company"), phone, linkedin: li, github: gh || null, resume_path: path });
    if (ins.error) throw ins.error;
    f.classList.add("hide"); $("#mdone").classList.remove("hide"); toast("Mentor registration submitted ");
  } catch (x) {
    err.textContent = x.code === "23505" ? "This email has already registered as a mentor." : "Something went wrong. Please try again.";
    btn.disabled = false; btn.textContent = "Submit mentor registration";
  }
});

/* ---------- dashboard shell ---------- */
const gate = (i, t, p) => $("#dash").innerHTML = `<div class="card ctr" style="max-width:500px;margin:60px auto;padding:36px"><div class="ei lg">${ic(i, 30)}</div><h2>${t}</h2><p class="muted" style="margin-top:6px">${p}</p></div>`;
async function dashboard() {
  $("#dash").innerHTML = skel(4);
  me = S.user.email.toLowerCase(); myName = S.user.user_metadata?.full_name || me;
  const [{ data: sen }, { data: adm }] = await Promise.all([sb.rpc("is_senior"), sb.rpc("is_admin")]); isS = !!sen; isA = !!adm;
  if (!isS) {
    const [{ data: a }, { data: mp }] = await Promise.all([sb.from("applications").select("name,status,batch,branch").eq("email", me).maybeSingle(), sb.from("mentor_applications").select("status").eq("email", me).maybeSingle()]);
    if (!a && mp) return gate(mp.status === "pending" ? "clock" : "clock", mp.status === "pending" ? "Mentor registration under review" : "Mentor registration not approved", mp.status === "pending" ? "An admin will review your registration soon. You’ll get access here once approved." : "Thanks for applying to mentor. Contact the admins if you think this is a mistake.");
    if (!a) return gate("search", "No application found", `${esc(me)} hasn’t applied yet. <a class="ac" href="#/" data-s="apply">Register here</a>, or sign out and use the Google account you applied with.`);
    if (a.status === "pending") return gate("clock", `Hi ${esc(a.name.split(" ")[0])}, you’re in the queue`, "Your application is under review. You’ll get access here as soon as you’re approved.");
    if (a.status === "rejected") return gate("lock", "Access removed", "An admin removed your access. Contact the seniors if you think this is a mistake.");
    myName = a.name; myBatch = a.batch; myBranch = a.branch;
  }
  renderShell(); shellFor = S.user.id; const t0 = location.hash.split("/")[2]; go(NAV().some(n => n[0] === t0) ? t0 : isS ? "apps" : "home", "replace"); initUnread(); subscribe();
}
const VIEWS = {}, askUnread = new Set(), qMeta = {}, unread = { home: false, res: false, jobs: false }, latest = {};
let TAB = "", rt = null, cur = null, extraKeys = [];
const NAV = () => isS ? [["apps", "users", "Students"], ["ask", "chat", "Questions"], ["res", "book", "Resources"], ["jobs", "briefcase", "Jobs"], ...(isA ? [["men", "award", "Mentors"]] : []), ["ann", "bell", "News"], ["prof", "user", "Profile"]]
  : [["home", "home", "Home"], ["res", "book", "Resources"], ["jobs", "briefcase", "Jobs"], ["ask", "chat", "Ask"], ["prof", "user", "Profile"]];
const dotOn = k => k === "ask" ? askUnread.size > 0 : !!unread[k];
function renderShell() {
  const items = NAV(), main = items.length > 5 ? items.slice(0, 4) : items, extra = items.length > 5 ? items.slice(4) : [];
  extraKeys = extra.map(x => x[0]);
  const btn = ([k, i, l], ex) => `<button data-t="${k}" class="${ex ? "ex" : ""}"><span class="ni">${ic(i, 21)}</span><span class="nt">${l}</span><i class="rd" data-d="${k}"></i></button>`;
  $("#dash").innerHTML = `<div class="dash"><aside class="side"><div class="me"><span class="av">${esc(ini(myName))}</span><div><b>${esc(myName)}</b><small>${isA ? "Admin" : isS ? "Mentor" : `Batch ${esc(myBatch)} · ${esc(myBranch)}`}</small></div></div>${main.map(x => btn(x)).join("")}${extra.map(x => btn(x, true)).join("")}${extra.length ? `<button id="moreBtn" class="mb"><span class="ni">${ic("more", 21)}</span><span class="nt">More</span><i class="rd" data-d="more"></i></button>` : ""}</aside><section class="main" id="tc"></section></div>`;
  $$("[data-t]").forEach(b => b.onclick = () => go(b.dataset.t));
  const mb = $("#moreBtn");
  if (mb) mb.onclick = () => {
    const m = modal(`<div class="sheet-list">${extra.map(([k, i, l]) => `<button class="srow2" data-k="${k}">${ic(i, 20)}<span>${l}</span><i class="rd inl ${dotOn(k) ? "on" : ""}"></i></button>`).join("")}</div>`);
    m.classList.add("sheet"); $$("[data-k]", m).forEach(b => b.onclick = () => { m.remove(); go(b.dataset.k) });
  };
}
function go(t, how = "push") {
  clearInterval(timer); leaveThread(); TAB = t;
  const url = "#/dashboard/" + t;
  if (how === "push" && location.hash !== url) history.pushState(null, "", url); else if (how === "replace") history.replaceState(null, "", url);
  $$("[data-t]").forEach(b => b.classList.toggle("on", b.dataset.t === t));
  const mb = $("#moreBtn"); if (mb) mb.classList.toggle("on", extraKeys.includes(t));
  markSeen(t);
  const c = $("#tc"); c.style.animation = "none"; void c.offsetHeight; c.style.animation = "";
  VIEWS[t](c); window.scrollTo({ top: 0 });
}
/* unread dots (stored per device) */
const seenKey = t => `sc:${me}:${t}`;
function paintDots() {
  $$(".rd[data-d]").forEach(d => {
    const k = d.dataset.d;
    d.classList.toggle("on", k === "more" ? extraKeys.some(dotOn) : k === "ask-other" ? [...askUnread].some(q => q !== cur?.id) : dotOn(k));
  });
  const n = askUnread.size + Object.values(unread).filter(Boolean).length;
  document.title = (n ? `(${n}) ` : "") + BASE_TITLE;
  try { n ? navigator.setAppBadge?.(n) : navigator.clearAppBadge?.() } catch { }
}
function markSeen(t) { if (t in unread) { unread[t] = false; LS.set(seenKey(t), Math.max(Date.now(), latest[t] || 0)); paintDots() } }
async function refreshAsk() {
  const { data } = await sb.from("messages").select("question_id,sender_email,sender_role,body,created_at").order("created_at", { ascending: false }).limit(400);
  askUnread.clear(); Object.keys(qMeta).forEach(k => delete qMeta[k]);
  (data || []).forEach(m => {
    const q = m.question_id, o = qMeta[q] ||= { n: 0, last: m }, seen = +(LS.get(`sc:${me}:q:${q}`) || 0);
    if (m.sender_email !== me && new Date(m.created_at).getTime() > seen && q !== cur?.id) { o.n++; askUnread.add(q) }
  });
}
async function initUnread() {
  if (!isS) {
    const T = { home: "announcements", res: "resources", jobs: "jobs" };
    await Promise.all(Object.entries(T).map(async ([t, tb]) => {
      const { data } = await sb.from(tb).select("created_at").order("created_at", { ascending: false }).limit(1);
      latest[t] = data?.[0] ? new Date(data[0].created_at).getTime() : 0;
      if (LS.get(seenKey(t)) === null) LS.set(seenKey(t), Date.now());
      unread[t] = latest[t] > +LS.get(seenKey(t)) && t !== TAB;
    }));
  }
  await refreshAsk(); paintDots();
}
/* realtime: live chat, dots, notifications */
function subscribe() {
  if (rt) sb.removeChannel(rt);
  const ev = table => ({ event: "INSERT", schema: "public", table });
  rt = sb.channel("live-" + me)
    .on("postgres_changes", ev("messages"), p => onMsg(p.new))
    .on("postgres_changes", ev("questions"), p => { if (p.new.junior_email !== me && TAB === "ask" && !cur) VIEWS.ask($("#tc")) })
    .on("postgres_changes", ev("announcements"), p => onNew("home", p.new.title, p.new.body || "New announcement", p.new))
    .on("postgres_changes", ev("jobs"), p => onNew("jobs", `${p.new.role} at ${p.new.company}`, p.new.type + (p.new.referral ? " · Referral available" : ""), p.new))
    .on("postgres_changes", ev("resources"), p => onNew("res", p.new.title, "New resource · " + p.new.category, p.new))
    .subscribe();
}
function onNew(tab, title, body, row) {
  if (isS) return;
  latest[tab] = new Date(row.created_at).getTime();
  if (TAB === tab) { VIEWS[tab]($("#tc")); markSeen(tab) } else { unread[tab] = true; paintDots() }
  notify(title, body, tab);
}
function onMsg(m) {
  if (m.sender_email === me) return;
  const label = isS ? m.sender_name : "New reply from a senior";
  if (cur && cur.id === m.question_id) { cur.add(m); if (document.hidden) sysNotify(label, m.body.slice(0, 120), "ask"); return }
  const o = qMeta[m.question_id] ||= { n: 0 }; o.n++; o.last = m; askUnread.add(m.question_id); paintDots();
  notify(label, m.body.slice(0, 120), "ask");
  if (TAB === "ask" && !cur) VIEWS.ask($("#tc"));
}
function leaveThread() { document.body.classList.remove("chat-open"); if (cur) { cur.ch && sb.removeChannel(cur.ch); clearTimeout(cur.tt); cur = null } }
function wireAdd(c, table, build, reload) {
  const f = $("#af", c);
  if (f) f.onsubmit = async e => { e.preventDefault(); const b = $("button", f); b.disabled = true; const { error } = await sb.from(table).insert(build(f)); if (error) { b.disabled = false; return toast("Could not add. Links must start with https://", "bad") } toast("Added "); reload() };
  $$("[data-del]", c).forEach(b => b.onclick = async e => { e.stopPropagation(); if (!confirm("Delete this?")) return; await sb.from(table).delete().eq("id", b.dataset.del); toast("Deleted"); reload() });
}

/* ---------- member home ---------- */
VIEWS.home = async c => {
  const H = head(`Hello, ${esc(myName.split(" ")[0])}`, `Batch ${esc(myBatch)} · ${esc(myBranch)}`);
  c.innerHTML = H + skel(3);
  const [an, js, qs] = await Promise.all([
    sb.from("announcements").select("*").order("pinned", { ascending: false }).order("created_at", { ascending: false }).limit(6),
    sb.from("job_status").select("state").eq("user_email", me), sb.from("questions").select("id").eq("junior_email", me)]);
  const n = k => (js.data || []).filter(x => x.state === k).length;
  const bn = (id, i, t, s, b) => `<div class="card ibanner"><div class="row nw" style="gap:12px"><span class="bi">${ic(i, 20)}</span><div><b>${t}</b><br><small class="muted">${s}</small></div></div><div class="row nw"><button class="btn sm" id="${id}">${b}</button><button class="btn g sm ic" id="bx" aria-label="Dismiss">${ic("x", 14)}</button></div></div>`;
  const banner = !standalone() && !LS.get("sc:noinst") ? bn("bi", "phone", "Install the app", "One-tap access and instant alerts.", dip ? "Install" : "How?")
    : "Notification" in window && Notification.permission === "default" && !LS.get("sc:nonot") ? bn("bn", "bell", "Turn on notifications", "Know the moment a senior replies.", "Enable") : "";
  c.innerHTML = H + banner + `<div class="stats"><div class="card"><b>${n("saved")}</b><small>Jobs saved</small></div><div class="card"><b>${n("applied")}</b><small>Jobs applied</small></div><div class="card"><b>${(qs.data || []).length}</b><small>Questions asked</small></div></div>
    <div class="qa"><div class="card" data-go="res">${ic("book", 22)}<b>Resources</b><small class="muted">Roadmaps and guides</small></div><div class="card" data-go="jobs">${ic("briefcase", 22)}<b>Jobs</b><small class="muted">Openings and referrals</small></div><div class="card" data-go="ask">${ic("chat", 22)}<b>Ask a senior</b><small class="muted">Private and anonymous</small></div></div>
    <h3 class="sec3">Announcements</h3>` +
    ((an.data || []).map(a => `<div class="card ann item"><div><h3>${a.pinned ? '<span class="pill warn">Pinned</span> ' : ""}${esc(a.title)}</h3><p>${esc(a.body || "")}</p><small class="muted">${ago(a.created_at)}</small></div></div>`).join("") || empty("inbox", "No announcements yet."));
  $$("[data-go]", c).forEach(x => x.onclick = () => go(x.dataset.go));
  if ($("#bi")) $("#bi").onclick = () => dip ? doInstall() : go("prof");
  if ($("#bn")) $("#bn").onclick = async () => { await enableNotif(); VIEWS.home(c) };
  if ($("#bx")) $("#bx").onclick = () => { LS.set(!standalone() && !LS.get("sc:noinst") ? "sc:noinst" : "sc:nonot", "1"); VIEWS.home(c) };
};

/* ---------- resources ---------- */
VIEWS.res = async c => {
  c.innerHTML = head("Resources", "Curated by your seniors") + skel(3);
  const { data, error } = await sb.from("resources").select("*").order("created_at", { ascending: false });
  if (error) return c.innerHTML = empty("alert", "Could not load resources.");
  const cats = ["All", ...new Set(data.map(r => r.category))]; let cat = "All", q = "";
  c.innerHTML = head("Resources", "Curated by your seniors") + (isS ? `<form id="af" class="card" style="margin-bottom:16px"><h3>Add a resource</h3><div class="two"><label>Title<input name="title" required></label><label>Link<input name="url" type="url" required placeholder="https://"></label></div>
    <div class="two"><label>Category<select name="category"><option>DSA</option><option>Core</option><option>Development</option><option>Resume</option><option>Interview</option><option>Aptitude</option><option>Other</option></select></label><label>Note (optional)<input name="description"></label></div><label>Visible to<select name="batch">${BOPT}</select></label><div><button class="btn">Add resource</button></div></form>` : "") +
    `<div class="bar"><div class="chips" id="chips"></div><input id="q" class="srch" placeholder="Search resources…"></div><div id="lst"></div>`;
  const paint = () => {
    $("#chips").innerHTML = cats.map(k => `<button class="chip ${k === cat ? "on" : ""}" data-c="${esc(k)}">${esc(k)}</button>`).join("");
    const l = data.filter(r => (cat === "All" || r.category === cat) && (!q || (r.title + (r.description || "")).toLowerCase().includes(q)));
    $("#lst").innerHTML = l.map(r => `<div class="card item"><div><h3><a class="ac" href="${safe(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)} ↗</a></h3><span class="pill">${esc(r.category)}</span>${r.batch ? `<span class="pill">Batch ${r.batch}</span>` : ""}<span class="muted">${esc(r.description || "")}</span></div>${isS ? `<button class="btn sm no" data-del="${esc(r.id)}">Delete</button>` : ""}</div>`).join("") || empty("book", "Nothing here yet.");
    $$("[data-c]", c).forEach(b => b.onclick = () => { cat = b.dataset.c; paint() }); wireAdd(c, "resources", () => ({}), () => VIEWS.res(c));
  };
  $("#q").oninput = e => { q = e.target.value.trim().toLowerCase(); paint() };
  paint();
  const f = $("#af", c); if (f) f.onsubmit = async e => { e.preventDefault(); const { error } = await sb.from("resources").insert({ title: f.title.value.trim(), url: f.url.value.trim(), category: f.category.value, description: f.description.value.trim() || null, batch: f.batch.value ? +f.batch.value : null, created_by: me }); if (error) return toast("Link must start with https://", "bad"); toast("Resource added "); VIEWS.res(c) };
};

/* ---------- jobs ---------- */
VIEWS.jobs = async c => {
  c.innerHTML = head("Jobs & internships", "Fresh openings, shared early") + skel(3);
  const [{ data: jobs, error }, { data: st }] = await Promise.all([sb.from("jobs").select("*").order("created_at", { ascending: false }), isS ? { data: [] } : sb.from("job_status").select("job_id,state").eq("user_email", me)]);
  if (error) return c.innerHTML = empty("alert", "Could not load jobs.");
  const stm = Object.fromEntries((st || []).map(s => [s.job_id, s.state])); let f = "All", q = "";
  const filters = isS ? ["All", "Internship", "Full-time", "Off-campus"] : ["All", "Internship", "Full-time", "Off-campus", "Saved", "Applied"];
  c.innerHTML = head("Jobs & internships", "Fresh openings, shared early") + (isS ? `<form id="af" class="card" style="margin-bottom:16px"><h3>Post a job / internship</h3><div class="two"><label>Company<input name="company" required></label><label>Role<input name="role" required></label></div>
    <div class="two"><label>Apply link<input name="link" type="url" required placeholder="https://"></label><label>Type<select name="type"><option>Internship</option><option>Full-time</option><option>Off-campus</option></select></label></div>
    <div class="two"><label>Eligible branches<input name="branches" placeholder="All / COE, ECE…"></label><label>Deadline<input name="deadline" type="date"></label></div>
    <label>Visible to<select name="batch">${BOPT}</select></label><div class="row sb"><label class="row" style="display:flex"><input type="checkbox" name="referral"> Referral available</label><button class="btn">Post job</button></div></form>` : "") +
    `<div class="bar"><div class="chips" id="chips"></div><input id="q" class="srch" placeholder="Search company or role…"></div><div id="lst"></div>`;
  const paint = () => {
    $("#chips").innerHTML = filters.map(k => `<button class="chip ${k === f ? "on" : ""}" data-c="${k}">${k}</button>`).join("");
    const l = jobs.filter(j => (f === "All" || j.type === f || stm[j.id] === f.toLowerCase()) && (!q || (j.company + j.role).toLowerCase().includes(q)));
    $("#lst").innerHTML = l.map(j => {
      const d = j.deadline ? days(j.deadline) : null, s = stm[j.id];
      return `<div class="card item"><div><h3><a class="ac" href="${safe(j.link)}" target="_blank" rel="noopener noreferrer">${esc(j.role)} · ${esc(j.company)} ↗</a></h3>
      <span class="pill">${esc(j.type)}</span>${j.batch ? `<span class="pill">Batch ${j.batch}</span>` : ""}${j.referral ? '<span class="pill good">Referral</span>' : ""}${d !== null ? (d < 0 ? '<span class="pill bad">Closed</span>' : d <= 3 ? `<span class="pill warn">${d}d left</span>` : `<span class="pill">Due ${fmt(j.deadline)}</span>`) : ""}
      <span class="muted">${j.branches ? esc(j.branches) : ""}</span></div>
      ${isS ? `<button class="btn sm no" data-del="${esc(j.id)}">Delete</button>` : `<div class="row" style="flex:none"><button class="btn sm ${s === "saved" ? "" : "g"}" data-st="saved" data-id="${esc(j.id)}">${s === "saved" ? "Saved" : "Save"}</button><button class="btn sm ${s === "applied" ? "ok" : "g"}" data-st="applied" data-id="${esc(j.id)}">${s === "applied" ? "Applied" : "Mark applied"}</button></div>`}</div>`;
    }).join("") || empty("briefcase", "No openings match.");
    $$("[data-c]", c).forEach(b => b.onclick = () => { f = b.dataset.c; paint() });
    $$("[data-st]", c).forEach(b => b.onclick = async () => {
      const id = b.dataset.id, ns = b.dataset.st, same = stm[id] === ns;
      const r = same ? await sb.from("job_status").delete().eq("user_email", me).eq("job_id", id) : await sb.from("job_status").upsert({ user_email: me, job_id: id, state: ns, updated_at: new Date().toISOString() }, { onConflict: "user_email,job_id" });
      if (r.error) return toast("Could not update", "bad"); same ? delete stm[id] : stm[id] = ns; paint();
    });
    $$("[data-del]", c).forEach(b => b.onclick = async () => { if (!confirm("Delete this job?")) return; await sb.from("jobs").delete().eq("id", b.dataset.del); toast("Deleted"); VIEWS.jobs(c) });
  };
  $("#q").oninput = e => { q = e.target.value.trim().toLowerCase(); paint() };
  paint();
  const fm = $("#af", c); if (fm) fm.onsubmit = async e => { e.preventDefault(); const { error } = await sb.from("jobs").insert({ company: fm.company.value.trim(), role: fm.role.value.trim(), link: fm.link.value.trim(), type: fm.type.value, branches: fm.branches.value.trim() || null, deadline: fm.deadline.value || null, referral: fm.referral.checked, batch: fm.batch.value ? +fm.batch.value : null, created_by: me }); if (error) return toast("Link must start with https://", "bad"); toast("Job posted "); VIEWS.jobs(c) };
};

/* ---------- Ask a Senior (private, anonymous, live) ---------- */
const who = q => `${esc(q.junior_name)} · Batch ${esc(q.junior_batch ?? "–")} · ${esc(q.junior_branch ?? "–")}`;
const linkify = t => esc(t).replace(/(https?:\/\/[^\s<]+)/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`);
const avatar = q => isS ? `<div class="cav">${esc(ini(q.junior_name))}</div>` : `<div class="cav sen">${ic("award", 16)}</div>`;
VIEWS.ask = async c => {
  leaveThread();
  const H = head(isS ? "Questions" : "Ask a Senior", "Private and anonymous. Only you and one senior see each chat.");
  c.innerHTML = H + skel(2);
  const { data, error } = await sb.from("questions").select("*").order("created_at", { ascending: false });
  if (error) return c.innerHTML = empty("alert", "Could not load questions.");
  await refreshAsk(); paintDots();
  const row = q => {
    const o = qMeta[q.id], n = o?.n || 0, lm = o?.last;
    return `<div class="card item click ${n ? "unr" : ""}" data-q="${esc(q.id)}"><div class="row nw" style="gap:12px;min-width:0">${avatar(q)}<div class="grow"><h3>${esc(q.title)}</h3><p class="pv">${lm ? (lm.sender_email === me ? "You: " : "") + esc(lm.body.slice(0, 90)) : "&nbsp;"}</p><small class="muted">${isS ? who(q) + " · " : ""}${ago(lm?.created_at || q.created_at)}</small></div></div>
      <div class="col">${n ? `<span class="cnt">${n}</span>` : ""}<span class="pill ${q.assigned_to ? "good" : "warn"}">${q.assigned_to ? (isS ? "Mine" : "Senior assigned") : "Waiting"}</span></div></div>`;
  };
  if (isS) {
    const free = data.filter(q => !q.assigned_to), mine = data.filter(q => q.assigned_to);
    c.innerHTML = H + `<h3 class="sec3" style="margin-top:0">Unclaimed (${free.length})</h3>${free.map(row).join("") || empty("check", "Nothing waiting.")}<h3 class="sec3">My conversations (${mine.length})</h3>${mine.map(row).join("") || empty("chat", "Open an unclaimed question to take it.")}`;
  } else {
    c.innerHTML = H + `<form id="qf" class="card" style="margin-bottom:16px"><h3>New question</h3>
      <div class="chips scroll" id="ideas">${["Resume review", "DSA roadmap", "Referral help", "Interview prep", "Internship advice"].map(x => `<button type="button" class="chip">${x}</button>`).join("")}</div>
      <label>Title<input name="title" required maxlength="120" placeholder="e.g. How should I start DSA?"></label><label>Details<textarea name="body" rows="3" required maxlength="4000" placeholder="Share as much context as you can"></textarea></label><div><button class="btn">Send privately</button></div></form>${data.map(row).join("") || empty("chat", "You haven’t asked anything yet.")}`;
    $$("#ideas .chip", c).forEach(b => b.onclick = () => { const t = $("#qf").title; t.value = b.textContent + ": "; t.focus() });
    $("#qf").onsubmit = async e => {
      e.preventDefault(); const f = e.target, b = $("button.btn", f); b.disabled = true;
      const { data: q, error } = await sb.from("questions").insert({ junior_email: me, junior_name: myName, junior_batch: myBatch, junior_branch: myBranch, title: f.title.value.trim() }).select().single();
      if (error) { b.disabled = false; return toast("Could not send", "bad") }
      const m = await sb.from("messages").insert({ question_id: q.id, sender_email: me, sender_name: myName, sender_role: "junior", body: f.body.value.trim() });
      toast(m.error ? "Question created, but message failed" : "Sent. A senior will pick it up", m.error ? "bad" : "ok"); thread(q.id, c);
    };
  }
  $$("[data-q]", c).forEach(el => el.onclick = () => thread(el.dataset.q, c));
};
async function thread(id, c) {
  leaveThread();
  const { data: q } = await sb.from("questions").select("*").eq("id", id).single();
  if (!q) return VIEWS.ask(c);
  let ms = (await sb.from("messages").select("*").eq("question_id", id).order("created_at")).data || [], fresh = null, online = false;
  const mine = m => m.sender_email === me, claimed = !!q.assigned_to, can = q.junior_email === me || q.assigned_to === me, role = isS ? "s" : "j";
  c.innerHTML = `<div class="chat"><div class="chead"><button class="btn g ic bk" id="bk" aria-label="Back">${ic("left", 18)}<i class="rd" data-d="ask-other"></i></button>${avatar(q)}<div class="ct"><b>${esc(q.title)}</b><small id="sub"></small></div></div>
    <div class="cbody" id="cb"></div><button class="jump hide" id="jmp">New message ${ic("down", 14)}</button><div class="typing hide" id="ty"><span></span><span></span><span></span>&nbsp;typing</div>
    ${isS && !claimed ? '<div class="comp"><button class="btn ok" id="cl" style="width:100%;border-radius:14px;height:46px">Claim this question and reply</button></div>' : can ? '<div class="qr scroll" id="qr"></div><form class="comp" id="rf"><textarea id="ci" rows="1" maxlength="4000" placeholder="Message"></textarea><button class="btn send" aria-label="Send">' + ic("send", 18) + '</button></form>' : ""}</div>`;
  document.body.classList.add("chat-open"); paintDots();
  if (!history.state?.chat) history.pushState({ chat: 1 }, "", location.href);
  const cb = $("#cb"), tm = d => new Date(d).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  const day = d => new Date(d).toDateString() === new Date().toDateString() ? "Today" : new Date(d).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  const nearBottom = () => cb.scrollHeight - cb.scrollTop - cb.clientHeight < 140;
  const setSub = () => { $("#sub").innerHTML = (isS ? who(q) : claimed ? "Senior" : "Waiting for a senior") + (online ? ' <i class="ond"></i>Online' : "") };
  const draw = (stick = true) => {
    const top = cb.scrollTop; let h = "", pd = "", pm = null;
    ms.forEach((m, i) => {
      const dd = day(m.created_at); if (dd !== pd) { h += `<div class="dsep"><span>${dd}</span></div>`; pd = dd; pm = null }
      const grp = pm && pm.sender_email === m.sender_email && new Date(m.created_at) - new Date(pm.created_at) < 3e5, nx = ms[i + 1];
      const last = !nx || nx.sender_email !== m.sender_email || new Date(nx.created_at) - new Date(m.created_at) >= 3e5, sen = m.sender_role === "senior";
      h += `<div class="crow ${mine(m) ? "me" : ""} ${grp ? "grp" : ""} ${m.id === fresh ? "new" : ""}">${mine(m) ? "" : `<div class="cav ${sen ? "sen" : ""}">${sen ? ic("award", 15) : esc(ini(m.sender_name))}</div>`}<div class="cw">${!grp && !mine(m) ? `<small class="cn">${sen ? "Senior" : esc(m.sender_name)}</small>` : ""}<div class="cb ${m.pending ? "pend" : ""} ${m.failed ? "fail" : ""}">${linkify(m.body)}</div>${last ? `<small class="ctm">${m.failed ? `<a data-retry="${esc(m.id)}">Failed. Tap to retry</a>` : m.pending ? "Sending…" : tm(m.created_at)}</small>` : ""}</div></div>`;
      pm = m;
    });
    fresh = null; cb.innerHTML = h || empty("chat", "No messages yet. Say hello.");
    cb.scrollTop = stick ? cb.scrollHeight : top;
    $$("[data-retry]", cb).forEach(a => a.onclick = () => send(null, a.dataset.retry));
  };
  const seen = () => { LS.set(`sc:${me}:q:${id}`, Math.max(Date.now(), ms.length ? new Date(ms[ms.length - 1].created_at).getTime() : 0)); askUnread.delete(id); if (qMeta[id]) qMeta[id].n = 0; paintDots() };
  const ch = sb.channel("chat:" + id, { config: { presence: { key: role } } })
    .on("broadcast", { event: "typing" }, ({ payload }) => {
      if (payload.r !== role) { $("#ty")?.classList.remove("hide"); if (nearBottom()) cb.scrollTop = cb.scrollHeight; clearTimeout(cur?.tt); if (cur) cur.tt = setTimeout(() => $("#ty")?.classList.add("hide"), 2500) }
    })
    .on("presence", { event: "sync" }, () => { online = (ch.presenceState()[isS ? "j" : "s"] || []).length > 0; setSub() })
    .subscribe(s => { if (s === "SUBSCRIBED") ch.track({ r: role }) });
  cur = { id, ch, tt: 0, add: m => {
    if (ms.some(x => x.id === m.id)) return;
    const near = nearBottom(); ms.push(m); fresh = m.id; $("#ty")?.classList.add("hide"); draw(near);
    if (!near) $("#jmp").classList.remove("hide"); seen();
  } };
  async function send(body, tid) {
    const old = tid && ms.find(x => x.id === tid);
    const t = old || { id: "tmp-" + Math.random().toString(36).slice(2), question_id: id, sender_email: me, sender_name: isS ? "Senior" : myName, sender_role: isS ? "senior" : "junior", body, created_at: new Date().toISOString() };
    t.pending = true; t.failed = false; if (!old) { ms.push(t); fresh = t.id } draw();
    const { data, error } = await sb.from("messages").insert({ question_id: id, sender_email: me, sender_name: t.sender_name, sender_role: t.sender_role, body: t.body }).select().single();
    if (error) { t.pending = false; t.failed = true; return draw() }
    Object.assign(t, data, { pending: false }); draw(); seen();
  }
  setSub(); draw(); seen();
  cb.onscroll = () => { if (nearBottom()) $("#jmp").classList.add("hide") };
  $("#jmp").onclick = () => { cb.scrollTo({ top: cb.scrollHeight, behavior: "smooth" }); $("#jmp").classList.add("hide") };
  $("#bk").onclick = () => history.state?.chat ? history.back() : (leaveThread(), VIEWS.ask(c));
  if ($("#cl")) $("#cl").onclick = async () => { const { error } = await sb.from("questions").update({ assigned_to: me, assigned_name: "Senior" }).eq("id", id).is("assigned_to", null); if (error) return toast("Someone else just claimed it", "bad"); toast("Claimed"); thread(id, c) };
  if ($("#rf")) {
    const ci = $("#ci"), grow = () => { ci.style.height = "auto"; ci.style.height = Math.min(ci.scrollHeight, 140) + "px" };
    const fire = () => { const b = ci.value.trim(); if (!b) return; ci.value = ""; grow(); send(b) };
    let lastT = 0;
    $("#rf").onsubmit = e => { e.preventDefault(); fire(); ci.focus() };
    ci.onkeydown = e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing && !matchMedia("(pointer:coarse)").matches) { e.preventDefault(); fire() } };
    ci.oninput = () => { grow(); if (Date.now() - lastT > 1500) { lastT = Date.now(); ch.send({ type: "broadcast", event: "typing", payload: { r: role } }) } };
    const QR = isS ? ["Happy to help", "Please share your resume link", "Which companies are you targeting?", "Here’s how I’d approach it:"] : ["Thank you so much", "Could you explain a bit more?", "Can you review my resume?"];
    $("#qr").innerHTML = QR.map(x => `<button type="button" class="chip">${esc(x)}</button>`).join("");
    $$("#qr .chip", c).forEach(b => b.onclick = () => { ci.value = b.textContent; ci.focus(); grow() });
    if (!matchMedia("(pointer:coarse)").matches) ci.focus();
  }
  timer = setInterval(async () => { const { data } = await sb.from("messages").select("*").eq("question_id", id).order("created_at"); (data || []).forEach(m => { if (!mine(m)) cur?.add(m) }) }, 20000);
}

/* ---------- senior: applications ---------- */
VIEWS.apps = async c => {
  c.innerHTML = head("Students", "Everyone who registered. Revoke access if needed") + skel(4);
  const { data: rows, error } = await sb.from("applications").select("*").order("created_at", { ascending: false });
  if (error) return c.innerHTML = empty("alert", "Could not load applications.");
  let filter = "all", q = "", sort = "new", bf = 0;
  const base = () => bf ? rows.filter(r => r.batch === bf) : rows; const n = s => base().filter(r => r.status === s).length;
  const csv = l => { const cell = v => { v = String(v ?? ""); if (/^[=+\-@]/.test(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"' }; return [["Name", "Email", "Batch", "Branch", "CGPA", "Phone", "Status", "Applied"], ...l.map(r => [r.name, r.email, r.batch, r.branch, r.cgpa, r.phone, r.status, r.created_at])].map(r => r.map(cell).join(",")).join("\n") };
  const setStatus = async (id, status) => { const { error } = await sb.from("applications").update({ status, reviewed_by: me }).eq("id", id); if (error) { toast("Update failed", "bad"); return false } const r = rows.find(x => x.id === id); r.status = status; toast(status === "approved" ? "Approved They can now sign in" : "Rejected"); return true };
  const branches = {}; rows.forEach(r => branches[r.branch] = (branches[r.branch] || 0) + 1); const mx = Math.max(1, ...Object.values(branches));
  c.innerHTML = head("Students", "Everyone who registered. Revoke access if needed", '<button class="btn g sm" id="ex">Export CSV</button>') +
    `<div id="sts"></div><div class="card" style="margin-bottom:16px"><h3 style="margin-bottom:10px">Applicants by branch</h3><div class="bars">${Object.entries(branches).sort((a, b) => b[1] - a[1]).map(([b, v]) => `<div class="br"><span>${esc(b)}</span><i style="width:${v / mx * 100}%"></i><span>${v}</span></div>`).join("")}</div></div>
    <div class="bar"><div class="chips" id="chips"></div><input id="q" class="srch" placeholder="Search name, email, branch…"><select id="so"><option value="new">Newest</option><option value="cg">CGPA high → low</option></select><select id="bs"><option value="0">All batches</option>${BATCHES.map(b => `<option value="${b}">Batch ${b}</option>`).join("")}</select></div><div id="lst"></div>`;
  const list = () => base().filter(r => (filter === "all" || r.status === filter) && (!q || (r.name + r.email + r.branch).toLowerCase().includes(q))).sort((a, b) => sort === "cg" ? (b.cgpa || 0) - (a.cgpa || 0) : 0);
  const paint = () => {
    $("#sts").innerHTML = `<div class="stats"><div class="card"><b>${base().length}</b><small>Total</small></div><div class="card"><b>${n("pending")}</b><small>Pending</small></div><div class="card"><b>${n("approved")}</b><small>Approved</small></div><div class="card"><b>${n("rejected")}</b><small>Rejected</small></div></div>`;
    $("#chips").innerHTML = ["pending", "approved", "rejected", "all"].map(s => `<button class="chip ${s === filter ? "on" : ""}" data-f="${s}">${s[0].toUpperCase() + s.slice(1)}</button>`).join("");
    const l = list();
    $("#lst").innerHTML = l.length ? l.map(r => `<div class="card srow click" data-id="${esc(r.id)}"><div class="cav lg">${esc(ini(r.name))}</div><div class="grow"><h3>${esc(r.name)} <span class="st2 ${esc(r.status)}">${esc(r.status)}</span></h3><p>Batch ${esc(r.batch)} · ${esc(r.branch)}${r.cgpa != null ? " · CGPA " + esc(r.cgpa) : ""}</p><small class="muted">${esc(r.email)} · ${fmt(r.created_at)}</small></div><div class="acts">${r.status !== "approved" ? `<button class="btn sm ok" data-a="approved">${r.status === "rejected" ? "Restore" : "Approve"}</button>` : `<button class="btn sm no" data-a="rejected">Revoke</button>`}</div></div>`).join("") : empty("inbox", "No students here.");
    $$("[data-f]", c).forEach(b => b.onclick = () => { filter = b.dataset.f; paint() });
    $$(".srow", c).forEach(tr => tr.onclick = async e => {
      const id = tr.dataset.id, r = rows.find(x => x.id === id), qa = e.target.closest("[data-a]");
      if (qa) { if (await setStatus(id, qa.dataset.a)) paint(); return }
      const m = modal(`<div class="row sb"><h3 style="font-size:20px">${esc(r.name)}</h3><span class="st2 ${esc(r.status)}">${esc(r.status)}</span></div><div class="kv"><span>Email</span><span>${esc(r.email)}</span><span>Batch</span><span>${esc(r.batch)}</span><span>Branch</span><span>${esc(r.branch)}</span><span>CGPA</span><span>${esc(r.cgpa)}</span><span>Phone</span><span>${esc(r.phone || "-")}</span><span>Applied</span><span>${fmt(r.created_at)}</span><span>Goal</span><span>${esc(r.goal || "-")}</span>${r.reviewed_by ? `<span>Reviewed by</span><span>${esc(r.reviewed_by)}</span>` : ""}</div>
        <div class="row"><button class="btn g" id="vr">View resume</button>${r.status !== "approved" ? '<button class="btn ok" data-m="approved">Approve</button>' : ""}${r.status !== "rejected" ? '<button class="btn no" data-m="rejected">Reject</button>' : ""}</div>`);
      $("#vr", m).onclick = async () => { const w = window.open("", "_blank"); const { data, error } = await sb.storage.from("resumes").createSignedUrl(r.resume_path, 120); if (error || !data) { w && w.close(); return toast("Could not open resume", "bad") } w.location = data.signedUrl };
      $$("[data-m]", m).forEach(b => b.onclick = async () => { if (await setStatus(id, b.dataset.m)) { m.remove(); paint() } });
    });
  };
  $("#q").oninput = e => { q = e.target.value.trim().toLowerCase(); paint() };
  $("#so").onchange = e => { sort = e.target.value; paint() };
  $("#bs").onchange = e => { bf = +e.target.value; paint() };
  $("#ex").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv(list())], { type: "text/csv" })); a.download = `applications-${filter}.csv`; a.click(); toast("Exported") };
  paint();
};

/* ---------- senior: announcements ---------- */
VIEWS.ann = async c => {
  c.innerHTML = head("Announcements", "Shown on every member’s overview") + skel(2);
  const { data } = await sb.from("announcements").select("*").order("pinned", { ascending: false }).order("created_at", { ascending: false });
  c.innerHTML = head("Announcements", "Shown on every member’s overview") + `<form id="af" class="card" style="margin-bottom:16px"><label>Title<input name="title" required maxlength="120"></label><label>Message<textarea name="body" rows="3"></textarea></label><label>Visible to<select name="batch">${BOPT}</select></label><div class="row sb"><label class="row" style="display:flex"><input type="checkbox" name="pinned"> Pin to top</label><button class="btn">Post announcement</button></div></form>` +
    ((data || []).map(a => `<div class="card ann item"><div><h3>${a.pinned ? "" : ""}${esc(a.title)}</h3><p>${esc(a.body || "")}</p><small class="muted">${ago(a.created_at)} · ${esc(a.created_by || "")}</small></div><button class="btn sm no" data-del="${esc(a.id)}">Delete</button></div>`).join("") || empty("bell", "No announcements yet."));
  wireAdd(c, "announcements", f => ({ title: f.title.value.trim(), body: f.body.value.trim() || null, pinned: f.pinned.checked, batch: f.batch.value ? +f.batch.value : null, created_by: myName }), () => VIEWS.ann(c));
};

/* ---------- profile (everyone) ---------- */
VIEWS.prof = async c => {
  const H = head("Profile", "Your account and app settings");
  c.innerHTML = H + `<div class="card row nw" style="margin-bottom:14px;gap:16px"><span class="av" style="width:56px;height:56px;font-size:18px;flex:none">${esc(ini(myName))}</span><div style="min-width:0"><h3 style="font-size:18px;margin:0">${esc(myName)}</h3><p style="word-break:break-all">${esc(me)}</p><p>${isA ? "Admin" : isS ? "Mentor" : `Batch ${esc(myBatch)} · ${esc(myBranch)}`}</p></div></div>
    <div class="grid2"><div class="card"><h3>Install app</h3><div id="instCard">${installHtml()}</div></div><div class="card"><h3>Notifications</h3><div id="notifCard">${notifHtml()}</div></div></div>
    <button class="btn g" id="so2">${ic("logout", 16)} Sign out</button>`;
  wireInstall();
  const wn = () => {
    if ($("#enN")) $("#enN").onclick = async () => { await enableNotif(); $("#notifCard").innerHTML = notifHtml(); wn() };
    if ($("#testN")) $("#testN").onclick = () => sysNotify("Notifications work", "You’ll see updates like this one.", "prof");
  };
  wn();
  $("#so2").onclick = () => $("#nOut").click();
};

/* ---------- admin: mentor applications ---------- */
VIEWS.men = async c => {
  const H = head("Mentor applications", "Approve seniors and alumni who want to guide juniors");
  c.innerHTML = H + skel(3);
  const { data: rows, error } = await sb.from("mentor_applications").select("*").order("created_at", { ascending: false });
  if (error) return c.innerHTML = empty("alert", "Could not load mentor applications.");
  let f = "pending"; const n = s => rows.filter(r => r.status === s).length;
  c.innerHTML = H + `<div class="stats"><div class="card"><b>${rows.length}</b><small>Total</small></div><div class="card"><b>${n("pending")}</b><small>Pending</small></div><div class="card"><b>${n("approved")}</b><small>Approved mentors</small></div></div><div class="chips" id="chips" style="margin-bottom:14px"></div><div id="lst"></div>`;
  const paint = () => {
    $("#chips").innerHTML = ["pending", "approved", "rejected", "all"].map(s => `<button class="chip ${s === f ? "on" : ""}" data-f="${s}">${s[0].toUpperCase() + s.slice(1)}</button>`).join("");
    const l = rows.filter(r => f === "all" || r.status === f);
    $("#lst").innerHTML = l.map(r => `<div class="card item"><div><h3>${esc(r.name)} <span class="st2 ${esc(r.status)}">${esc(r.status)}</span></h3>
      <p>${esc(r.company)} · Batch ${esc(r.grad_batch)}</p><p>${esc(r.email)} · ${esc(r.phone)}</p>
      <div class="row" style="margin-top:8px"><button class="btn sm g" data-r="${esc(r.resume_path)}">Resume</button><a class="btn sm g" href="${safe(r.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>${r.github ? `<a class="btn sm g" href="${safe(r.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>` : ""}</div></div>
      <div class="row" style="flex:none">${r.status !== "approved" ? `<button class="btn sm ok" data-m="approved" data-id="${esc(r.id)}">Approve</button>` : ""}${r.status === "pending" ? `<button class="btn sm no" data-m="rejected" data-id="${esc(r.id)}">Reject</button>` : ""}${r.status === "approved" ? `<button class="btn sm no" data-m="rejected" data-id="${esc(r.id)}">Revoke</button>` : ""}</div></div>`).join("") || empty("award", "No mentor applications here.");
    $$("[data-f]", c).forEach(b => b.onclick = () => { f = b.dataset.f; paint() });
    $$("[data-r]", c).forEach(b => b.onclick = async () => { const w = window.open("", "_blank"); const { data, error } = await sb.storage.from("resumes").createSignedUrl(b.dataset.r, 120); if (error || !data) { w && w.close(); return toast("Could not open resume", "bad") } w.location = data.signedUrl });
    $$("[data-m]", c).forEach(b => b.onclick = async () => {
      b.disabled = true; const { error } = await sb.rpc("set_mentor_status", { app_id: b.dataset.id, new_status: b.dataset.m });
      if (error) { b.disabled = false; return toast("Failed. Run migration_v2.sql and make sure you’re an admin.", "bad") }
      rows.find(r => r.id === b.dataset.id).status = b.dataset.m; toast(b.dataset.m === "approved" ? "Approved They now have mentor access" : "Updated"); VIEWS.men(c);
    });
  };
  paint();
};

route();
})();
