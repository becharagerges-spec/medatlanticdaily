/* MedAtlantic Daily — side menu (v1.2, 6 Dec 2026, Bechara's order: on the edition page the side tab stays and only the main
   headline moves out from under it (RAIL below); on every other page the side tab is gone and a "Menu" button in the bottom bar
   opens the same drawer, and the bottom bar of every other page holds the same buttons in the same places: Main page, Menu,
   On Air, Documentaries, Breaking (the page you are on is ringed). v1.1, 6 Dec 2026 (a gutter on every column) was withdrawn.
   v1.0, 5 Dec 2026, Bechara's order: a side tab on every page that opens from the left in
   English and from the right in Arabic, holding every page of the site: the edition, its sections, Breaking, On Air,
   Documentaries, Opinions, Writers, past editions and the language switch). One file, loaded by every page with
   <script src="/assets/menu.js" defer></script>. It follows the page's own language (html lang="ar" on the main page,
   body class "ar" on the other pages) and never changes anything else on the page. */
(function () {
  "use strict";
  if (window.__maMenu) return; window.__maMenu = 1;
  var d = document, H = d.documentElement;
  /* v1.2: the main headline of the edition page (with its small label above and its line below) starts beside the side tab:
     --ma-rail = the closed tab's full width (32px on phones up to 420px wide, 40px above, border included) + its 16px shadow +
     12px, measured from the screen edge; nothing else on the page moves. The site tool (sitebutton.py v2.7) writes the same
     block into the homepage <head> so it is there from the first paint; this script always puts its own copy in that block. */
  var RAIL = [
    "/* ma-rail v2 (6 Dec 2026, Bechara's order: only the main headline moves, nothing else on the page). On the edition page the main headline, with its small label above and its line below, starts beside the side MENU tab instead of under it: the closed tab's full width (border and shadow) plus 12px from the screen edge. Every other part of the page keeps its own margins. */",
    ":root{--ma-rail:calc(40px + 16px + 12px)}",
    "@media (max-width:420px){:root{--ma-rail:calc(32px + 16px + 12px)}}",
    "@media screen and (max-width:719px){html .page #brief>.eyebrow,html .page #brief>h1,html .page #brief>.deck{margin-inline-start:calc(var(--ma-rail) - 16px)!important}}",
    "@media screen and (min-width:720px) and (max-width:1099px){html .page #brief>.eyebrow,html .page #brief>h1,html .page #brief>.deck{margin-inline-start:max(0px,var(--ma-rail) - 24px - max(0px,(100vw - 760px) / 2))!important}}",
    "@media screen and (min-width:1100px) and (max-width:1359px){html .page #brief>.eyebrow,html .page #brief>h1,html .page #brief>.deck{margin-inline-start:max(0px,var(--ma-rail) - 24px - max(0px,(100vw - 1240px) / 2))!important}}"
  ].join("\n");
  (function () {
    var s = d.getElementById("ma-rail");
    if (!s) { s = d.createElement("style"); s.id = "ma-rail"; (d.head || H).appendChild(s); }
    if (s.textContent !== RAIL) s.textContent = RAIL;
  })();
  var REPO = "https://api.github.com/repos/becharagerges-spec/medatlanticdaily/contents/archive";
  var T = {
    menu: ["Menu", "القائمة"], close: ["Close menu", "إغلاق القائمة"],
    today: ["Today", "اليوم"], main: ["Today's edition", "عدد اليوم"], mainS: ["The full daily report", "التقرير اليومي الكامل"],
    inEd: ["In this edition", "في هذا العدد"],
    pages: ["Pages", "الصفحات"],
    brk: ["Breaking", "عاجل"], brkS: ["Live news, newest first", "الأخبار العاجلة، الأحدث أولاً"],
    air: ["On Air", "على الهواء"], airS: ["What leaders and experts said on camera", "ما قاله القادة والخبراء أمام الكاميرا"],
    doc: ["Documentaries", "وثائقيات"], docS: ["The week's essential films", "أهم أفلام الأسبوع"],
    op: ["Opinions", "آراء"], opS: ["The library of opinion pieces, by date", "مكتبة مقالات الرأي حسب التاريخ"],
    wr: ["Writers", "الكتّاب"], wrS: ["Every writer's portfolio", "ملف كل كاتب"],
    past: ["Past editions", "الأعداد السابقة"], arch: ["Archive", "الأرشيف"], pastLoad: ["Loading…", "جارٍ التحميل…"],
    pastErr: ["Past editions could not be listed right now.", "تعذّر عرض الأعداد السابقة الآن."],
    more: ["Show all", "عرض الكل"],
    lang: ["Language", "اللغة"],
    opH: ["Opinions & Analysis", "آراء وتحليلات"], opTag: ["The day's significant pieces and their writers", "أبرز مقالات اليوم وكتّابها"], latest: ["Latest piece", "أحدث مقال"],
    readL: ["Read the article", "اقرأ المقال"], allOp: ["All pieces", "كل المقالات"], allWr: ["Writers", "الكتّاب"], opEmpty: ["New pieces are on their way.", "مقالات جديدة قيد النشر."], top: ["Back to top", "العودة إلى الأعلى"]
  };
  var MON = [["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
             ["كانون الثاني","شباط","آذار","نيسان","أيار","حزيران","تموز","آب","أيلول","تشرين الأول","تشرين الثاني","كانون الأول"]];
  var DAYS = [["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],["الأحد","الإثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]];
  function lang() {
    var b = d.body;
    if (b && /(^|\s)ar(\s|$)/.test(b.className)) return "ar";
    return (H.lang || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  }
  function t(k) { return T[k][lang() === "ar" ? 1 : 0]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  var path = location.pathname.replace(/index\.html$/, "");
  function here(p) { return p === "/" ? (path === "/" || path === "") : path.indexOf(p) === 0; }
  var isHome = !!d.getElementById("l-ar");

  var ICON = {
    menu: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    x: '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
    home: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M3.5 11 12 4l8.5 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>',
    brk: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="3.6" fill="currentColor"/><path d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    air: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.3l5 2.7-5 2.7z" fill="currentColor"/><path d="M8.5 20.5h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    doc: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 9h18M7 5v4M12 5v4M17 5v4" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>',
    op: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 4.5h10l4 4V19.5H5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.5 11h7M8.5 14.5h7M8.5 7.5h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    wr: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="8.5" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4.8 19.5c1.2-3.6 4-5.3 7.2-5.3s6 1.7 7.2 5.3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3.5 10h17M8 3v4M16 3v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" class="mam-chev"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    up: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 19V6M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  /* v1.2: the bottom bar of every page other than the edition page: Main page, Menu, On Air, Documentaries, Breaking, always
     in this order and all present (the page you are on is ringed), sized so the five fit on every phone */
  var STDCSS = [
    ".mdock.mam-std .mb-main{width:auto;min-width:72px;padding-inline:5px}",
    "@media (max-width:520px){.mdock.mam-std{gap:3px;padding:5px}.mdock.mam-std .mb-main{min-width:60px}.mdock.mam-std .mb-air{width:46px;height:46px;margin:0 1px}.mdock.mam-std .mb-brk{min-width:112px;margin:-2px 3px;padding-inline:12px 6px;gap:6px}.mdock.mam-std .mbk-l{font-size:15px}.mdock.mam-std .mbk-go{width:20px;height:20px;padding:4px}}",
    "@media (max-width:400px){.mdock.mam-std .mb-main{min-width:56px}.mdock.mam-std .mb-air{width:44px;height:44px}.mdock.mam-std .mb-brk{min-width:100px;padding-inline:11px}.mdock.mam-std .mbk-go{display:none}body.ar .mdock.mam-std .mb-brk{min-width:88px}}",
    "@media (max-width:360px){.mdock.mam-std .mb-main{min-width:50px}.mdock.mam-std .mb-air{width:40px;height:40px}.mdock.mam-std .mb-brk{min-width:88px;padding-inline:9px;gap:5px}.mdock.mam-std .mbk-l{font-size:14px}}",
    "@media (max-width:330px){.mdock.mam-std .mbl{display:none}.mdock.mam-std .mb-main{min-width:44px;padding-inline:0}}",
    ".mdockwrap.mini .mdock.mam-std .mb-main{width:48px;min-width:0;padding-inline:0}",
    "@media (max-width:360px){.mdockwrap.mini .mdock.mam-std .mb-main{width:44px}}"
  ].join("\n");
  var BAR = {
    main: '<a class="mb mb-main" href="/" aria-label="Main page"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11 12 4l8.5 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 9.5V20h4.5v-5.5h3V20H18V9.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg><span class="mbl" data-en="Main page" data-ar="الصفحة الرئيسية">Main page</span></a>',
    menu: '<button type="button" class="mb mb-main mb-menu" aria-controls="mam-panel" aria-expanded="false" aria-label="Menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span class="mbl" data-en="Menu" data-ar="القائمة">Menu</span></button>',
    air: '<a class="mb mb-air" href="/judgments/" title="On Air" aria-label="On Air: what leaders and experts said on camera, and what it means"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="13" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 8.3l5 2.7-5 2.7z" fill="currentColor"/><path d="M8.5 20.5h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></a>',
    doc: '<a class="mb mb-air mb-doc" href="/documentaries/" title="Documentaries" aria-label="Documentaries: the week\'s best films"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10.5 9.5l4 2.5-4 2.5z" fill="currentColor"/></svg></a>',
    brk: '<a class="mb mb-brk" href="/breaking/" aria-label="Breaking news"><span class="mbk-dot" aria-hidden="true"></span><span class="mbk-l" data-en="Breaking" data-ar="عاجل">Breaking</span><svg class="mbk-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></a>'
  };

  var CSS = [
    "#ma-menu,#ma-menu *{box-sizing:border-box}",
    "#ma-menu{--mm-bg:var(--card,#fff);--mm-ink:var(--ink,#171614);--mm-ink2:var(--ink-2,#48463F);--mm-ink3:var(--ink-3,#6B6962);--mm-hair:var(--hair,#D8D4CB);--mm-soft:var(--card-2,#EFECE5);--mm-ground:var(--ground,#F6F4EF);font:16px/1.45 var(--f-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif)}",
    "@media (prefers-color-scheme:dark){#ma-menu{--mm-bg:var(--card,#2A2A2D);--mm-ink:var(--ink,#F3F1EC);--mm-ink2:var(--ink-2,#C9C6BF);--mm-ink3:var(--ink-3,#96938C);--mm-hair:var(--hair,#3A3A3E);--mm-soft:var(--card-2,#262628);--mm-ground:var(--ground,#1F1F21)}}",
    "#ma-menu.mam-ar{font-family:var(--f-ar,-apple-system,'SF Arabic','Noto Sans Arabic','Segoe UI',Tahoma,sans-serif);direction:rtl}",
    /* the side tab: a pull tab on the screen edge, left in English, right in Arabic */
    ".mam-tab{position:fixed;top:50%;left:0;transform:translateY(-50%);z-index:60;display:flex;flex-direction:column;align-items:center;gap:6px;width:40px;padding:12px 0 14px;border:1px solid var(--mm-hair);border-left:0;border-radius:0 16px 16px 0;background:var(--mm-bg);color:var(--mm-ink);box-shadow:0 10px 26px -12px rgba(0,0,0,.45);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:width .18s ease,background .18s ease}",
    ".mam-tab:hover{width:44px}.mam-tab:active{background:var(--mm-soft)}",
    ".mam-tab:focus-visible{outline:2px solid var(--link,#1A5DAB);outline-offset:2px}",
    ".mam-tab .mam-tl{writing-mode:vertical-rl;transform:rotate(180deg);font:700 12.5px/1 var(--f-ui,sans-serif);letter-spacing:.12em;text-transform:uppercase;color:var(--mm-ink2)}",
    "#ma-menu.mam-ar .mam-tab{left:auto;right:0;border-left:1px solid var(--mm-hair);border-right:0;border-radius:16px 0 0 16px}",
    "#ma-menu.mam-ar .mam-tab .mam-tl{transform:none;letter-spacing:0;font-family:var(--f-ar,sans-serif);font-size:14px}",
    ".mam-open .mam-tab{opacity:0;pointer-events:none}",
    /* while the reader scrolls down the tab tucks to a thin edge so it never covers the text; it comes back on scroll up */
    ".mam-tab{transition:width .18s ease,background .18s ease,transform .28s cubic-bezier(.2,.7,.2,1),opacity .2s ease}",
    ".mam-tuck .mam-tab{transform:translate(-62%,-50%)}",
    "#ma-menu.mam-ar.mam-tuck .mam-tab{transform:translate(62%,-50%)}",
    /* the drawer and its shade */
    ".mam-shade{position:fixed;inset:0;z-index:61;background:rgba(10,10,12,.42);opacity:0;pointer-events:none;transition:opacity .25s ease}",
    ".mam-open .mam-shade{opacity:1;pointer-events:auto}",
    ".mam-panel{position:fixed;top:0;bottom:0;left:0;z-index:62;width:min(88vw,360px);display:flex;flex-direction:column;background:var(--mm-ground);color:var(--mm-ink);box-shadow:0 0 40px -10px rgba(0,0,0,.5);transform:translateX(-104%);transition:transform .3s cubic-bezier(.2,.7,.2,1);visibility:hidden;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}",
    "#ma-menu.mam-ar .mam-panel{left:auto;right:0;transform:translateX(104%)}",
    ".mam-open .mam-panel,#ma-menu.mam-ar.mam-open .mam-panel{transform:translateX(0);visibility:visible}",
    ".mam-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 16px 12px;border-bottom:2px solid var(--mm-ink)}",
    ".mam-brand{display:flex;flex-direction:column;min-width:0;color:var(--mm-ink);text-decoration:none}",
    ".mam-brand b{font:800 21px/1.1 var(--f-ui,sans-serif);letter-spacing:-.02em;white-space:nowrap}",
    ".mam-brand span{font:600 12px/1.3 var(--f-ui,sans-serif);color:var(--mm-ink3);letter-spacing:.1em;text-transform:uppercase;margin-top:3px}",
    "#ma-menu.mam-ar .mam-brand span{font-family:var(--f-ar,sans-serif);letter-spacing:0;font-size:13px}",
    ".mam-x{flex:none;width:42px;height:42px;border-radius:50%;border:1px solid var(--mm-hair);background:var(--mm-bg);color:var(--mm-ink);display:grid;place-items:center;cursor:pointer}",
    ".mam-x:focus-visible{outline:2px solid var(--link,#1A5DAB);outline-offset:2px}",
    ".mam-body{flex:1;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:6px 10px 18px}",
    ".mam-h{font:700 11.5px/1.2 var(--f-ui,sans-serif);letter-spacing:.13em;text-transform:uppercase;color:var(--mm-ink3);padding:16px 8px 6px}",
    "#ma-menu.mam-ar .mam-h{font-family:var(--f-ar,sans-serif);letter-spacing:0;font-size:13px}",
    ".mam-a{display:flex;align-items:center;gap:12px;width:100%;padding:11px 10px;border-radius:12px;color:var(--mm-ink)!important;text-decoration:none!important;background:transparent;border:0;font:inherit;text-align:start;cursor:pointer;-webkit-tap-highlight-color:transparent}",
    ".mam-a:hover{background:var(--mm-soft)}.mam-a:active{background:var(--mm-hair)}",
    ".mam-a:focus-visible{outline:2px solid var(--link,#1A5DAB);outline-offset:-2px}",
    ".mam-a .mam-i{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:var(--mm-soft);color:var(--mm-ink)}",
    ".mam-a .mam-t{display:flex;flex-direction:column;min-width:0;flex:1}",
    ".mam-a .mam-t b{font-weight:650;font-size:15.5px;line-height:1.3}",
    ".mam-a .mam-t small{font-size:12.5px;color:var(--mm-ink3);line-height:1.35;margin-top:1px}",
    ".mam-a.on{background:var(--mm-ink);color:var(--mm-ground)!important}.mam-a.on .mam-t small{color:inherit;opacity:.75}.mam-a.on .mam-i{background:rgba(255,255,255,.16);color:inherit}",
    ".mam-i.brk{background:#C2413A;color:#fff}.mam-i.air{background:#1A5DAB;color:#fff}.mam-i.doc{background:#1F7A45;color:#fff}.mam-i.op{background:#6B4E16;color:#fff}.mam-i.wr{background:#4B3F8F;color:#fff}",
    ".mam-sec{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:2px 6px}",
    ".mam-sec button{display:flex;align-items:center;gap:7px;min-height:38px;padding:6px 10px;border-radius:10px;border:1px solid var(--mm-hair);background:var(--mm-bg);color:var(--mm-ink);font:600 13.5px/1.25 inherit;text-align:start;cursor:pointer}",
    ".mam-sec button i{width:8px;height:8px;border-radius:50%;flex:none;background:hsl(var(--h,215) 70% 52%)}",
    ".mam-sec button:active{background:var(--mm-soft)}",
    ".mam-acc{width:100%}.mam-acc .mam-chev{margin-inline-start:auto;color:var(--mm-ink3);transition:transform .2s ease}",
    "#ma-menu.mam-ar .mam-acc .mam-chev{transform:scaleX(-1)}",
    ".mam-acc[aria-expanded=true] .mam-chev,#ma-menu.mam-ar .mam-acc[aria-expanded=true] .mam-chev{transform:rotate(90deg)}",
    ".mam-past{display:none;padding:2px 6px 4px}.mam-past.open{display:block}",
    ".mam-past a{display:flex;justify-content:space-between;gap:10px;padding:9px 10px;border-radius:10px;color:var(--mm-ink)!important;text-decoration:none!important;font-size:14.5px}",
    ".mam-past a:hover{background:var(--mm-soft)}.mam-past a span{color:var(--mm-ink3);font-variant-numeric:tabular-nums;font-size:13px}",
    ".mam-past .mam-note{padding:8px 10px;color:var(--mm-ink3);font-size:13.5px}",
    ".mam-past .mam-more{margin:4px 10px;padding:8px 14px;border-radius:999px;border:1px solid var(--mm-hair);background:var(--mm-bg);color:var(--mm-ink);font:600 13px/1 inherit;cursor:pointer}",
    ".mam-lang{display:flex;gap:6px;padding:4px 8px}",
    ".mam-lang button{flex:1;height:42px;border-radius:999px;border:1px solid var(--mm-hair);background:var(--mm-bg);color:var(--mm-ink);font:650 15px/1 var(--f-ui,sans-serif);cursor:pointer}",
    ".mam-lang button.mam-arb{font-family:var(--f-ar,sans-serif);font-size:16px}",
    ".mam-lang button[aria-pressed=true]{background:var(--mm-ink);color:var(--mm-ground);border-color:var(--mm-ink)}",
    ".mam-opx{margin:12px 6px 4px;border-radius:18px;overflow:hidden;background:linear-gradient(160deg,#3A2A0E 0%,#6B4E16 55%,#8A6420 100%);color:#FBF6EC;box-shadow:0 14px 28px -16px rgba(60,40,10,.75)}",
    ".mam-opx a{color:inherit!important;text-decoration:none!important}",
    ".mam-opx .ox-h{display:flex;align-items:center;gap:10px;padding:14px 16px 4px}",
    ".mam-opx .ox-ic{flex:none;width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:rgba(255,255,255,.16)}",
    ".mam-opx .ox-h b{display:block;font:800 19px/1.15 var(--f-ui,sans-serif);letter-spacing:-.01em}",
    "#ma-menu.mam-ar .mam-opx .ox-h b{font-family:var(--f-ar,sans-serif);font-size:20px}",
    ".mam-opx .ox-h small{display:block;font-size:12.5px;opacity:.8;margin-top:2px}",
    ".mam-opx .ox-l{display:block;margin:10px 12px 0;padding:12px 13px;border-radius:13px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.14)}",
    ".mam-opx .ox-l:hover{background:rgba(255,255,255,.16)}",
    ".mam-opx .ox-k{font:700 10.5px/1 var(--f-ui,sans-serif);letter-spacing:.14em;text-transform:uppercase;opacity:.75}",
    "#ma-menu.mam-ar .mam-opx .ox-k{font-family:var(--f-ar,sans-serif);letter-spacing:0;font-size:12px}",
    ".mam-opx .ox-t{display:block;margin-top:6px;font:700 16.5px/1.35 Georgia,'Times New Roman',serif}",
    ".mam-opx .ox-t[dir=rtl]{font:700 17px/1.6 var(--f-ar,sans-serif)}",
    ".mam-opx .ox-w{display:flex;align-items:center;gap:8px;margin-top:9px;font-size:13px;opacity:.9}",
    ".mam-opx .ox-av{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#FBF6EC;color:#4A3610;font:800 10.5px/1 var(--f-ui,sans-serif)}",
    ".mam-opx .ox-e{padding:10px 13px;margin:10px 12px 0;font-size:13.5px;opacity:.85}",
    ".mam-opx .ox-b{display:flex;gap:8px;padding:12px}",
    ".mam-opx .ox-b a{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:40px;padding:0 10px;border-radius:999px;font:700 13.5px/1 var(--f-ui,sans-serif);white-space:nowrap}",
    "#ma-menu.mam-ar .mam-opx .ox-b a{font-family:var(--f-ar,sans-serif);font-size:14.5px}",
    ".mam-opx .ox-b .p{background:#FBF6EC;color:#3A2A0E!important}",
    ".mam-opx .ox-b .s{background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.22)}",
    ".mam-opx .ox-b a:hover{filter:brightness(1.06)}",
    ".mam-opx.on{outline:3px solid var(--mm-ink);outline-offset:2px}",
    ".mam-opx a:focus-visible{outline:2px solid #FBF6EC;outline-offset:2px}",
    ".mam-foot{padding:14px 18px 18px;border-top:1px solid var(--mm-hair);color:var(--mm-ink3);font-size:12.5px}",
    "html.mam-lock,html.mam-lock body{overflow:hidden!important}",
    "@media print{#ma-menu{display:none!important}}",
    "@media (prefers-reduced-motion:reduce){.mam-panel,.mam-shade,.mam-tab,.mam-acc .mam-chev{transition:none}}",
    "@media (max-width:420px){.mam-tab{width:32px;padding:10px 0 12px}.mam-tab:hover{width:34px}.mam-tab .mam-tl{font-size:11px}}",
    /* v1.2: pages other than the edition page: no side tab; the Menu button sits in the bottom bar, which holds the same five buttons on every such page */
    "#ma-menu.mam-nb .mam-tab{display:none!important}",
    ".mdock.mam-std .mb-menu{border:0;margin:0;padding:0;background:transparent;font:inherit;cursor:pointer;-webkit-appearance:none;appearance:none}",
    ".mdock.mam-std .mb-menu:active{background:var(--hair)}",
    ".mdock.mam-std .mb[aria-current=page]{outline:2px solid var(--ink,#171614);outline-offset:2px}",
    STDCSS
  ].join("\n");

  var root, panel, tab, shade, menuBtn = null, lastFocus = null, pastOpen = false, pastAll = false, pastList = null, pastErr = false, opFeed = null, opTried = false;
  function loadOp() {
    if (opTried) return; opTried = true;
    var x = new XMLHttpRequest(); x.open("GET", "/opinions/feed.json?v=" + Math.floor(Date.now() / 600000), true);
    x.onload = function () { try { if (x.status === 200) { opFeed = JSON.parse(x.responseText); render(); } } catch (e) {} };
    x.send();
  }
  function pk(o, L) { if (!o) return ["", ""]; if (o[L]) return [o[L], L]; for (var k in o) if (o[k]) return [o[k], k]; return ["", ""]; }
  function opHtml() {
    var L = lang(), it = (opFeed && opFeed.items) || [], x = null, i;
    for (i = 0; i < it.length; i++) if (!x || it[i].date > x.date || (it[i].date === x.date && it[i].id > x.id)) x = it[i];
    var inner = "";
    if (x) {
      var w = null, ws = opFeed.writers || [];
      for (i = 0; i < ws.length; i++) if (ws[i].slug === x.writer) w = ws[i];
      var tt = pk(x.title, L), wn = w ? pk(w.name, L)[0] : "", en = (w && w.name && w.name.en) || wn, ini = en.split(/\s+/).filter(Boolean);
      ini = ((ini[0] || "?")[0] + (ini.length > 1 ? ini[ini.length - 1][0] : "")).toUpperCase();
      inner = '<a class="ox-l" href="/opinions/?a=' + encodeURIComponent(x.slug) + '"><span class="ox-k">' + t("latest") + " · " + esc(fmtDate(x.date)) + '</span><span class="ox-t" dir="' + (tt[1] === "ar" ? "rtl" : "ltr") + '">' + esc(tt[0]) + "</span>" +
        (wn ? '<span class="ox-w"><span class="ox-av" aria-hidden="true">' + esc(ini) + "</span>" + esc(wn) + "</span>" : "") + "</a>";
    } else if (opFeed) inner = '<div class="ox-e">' + t("opEmpty") + "</div>";
    return '<section class="mam-opx' + (here("/opinions/") || here("/writers/") ? " on" : "") + '" aria-label="' + t("opH") + '"><a class="ox-h" href="/opinions/"><span class="ox-ic">' + ICON.op + '</span><span><b>' + t("opH") + "</b><small>" + t("opTag") + "</small></span></a>" + inner +
      '<div class="ox-b"><a class="p" href="/opinions/">' + t("allOp") + '</a><a class="s" href="/writers/">' + ICON.wr + t("allWr") + "</a></div></section>";
  }

  function sectionsHtml() {
    if (!isHome) return "";
    var chips = d.querySelectorAll("label.chip.th.l1[data-go]"), h = "", seen = {};
    for (var i = 0; i < chips.length; i++) {
      var c = chips[i], go = c.getAttribute("data-go"); if (seen[go]) continue; seen[go] = 1;
      var span = c.querySelector(lang() === "ar" ? "span.ar" : "span.en"), name = (span ? span.textContent : c.textContent).trim();
      var dot = c.querySelector(".dot"), hue = dot ? (dot.style.getPropertyValue("--h") || "215") : "215";
      h += '<button type="button" data-mam-go="' + esc(go) + '" style="--h:' + esc(hue) + '"><i aria-hidden="true"></i>' + esc(name) + "</button>";
    }
    if (!h) return "";
    return '<div class="mam-h">' + t("inEd") + '</div><div class="mam-sec">' + h + "</div>";
  }
  function link(href, ic, cls, title, sub, onKey) {
    return '<a class="mam-a' + (here(onKey || href) ? " on" : "") + '" href="' + href + '"' + (here(onKey || href) ? ' aria-current="page"' : "") + '><span class="mam-i ' + cls + '">' + ICON[ic] + '</span><span class="mam-t"><b>' + t(title) + "</b><small>" + t(sub) + "</small></span></a>";
  }
  function fmtDate(iso) {
    var p = iso.split("-"), y = +p[0], m = +p[1], dd = +p[2], k = lang() === "ar" ? 1 : 0;
    var wd = new Date(Date.UTC(y, m - 1, dd)).getUTCDay();
    return k ? DAYS[1][wd] + " " + dd + " " + MON[1][m - 1] + " " + y : DAYS[0][wd] + ", " + dd + " " + MON[0][m - 1] + " " + y;
  }
  function pastHtml() {
    if (pastErr) return '<div class="mam-note">' + t("pastErr") + "</div>";
    if (!pastList) return '<div class="mam-note">' + t("pastLoad") + "</div>";
    var n = pastAll ? pastList.length : Math.min(30, pastList.length), h = "";
    for (var i = 0; i < n; i++) h += '<a href="/archive/' + pastList[i] + '.html"><b>' + esc(fmtDate(pastList[i])) + "</b><span>" + pastList[i] + "</span></a>";
    if (!pastAll && pastList.length > n) h += '<button type="button" class="mam-more" data-mam-more="1">' + t("more") + " (" + pastList.length + ")</button>";
    return h;
  }
  function loadPast() {
    if (pastList || pastErr) return;
    try { var c = sessionStorage.getItem("ma_menu_past"); if (c) { pastList = JSON.parse(c); return; } } catch (e) {}
    var x = new XMLHttpRequest(); x.open("GET", REPO, true);
    x.onload = function () {
      try {
        if (x.status !== 200) throw 0;
        var a = JSON.parse(x.responseText), l = [];
        for (var i = 0; i < a.length; i++) { var m = /^(\d{4}-\d{2}-\d{2})\.html$/.exec(a[i].name || ""); if (m) l.push(m[1]); }
        l.sort().reverse(); pastList = l;
        try { sessionStorage.setItem("ma_menu_past", JSON.stringify(l)); } catch (e) {}
      } catch (e) { pastErr = true; }
      var box = d.getElementById("mam-past"); if (box) box.innerHTML = pastHtml();
    };
    x.onerror = function () { pastErr = true; var box = d.getElementById("mam-past"); if (box) box.innerHTML = pastHtml(); };
    x.send();
  }
  function render() {
    var L = lang();
    root.className = (L === "ar" ? "mam-ar" : "") + (isHome ? "" : " mam-nb") + (root.classList.contains("mam-open") ? " mam-open" : "");
    barLabels();
    tab.setAttribute("aria-label", t("menu")); tab.querySelector(".mam-tl").textContent = t("menu");
    panel.setAttribute("aria-label", t("menu"));
    panel.innerHTML =
      '<div class="mam-head"><a class="mam-brand" href="/"><b>MedAtlantic Daily</b><span>' + t("menu") + '</span></a><button type="button" class="mam-x" data-mam-close="1" aria-label="' + t("close") + '">' + ICON.x + "</button></div>" +
      '<nav class="mam-body" aria-label="' + t("menu") + '">' +
      opHtml() +
      '<div class="mam-h">' + t("today") + "</div>" + link("/", "home", "", "main", "mainS") + sectionsHtml() +
      '<div class="mam-h">' + t("pages") + "</div>" +
      link("/breaking/", "brk", "brk", "brk", "brkS") + link("/judgments/", "air", "air", "air", "airS") + link("/documentaries/", "doc", "doc", "doc", "docS") +

      '<div class="mam-h">' + t("arch") + '</div><button type="button" class="mam-a mam-acc" data-mam-past="1" aria-expanded="' + (pastOpen ? "true" : "false") + '" aria-controls="mam-past"><span class="mam-i">' + ICON.cal + '</span><span class="mam-t"><b>' + t("past") + "</b></span>" + ICON.chev + "</button>" +
      '<div class="mam-past' + (pastOpen ? " open" : "") + '" id="mam-past">' + (pastOpen ? pastHtml() : "") + "</div>" +
      '<div class="mam-h">' + t("lang") + '</div><div class="mam-lang" role="group" aria-label="' + t("lang") + '"><button type="button" data-mam-lang="en" aria-pressed="' + (L === "en") + '">English</button><button type="button" class="mam-arb" lang="ar" data-mam-lang="ar" aria-pressed="' + (L === "ar") + '">العربية</button></div>' +
      '<div class="mam-h"></div><button type="button" class="mam-a" data-mam-top="1"><span class="mam-i">' + ICON.up + '</span><span class="mam-t"><b>' + t("top") + "</b></span></button>" +
      "</nav>" +
      '<div class="mam-foot">© ' + new Date().getFullYear() + " MedAtlantic Daily</div>";
  }
  /* v1.2: pages other than the edition page get the standard bottom bar, with the Menu button that opens the drawer */
  function barLabels() {
    if (!menuBtn) return;
    var L = lang(), n = menuBtn.parentNode.querySelectorAll("[data-en]");
    for (var i = 0; i < n.length; i++) n[i].textContent = n[i].getAttribute("data-" + L);
    menuBtn.setAttribute("aria-label", t("menu"));
  }
  function stdBar() {
    if (isHome) return;
    var nav = d.querySelector(".mdockwrap .mdock"); if (!nav) return;
    nav.innerHTML = BAR.main + BAR.menu + BAR.air + BAR.doc + BAR.brk;
    nav.classList.add("mam-std");
    var a = nav.querySelectorAll("a.mb");
    for (var i = 0; i < a.length; i++) { var h = a[i].getAttribute("href"); if (h !== "/" && here(h)) a[i].setAttribute("aria-current", "page"); }
    menuBtn = nav.querySelector(".mb-menu");
    menuBtn.addEventListener("click", function (e) { e.preventDefault(); open(); });
    barLabels();
  }
  function open() {
    lastFocus = d.activeElement; root.classList.add("mam-open"); H.classList.add("mam-lock");
    tab.setAttribute("aria-expanded", "true"); if (menuBtn) menuBtn.setAttribute("aria-expanded", "true"); panel.removeAttribute("inert"); panel.setAttribute("aria-hidden", "false");
    setTimeout(function () { var x = panel.querySelector(".mam-x"); if (x) x.focus(); }, 40);
  }
  function close() {
    root.classList.remove("mam-open"); H.classList.remove("mam-lock");
    tab.setAttribute("aria-expanded", "false"); if (menuBtn) menuBtn.setAttribute("aria-expanded", "false"); panel.setAttribute("inert", ""); panel.setAttribute("aria-hidden", "true");
    if (lastFocus && lastFocus.focus) try { lastFocus.focus(); } catch (e) {}
  }
  function setLang(L) {
    if (L === lang()) return;
    if (isHome) {
      var r = d.getElementById("l-" + L); if (r) { r.checked = true; r.dispatchEvent(new Event("change", { bubbles: true })); }
    } else {
      var b = d.getElementById("lang"); if (b) b.click();
      else { try { localStorage.setItem("ma_bk_lang", L); } catch (e) {} location.reload(); }
    }
    setTimeout(render, 30);
  }
  function onClick(e) {
    var n = e.target;
    while (n && n !== panel && n.nodeType === 1 && !n.hasAttribute("data-mam-close") && !n.hasAttribute("data-mam-go") && !n.hasAttribute("data-mam-past") && !n.hasAttribute("data-mam-lang") && !n.hasAttribute("data-mam-more") && !n.hasAttribute("data-mam-top") && n.tagName !== "A") n = n.parentNode;
    if (!n || n === panel || n.nodeType !== 1) return;
    if (n.hasAttribute("data-mam-close")) { close(); return; }
    if (n.hasAttribute("data-mam-go")) {
      var go = n.getAttribute("data-mam-go"), lab = d.querySelector('label.chip.th.l1[data-go="' + go + '"]');
      close(); if (lab) setTimeout(function () { lab.click(); }, 60); return;
    }
    if (n.hasAttribute("data-mam-past")) {
      pastOpen = !pastOpen; n.setAttribute("aria-expanded", pastOpen ? "true" : "false");
      var box = d.getElementById("mam-past"); box.className = "mam-past" + (pastOpen ? " open" : ""); box.innerHTML = pastOpen ? pastHtml() : "";
      if (pastOpen) loadPast(); return;
    }
    if (n.hasAttribute("data-mam-more")) { pastAll = true; d.getElementById("mam-past").innerHTML = pastHtml(); return; }
    if (n.hasAttribute("data-mam-lang")) { setLang(n.getAttribute("data-mam-lang")); return; }
    if (n.hasAttribute("data-mam-top")) { close(); var g = d.getElementById("go-top-1"); if (isHome && g) { var lb = d.querySelector('label[for="go-top-1"]'); if (lb) { lb.click(); return; } } window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (n.tagName === "A") close();
  }
  function init() {
    if (d.getElementById("ma-menu")) return;
    var st = d.createElement("style"); st.id = "ma-menu-css"; st.textContent = CSS; d.head.appendChild(st);
    root = d.createElement("div"); root.id = "ma-menu";
    root.innerHTML = '<button type="button" class="mam-tab" aria-expanded="false" aria-controls="mam-panel">' + ICON.menu + '<span class="mam-tl"></span></button><div class="mam-shade" data-mam-close="1"></div><div class="mam-panel" id="mam-panel" role="dialog" aria-modal="true" aria-hidden="true" inert></div>';
    (d.querySelector(".page") || d.body).appendChild(root);
    tab = root.querySelector(".mam-tab"); shade = root.querySelector(".mam-shade"); panel = root.querySelector(".mam-panel");
    stdBar(); render(); loadOp();
    tab.addEventListener("click", open);
    shade.addEventListener("click", close);
    panel.addEventListener("click", onClick);
    d.addEventListener("keydown", function (e) {
      if (!root.classList.contains("mam-open")) return;
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "Tab") {
        var f = panel.querySelectorAll("a[href],button:not([disabled])"); if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && d.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && d.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    });
    /* swipe the drawer shut toward its own edge */
    var sx = null;
    panel.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    panel.addEventListener("touchend", function (e) {
      if (sx == null) return; var dx = e.changedTouches[0].clientX - sx; sx = null;
      if ((lang() === "ar" && dx > 70) || (lang() !== "ar" && dx < -70)) close();
    }, { passive: true });
    /* open with a finger swipe from the screen edge: from the left edge toward the right in English, from the right
       edge toward the left in Arabic (also when the swipe starts on the tab itself) */
    var es = null;
    d.addEventListener("touchstart", function (e) {
      es = null; if (root.classList.contains("mam-open") || e.touches.length !== 1) return;
      var x = e.touches[0].clientX, W = window.innerWidth || H.clientWidth, ar = lang() === "ar", EDGE = 28;
      var onTab = tab.contains(e.target);
      if (onTab || (!ar && x <= EDGE) || (ar && x >= W - EDGE)) es = { x: x, y: e.touches[0].clientY, ar: ar, t: Date.now() };
    }, { passive: true });
    d.addEventListener("touchmove", function (e) {
      if (!es) return;
      var dx = e.touches[0].clientX - es.x, dy = e.touches[0].clientY - es.y;
      if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx)) { es = null; return; }
      if ((es.ar ? -dx : dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) { es = null; open(); }
    }, { passive: true });
    d.addEventListener("touchend", function () { es = null; }, { passive: true });
    /* tuck the tab while scrolling down, show it on scroll up, at the top and at the end of the page */
    var lastY = window.scrollY, acc = 0, tick = false;
    function spy() {
      tick = false; var m = Math.max(0, H.scrollHeight - window.innerHeight), y = Math.max(0, Math.min(window.scrollY, m)), dy = y - lastY; lastY = y;
      if (y < 60 || y >= m - 2) { root.classList.remove("mam-tuck"); acc = 0; return; }
      acc = ((dy > 0) === (acc > 0)) ? acc + dy : dy;
      if (acc > 24) { root.classList.add("mam-tuck"); acc = 0; } else if (acc < -24) { root.classList.remove("mam-tuck"); acc = 0; }
    }
    window.addEventListener("scroll", function () { if (!tick) { tick = true; (window.requestAnimationFrame || setTimeout)(spy); } }, { passive: true });
    /* follow the page's language: html lang on the main page, body class on the other pages */
    var mo = new MutationObserver(function () { render(); });
    mo.observe(H, { attributes: true, attributeFilter: ["lang", "dir"] });
    if (d.body) mo.observe(d.body, { attributes: true, attributeFilter: ["class"] });
  }
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", init); else init();
})();
