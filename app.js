(function () {
"use strict";
var KEY = "bi.v1", L = window.LISTINGS, $ = function (s, r) { return (r || document).querySelector(s); };

/* ---------- saved state (this browser only) ---------- */
var S = { lang: "en", theme: "", my: {}, profile: {}, mail: {} };
function load(o) {
  if (!o || typeof o !== "object") return;
  if (o.lang === "bn" || o.lang === "en") S.lang = o.lang;
  if (o.theme === "dark" || o.theme === "light") S.theme = o.theme;
  ["my", "profile", "mail"].forEach(function (k) { if (o[k] && typeof o[k] === "object" && !Array.isArray(o[k])) S[k] = o[k]; });
  Object.keys(S.my).forEach(function (id) {
    var m = S.my[id];
    if (!m || typeof m !== "object" || !find(id)) { delete S.my[id]; return; }
    S.my[id] = { status: STATUSES.indexOf(m.status) < 0 ? "todo" : m.status, docs: m.docs && typeof m.docs === "object" ? m.docs : {}, note: String(m.note || "") };
  });
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast(t("noSave")); } }
var STATUSES = ["todo", "applied", "yes", "no"];

/* ---------- words used in the interface ---------- */
var T = {
  brand: ["Biotech internships", "বায়োটেক ইন্টার্নশিপ"],
  navHome: ["Internships", "ইন্টার্নশিপ"], navMy: ["My list", "আমার তালিকা"], navMail: ["Email kit", "ইমেল কিট"], navHelp: ["Guide", "গাইড"],
  otherLang: ["বাংলা", "English"], otherLangFull: ["Show the whole site in Bangla", "Show the whole site in English"], theme: ["Switch light or dark colours", "হালকা বা গাঢ় রং বেছে নাও"],
  skip: ["Skip to content", "মূল লেখায় যাও"],
  h1: ["Internships for <span class=\"nb\">2nd-year</span> biotech students", "দ্বিতীয় বর্ষের বায়োটেক পড়ুয়াদের জন্য ইন্টার্নশিপ"],
  sub: ["Each one is explained in simple words, in English and Bangla. Summer 2027.", "প্রতিটি সহজ ভাষায় বোঝানো, ইংরেজি ও বাংলায়। গ্রীষ্ম ২০২৭।"],
  nextUp: ["Closing next", "সবার আগে শেষ হচ্ছে"], view: ["View details", "বিস্তারিত দেখো"],
  search: ["Search", "খোঁজো"], searchPh: ["City, institute or topic", "শহর, প্রতিষ্ঠান বা বিষয়"],
  sort: ["Sort by", "কোন ক্রমে"], sDate: ["Last date, soonest first", "শেষ তারিখ আগে যার"], sFit: ["Best fit for 2nd year", "দ্বিতীয় বর্ষের জন্য উপযুক্ত"],
  filters: ["Filters", "ফিল্টার"], fOpen: ["Open now", "এখন খোলা"], fPaid: ["Paid", "ভাতা আছে"], fGood: ["Good fit", "ভালো মিল"], where_: ["Where", "কোথায়"], wAll: ["Anywhere", "যেকোনো জায়গা"], wRemote: ["Remote, from home", "রিমোট, বাড়ি থেকে"], wAbroad: ["Abroad", "বিদেশ"], wAllOf: ["All of {r}", "পুরো {r}"], watch: ["Also worth a look: no fixed dates", "এগুলোও দেখো: নির্দিষ্ট তারিখ নেই"],
  list: ["List", "তালিকা"], timeline: ["Timeline", "সময়রেখা"], none: ["Nothing matches these filters.", "এই ফিল্টারে কিছু মিলছে না।"], clear: ["Clear filters", "ফিল্টার মুছে দাও"],
  save: ["Save", "সেভ করো"], saved: ["Saved", "সেভ করা আছে"], tSaved: ["Saved to My list", "আমার তালিকায় সেভ হয়েছে"], tGone: ["Removed from My list", "আমার তালিকা থেকে সরানো হয়েছে"],
  noSave: ["This browser is blocking saving, so your list will be lost when you close the page.", "এই ব্রাউজারে সেভ করা যাচ্ছে না, পাতা বন্ধ করলে তালিকা মুছে যাবে।"],
  good: ["Good fit", "ভালো মিল"], ask: ["Ask first", "আগে জিজ্ঞেস করো"], tough: ["Very competitive", "প্রতিযোগিতা খুব বেশি"],
  closed: ["Closed", "শেষ হয়ে গেছে"], today: ["Last day today", "আজই শেষ দিন"], tomorrow: ["1 day left", "আর ১ দিন বাকি"], left: ["{n} days left", "আর {n} দিন বাকি"],
  opensOn: ["Opens {d}", "শুরু {d}"], expects: ["Expected around {d}", "সম্ভাব্য শুরু {d}"], watch: ["Check if it is open", "খুলেছে কি না দেখো"], past: ["Probably closed", "সম্ভবত শেষ"],
  lastDate: ["Last date", "শেষ তারিখ"], applyWin: ["Apply between", "আবেদনের সময়"], likelyWin: ["Likely dates, not confirmed", "সম্ভাব্য সময়, নিশ্চিত নয়"],
  where: ["Where", "কোথায়"], pay: ["Pay", "ভাতা"], length: ["How long", "কত দিন"], fee: ["Application fee", "আবেদন ফি"],
  back: ["All internships", "সব ইন্টার্নশিপ"], inBn: ["Read this in Bangla (বাংলায় পড়ো)", "বাংলায় পড়ো"], inEn: ["Read this in English", "Read this in English (ইংরেজিতে পড়ো)"],
  hTodo: ["What you will do", "কী কাজ করবে"], hWho: ["Who can apply", "কারা আবেদন করতে পারে"], hApply: ["How to apply", "কীভাবে আবেদন করবে"], hUnsure: ["Check this yourself", "নিজে দেখে নাও"],
  hDocs: ["What to get ready", "কী কী তৈরি রাখবে"], docsNote: ["This is a usual list. The official form decides.", "এটি সাধারণ তালিকা। অফিসিয়াল ফর্মে যা চাইবে, সেটাই ঠিক।"],
  official: ["Go to official page", "অফিসিয়াল পাতায় যাও"], cal: ["Add reminder", "রিমাইন্ডার যোগ করো"], gcal: ["Google Calendar", "Google ক্যালেন্ডার"], share: ["Share on WhatsApp", "WhatsApp-এ পাঠাও"],
  tCal: ["Open the downloaded file to add it to your calendar", "ডাউনলোড হওয়া ফাইলটি খুললে ক্যালেন্ডারে যোগ হবে"],
  read: ["Where this came from", "তথ্য কোথা থেকে নেওয়া"], checked: ["Last checked {d}. Always read the official notice before you apply.", "শেষবার দেখা হয়েছে {d}। আবেদনের আগে অবশ্যই অফিসিয়াল বিজ্ঞপ্তি পড়ো।"],
  canI: ["Can I apply?", "আমি কি আবেদন করতে পারি?"], canISub: ["Fill in your marks to see where you meet the rules. They stay in this browser.", "নম্বর দিলে দেখতে পাবে কোথায় কোথায় নিয়ম মিলছে। নম্বর শুধু এই ব্রাউজারেই থাকে।"],
  p10: ["Class 10 marks (%)", "দশমের নম্বর (%)"], p12: ["Class 12 marks (%)", "দ্বাদশের নম্বর (%)"], pSem: ["Semester average (%)", "সেমেস্টারের গড় (%)"], pComp: ["Is an internship compulsory in your course?", "তোমার কোর্সে ইন্টার্নশিপ কি বাধ্যতামূলক?"], pTop: ["Are you in the top 20% of your class?", "তুমি কি ক্লাসের সেরা ২০%-এর মধ্যে?"],
  dk: ["Not sure", "জানি না"], yes: ["Yes", "হ্যাঁ"], no: ["No", "না"],
  rx: ["Class 10: needs {n}%", "দশম: দরকার {n}%"], rxii: ["Class 12: needs {n}%", "দ্বাদশ: দরকার {n}%"], rsem: ["Semesters: needs {n}%", "সেমেস্টার: দরকার {n}%"], rcompulsory: ["Internship must be compulsory in your course", "কোর্সে ইন্টার্নশিপ বাধ্যতামূলক হতে হবে"], rtop20: ["Top 20% of your class", "ক্লাসের সেরা ২০%"],
  noRules: ["No marks rule was found for this one.", "এটির জন্য নম্বরের কোনো নিয়ম পাওয়া যায়নি।"],
  mYes: ["Your marks meet the rules", "তোমার নম্বরে নিয়ম মিলছে"], mNo: ["Does not meet a rule", "একটি নিয়ম মিলছে না"], fillIn: ["Fill in your marks", "নম্বর দাও"],
  nextYear: ["Not this summer: plan for 3rd year", "এই গ্রীষ্মে নয়: তৃতীয় বর্ষের জন্য ভেবে রাখো"],
  myEmpty: ["Nothing saved yet. Tap Save on an internship to track its last date and papers here.", "এখনও কিছু সেভ করা নেই। কোনো ইন্টার্নশিপে 'সেভ করো' চাপলে তার শেষ তারিখ আর কাগজপত্রের হিসেব এখানে থাকবে।"], browse: ["See internships", "ইন্টার্নশিপ দেখো"],
  mySub: ["Saved only in this browser. Make a backup before you change phones.", "শুধু এই ব্রাউজারেই সেভ থাকে। ফোন বদলানোর আগে ব্যাকআপ নিয়ে রাখো।"],
  status: ["Where are you?", "কত দূর এগোলে?"], todo: ["Getting ready", "তৈরি হচ্ছি"], applied: ["Applied", "আবেদন করেছি"], got: ["Selected", "সুযোগ পেয়েছি"], notgot: ["Not selected", "সুযোগ পাইনি"],
  notes: ["Your notes", "তোমার নোট"], ready: ["{a} of {b} papers ready", "{b}টির মধ্যে {a}টি কাগজ তৈরি"], remove: ["Remove", "সরাও"], allCal: ["Add all reminders", "সব রিমাইন্ডার যোগ করো"],
  backup: ["Backup", "ব্যাকআপ"], export_: ["Save a backup file", "ব্যাকআপ ফাইল নামাও"], import_: ["Load a backup file", "ব্যাকআপ ফাইল খোলো"], tImp: ["Backup loaded", "ব্যাকআপ ফিরে এসেছে"], tBad: ["That is not a backup file from this site. Nothing was changed.", "এটি এই সাইটের ব্যাকআপ ফাইল নয়। কিছু বদলায়নি।"],
  mailSub: ["Fill in the boxes, then copy the email or open it in your mail app. The emails are in English because that is what professors expect.", "ঘরগুলো পূরণ করে ইমেলটি কপি করো বা মেল অ্যাপে খোলো। ইমেলগুলো ইংরেজিতে, কারণ অধ্যাপকরা সাধারণত তেমনই আশা করেন।"],
  which: ["Which email?", "কোন ইমেল?"], subject: ["Subject", "বিষয়"], message: ["Email", "ইমেল"], copy: ["Copy email", "ইমেল কপি করো"], openMail: ["Open in mail app", "মেল অ্যাপে খোলো"], tCopy: ["Copied", "কপি হয়েছে"], tNoCopy: ["Could not copy. Select the text and copy it yourself.", "কপি করা গেল না। লেখাটি সিলেক্ট করে নিজে কপি করো।"],
  blanks: ["Still to fill in: {n}", "এখনও বাকি: {n}টি"], full: ["Ready. Read it once more before you send it.", "তৈরি। পাঠানোর আগে আরেকবার পড়ে নাও।"], edit: ["You can edit the text here. Changing a box on the form writes it again.", "লেখাটি এখানেই বদলাতে পারো। ফর্মের কোনো ঘর বদলালে লেখা আবার নতুন করে তৈরি হবে।"],
  tips: ["Before you send", "পাঠানোর আগে"], words: ["Words you will see", "যেসব শব্দ চোখে পড়বে"], safe: ["Stay safe from fake internships", "ভুয়ো ইন্টার্নশিপ থেকে সাবধান"], plan: ["What to do first", "আগে কী করবে"],
  foot: ["Made by a friend, not by any institute. Details can change, so the official notice always wins.", "একজন বন্ধুর তৈরি, কোনো প্রতিষ্ঠানের নয়। তথ্য বদলাতে পারে, তাই অফিসিয়াল বিজ্ঞপ্তিই শেষ কথা।"],
  nf: ["This internship is not on the list any more.", "এই ইন্টার্নশিপটি আর তালিকায় নেই।"], newTab: ["opens in a new tab", "নতুন ট্যাবে খুলবে"],
  results: ["{n} options", "{n}টি সুযোগ"], result1: ["1 option", "১টি সুযোগ"], ver: ["Read on the official website.", "অফিসিয়াল ওয়েবসাইটে পড়ে দেখা হয়েছে।"], unver: ["Taken from other websites. The official page could not be opened, so check it before you rely on this.", "অন্য ওয়েবসাইট থেকে নেওয়া। অফিসিয়াল পাতা খোলা যায়নি, তাই ভরসা করার আগে সেটি দেখে নাও।"], tlNote: ["Striped bars are likely dates, not confirmed ones.", "ডোরাকাটা দাগগুলো সম্ভাব্য সময়, নিশ্চিত নয়।"], now: ["Now", "এখন"], likely: ["likely", "সম্ভাব্য"]
};
var TIPS = {
  mail: { en: ["Read one of the professor's papers first, and name it. Copied emails are easy to spot.", "Attach your CV and marksheets as PDFs.", "Send from your college email if you have one, on a weekday morning.", "If there is no reply after 7 to 10 days, send one polite reminder."], bn: ["আগে অধ্যাপকের অন্তত একটি গবেষণাপত্র পড়ো, আর সেটির নাম লেখো। কপি করা ইমেল সহজেই ধরা পড়ে।", "CV আর মার্কশিট PDF করে জুড়ে দাও।", "কলেজের ইমেল থাকলে সেটি থেকে, সপ্তাহের কাজের দিনে সকালে পাঠাও।", "৭ থেকে ১০ দিনে উত্তর না এলে একবার ভদ্রভাবে মনে করিয়ে দাও।"] },
  safe: { en: ["Never pay for a “guaranteed” place. Real institutes charge a small form fee at most.", "Check that the website or email belongs to the institute. Many government ones end in .res.in, .ac.in or .gov.in.", "Never share an OTP, a bank PIN or your Aadhaar number over chat.", "If you are not sure, phone the institute on the number from its own website."], bn: ["“নিশ্চিত” সুযোগের জন্য কখনও টাকা দিও না। আসল প্রতিষ্ঠান বড়জোর ফর্মের সামান্য ফি নেয়।", "ওয়েবসাইট বা ইমেল সত্যিই প্রতিষ্ঠানের কি না দেখো। অনেক সরকারি ঠিকানার শেষে .res.in, .ac.in বা .gov.in থাকে।", "চ্যাটে কখনও OTP, ব্যাংকের PIN বা আধার নম্বর দিও না।", "সন্দেহ হলে প্রতিষ্ঠানের নিজের ওয়েবসাইট থেকে নম্বর নিয়ে ফোন করো।"] },
  plan: { en: ["Make a one-page CV and scan your marksheets. Almost every form asks for them.", "Ask one or two teachers if they will recommend you. This takes the longest.", "Ask your department if an internship is compulsory in your course, and get it in writing.", "Apply to several places. Most students hear “no” more often than “yes”."], bn: ["এক পাতার CV বানাও আর মার্কশিট স্ক্যান করে রাখো। প্রায় সব ফর্মেই এগুলো লাগে।", "একজন বা দুজন শিক্ষককে জিজ্ঞেস করো, তাঁরা সুপারিশপত্র দেবেন কি না। এতেই সবচেয়ে বেশি সময় লাগে।", "কোর্সে ইন্টার্নশিপ বাধ্যতামূলক কি না, বিভাগ থেকে জেনে লিখিত নিয়ে রাখো।", "একাধিক জায়গায় আবেদন করো। বেশিরভাগ পড়ুয়াই “হ্যাঁ”-র চেয়ে “না” বেশি শোনে।"] }
};

/* ---------- helpers ---------- */
function t(k, v) { var s = T[k][S.lang === "bn" ? 1 : 0]; for (var x in v) s = s.replace("{" + x + "}", v[x]); return s; }
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return "&#" + c.charCodeAt(0) + ";"; }); }
function num(n, l) { return new Intl.NumberFormat((l || S.lang) === "bn" ? "bn-BD" : "en-IN").format(n); }
function find(id) { return L.filter(function (x) { return x.id === id; })[0]; }
function today() { return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
function utc(d) { return new Date(d + "T00:00:00Z"); }
function days(a, b) { return Math.round((utc(b) - utc(a)) / 864e5); }
function shift(d, n) { return new Date(utc(d).getTime() + n * 864e5).toISOString().slice(0, 10); }
function date(d, l, short) { return new Intl.DateTimeFormat((l || S.lang) === "bn" ? "bn-IN" : "en-IN", { timeZone: "UTC", day: "numeric", month: short ? "short" : "long", year: short ? undefined : "numeric" }).format(utc(d)); }
var ICON = {
  home: '<path d="M4 6h16M4 12h16M4 18h10"/>', my: '<path d="M6 4h12v16l-6-4-6 4z"/>', mail: '<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.3-1 .8-1 1.700M12 17v.01"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>', money: '<path d="M7 5h10M7 9h10M7 5h3a4 4 0 0 1 0 8H7l7 7"/>', time: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  back: '<path d="M15 5l-7 7 7 7"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M5.600 18.400L7 17M17 7l1.400-1.400"/>', yes: '<path d="M5 12l5 5 9-10"/>', no: '<path d="M6 6l12 12M18 6L6 18"/>', ask: '<path d="M6 12h12"/>'
};
function icon(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + ICON[n] + "</svg>"; }
function toast(m) { var e = $("#toast"); e.textContent = m; e.classList.add("on"); clearTimeout(toast.x); toast.x = setTimeout(function () { e.classList.remove("on"); }, 3200); }
function ul(a, tag) { return "<" + (tag || "ul") + ">" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</" + (tag || "ul") + ">"; }

/* state: open | soon (dated, not open yet) | expected | watch (guess window is now) | closed */
function state(x) {
  var n = today();
  if (x.kind === "expected") return n < x.opens ? { s: "expected", c: "", txt: t("expects", { d: date(x.opens, 0, 1) }) } : n <= shift(x.closes, 14) ? { s: "watch", c: "y", txt: t("watch") } : { s: "closed", c: "", txt: t("past") };
  var d = days(n, x.closes);
  if (d < 0) return { s: "closed", c: "", txt: t("closed") };
  if (x.opens && n < x.opens) return { s: "soon", c: "b", txt: t("opensOn", { d: date(x.opens, 0, 1) }) };
  return { s: "open", d: d, c: d <= 7 ? "y" : d <= 30 ? "g" : "b", txt: d === 0 ? t("today") : d === 1 ? t("tomorrow") : t("left", { n: num(d) }) };
}
function score(x) { var o = { good: 0, ask: 1, tough: 2 }; return o[x.fit]; }
function byDate(a, b) { var ca = state(a).s === "closed", cb = state(b).s === "closed"; return ca - cb || (a.closes < b.closes ? -1 : a.closes > b.closes ? 1 : 0); }

/* "Can I apply?": compares only against rules a source states */
function judge(x) {
  var p = S.profile, r = x.rules, out = [];
  ["x", "xii", "sem"].forEach(function (k) {
    if (r[k] == null) return;
    var v = parseFloat(p[k]);
    out.push({ txt: t("r" + k, { n: num(r[k]) }), v: isNaN(v) ? "ask" : v >= r[k] ? "yes" : "no" });
  });
  ["compulsory", "top20"].forEach(function (k) { if (r[k]) out.push({ txt: t("r" + k), v: p[k] === "yes" ? "yes" : p[k] === "no" ? "no" : "ask" }); });
  return { rows: out, all: !out.length ? "none" : out.some(function (o) { return o.v === "no"; }) ? "no" : out.every(function (o) { return o.v === "yes"; }) ? "yes" : "ask" };
}

/* ---------- pages ---------- */
var F = { q: "", where: "", sort: "date", on: {}, view: "list" }, cardLang = {}, jdLang = null, jdFor = null;

function saveBtn(x) { var on = !!S.my[x.id]; return '<button type="button" class="btn" data-save="' + x.id + '" aria-pressed="' + on + '">' + icon("my") + "<span>" + t(on ? "saved" : "save") + '</span></button>'; }
function tags(x) {
  var s = state(x), j = judge(x);
  return '<div class="tags"><span class="tag ' + s.c + '">' + s.txt + '</span><span class="tag ' + (x.fit === "good" ? "g" : "") + '">' + t(x.fit) + "</span>" + (j.all === "yes" ? '<span class="tag g">' + t("mYes") + "</span>" : j.all === "no" ? '<span class="tag y">' + t("mNo") + "</span>" : "") + "</div>";
}
function card(x) {
  var l = cardLang[x.id] || S.lang, o = l === "bn" ? "en" : "bn";
  return '<article class="card" id="c-' + x.id + '">' + tags(x) +
    '<div lang="' + l + '" class="stack"><h3><a href="#/i/' + x.id + '">' + x.name[l] + "</a></h3><p>" + x.summary[l] + '</p><div class="meta"><div>' + icon("pin") + "<span>" + x.city[l] + "</span></div><div>" + icon("money") + "<span>" + x.pay[l] + "</span></div><div>" + icon("time") + "<span>" + x.length[l] + "</span></div></div></div>" +
    '<div class="btns"><a class="btn main" href="#/i/' + x.id + '" aria-label="' + esc(t("view") + ": " + x.name[S.lang]) + '">' + t("view") + '</a><button type="button" class="btn" data-cardlang="' + x.id + '" lang="' + o + '">' + (o === "bn" ? "বাংলা" : "English") + "</button>" + saveBtn(x) + "</div></article>";
}
/* w: "" | "remote" | "abroad" | "r:<region>" | a city. Listings marked "any" match every place in India. */
function inPlace(x, w) {
  if (!w) return true;
  if (w === "remote") return x.remote;
  if (w === "abroad") return x.places.indexOf("abroad") >= 0;
  return x.places.some(function (p) { return p === "any" || p === w || (window.PLACES[p] && "r:" + window.PLACES[p].r === w); });
}
function whereSelect() {
  var P = window.PLACES, R = window.REGIONS;
  function opt(v, lab) { return '<option value="' + v + '"' + (v === F.where ? " selected" : "") + ">" + lab + " (" + num(L.filter(function (x) { return inPlace(x, v); }).length) + ")</option>"; }
  return '<label class="field"><span>' + t("where_") + '</span><select id="where">' + opt("", t("wAll")) + opt("remote", t("wRemote")) + opt("abroad", t("wAbroad")) + Object.keys(R).map(function (r) {
    var c = Object.keys(P).filter(function (p) { return P[p].r === r && L.some(function (x) { return x.places.indexOf(p) >= 0; }); });
    return c.length ? '<optgroup label="' + R[r][S.lang] + '">' + opt("r:" + r, t("wAllOf", { r: R[r][S.lang] })) + c.map(function (p) { return opt(p, S.lang === "bn" ? P[p].bn : p); }).join("") + "</optgroup>" : "";
  }).join("") + "</select></label>";
}
function matches() {
  var q = F.q.trim().toLowerCase();
  var r = L.filter(function (x) {
    if (F.on.fOpen && state(x).s !== "open") return false;
    if (F.on.fPaid && !x.paid) return false;
    if (F.on.fGood && x.fit !== "good") return false;
    if (!inPlace(x, F.where)) return false;
    if (!q) return true;
    return [x.name, x.host, x.city, x.summary].map(function (o) { return o.en + " " + o.bn; }).concat(x.todo.en, x.todo.bn, x.who.en, x.who.bn).join(" ").toLowerCase().indexOf(q) >= 0;
  });
  return r.sort(F.sort === "fit" ? function (a, b) { return score(a) - score(b) || byDate(a, b); } : byDate);
}
function timeline(r) {
  var a = "2027-01-01", span = days(a, "2027-07-01"), m = [1, 2, 3, 4, 5, 6], n = today();
  function pc(d) { return Math.max(0, Math.min(100, days(a, d) / span * 100)); }
  return '<div class="tl"><div class="tl-m" aria-hidden="true">' + m.map(function (k) { return "<span>" + new Intl.DateTimeFormat(S.lang === "bn" ? "bn-IN" : "en-IN", { month: "short", timeZone: "UTC" }).format(utc("2027-0" + k + "-15")) + "</span>"; }).join("") + "</div>" +
    r.map(function (x) {
      var s = state(x), from = pc(x.opens || (n < x.closes ? n : a)), to = pc(shift(x.closes, 1));
      return '<a href="#/i/' + x.id + '"><span class="tl-n"><b>' + x.name[S.lang] + "</b><span>" + date(x.closes, 0, 1) + (x.kind === "expected" ? " (" + t("likely") + ")" : "") + '</span></span><span class="tl-t" style="display:block"><i class="' + (x.kind === "expected" ? "exp" : s.c) + '" style="left:' + Math.min(from, 97) + "%;width:" + Math.max(to - from, 0) + '%"></i></span></a>';
    }).join("") + '</div><p class="soft small gap">' + t("tlNote") + "</p>";
}
function results() {
  var r = matches();
  $("#count").textContent = r.length === 1 ? t("result1") : t("results", { n: num(r.length) });
  $("#results").innerHTML = !r.length ? '<div class="panel stack"><p>' + t("none") + '</p><button type="button" class="btn" data-act="clear">' + t("clear") + "</button></div>" : F.view === "timeline" ? timeline(r) : '<div class="cards">' + r.map(card).join("") + "</div>";
}
function sel(name, val, opts) { return '<select data-p="' + name + '">' + opts.map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === (val || "") ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") + "</select>"; }
function profileForm(open) {
  var p = S.profile, yn = [["", t("dk")], ["yes", t("yes")], ["no", t("no")]];
  function n(k, lab) { return '<label class="field"><span>' + t(lab) + '</span><input type="number" inputmode="decimal" min="0" max="100" step="0.01" data-p="' + k + '" value="' + esc(p[k]) + '"></label>'; }
  return '<details class="panel" id="profile"' + (open ? " open" : "") + "><summary>" + t("canI") + '</summary><p class="soft">' + t("canISub") + '</p><div class="grid2 gap">' + n("x", "p10") + n("xii", "p12") + n("sem", "pSem") +
    '<label class="field"><span>' + t("pComp") + "</span>" + sel("compulsory", p.compulsory, yn) + '</label><label class="field"><span>' + t("pTop") + "</span>" + sel("top20", p.top20, yn) + "</label></div></details>";
}
function home() {
  var nx = L.filter(function (x) { return state(x).s === "open"; }).sort(byDate)[0];
  var h = '<div class="intro"><h1 tabindex="-1">' + t("h1") + "</h1><p>" + t("sub") + "</p></div>";
  if (nx) h += '<div class="next"><div>' + t("nextUp") + "<br><b>" + nx.name[S.lang] + "</b><br>" + date(nx.closes) + " · " + state(nx).txt + '</div><a class="btn next-btn" href="#/i/' + nx.id + '">' + t("view") + "</a></div>";
  h += '<div class="bar"><label class="field"><span>' + t("search") + '</span><input type="search" id="q" value="' + esc(F.q) + '" placeholder="' + t("searchPh") + '"></label>' + whereSelect() + '<label class="field"><span>' + t("sort") + '</span><select id="sort"><option value="date">' + t("sDate") + '</option><option value="fit"' + (F.sort === "fit" ? " selected" : "") + ">" + t("sFit") + "</option></select></label></div>";
  h += '<div class="chips" role="group" aria-label="' + t("filters") + '">' + ["fOpen", "fPaid", "fGood"].map(function (k) { return '<button type="button" data-f="' + k + '" aria-pressed="' + !!F.on[k] + '">' + t(k) + "</button>"; }).join("") + "</div>";
  h += '<div class="gap">' + profileForm(false) + "</div>";
  h += '<div class="row"><h2 id="count" aria-live="polite"></h2><div class="seg">' + ["list", "timeline"].map(function (v) { return '<button type="button" data-view="' + v + '" aria-pressed="' + (F.view === v) + '">' + t(v) + "</button>"; }).join("") + '</div></div><div id="results"></div>';
  h += '<section class="panel" id="watch" style="margin-top:28px"><h2>' + t("watch") + "</h2><ul>" + window.WATCH.map(function (x) { return "<li><b>" + ext(x.link, x.name[S.lang]) + ".</b> " + x.why[S.lang] + "</li>"; }).join("") + "</ul></section>";
  h += '<section class="panel" style="margin-top:28px"><h2>' + t("nextYear") + "</h2><ul>" + window.NEXT_YEAR.map(function (x) { return "<li><b>" + x.name[S.lang] + ".</b> " + x.why[S.lang] + "</li>"; }).join("") + "</ul></section>";
  return h;
}
function ext(u, label, cls) { return '<a class="' + (cls || "") + '" href="' + esc(u) + '" target="_blank" rel="noopener noreferrer" title="' + t("newTab") + '">' + esc(label) + "</a>"; }
function judgeBox(x) {
  var j = judge(x);
  return "<h2>" + t("canI") + "</h2>" + (j.rows.length ? j.rows.map(function (r) { return '<div class="res ' + r.v + '">' + icon(r.v) + "<span>" + r.txt + '<span class="sr"> (' + t(r.v === "ask" ? "dk" : r.v) + ")</span></span></div>"; }).join("") : "<p>" + t("noRules") + "</p>");
}
function detail(id) {
  var x = find(id);
  if (!x) return '<div class="panel stack"><h1 tabindex="-1">' + t("nf") + '</h1><a class="btn" href="#/">' + t("back") + "</a></div>";
  if (jdFor !== id) { jdFor = id; jdLang = cardLang[id] || S.lang; }
  var l = jdLang, i = l === "bn" ? 1 : 0;
  function sec(k, f, tag, cls) { return '<section class="panel ' + (cls || "") + '"><h2>' + T[k][i] + "</h2>" + ul(x[f][l], tag) + "</section>"; }
  function fact(k, v) { return "<div><dt>" + t(k) + "</dt><dd>" + v + "</dd></div>"; }
  var when = x.kind === "expected" ? fact("likelyWin", date(x.opens) + " – " + date(x.closes)) : x.opens ? fact("applyWin", date(x.opens) + " – " + date(x.closes)) : fact("lastDate", date(x.closes));
  return '<a class="back" href="#/">' + icon("back") + t("back") + '</a><div class="detail"><div><div lang="' + l + '" class="stack">' + tags(x) + '<h1 tabindex="-1">' + x.name[l] + '</h1><p class="soft">' + x.host[l] + "</p><p>" + x.summary[l] + "</p></div>" +
    '<div class="panel quick"><dl class="facts">' + when + fact("pay", x.pay[S.lang]) + '</dl><div class="btns gap">' + ext(x.link, t("official"), "btn main") + "</div></div>" +
    '<button type="button" class="btn jdlang" id="jdlang" lang="' + (l === "bn" ? "en" : "bn") + '">' + (l === "bn" ? T.inEn[S.lang === "bn" ? 1 : 0] : T.inBn[S.lang === "bn" ? 1 : 0]) + "</button>" +
    '<div lang="' + l + '">' + sec("hUnsure", "unsure", "ul", "warn") + sec("hTodo", "todo") + sec("hWho", "who") + sec("hApply", "apply", "ol") + '<section class="panel"><h2>' + T.hDocs[i] + "</h2>" + ul(x.docs.map(function (d) { return window.DOCS[d][l]; })) + '<p class="soft small gap">' + T.docsNote[i] + "</p></section></div></div>" +
    '<aside class="side"><section class="panel"><dl class="facts">' + when + fact("where", x.city[S.lang]) + fact("pay", x.pay[S.lang]) + fact("length", x.length[S.lang]) + fact("fee", x.fee[S.lang]) + '</dl><div class="btns gap">' + ext(x.link, t("official"), "btn main") + saveBtn(x) + '<button type="button" class="btn" data-cal="' + x.id + '">' + t("cal") + "</button>" + ext(gcal(x), t("gcal"), "btn") + ext(wa(x), t("share"), "btn") + "</div></section>" +
    '<section class="panel" id="judge">' + judgeBox(x) + '</section><div class="gap">' + profileForm(false) + '</div><section class="panel src small"><h2>' + t("read") + '</h2><p style="margin-bottom:10px"><b>' + t(x.verified ? "ver" : "unver") + "</b></p><ul>" + [x.link].concat(x.sources).map(function (u) { return "<li>" + ext(u, u.replace(/^https?:\/\/(www\.)?/, "").split("/")[0]) + "</li>"; }).join("") + '</ul><p class="soft gap">' + t("checked", { d: date(window.CHECKED_ON) }) + "</p></section></aside></div>";
}
function mine() {
  var ids = Object.keys(S.my), xs = ids.map(find).filter(Boolean).sort(byDate);
  var h = '<div class="intro"><h1 tabindex="-1">' + t("navMy") + "</h1><p>" + t("mySub") + "</p></div>";
  if (!xs.length) h += '<div class="panel stack"><p>' + t("myEmpty") + '</p><a class="btn main" href="#/">' + t("browse") + "</a></div>";
  else h += '<div class="btns" style="margin-bottom:16px"><button type="button" class="btn" data-act="allcal">' + t("allCal") + '</button></div><div class="mine">' + xs.map(function (x) {
    var m = S.my[x.id], s = state(x), st = { todo: "todo", applied: "applied", yes: "got", no: "notgot" };
    return '<article class="panel stack" id="m-' + x.id + '"><div class="tags"><span class="tag ' + s.c + '">' + s.txt + '</span></div><h2><a href="#/i/' + x.id + '">' + x.name[S.lang] + "</a></h2><p>" + t(x.kind === "expected" ? "likelyWin" : "lastDate") + ": <b>" + (x.kind === "expected" ? date(x.opens) + " – " : "") + date(x.closes) + "</b></p>" +
      '<div class="grid2"><div><p id="r-' + x.id + '">' + ready(x) + '</p><div class="prog"><i id="g-' + x.id + '" style="width:' + pct(x) + '%"></i></div><div class="gap">' + x.docs.map(function (d) { return '<label class="check"><input type="checkbox" data-doc="' + x.id + ":" + d + '"' + (m.docs[d] ? " checked" : "") + "><span>" + window.DOCS[d][S.lang] + "</span></label>"; }).join("") + "</div></div>" +
      '<div class="stack"><label class="field"><span>' + t("status") + '</span><select data-status="' + x.id + '">' + STATUSES.map(function (k) { return '<option value="' + k + '"' + (m.status === k ? " selected" : "") + ">" + t(st[k]) + "</option>"; }).join("") + '</select></label><label class="field"><span>' + t("notes") + '</span><textarea rows="4" data-note="' + x.id + '">' + esc(m.note) + '</textarea></label></div></div><div class="btns"><button type="button" class="btn" data-cal="' + x.id + '">' + t("cal") + '</button><button type="button" class="btn" data-save="' + x.id + '">' + t("remove") + "</button></div></article>";
  }).join("") + "</div>";
  return h + '<section class="panel" style="margin-top:24px"><h2>' + t("backup") + '</h2><div class="btns"><button type="button" class="btn" data-act="export">' + t("export_") + '</button><button type="button" class="btn" data-act="import">' + t("import_") + '</button><input type="file" id="file" accept=".json,application/json" hidden></div></section>';
}
function done(x) { return x.docs.filter(function (d) { return S.my[x.id].docs[d]; }).length; }
function ready(x) { return t("ready", { a: num(done(x)), b: num(x.docs.length) }); }
function pct(x) { return done(x) / x.docs.length * 100; }

/* ---------- email kit ---------- */
var FIELDS = {
  name: ["Your name", "তোমার নাম"], college: ["Your college", "তোমার কলেজ"], sem: ["Your semester (for example 4th)", "তোমার সেমেস্টার (যেমন 4th)"], prof: ["Professor's surname", "অধ্যাপকের পদবি"], paper: ["Their paper or topic you read", "তাঁর যে গবেষণাপত্র বা বিষয় পড়েছ"], why: ["What you found interesting in it", "তাতে কী ভালো লেগেছে"], skills: ["Lab skills or subjects you know", "যেসব ল্যাবের কাজ বা বিষয় জানো"], dates: ["Dates you are free", "কোন তারিখগুলোতে ফাঁকা আছ"], teacher: ["Teacher's surname", "শিক্ষকের পদবি"], program: ["Internship name", "ইন্টার্নশিপের নাম"], due: ["Letter needed by", "চিঠি কত তারিখের মধ্যে লাগবে"], phone: ["Your phone number", "তোমার ফোন নম্বর"], sent: ["Date of your first email", "প্রথম ইমেলের তারিখ"]
};
var MAILS = {
  prof: { t: ["Ask a professor for a summer place", "অধ্যাপকের কাছে গ্রীষ্মে কাজের সুযোগ চাওয়া"], f: ["name", "college", "sem", "prof", "paper", "why", "skills", "dates", "phone"], s: "Summer 2027 internship request: B.Tech Biotechnology student",
    b: "Dear Prof. {prof},\n\nI am {name}, a {sem}-semester B.Tech Biotechnology student at {college}. I read about your work on {paper}. I was interested in {why}.\n\nI would like to ask if I could join your lab as a summer intern in 2027. I am free during {dates}. I have some experience with {skills}, and I am ready to learn whatever the project needs.\n\nIf you can take me, I plan to apply to the Next Gen Scientists Foundation (NGSF), which pays interns a stipend. They need an acceptance letter from you.\n\nMy CV and marksheets are attached. Thank you for your time.\n\nYours sincerely,\n{name}\n{phone}" },
  follow: { t: ["Remind a professor after 7 to 10 days", "৭ থেকে ১০ দিন পরে অধ্যাপককে মনে করানো"], f: ["name", "prof", "sent", "dates"], s: "Following up: summer 2027 internship request",
    b: "Dear Prof. {prof},\n\nI wrote to you on {sent} about a summer internship in your lab. I know you are busy, so I am writing once more in case my email was missed.\n\nI am free during {dates} and would be glad to help with any project. If there is no place this summer, I would be grateful if you could suggest someone else I might write to.\n\nThank you for your time.\n\nYours sincerely,\n{name}" },
  rec: { t: ["Ask a teacher for a recommendation letter", "শিক্ষকের কাছে সুপারিশপত্র চাওয়া"], f: ["name", "sem", "teacher", "program", "due"], s: "Request for a recommendation letter",
    b: "Dear Prof. {teacher},\n\nI am {name}, from the {sem} semester of B.Tech Biotechnology. I am applying for {program}, which needs a recommendation from a teacher.\n\nWould you be willing to recommend me? It is needed by {due}. You may get an email from the institute with a link to upload the letter.\n\nI can send you my CV, my marksheets and a short note about the internship to make it easier. If you are not able to do this, I fully understand.\n\nThank you,\n{name}" },
  iicb: { t: ["Ask CSIR-IICB if B.Tech can apply", "B.Tech আবেদন করতে পারে কি না, CSIR-IICB-কে জিজ্ঞেস করা"], f: ["name", "college", "sem", "phone"], to: "hrg.iicb@csir.res.in", s: "Internship Program 2027: B.Tech eligibility and next application dates",
    b: "Dear Sir or Madam,\n\nI am {name}, a {sem}-semester B.Tech Biotechnology student at {college}. I would like to apply for the CSIR-IICB Internship Program 2027, and I have three questions:\n\n1. Can a student in the second year of a four-year B.Tech Biotechnology course apply?\n2. Will there be another application round for internships starting in May 2027 or later? If so, when will the form open?\n3. What proof do you need that the internship is a compulsory part of my course?\n\nThank you for your help.\n\nYours faithfully,\n{name}\n{phone}" },
  dept: { t: ["Ask your department for a letter", "বিভাগের কাছে চিঠি চাওয়া"], f: ["name", "sem", "due"], s: "Request for a letter about the internship requirement",
    b: "Dear Sir or Madam,\n\nI am {name}, a {sem}-semester B.Tech Biotechnology student. I am applying for summer research internships, and some institutes need to know if an internship is a compulsory part of our course.\n\nCould you please tell me if it is compulsory? If it is, may I have a signed letter that says so, along with a no-objection certificate? I need them by {due}.\n\nThank you,\n{name}" }
};
function mailText() {
  var m = MAILS[S.mail.kind] || MAILS.prof, blank = 0, seen = {};
  function fill(s) { return s.replace(/\{(\w+)\}/g, function (_, k) { var v = String(S.mail[k] || "").trim(); if (!v && !seen[k]) { seen[k] = 1; blank++; } return v || "[" + FIELDS[k][0].replace(/ \(.*/, "").toUpperCase() + "]"; }); }
  return { subject: fill(m.s), body: fill(m.b), blank: blank, to: m.to || "" };
}
function mail() {
  var k = MAILS[S.mail.kind] ? S.mail.kind : "prof", m = MAILS[k], li = S.lang === "bn" ? 1 : 0;
  return '<div class="intro"><h1 tabindex="-1">' + t("navMail") + "</h1><p>" + t("mailSub") + '</p></div><div class="mail"><div class="panel stack"><label class="field"><span>' + t("which") + '</span><select id="kind">' + Object.keys(MAILS).map(function (q) { return '<option value="' + q + '"' + (q === k ? " selected" : "") + ">" + MAILS[q].t[li] + "</option>"; }).join("") + "</select></label>" +
    m.f.map(function (f) { return '<label class="field"><span>' + FIELDS[f][li] + '</span><input data-m="' + f + '" value="' + esc(S.mail[f]) + '"' + (f === "phone" ? ' type="tel"' : ' type="text"') + "></label>"; }).join("") + '</div><div><div class="panel stack"><label class="field"><span>' + t("subject") + '</span><input id="subj" lang="en"></label><label class="field"><span>' + t("message") + '</span><textarea id="body" lang="en"></textarea></label><p id="blank" class="soft"></p><p class="soft small">' + t("edit") + '</p><div class="btns"><button type="button" class="btn main" data-act="copy">' + t("copy") + '</button><button type="button" class="btn" data-act="mailto">' + t("openMail") + '</button></div></div><section class="panel gap"><h2>' + t("tips") + "</h2>" + ul(TIPS.mail[S.lang]) + "</section></div></div>";
}
function fillMail() { var m = mailText(); $("#subj").value = m.subject; $("#body").value = m.body; $("#blank").textContent = m.blank ? t("blanks", { n: num(m.blank) }) : t("full"); }
function help() {
  return '<div class="intro"><h1 tabindex="-1">' + t("navHelp") + '</h1></div><section class="panel"><h2>' + t("plan") + "</h2>" + ul(TIPS.plan[S.lang], "ol") + '</section><section class="panel"><h2>' + t("safe") + "</h2>" + ul(TIPS.safe[S.lang]) + '</section><section class="panel"><h2>' + t("words") + '</h2><dl class="words">' + window.WORDS.map(function (w) { return "<div><dt>" + w[0][S.lang] + "</dt><dd>" + w[1][S.lang] + "</dd></div>"; }).join("") + "</dl></section>";
}

/* ---------- reminders, sharing, files ---------- */
function mark(x) { return x.kind === "expected" && x.opens > today() ? { d: x.opens, txt: "Check if applications are open: " + x.name.en } : { d: x.closes, txt: "Last date: " + x.name.en }; }
function ics(xs) {
  function e(s) { return s.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n"); }
  function fold(s) { var o = ""; while (s.length > 70) { o += s.slice(0, 70) + "\r\n "; s = s.slice(70); } return o + s; }
  var c = function (d) { return d.replace(/-/g, ""); }, stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  var a = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//biotech-internships//EN"];
  xs.forEach(function (x) {
    var m = mark(x);
    a.push("BEGIN:VEVENT", "UID:" + x.id + "-2027@biotech-internships", "DTSTAMP:" + stamp, "DTSTART;VALUE=DATE:" + c(m.d), "DTEND;VALUE=DATE:" + c(shift(m.d, 1)), "SUMMARY:" + e(m.txt), "DESCRIPTION:" + e("Official page: " + x.link), "URL:" + x.link);
    (m.d === x.opens ? ["PT9H"] : ["-P6DT15H", "-P2DT15H", "-PT15H"]).forEach(function (g) { a.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + e(m.txt), "TRIGGER:" + g, "END:VALARM"); });
    a.push("END:VEVENT");
  });
  return a.concat("END:VCALENDAR", "").map(fold).join("\r\n");
}
function download(name, type, s) { var u = URL.createObjectURL(new Blob([s], { type: type })), a = document.createElement("a"); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); }
function gcal(x) { var m = mark(x), c = function (d) { return d.replace(/-/g, ""); }; return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(m.txt) + "&dates=" + c(m.d) + "/" + c(shift(m.d, 1)) + "&details=" + encodeURIComponent("Official page: " + x.link); }
function wa(x) { return "https://wa.me/?text=" + encodeURIComponent(x.name[S.lang] + "\n" + t(x.kind === "expected" ? "likelyWin" : "lastDate") + ": " + date(x.closes) + "\n" + location.href.split("#")[0] + "#/i/" + x.id); }

/* ---------- routing and drawing ---------- */
var last = null;
function route() { return location.hash.replace(/^#\/?/, "").split("/"); }
function draw(keep) {
  var r = route(), p = r[0] || "";
  if (p === "main") return;
  document.documentElement.lang = S.lang;
  $("#skip").textContent = t("skip");
  $("#brand").innerHTML = '<img src="icon.svg" alt=""><span>' + t("brand") + "</span>";
  $("#nav").innerHTML = [["", "navHome", "home"], ["my", "navMy", "my"], ["email", "navMail", "mail"], ["guide", "navHelp", "help"]].map(function (n) { return '<a href="#/' + n[0] + '"' + (p === n[0] || (p === "i" && !n[0]) ? ' aria-current="page"' : "") + ">" + icon(n[2]) + "<span>" + t(n[1]) + "</span></a>"; }).join("");
  var lb = $("#lang"); lb.textContent = t("otherLang"); lb.lang = S.lang === "bn" ? "en" : "bn"; lb.title = t("otherLangFull");
  $("#theme").innerHTML = icon("sun"); $("#theme").setAttribute("aria-label", t("theme"));
  $("#foot").innerHTML = "<p>" + t("foot") + "</p><p>" + t("checked", { d: date(window.CHECKED_ON) }) + "</p>";
  var M = $("#main"), sy = scrollY;
  if (p !== "i") jdFor = null;
  M.innerHTML = p === "i" ? detail(r[1]) : p === "my" ? mine() : p === "email" ? mail() : p === "guide" ? help() : home();
  if (p === "email") fillMail();
  if ($("#results")) results();
  var h = $("h1", M);
  document.title = p ? h.textContent + " | " + t("brand") : t("brand");
  if (keep) scrollTo(0, sy);
  else { if (!p && last && last.y != null && last.from === "i") scrollTo(0, last.y); else scrollTo(0, 0); if (last) h.focus({ preventScroll: true }); }
}
var homeY = 0, cur = null;
addEventListener("scroll", function () { if (cur === "" ) homeY = scrollY; }, { passive: true });
function go() { var p = route()[0] || ""; if (p === "main") return; last = cur == null ? null : { from: cur, y: homeY }; var y = homeY; cur = "~"; draw(); cur = p; if (!p) homeY = scrollY; else homeY = y; }
addEventListener("hashchange", go);

function refocus(sel) { var e = $(sel); if (e) e.focus({ preventScroll: true }); }
document.addEventListener("click", function (ev) {
  var b = ev.target.closest("button,a"); if (!b) return; var d = b.dataset;
  if (b.id === "skip") { ev.preventDefault(); $("#main").focus(); return; }
  if (b.id === "lang") { S.lang = S.lang === "bn" ? "en" : "bn"; cardLang = {}; jdLang = S.lang; save(); draw(true); return; }
  if (b.id === "theme") { var dark = S.theme ? S.theme === "dark" : matchMedia("(prefers-color-scheme:dark)").matches; S.theme = dark ? "light" : "dark"; document.documentElement.dataset.theme = S.theme; save(); return; }
  if (b.id === "jdlang") { jdLang = jdLang === "bn" ? "en" : "bn"; draw(true); refocus("#jdlang"); return; }
  if (d.cardlang) { var x0 = find(d.cardlang); cardLang[x0.id] = (cardLang[x0.id] || S.lang) === "bn" ? "en" : "bn"; $("#c-" + x0.id).outerHTML = card(x0); refocus("[data-cardlang=" + x0.id + "]"); return; }
  if (d.save) {
    var on = !S.my[d.save]; if (on) S.my[d.save] = { status: "todo", docs: {}, note: "" }; else { if (route()[0] === "my" && (S.my[d.save].note || done(find(d.save))) && !confirm(t("remove") + ": " + find(d.save).name[S.lang] + "?")) return; delete S.my[d.save]; }
    save(); toast(t(on ? "tSaved" : "tGone"));
    if (route()[0] === "my") { draw(true); $("h1").focus({ preventScroll: true }); } else { b.outerHTML = saveBtn(find(d.save)); refocus("[data-save=" + d.save + "]"); } return;
  }
  if (d.f) { F.on[d.f] = !F.on[d.f]; b.setAttribute("aria-pressed", F.on[d.f]); results(); return; }
  if (d.view) { F.view = d.view; document.querySelectorAll("[data-view]").forEach(function (e) { e.setAttribute("aria-pressed", e.dataset.view === F.view); }); results(); return; }
  if (d.cal) { download(d.cal + "-reminder.ics", "text/calendar", ics([find(d.cal)])); toast(t("tCal")); return; }
  if (d.act === "clear") { F.q = ""; F.where = ""; F.on = {}; draw(true); refocus("#q"); }
  if (d.act === "allcal") { download("internship-reminders.ics", "text/calendar", ics(Object.keys(S.my).map(find))); toast(t("tCal")); }
  if (d.act === "export") download("internship-list-backup.json", "application/json", JSON.stringify({ app: "biotech-internships", my: S.my, profile: S.profile, mail: S.mail }, null, 2));
  if (d.act === "import") $("#file").click();
  if (d.act === "copy") { var s = "Subject: " + $("#subj").value + "\n\n" + $("#body").value; (navigator.clipboard ? navigator.clipboard.writeText(s) : Promise.reject()).then(function () { toast(t("tCopy")); }, function () { toast(t("tNoCopy")); }); }
  if (d.act === "mailto") location.href = "mailto:" + mailText().to + "?subject=" + encodeURIComponent($("#subj").value) + "&body=" + encodeURIComponent($("#body").value.replace(/\n/g, "\r\n"));
});
document.addEventListener("input", function (ev) {
  var e = ev.target, d = e.dataset;
  if (e.id === "q") { F.q = e.value; results(); }
  else if (e.id === "where") { F.where = e.value; results(); }
  else if (e.id === "sort") { F.sort = e.value; results(); }
  else if (d.p) { S.profile[d.p] = e.value; save(); if ($("#results")) results(); if ($("#judge")) $("#judge").innerHTML = judgeBox(find(route()[1])); }
  else if (d.m) { S.mail[d.m] = e.value; save(); fillMail(); }
  else if (e.id === "kind") { S.mail.kind = e.value; save(); draw(true); refocus("#kind"); }
  else if (d.note) { S.my[d.note].note = e.value; save(); }
  else if (d.status) { S.my[d.status].status = e.value; save(); }
  else if (d.doc) { var k = d.doc.split(":"), x = find(k[0]); S.my[k[0]].docs[k[1]] = e.checked; save(); $("#r-" + x.id).textContent = ready(x); $("#g-" + x.id).style.width = pct(x) + "%"; }
});
document.addEventListener("change", function (ev) {
  if (ev.target.id !== "file" || !ev.target.files[0]) return;
  ev.target.files[0].text().then(function (s) { var o = JSON.parse(s); if (!o || o.app !== "biotech-internships") throw 0; load(o); save(); draw(true); toast(t("tImp")); }).catch(function () { toast(t("tBad")); });
});

try { load(JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* start fresh */ }
go();
})();
