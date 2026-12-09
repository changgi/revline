/*!
 * i18n.template.js v2.1 — KO/EN bilingual overlay, zero network requests.
 *
 *   <script src="./i18n.js" data-base="ko" data-slot=".topbar__inner" data-theme="light" defer></script>
 *
 * Language resolution, highest priority first:
 *   1. URL            ?lang=ko | ?lang=en      (explicit; remembered for this browser)
 *   2. localStorage   i18n-lang                (the visitor pressed KO | EN)
 *   3. automatic      timezone Asia/Seoul or navigator.language "ko*" → ko, else en
 * Search/preview bots are left on the base language so the Korean original stays indexed.
 *
 * The KO/EN control sits in the header (data-slot); on ≤640px, or inside a header that
 * has backdrop-filter/transform, it moves to <body> as a fixed 44×44 pill (a fixed child
 * of a filtered element would be positioned by that element, not the viewport).
 * <html lang> and data-lang are set synchronously so hub-nav.js (which watches them)
 * follows without extra wiring.
 *
 * Dictionary keys are Korean strings exactly as rendered; values are the English edition.
 * Inline markup (<em>, <b>, <a>) is allowed in values.
 */
(function () {
  'use strict';

  var DICT = {
"01 — 대장": "01 — Register",
"02 — 판정": "02 — Verdict",
"03 — 문서와 판": "03 — Documents and revisions",
"04 — 할 일": "04 — To do",
"05 — 보고서": "05 — Report",
"06 — 기준": "06 — Rules",
"13종 · 24개정 · 지적 16건": "13 documents · 24 revisions · 16 findings",
"CSV 저장": "Save CSV",
"GitHub 저장소": "GitHub repository",
"ISO 9001:2015 7.5.3은 문서화된 정보의 배포·접근·검색·사용과 변경 통제, 보존과 처분을 요구합니다. 문서 한 종의 최신 시행본보다 앞선 판이 배포처에 남아 있고 회수일이 없으면, 현장에는 지금 효력이 없는 판이 돌아다닙니다. 폐지로 적은 판에 회수일이 없는 경우와 폐지 뒤에 다시 개정한 경우도 같은 축에서 봅니다.": "ISO 9001:2015 7.5.3 requires control of the distribution, access, retrieval and use of documented information, control of changes, and retention and disposition. If a revision older than the current in-force version remains at an addressee with no collection date, a version with no standing is circulating on the shelf. A withdrawn revision with no collection date, and a document revised after withdrawal, are read on the same axis.",
"MIT 라이선스": "MIT licence",
"Markdown 저장": "Save Markdown",
"Rev.1 미회수": "Rev.1 not collected",
"Revline 홈": "Revline home",
"© 2026 송창기 · MIT License · 개인정보 처리 없음(no server)": "© 2026 Song Chang-gi · MIT License · no personal data processed (no server)",
"· 외부 CDN 0 · 정적 페이지": "· 0 external CDNs · static page",
"「행정업무의 운영 및 혁신에 관한 규정」 제6조는 문서가 결재권자의 서명 결재로 성립한다고 정하고, 제11조는 문서를 생산하면 지체 없이 생산등록번호를 부여해 등록하라고 정합니다. 제17조는 결재받은 문서의 일부를 고칠 때 재작성해 다시 결재받도록 합니다. 그래서 이 도구는 승인일·승인자가 비어 있는 판, 승인일보다 앞선 시행일, 개정번호가 건너뛴 대장을 높은 지적으로 봅니다.": "Article 6 of the Regulations on the Operation and Innovation of Administrative Affairs provides that a document is established by the signed approval of the approving officer; Article 11 requires a production registration number and registration without delay once a document is produced; Article 17 requires a document to be rewritten and approved again when part of an approved document is changed. Revline therefore treats a revision with no approval date or approver, an effective date earlier than approval, and a register with skipped revision numbers as high findings.",
"개정": "revisions",
"개정 대장을 그대로 넣으세요": "Paste the revision register as it is",
"개정 번호": "Revision line",
"개정일": "Revised",
"검토 주기는 대장의 검토주기 값을 읽고(‘1년’, ‘24개월’ 등), 비어 있으면 2년을 적용합니다. 기준일은 개정일과 검토일 가운데 늦은 날이고, 그 날부터 주기가 지난 문서를 검토 지남으로 봅니다. 이미 폐지로 닫힌 문서는 검토 대상에서 뺍니다.": "The review cycle is read from the register (“1 year”, “24 months”), and two years applies when it is blank. The reference date is the later of the revision date and the review date, and a document past its cycle from that date counts as overdue. A document already closed as withdrawn is left out of review.",
"검토 주기는 문서마다 다르고, 없으면 2년으로 본다": "The review cycle differs by document; without one, two years",
"검토 지남": "past review",
"결재가 성립을 만들고, 등록이 존재를 만든다": "Sign-off creates the document; registration records it",
"기준": "Rules",
"낮음": "Low",
"내 대장 넣기": "Try my own register",
"높은 지적": "high findings",
"높음": "High",
"높음 문서": "documents with high",
"대장": "Register",
"대장 넣기로 바로 가기": "Skip to the register",
"대장 파일 고르기": "Choose a register file",
"등록·번호": "Register",
"막대 하나가 문서 한 종이고, 길이는 그 문서의 개정 수입니다. 막대 옆 숫자는 개정 수와 지적 수입니다. 붉은 막대는 높은 지적이 붙은 문서입니다. 표는 개정 한 건마다 개정일·시행일·상태·배포처와 그 행의 판정을 보여 줍니다 — ‘고침’이 붙은 행은 그 판의 효력을 지금 설명할 수 없다는 뜻입니다.": "Each bar is one document and its length is that document's revision count. The number beside the bar is revisions and findings. A red bar is a document with a high finding. The table shows, for every revision, the revision date, effective date, status and distribution with that row's verdict — “fix” means the standing of that revision cannot be explained today.",
"만든 사람": "Made by",
"머리글 예 — 문서번호, 문서명, 개정번호, 개정일, 승인일, 승인자, 시행일, 상태, 배포처, 회수일, 검토주기, 검토일, 개정사유. 열 이름이 조금 달라도 알아보고, 없는 열은 건너뜁니다. 상태는 시행·폐지·예고·초안 가운데 하나로 적으면 됩니다.": "Header example — document, title, revision, revision date, approval date, approver, effective date, status, distribution, collection date, review cycle, review date, reason. Column names may differ slightly; absent columns are skipped. Write the status as one of in force, withdrawn, announced or draft.",
"머리글 한 줄과 개정 한 건마다 한 줄이면 됩니다. 쉼표와 탭을 모두 받고, 엑셀에서 복사한 표를 그대로 붙여넣어도 됩니다. 문서번호가 같은 줄끼리 한 문서로 묶어 개정일과 개정번호 차례로 읽습니다. 대장은 브라우저 안에서만 읽습니다.": "One header line and one line per revision is enough. Commas and tabs both work, and a table copied from a spreadsheet pastes as is. Lines with the same document number are read as one document, in revision date and number order. The register is read in the browser only.",
"무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
"문서": "Documents",
"문서 개정·배포 대장": "Document revision and distribution register",
"문서 개정·배포 대장을 그대로 넣으면 문서마다 여덟 신호 — 등록번호, 개정번호의 연속, 개정일의 정합, 승인, 시행일, 배포 통제, 폐지본 회수, 검토 주기 — 를 견주어 유효하지 않은 판을 행 번호로 짚습니다. 승인 전에 시행된 판, 회수되지 않은 구본, 폐지된 뒤에 다시 개정된 문서가 있으면 그 대장은 이미 현장과 어긋나 있습니다. 대장은 저장되지도 전송되지도 않습니다.": "Paste a document revision and distribution register as it is: for each document eight signals — the registration number, the continuity of revision numbers, the order of revision dates, approval, the effective date, distribution control, collection of withdrawn copies, and the review cycle — are compared, and the revisions that no longer hold are pointed out by row. If a revision took effect before approval, an old copy was never collected, or a withdrawn document was revised again, the register has already parted ways with the shelf. The register is neither stored nor sent.",
"문서 개정·배포 대장을 등록번호·개정번호·개정일·승인·시행일·배포 통제·폐지 회수·검토 주기의 여덟 신호로 판정하고, 유효하지 않은 판을 행 번호로 짚는 정적 페이지입니다. 대장을 저장하거나 어디로 보내지 않습니다.": "A static page that judges a document revision and distribution register on eight signals — registration, revision numbering, revision dates, approval, effective date, distribution control, collection of withdrawn copies and review cycle — and points out the revisions that no longer hold, by row. It neither stores the register nor sends it anywhere.",
"문서 개정·배포 판정": "Document control check",
"문서 통제 점수": "Document control score",
"문서·개정별 대장": "Revision register",
"문서번호": "Document",
"문서별 개정과 지적": "Revisions and findings by document",
"문장 복사": "Copy sentences",
"문장마다 그 숫자가 나온 조건(문서 수, 개정 수, 적용한 규칙과 그 근거)을 함께 적습니다. 이 보고서는 대장을 대신 고치지 않고, 감사 대비 점검과 다음 개정 회의에 올릴 근거만 남깁니다.": "Every sentence carries the conditions behind its number — how many documents, how many revisions, which rules and on what basis. This report does not fix the register; it leaves only the grounds for an audit check and the next revision meeting.",
"바닥글 링크": "Footer links",
"바로 판정하기": "Judge the sample",
"발견한 것": "What was found",
"배포처": "Distribution",
"버전": "version",
"보고서": "Report",
"보통": "Medium",
"보통 지적": "medium findings",
"비우기": "Clear",
"사용 안내": "Guide",
"상태": "Status",
"숫자에 조건을 붙여": "Numbers with their conditions",
"승인": "Approval",
"승인 전 시행": "in force before approval",
"시행 중": "in force",
"시행일": "Effective",
"신호별 점수는 문서와 개정마다의 충족 비율을 합한 값입니다. 여기에 높은 지적이 붙은 문서의 비율만큼 감점을 적용합니다 — 한 문서라도 유효한 판을 말할 수 없다면 나머지가 좋아도 그 대장을 믿을 수 없기 때문입니다. 점수와 별도로, 높은 지적은 다음 배포 전에 반드시 고칩니다.": "Each signal score sums the pass rate across documents and revisions. A deduction is then applied for the share of documents carrying a high finding — a register one document cannot vouch for cannot be trusted just because the rest look good. Apart from the score, every high finding must be fixed before the next distribution.",
"심각도 필터": "Severity filter",
"어느 문서가 어긋나고, 어느 판이 남았나": "Which document is out of line, and which revision is still out",
"어느 판이 유효한가": "is in force",
"여덟 신호": "Eight signals",
"여덟 신호 가운데 넷": "Four of the eight signals",
"유효한 판은 하나이고, 나머지는 회수되어야 한다": "One revision is in force; the rest must be collected",
"이 대장은 현장과 맞는가": "Does this register match the shelf",
"이 도구는 대장에 적힌 값만 봅니다. 종이 배포본이 실제로 회수되었는지, 문서함과 공유 드라이브에 어떤 판이 꽂혀 있는지, 결재가 위임전결로 처리되었는지는 확인하지 못합니다. 기관의 문서관리 규정이 이 기준과 다르면 기관 규정을 먼저 따르세요.": "This tool sees only the values written in the register. It cannot verify that paper copies were actually collected, which revision sits in a cabinet or shared drive, or whether approval was delegated. If your institution's document rules differ from these standards, follow the institution first.",
"이 도구는 브라우저에서 대장을 셉니다. JavaScript를 켜 주세요.": "This tool counts the register in your browser. Please turn on JavaScript.",
"이 문서는": "Which revision",
"이번에 바꿀 세 가지": "Three things to change now",
"인쇄 · PDF": "Print · PDF",
"전송": "sent",
"전체": "All",
"점수를 가장 많이 잃은 신호부터 정합니다. 새 문서를 만드는 것이 아니라 이미 나간 판을 닫는 일이 먼저입니다 — 회수일 한 칸과 승인일 한 칸이 대개 가장 큰 구멍을 메웁니다. 고친 뒤 같은 대장을 다시 넣어 점수와 회수 상태가 어떻게 움직이는지 남기세요.": "Start with the signal that lost the most. Closing revisions already sent out comes before writing anything new — one collection date and one approval date usually fill the largest holes. After fixing, put the same register back in and record how the score and the collection state moved.",
"주요 섹션": "Main sections",
"지적 16건": "16 findings",
"지적 없음 또는 낮음": "no finding or low",
"판정": "Verdict",
"판정 기준": "Verdict rules",
"판정 신호": "decision signals",
"판정하기": "Judge",
"폐지": "withdrawn",
"폐지 미회수": "withdrawn, not collected",
"폐지·회수": "Withdrawal",
"표본 · 한빛기록원 2026년 문서 개정 대장": "Sample · Hanbit Records Centre, 2026 document register",
"표본 — 잘 관리된 대장": "Sample — a well-kept register",
"표본 — 통제가 서지 않은 대장": "Sample — a register without control",
"표본 문서": "sample documents",
"표본 문서 개정 대장의 판정 요약": "Verdict summary of the sample register",
"할 일": "To do",
"확인 목록": "Checklist"
};
  var RULES = [];
  var TITLE_EN = "Revline — which revision is in force";
  var META_EN = {"og:locale": "en_US", "og:title": "Which revision is in force", "og:description": "Paste a document revision and distribution register and Revline judges it on registration, revision numbering, revision dates, approval, effective date, distribution control, collection of withdrawn copies and review cycle — with the revision that no longer holds pointed out by row. The register is never sent.", "twitter:title": "Revline — which revision is in force", "twitter:description": "A revision in force before approval, an old copy never collected, a document revised after withdrawal — by row. In the browser only.", "description": "Judge a document revision register on registration, revision numbering, revision dates, approval, effective date, distribution control, collection and review cycle, and see which revision no longer holds, by row. The register never leaves the browser."};
  var SITE_CSS = "";

  var KO = /[\uac00-\ud7af]/;
  var KO_G = /[\uac00-\ud7af]/g;
  var LS_KEY = 'i18n-lang';
  var BOT = /bot|crawl|spider|slurp|bingpreview|facebookexternalhit|embedly|pinterest|kakaotalk|telegrambot|whatsapp|discordbot/i;

  var script = document.currentScript || document.querySelector('script[src*="i18n.js"]');
  var ds = (script && script.dataset) || {};
  var slotSel = ds.slot || '';
  var baseLang = (ds.base || 'ko').toLowerCase().slice(0, 2) === 'en' ? 'en' : 'ko';
  if (ds.key) LS_KEY = ds.key;

  var params = null;
  try { params = new URLSearchParams(location.search); } catch (e) { params = null; }

  function paramLang() {
    try {
      var v = String((params && params.get('lang')) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function storedLang() {
    try {
      var v = String(localStorage.getItem(LS_KEY) || '').toLowerCase();
      return v === 'en' || v === 'ko' ? v : '';
    } catch (e) { return ''; }
  }

  function remember(lang) {
    try { localStorage.setItem(LS_KEY, lang); } catch (e) { /* private mode */ }
  }

  function autoLang() {
    try {
      if (BOT.test(navigator.userAgent || '')) return baseLang;
      var tz = '';
      try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      if (tz === 'Asia/Seoul' || nav.indexOf('ko') === 0) return 'ko';
      return 'en';
    } catch (e) { return baseLang; }
  }

  var qLang = paramLang();
  var lang, source;
  if (qLang) {
    lang = qLang;
    source = 'url';
    remember(lang);          // a shared ?lang=en link keeps its language on later pages
  } else {
    var s = storedLang();
    if (s) { lang = s; source = 'stored'; }
    else { lang = autoLang(); source = 'auto'; }
  }
  var isEN = lang === 'en';

  /* 계열 내비(hub-nav.js)가 실행 순서와 무관하게 같은 언어를 보도록 즉시 동기화한다. */
  try {
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('data-i18n-source', source);
  } catch (e) { /* noop */ }

  function norm(s) { return String(s == null ? '' : s).replace(/\s+/g, ' ').trim(); }

  function lookup(s) {
    var k = norm(s);
    if (!k || !KO.test(k)) return null;
    return Object.prototype.hasOwnProperty.call(DICT, k) ? DICT[k] : null;
  }

  /* Dynamic strings (counts, dates, numbers) — an ordered rule list per site. */
  /* 억원 → KRW with a readable magnitude (437억원 → KRW 43.7bn, 74,000억원 → KRW 7.4tn). */
  function eok(n) {
    if (!isFinite(n)) return null;
    var v, u;
    if (n >= 10000) { v = n / 10000; u = 'tn'; }
    else if (n >= 10) { v = n / 10; u = 'bn'; }
    else { v = n * 100; u = 'm'; }
    var d = v >= 100 ? 0 : 1;
    return 'KRW ' + v.toFixed(d).replace(/\.0$/, '') + u;
  }

  function ruleify(s) {
    if (!KO.test(s)) return null;
    var out = s;
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i], fmt = r[3] || '';
      try {
        if (fmt === 'eok') {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), function (m, g1) {
            var t = eok(parseFloat(String(g1).replace(/,/g, '')));
            return t == null ? m : t;
          });
        } else {
          out = out.replace(new RegExp(r[0], r[1] || 'g'), r[2]);
        }
      } catch (e) { /* noop */ }
    }
    /* Accept a partial rule pass when most of the Korean is gone — the echo of a
       user's own query (?q=진료기록부) legitimately stays in Korean. */
    if (out === s) return null;
    var before = (s.match(KO_G) || []).length, after = (out.match(KO_G) || []).length;
    return !after || after <= before * 0.4 ? out : null;
  }

  var ATTRS = ['placeholder', 'aria-label', 'title', 'alt', 'aria-description'];

  function applyAttrs(root) {
    var els = root.querySelectorAll('[placeholder],[aria-label],[title],[alt],[aria-description]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i], tag = (el.tagName || '').toLowerCase();
      if (tag === 'script' || tag === 'style') continue;
      for (var j = 0; j < ATTRS.length; j++) {
        var a = ATTRS[j], v = el.getAttribute(a);
        if (!v || !KO.test(v)) continue;
        var t = lookup(v) || ruleify(v);
        if (t != null) el.setAttribute(a, t);
      }
    }
  }

  /* A text node inside <pre>/<code> can hold several lines; translate line by line so the
     terminal layout and its indentation survive. */
  function applyLines(n) {
    var raw = n.nodeValue;
    if (raw.indexOf('\n') < 0) return null;
    var lines = raw.split('\n'), hit = false;
    for (var i = 0; i < lines.length; i++) {
      var m = lines[i].match(/^(\s*)([\s\S]*?)(\s*)$/);
      if (!m || !KO.test(m[2])) continue;
      var t = lookup(m[2]) || ruleify(m[2]);
      if (t != null) { lines[i] = m[1] + t + m[3]; hit = true; }
    }
    return hit ? lines.join('\n') : null;
  }

  function applyTextNodes(root) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var jobs = [], n, t, r;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue || !KO.test(n.nodeValue)) continue;
      var parent = (n.parentNode && n.parentNode.nodeName || '').toLowerCase();
      if (parent === 'script' || parent === 'style') continue;   /* JS/CSS 문자열은 건드리지 않는다 */
      t = lookup(n.nodeValue);
      if (t != null) { jobs.push([n, t, 1]); continue; }
      var pl = applyLines(n);
      if (pl != null) { jobs.push([n, pl, 0]); continue; }
      r = ruleify(n.nodeValue);
      if (r != null) jobs.push([n, r, 0]);
    }
    for (var i = 0; i < jobs.length; i++) {
      if (!jobs[i][2]) { jobs[i][0].nodeValue = jobs[i][1]; continue; }
      var raw = jobs[i][0].nodeValue;
      var lead = (raw.match(/^\s*/) || [''])[0];
      var trail = (raw.match(/\s*$/) || [''])[0];
      jobs[i][0].nodeValue = lead + jobs[i][1] + trail;
    }
  }

  /* Block pass: a sentence split by inline markup (<b>, <br>, <em>) is matched whole.
     Only an element that holds Korean in its *own* text nodes qualifies — a decorative
     container (<div class="ph"><span class="dots">…</span><b>실측 규모</b></div>) whose
     Korean sits inside styled children keeps its structure; the child is translated by
     the text-node pass instead. Interactive or media descendants are never replaced
     unless the EN edition carries its own <a>/<button> markup. */
  var BLOCK_SEL = 'h1,h2,h3,h4,h5,h6,p,li,td,th,summary,figcaption,dt,dd,blockquote,caption,label,div,strong,em,b,small';
  var GUARD = 'a,button,input,select,textarea,img,svg,video,iframe,audio,[role="button"],[onclick]';

  function ownText(el) {
    var s = '';
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) s += n.nodeValue;
    }
    return s;
  }

  function applyBlocks(root) {
    var els = root.querySelectorAll(BLOCK_SEL);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.children.length) continue;
      if (!KO.test(ownText(el))) continue;
      if (!KO.test(el.textContent)) continue;
      var t = lookup(el.innerText) || lookup(el.textContent);
      if (t == null) continue;
      if (el.querySelector(GUARD) && t.indexOf('<a ') === -1 && t.indexOf('<button') === -1) continue;
      el.innerHTML = t;
    }
  }

  function setMeta() {
    if (!isEN) return;
    if (TITLE_EN && document.title !== TITLE_EN) document.title = TITLE_EN;
    for (var k in META_EN) {
      if (!Object.prototype.hasOwnProperty.call(META_EN, k)) continue;
      var el = document.querySelector('meta[name="' + k + '"],meta[property="' + k + '"]');
      if (el) el.setAttribute('content', META_EN[k]);
    }
  }

  var applying = false;
  function applyAll() {
    if (applying) return;
    applying = true;
    try {
      if (document.body) {
        applyBlocks(document.body);
        applyTextNodes(document.body);
        applyAttrs(document.body);
      }
      setMeta();
    } finally { applying = false; }
  }

  /* ── KO/EN control — header slot, fixed pill as fallback ─────────────────── */
  var CSS = '' +
    '.ls{--ls-line:rgba(127,127,127,.42);--ls-hover:rgba(127,127,127,.14);--ls-on:rgba(127,127,127,.20);' +
    '--ls-ink:#0f172a;color:var(--ls-ink);' +
    'display:inline-flex;align-items:center;gap:0;flex:0 0 auto;padding:2px;border:1px solid var(--ls-line);' +
    'border-radius:999px;font:800 12px/1 ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;' +
    'letter-spacing:.04em;vertical-align:middle}' +
    '.ls[data-ink="light"]{--ls-ink:#f5f7fa;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24)}' +
    '.ls a{display:inline-flex;align-items:center;justify-content:center;min-width:44px;min-height:44px;padding:0 10px;' +
    'border-radius:999px;color:var(--ls-ink);text-decoration:none;transition:background-color .18s,color .18s}' +
    '.ls a:hover{background:var(--ls-hover)}' +
    '.ls a:focus-visible{outline:2px solid currentColor;outline-offset:2px}' +
    '.ls a[aria-current="true"]{background:var(--ls-on);text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:2px}' +
    '.ls-sep{width:1px;height:14px;background:var(--ls-line)}' +
    '.ls .ls-d{display:contents}' +
    '.ls .ls-m{display:none}' +
    '@media (max-width:640px){.ls .ls-d{display:none}.ls .ls-m{display:inline-flex}}' +
    /* 떠 있는 필: backdrop-filter/transform 이 걸린 헤더 안에서는 position:fixed 의 기준이
       그 헤더가 되므로 body 로 옮겨 단다. 어두운 판 위에서도 4.5:1 이 넘는 밝은 잉크. */
    '.ls[data-placed="float"]{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    '--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    'background:rgba(18,22,30,.92);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);' +
    'box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '.ls[data-placed="float"] a{min-width:44px;min-height:44px}' +
    '#ls-fixed{position:fixed;left:12px;bottom:calc(12px + env(safe-area-inset-bottom));z-index:2147483000;' +
    'background:rgba(18,22,30,.92);color:#f8fafc;--ls-ink:#f8fafc;--ls-line:rgba(255,255,255,.46);' +
    '--ls-hover:rgba(255,255,255,.16);--ls-on:rgba(255,255,255,.24);' +
    '-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 6px 22px rgba(0,0,0,.28)}' +
    '#ls-fixed a{min-width:44px;min-height:44px}' +
    '#ls-fixed[data-inv="1"]{background:rgba(255,255,255,.94);color:#0f172a;--ls-ink:#0f172a;' +
    '--ls-line:rgba(15,23,42,.20);--ls-hover:rgba(15,23,42,.06);--ls-on:rgba(15,23,42,.12)}' +
    '@media print{.ls,#ls-fixed{display:none}}';

  function hrefFor(target) {
    var u;
    try { u = new URL(location.href); } catch (e) {
      return target === 'en' ? '?lang=en' : '?lang=ko';
    }
    u.searchParams.set('lang', target);   /* KO 쪽도 lang=ko 로 못 박아 공유·재방문에 같은 언어가 뜨게 */
    return u.pathname + (u.search || '') + u.hash;
  }

  function esc(s) { return String(s).replace(/"/g, '%22').replace(/</g, '%3C'); }

  function buildSwitch() {
    if (document.getElementById('ls-fixed') || document.querySelector('.ls')) return;
    var st = document.createElement('style');
    st.textContent = CSS + SITE_CSS;
    document.head.appendChild(st);

    var box = document.createElement('div');
    box.className = 'ls';
    box.setAttribute('data-ink', ds.ink || 'dark');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', isEN ? 'Language' : 'Language / 언어');
    box.innerHTML =
      '<span class="ls-d">' +
      '<a href="' + esc(hrefFor('ko')) + '" lang="ko" hreflang="ko" data-set="ko"' + (isEN ? '' : ' aria-current="true"') + '>KO</a>' +
      '<span class="ls-sep" aria-hidden="true"></span>' +
      '<a href="' + esc(hrefFor('en')) + '" lang="en" hreflang="en" data-set="en"' + (isEN ? ' aria-current="true"' : '') + '>EN</a>' +
      '</span>' +
      '<a class="ls-m" href="' + esc(hrefFor(isEN ? 'ko' : 'en')) + '" lang="' + (isEN ? 'ko' : 'en') + '"' +
      ' data-set="' + (isEN ? 'ko' : 'en') + '" hreflang="' + (isEN ? 'ko' : 'en') + '"' +
      ' aria-label="' + (isEN ? 'View in Korean' : 'View in English') + '">' +
      (isEN ? 'KO' : 'EN') + '</a>';

    /* 토글 클릭 = 수동 선택 → localStorage 에 남겨 다음 페이지·재방문에도 유지. */
    box.addEventListener('click', function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target;
      while (a && a !== box && !(a.getAttribute && a.getAttribute('data-set'))) a = a.parentNode;
      if (a && a !== box) remember(a.getAttribute('data-set'));
    });

    var host = null;
    if (slotSel) {
      try { host = document.querySelector(slotSel); } catch (e) { host = null; }
    }

    function narrow() {
      try { return window.matchMedia('(max-width:640px)').matches; } catch (e) { return false; }
    }
    /* 헤더에 backdrop-filter 가 있으면 fixed 자식이 뷰포트가 아니라 그 헤더 기준으로
       놓인다 → body 로 옮긴다(transform 은 애니메이션 중인 헤더까지 끌어내지 않도록 보지 않는다). */
    function filtered(el) {
      try {
        var cs = window.getComputedStyle(el);
        var v = cs.backdropFilter || cs.webkitBackdropFilter || '';
        return !!v && v !== 'none';
      } catch (e) { return false; }
    }
    function place() {
      if (!host) {
        box.id = 'ls-fixed';
        box.setAttribute('data-placed', 'float');
        if (box.parentNode !== document.body) document.body.appendChild(box);
        return;
      }
      var float = narrow() || filtered(host);
      var target = float ? document.body : host;
      if (box.parentNode !== target) target.appendChild(box);
      box.setAttribute('data-placed', float ? 'float' : 'header');
    }
    place();
    if (window.matchMedia) {
      try {
        var mq = window.matchMedia('(max-width:640px)');
        if (mq.addEventListener) mq.addEventListener('change', place);
        else if (mq.addListener) mq.addListener(place);
      } catch (e) { /* noop */ }
    }
    window.addEventListener('resize', place, { passive: true });
  }

  function start() {
    if (isEN) applyAll();
    buildSwitch();
    if (!isEN) return;
    // dynamic content (React views, hub-nav, tab panels) — re-apply as it appears
    var pending = false;
    var obs = new MutationObserver(function () {
      if (pending) return;
      pending = true;
      setTimeout(function () { pending = false; applyAll(); }, 60);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function boot() {
    var delay = Number(ds.delay || 0);
    if (ds.when === 'load') setTimeout(start, delay || 150);
    else start();
  }
  if (document.readyState === 'complete') boot();
  else if (ds.when === 'load') window.addEventListener('load', boot);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
