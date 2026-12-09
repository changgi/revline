/*!
 * app.js — Revline 화면. 셈은 revline.js, 이 파일은 입력·그리기·내보내기만 한다.
 */
import { analyze, toCsv, AXES, VERSION, RULE_DATE } from "./revline.js";
import { sample } from "../data/samples.js";

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const EN = document.documentElement.lang === "en";
const NF = new Intl.NumberFormat(EN ? "en-US" : "ko-KR");

let state = null;
let filter = "all";

const d1 = (v) => Number(v).toFixed(1);

const T = {
  ko: {
    ready: (s) => `문서 ${NF.format(s.stats.docs)}종 · 개정 ${NF.format(s.stats.revisions)}건 · 시행 중 ${NF.format(s.stats.active)} · 규칙 ${s.ruleDate}`,
    empty: "대장을 기다리는 중입니다.",
    noDoc: "판정할 대장이 없습니다.",
    badHeader: "머리글에서 문서번호·개정번호·개정일·상태 열을 찾지 못했습니다. 첫 줄에 열 이름을 적어 주세요.",
    emptyTable: "대장에 읽을 행이 없습니다.",
    scoreNote: (v) => `규칙 ${v}`,
    axesNote: (p) => `신호 점수 합 ${d1(p)}`,
    sev: { high: "높음", med: "보통", low: "낮음" },
    noFindings: "지적한 자리가 없습니다. 남은 것은 배포처에서 실제로 회수되었는지 확인하는 몫입니다.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.ko }), {}),
    status: { active: "시행", withdrawn: "폐지", announced: "예고", draft: "초안", unknown: "미상" },
    code: {
      doc_missing_no: { title: () => "문서번호가 없습니다", text: (d) => `행 ${d.line}에 문서번호가 없습니다. 번호가 없으면 개정 이력을 한 문서로 묶을 수 없습니다.` },
      doc_name_conflict: { title: () => "한 번호에 문서명이 여럿입니다", text: (d) => `문서명이 ${NF.format(d.n)}가지입니다(${d.names}). 번호가 잘못 붙었는지 확인하세요.` },
      rev_unreadable: { title: () => "개정번호를 읽지 못했습니다", text: (d) => `행 ${d.line}: “${d.sample}”. Rev.2 또는 2처럼 적어 주세요.` },
      rev_dup: { title: () => "같은 개정번호가 두 번 있습니다", text: (d) => `${d.rev}가 행 ${d.firstLine}과 행 ${d.line}에 있습니다. 한쪽이 잘못 적혔거나 번호가 다시 매겨져야 합니다.` },
      rev_gap: { title: () => "개정번호가 건너뜁니다", text: (d) => `${NF.format(d.from)} 다음이 ${NF.format(d.to)}입니다. 사라진 개정이 있는지, 번호가 뛴 것인지 확인하세요.` },
      rev_date_invalid: { title: () => "개정일을 읽지 못했습니다", text: (d) => `행 ${d.line}: “${d.sample}”. 2026-12-09 형식으로 적어 주세요.` },
      rev_date_inverted: { title: () => "개정일이 이전 개정보다 앞섭니다", text: (d) => `${d.rev}의 개정일 ${d.date}가 앞선 개정(${d.prevDate})보다 이릅니다(행 ${d.line}).` },
      approval_missing: { title: () => "승인이 남지 않았습니다", text: (d) => `${d.rev}에 ${d.what === "approver" ? "승인자" : "승인일"}이 없습니다(행 ${d.line}). 결재 없이 시행된 문서인지 확인해야 합니다.` },
      effective_missing: { title: () => "시행일이 없습니다", text: (d) => `${d.rev}가 시행 상태인데 시행일이 없습니다(행 ${d.line}). 언제부터 유효한지 말할 수 없습니다.` },
      effective_before_approval: { title: () => "승인 전에 시행되었습니다", text: (d) => `${d.rev}의 시행일 ${d.date}가 승인일 ${d.approval}보다 이릅니다(행 ${d.line}).` },
      effective_before_revision: { title: () => "개정 전에 시행되었습니다", text: (d) => `${d.rev}의 시행일 ${d.date}가 개정일 ${d.revision}보다 이릅니다(행 ${d.line}).` },
      distribution_missing: { title: () => "배포처가 없습니다", text: (d) => `${d.rev}가 시행 중인데 어디에 배포되었는지 없습니다(행 ${d.line}). 배포 통제를 확인할 수 없습니다.` },
      stale_distributed: { title: () => "구본이 아직 배포 중입니다", text: (d) => `${d.rev}는 최신본(${d.latest})이 아닌데 회수일이 없습니다(행 ${d.line}). 현장에는 아직 이 판이 남아 있습니다.` },
      withdrawal_uncollected: { title: () => "폐지했는데 회수가 없습니다", text: (d) => `${d.rev}를 폐지로 적었지만 회수일이 없습니다(행 ${d.line}).` },
      revision_after_withdrawal: { title: () => "폐지 뒤에 개정이 있습니다", text: (d) => `${d.withdrawn} 폐지 뒤에 ${d.rev}(${d.date})를 개정했습니다(행 ${d.line}). 폐지가 취소되었는지 확인하세요.` },
      review_overdue: { title: () => "검토 주기를 넘겼습니다", text: (d) => `${d.rev}의 검토 기한 ${d.due}이 지났습니다(${NF.format(d.months)}개월 경과 · 주기 ${NF.format(d.cycle)}개월).` },
      reason_missing: { title: () => "개정 사유가 없습니다", text: (d) => `${d.rev}에 무엇이 왜 바뀌었는지 없습니다(행 ${d.line}). 나중에 이 판이 왜 생겼는지 설명할 수 없습니다.` },
      status_unknown: { title: () => "상태를 알아보지 못했습니다", text: (d) => `행 ${d.line}의 상태 “${d.sample}”를 시행·폐지·예고·초안으로 읽지 못했습니다.` },
    },
    penaltyNote: (d) => `감점 −${d1(d.penalty)}점 · 높은 지적이 붙은 문서 ${NF.format(d.highDocs)}/${NF.format(d.docs)}종`,
    fixLost: (v) => `−${d1(v)}점`,
    fixEmpty: "잃은 점수가 없습니다. 남은 것은 배포처에서 실제로 회수되었는지 확인하는 몫입니다.",
    fixNote: (n) => `${NF.format(n)}건 확인`,
    next: {
      reg: "문서번호가 없는 줄에 번호를 붙이고, 한 번호에 문서명이 둘이면 하나로 정하세요.",
      revseq: "빠진 개정번호를 채우거나, 다시 매긴 번호로 대장을 한 번 정리하세요. 같은 번호가 둘이면 하나를 다른 번호로 바꾸세요.",
      revorder: "개정일과 개정번호 가운데 어느 쪽이 사실인지 정하고, 늦게 승인된 판의 날짜를 바로잡으세요.",
      approval: "승인자와 승인일을 채우세요. 결재 없이 시행된 문서라면 사후 결재라도 남겨야 합니다.",
      effective: "시행일을 승인일 이후로 맞추세요. 승인 전에 시행된 문서는 효력이 흔들립니다.",
      distribution: "최신본만 배포 중인지 확인하고, 구본은 회수일을 적어 닫으세요. 배포처가 비어 있으면 어디까지 갔는지 알 수 없습니다.",
      withdrawal: "폐지한 판의 회수일을 남기고, 폐지된 문서를 다시 개정하지 않았는지 확인하세요.",
      review: "검토 기한이 지난 문서부터 이번 달에 검토하세요. 검토일은 개정일과 별도로 남겨야 합니다.",
    },
    mapNote: (n) => `${NF.format(n)}종`,
    chainNote: (n) => `${NF.format(n)}개정`,
    chainHint: (n) => (n ? `${NF.format(n)}개 개정 행을 보여 줍니다. ‘고침’은 그 행에 높은 지적이 있다는 뜻입니다.` : "—"),
    verdict: { ok: "정상", high: "고침", med: "확인", low: "참고" },
    band: {
      ready: "그대로 쓸 수 있는 대장 — 남은 것은 현장 회수 확인",
      partial: "손볼 자리가 있는 대장 — 높은 지적부터",
      poor: "통제가 서지 않은 대장 — 승인과 회수부터",
    },
    headers: { doc: "문서번호", title: "문서명", rev: "개정", date: "개정일", effective: "시행일", status: "상태", distribution: "배포처", verdict: "판정" },
    report: (r) => {
      const lost = AXES.map((s) => ({ k: s.key, lost: s.max - r.axes[s.key] })).filter((x) => x.lost > 0.05).sort((a, b) => b.lost - a.lost);
      const top = r.docs[0];
      return [
        `문서 ${NF.format(r.stats.docs)}종의 개정 ${NF.format(r.stats.revisions)}건을 여덟 신호, 규칙 ${r.ruleDate}에 견주었습니다.`,
        `시행 중 ${NF.format(r.stats.active)}건, 폐지 ${NF.format(r.stats.withdrawn)}건, 배포처가 적힌 시행본 ${NF.format(r.stats.distributed)}건이고, 지적이 가장 많은 문서는 ${top ? `${top.docNo} ${top.title}(${NF.format(top.findings)}건)` : "없음"}입니다.`,
        `지적은 모두 ${NF.format(r.findings.length)}가지(높음 ${NF.format(r.stats.highCount)}·보통 ${NF.format(r.stats.medCount)}·낮음 ${NF.format(r.stats.lowCount)})입니다. 신호 점수 합 ${d1(r.stats.rawScore)}점에서 높은 지적이 붙은 문서 ${NF.format(r.stats.highDocs)}종의 비율만큼 ${d1(r.stats.penalty)}점을 빼 최종 ${r.score.toFixed(1)} ${r.grade}입니다.`,
        lost.length ? `가장 많이 잃은 신호는 ${lost.slice(0, 3).map((x) => `${AXES.find((s) => s.key === x.k).ko} ${d1(x.lost)}점`).join(" · ")}입니다.` : "잃은 신호가 없습니다.",
        `이 도구는 대장에 적힌 값만 봅니다. 종이 배포본이 실제로 회수되었는지, 문서함에 어떤 판이 꽂혀 있는지는 확인하지 못합니다. 기준은 「행정업무의 운영 및 혁신에 관한 규정」 제6조·제10조·제11조·제17조와 ISO 9001:2015 7.5.3(문서화된 정보의 관리)입니다.`,
      ].filter(Boolean);
    },
    savedMd: "Markdown을 저장했습니다.",
    savedCsv: "CSV를 저장했습니다.",
    fileBig: "파일이 2MB를 넘습니다. 필요한 부분만 붙여넣어 주세요.",
    fileOk: (n) => `${NF.format(n)}행을 읽었습니다.`,
    fileError: "파일을 읽지 못했습니다.",
  },
  en: {
    ready: (s) => `${NF.format(s.stats.docs)} documents · ${NF.format(s.stats.revisions)} revisions · ${NF.format(s.stats.active)} in force · rules ${s.ruleDate}`,
    empty: "Waiting for a register.",
    noDoc: "No register to judge.",
    badHeader: "No document, revision, revision date or status column was found in the header. Put the column names on the first line.",
    emptyTable: "The register has no readable row.",
    scoreNote: (v) => `rules ${v}`,
    axesNote: (p) => `signal total ${d1(p)}`,
    sev: { high: "High", med: "Medium", low: "Low" },
    noFindings: "Nothing was flagged. What remains is checking whether copies were actually collected on the ground.",
    axes: AXES.reduce((o, s) => ({ ...o, [s.key]: s.en }), {}),
    status: { active: "In force", withdrawn: "Withdrawn", announced: "Announced", draft: "Draft", unknown: "Unknown" },
    code: {
      doc_missing_no: { title: () => "No document number", text: (d) => `Line ${d.line} has no document number. Without one, its revisions cannot be held together as a single document.` },
      doc_name_conflict: { title: () => "One number, several titles", text: (d) => `${NF.format(d.n)} titles appear for this number (${d.names}). Check whether the number was misassigned.` },
      rev_unreadable: { title: () => "The revision cannot be read", text: (d) => `Line ${d.line}: “${d.sample}”. Write Rev.2 or 2.` },
      rev_dup: { title: () => "The same revision appears twice", text: (d) => `${d.rev} sits on lines ${d.firstLine} and ${d.line}. One is miswritten, or the numbering must be redone.` },
      rev_gap: { title: () => "The revision numbering skips", text: (d) => `${NF.format(d.from)} is followed by ${NF.format(d.to)}. Check whether a revision went missing or the numbering jumped.` },
      rev_date_invalid: { title: () => "The revision date cannot be read", text: (d) => `Line ${d.line}: “${d.sample}”. Write 2026-12-09.` },
      rev_date_inverted: { title: () => "A revision is dated before the one before it", text: (d) => `${d.rev} is dated ${d.date}, earlier than the previous revision (${d.prevDate}) on line ${d.line}.` },
      approval_missing: { title: () => "No approval is recorded", text: (d) => `${d.rev} has no ${d.what === "approver" ? "approver" : "approval date"} (line ${d.line}). Check whether it was issued without sign-off.` },
      effective_missing: { title: () => "No effective date", text: (d) => `${d.rev} is in force but has no effective date (line ${d.line}). Nobody can say since when it applies.` },
      effective_before_approval: { title: () => "In force before approval", text: (d) => `${d.rev} takes effect ${d.date}, before its approval on ${d.approval} (line ${d.line}).` },
      effective_before_revision: { title: () => "In force before it was revised", text: (d) => `${d.rev} takes effect ${d.date}, before the revision date ${d.revision} (line ${d.line}).` },
      distribution_missing: { title: () => "No addressee", text: (d) => `${d.rev} is in force but no distribution is recorded (line ${d.line}). Distribution control cannot be checked.` },
      stale_distributed: { title: () => "An old revision is still out", text: (d) => `${d.rev} is not the current revision (${d.latest}) yet has no collection date (line ${d.line}). That copy is still on someone's shelf.` },
      withdrawal_uncollected: { title: () => "Withdrawn but not collected", text: (d) => `${d.rev} is marked withdrawn, yet no collection date is recorded (line ${d.line}).` },
      revision_after_withdrawal: { title: () => "Revised after withdrawal", text: (d) => `${d.rev} (${d.date}) was revised after the withdrawal of ${d.withdrawn} (line ${d.line}). Check whether the withdrawal was reversed.` },
      review_overdue: { title: () => "Past its review date", text: (d) => `${d.rev} was due for review on ${d.due} (${NF.format(d.months)} months ago · cycle ${NF.format(d.cycle)} months).` },
      reason_missing: { title: () => "No reason for the change", text: (d) => `${d.rev} does not say what changed or why (line ${d.line}). Later, nobody can explain why this version exists.` },
      status_unknown: { title: () => "The status is unclear", text: (d) => `Line ${d.line} reads “${d.sample}”, which is neither in force, withdrawn, announced nor draft.` },
    },
    penaltyNote: (d) => `−${d1(d.penalty)} pts · ${NF.format(d.highDocs)} of ${NF.format(d.docs)} documents carry a high finding`,
    fixLost: (v) => `−${d1(v)} pts`,
    fixEmpty: "No points lost. What remains is checking whether copies were actually collected on the ground.",
    fixNote: (n) => `${NF.format(n)} to check`,
    next: {
      reg: "Give every line a document number, and settle one title per number.",
      revseq: "Fill the missing revision or renumber the register once. If a number repeats, move one to another number.",
      revorder: "Decide which is true — the date or the number — and correct the date of the later approval.",
      approval: "Record the approver and the approval date. If a document went out without sign-off, at least sign it off after the fact.",
      effective: "Set the effective date on or after approval. A document in force before approval has a shaky footing.",
      distribution: "Confirm only the current revision is out, and close old copies with a collection date. An empty addressee means nobody knows where copies went.",
      withdrawal: "Record when the withdrawn revision was collected, and check that a withdrawn document was not revised again.",
      review: "Review the documents past their date this month. Keep the review date apart from the revision date.",
    },
    mapNote: (n) => `${NF.format(n)} documents`,
    chainNote: (n) => `${NF.format(n)} revisions`,
    chainHint: (n) => (n ? `${NF.format(n)} revision rows shown. “Fix” means that row carries a high finding.` : "—"),
    verdict: { ok: "ok", high: "fix", med: "check", low: "note" },
    band: {
      ready: "A register fit to use — what remains is checking collection on the ground",
      partial: "A register with places to fix — start with the high findings",
      poor: "A register without control — approval and collection first",
    },
    headers: { doc: "Document", title: "Title", rev: "Rev", date: "Revised", effective: "Effective", status: "Status", distribution: "Distribution", verdict: "Verdict" },
    report: (r) => {
      const lost = AXES.map((s) => ({ k: s.key, lost: s.max - r.axes[s.key] })).filter((x) => x.lost > 0.05).sort((a, b) => b.lost - a.lost);
      const top = r.docs[0];
      return [
        `${NF.format(r.stats.revisions)} revisions of ${NF.format(r.stats.docs)} documents were judged on eight signals, rules ${r.ruleDate}.`,
        `${NF.format(r.stats.active)} are in force, ${NF.format(r.stats.withdrawn)} withdrawn and ${NF.format(r.stats.distributed)} in-force revisions name an addressee; the document with most findings is ${top ? `${top.docNo} ${top.title} (${NF.format(top.findings)})` : "none"}.`,
        `${NF.format(r.findings.length)} kinds of finding were raised (${NF.format(r.stats.highCount)} high, ${NF.format(r.stats.medCount)} medium, ${NF.format(r.stats.lowCount)} low). From a signal total of ${d1(r.stats.rawScore)}, ${d1(r.stats.penalty)} points were deducted for the share of documents with a high finding, leaving ${r.score.toFixed(1)} ${r.grade}.`,
        lost.length ? `The signals that lost the most are ${lost.slice(0, 3).map((x) => `${AXES.find((s) => s.key === x.k).en} ${d1(x.lost)} pts`).join(" · ")}.` : "No signal lost points.",
        "This tool sees only the values written in the register. It cannot verify that paper copies were collected or which revision sits in a shelf. The rules follow Articles 6, 10, 11 and 17 of the Regulations on the Operation and Innovation of Administrative Affairs and ISO 9001:2015 7.5.3 (control of documented information).",
      ].filter(Boolean);
    },
    savedMd: "Markdown saved.",
    savedCsv: "CSV saved.",
    fileBig: "The file is over 2 MB. Paste only the part you need.",
    fileOk: (n) => `Read ${NF.format(n)} rows.`,
    fileError: "Could not read the file.",
  },
};

const t = T[EN ? "en" : "ko"];
const signalName = (key) => t.axes[key] || key;

function renderEmpty() {
  for (const id of ["#score", "#grade"]) $(id).textContent = "—";
  $("#gate").textContent = t.noDoc;
  $("#gate").dataset.pass = "0";
  for (const id of ["#c-high", "#c-med", "#c-low", "#k-docs", "#k-revs", "#k-active", "#k-withdrawn"]) $(id).textContent = "0";
  for (const id of ["#axis-bars", "#findings", "#fix-cards", "#fix-list", "#report-body", "#record-chart"]) $(id).innerHTML = "";
  $("#chain-table tbody").innerHTML = "";
  $("#map-note").textContent = "—";
  $("#chain-note").textContent = "—";
  $("#chain-hint").textContent = "—";
}

function run() {
  state = analyze($("#doc-text").value, {});
  render();
}

function render() {
  const r = state;
  if (!r || r.ok === false) {
    if (r && r.error === "header") $("#input-status").textContent = t.badHeader;
    else if (r && r.error === "empty") $("#input-status").textContent = t.emptyTable;
    renderEmpty();
    return;
  }
  $("#input-status").textContent = t.ready(r);
  $("#score").textContent = r.score.toFixed(1);
  $("#grade").textContent = r.grade;
  $("#grade").dataset.grade = r.grade;
  $("#score-note").textContent = t.scoreNote(r.ruleDate);
  $("#axes-note").textContent = t.axesNote(r.stats.rawScore);
  $("#penalty-note").textContent = t.penaltyNote(r.stats);
  $("#gate").textContent = t.band[r.band];
  $("#gate").dataset.pass = r.band === "ready" ? "1" : "0";
  $("#c-high").textContent = String(r.stats.highCount);
  $("#c-med").textContent = String(r.stats.medCount);
  $("#c-low").textContent = String(r.stats.lowCount);

  renderAxes(r);
  renderFindings(r);
  renderDocs(r);
  renderFixes(r);
  renderReport(r);
}

function renderAxes(r) {
  const box = $("#axis-bars");
  box.innerHTML = "";
  for (const s of AXES) {
    const v = r.axes[s.key];
    const row = document.createElement("div");
    row.className = "axis";
    row.dataset.on = v >= s.max * 0.9 ? "1" : "0";
    const name = document.createElement("span");
    name.className = "axis__name";
    name.textContent = signalName(s.key);
    const track = document.createElement("span");
    track.className = "axis__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, (v / s.max) * 100))}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "axis__val";
    val.textContent = `${v.toFixed(1)} / ${s.max}`;
    row.append(name, track, val);
    box.appendChild(row);
  }
}

function findingText(f) {
  const c = t.code[f.code] || { title: () => f.code, text: () => "" };
  return { title: c.title(f.data || {}), text: c.text(f.data || {}) };
}

function renderFindings(r) {
  const box = $("#findings");
  box.innerHTML = "";
  const list = r.findings.filter((f) => filter === "all" || f.severity === filter);
  if (!list.length) {
    const li = document.createElement("li");
    li.className = "findings__empty";
    li.textContent = t.noFindings;
    box.appendChild(li);
    return;
  }
  for (const f of list) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.dataset.sev = f.severity;
    const badge = document.createElement("span");
    badge.className = "sev";
    badge.dataset.sev = f.severity;
    badge.textContent = t.sev[f.severity];
    const body = document.createElement("div");
    body.className = "finding__body";
    const head = document.createElement("div");
    head.className = "finding__head";
    const h = document.createElement("b");
    h.className = "finding__title";
    h.textContent = title;
    head.appendChild(h);
    if (f.records && f.records.length) {
      const where = document.createElement("span");
      where.className = "finding__line";
      const list2 = f.records.slice(0, 4).join(", ");
      where.textContent = `${list2}${f.records.length > 4 ? ` +${f.records.length - 4}` : ""}`;
      head.appendChild(where);
    }
    const p = document.createElement("p");
    p.className = "finding__text";
    p.textContent = text;
    body.append(head, p);
    li.append(badge, body);
    box.appendChild(li);
  }
}

function renderDocs(r) {
  const box = $("#record-chart");
  box.innerHTML = "";
  $("#map-note").textContent = t.mapNote(r.docs.length);
  const maxScale = Math.max(3, ...r.docs.map((p) => p.revisions));
  for (const p of r.docs) {
    const el = document.createElement("div");
    el.className = "srow";
    el.dataset.status = p.high ? "tight" : p.med ? "watch" : "ok";
    el.title = `${p.docNo} · ${p.title}`;
    const name = document.createElement("span");
    name.className = "srow__name";
    name.textContent = p.docNo;
    const track = document.createElement("span");
    track.className = "srow__track";
    const fill = document.createElement("i");
    fill.style.width = `${Math.max(0, Math.min(100, (p.revisions / maxScale) * 100))}%`;
    track.appendChild(fill);
    const val = document.createElement("span");
    val.className = "srow__val";
    val.textContent = `${NF.format(p.revisions)} · ${NF.format(p.findings)}`;
    el.append(name, track, val);
    box.appendChild(el);
  }

  $("#k-docs").textContent = NF.format(r.stats.docs);
  $("#k-revs").textContent = NF.format(r.stats.revisions);
  $("#k-active").textContent = NF.format(r.stats.active);
  $("#k-withdrawn").textContent = NF.format(r.stats.withdrawn);

  const tb = $("#chain-table tbody");
  tb.innerHTML = "";
  $("#chain-note").textContent = t.chainNote(r.rows.length);
  $("#chain-hint").textContent = t.chainHint(r.rows.length);
  for (const d of r.rows) {
    const cells = [
      [d.docNo, "name"],
      [d.rev, "num"],
      [d.date, "num"],
      [d.effective || "—", d.effective ? "num" : ""],
      [t.status[d.status] || d.statusRaw || "—", d.status === "withdrawn" ? "bad" : d.status === "active" ? "ok" : ""],
      [d.distribution || "—", d.distribution ? "" : "bad"],
      [d.sev ? t.verdict[d.sev] : t.verdict.ok, d.sev === "high" ? "bad" : d.sev ? "" : "ok"],
    ];
    const tr = document.createElement("tr");
    for (const [text, cls] of cells) {
      const td = document.createElement("td");
      td.textContent = text;
      if (cls === "num") td.className = "num";
      else if (cls === "name") td.className = "name";
      else if (cls === "bad") td.dataset.k = "bad";
      else if (cls === "ok") td.dataset.k = "ok";
      tr.appendChild(td);
    }
    tb.appendChild(tr);
  }
}

function renderFixes(r) {
  const box = $("#fix-cards");
  box.innerHTML = "";
  const ranked = AXES.map((s) => ({ s, lost: Math.round((s.max - r.axes[s.key]) * 10) / 10 })).sort((x, y) => y.lost - x.lost);
  const top = ranked.filter((x) => x.lost > 0.05).slice(0, 3);
  if (!top.length) {
    const p = document.createElement("p");
    p.className = "hint";
    p.textContent = t.fixEmpty;
    box.appendChild(p);
  }
  top.forEach(({ s, lost }, i) => {
    const card = document.createElement("article");
    card.className = "fixcard";
    const num = document.createElement("span");
    num.className = "fixcard__num";
    num.textContent = String(i + 1).padStart(2, "0");
    const h = document.createElement("h3");
    h.textContent = signalName(s.key);
    const lostEl = document.createElement("span");
    lostEl.className = "fixcard__lost";
    lostEl.textContent = t.fixLost(lost);
    const next = document.createElement("p");
    next.className = "fixcard__next";
    next.textContent = t.next[s.key];
    card.append(num, h, lostEl, next);
    box.appendChild(card);
  });

  const ol = $("#fix-list");
  ol.innerHTML = "";
  for (const f of r.findings.slice(0, 12)) {
    const { title, text } = findingText(f);
    const li = document.createElement("li");
    li.textContent = `${title} — ${text}`;
    ol.appendChild(li);
  }
  $("#fix-note").textContent = t.fixNote(r.findings.length);
}

function renderReport(r) {
  const ol = $("#report-body");
  ol.innerHTML = "";
  for (const line of t.report(r)) {
    const li = document.createElement("li");
    li.textContent = line;
    ol.appendChild(li);
  }
}

function reportText() {
  if (!state || state.ok === false) return "";
  return t.report(state).map((l, i) => `${i + 1}. ${l}`).join("\n");
}

function download(name, text, type) {
  const blob = new Blob([text], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function copyText(text, statusEl) {
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = EN ? "Copied." : "복사했습니다.";
  } catch (e) {
    statusEl.textContent = EN ? "Could not copy. Select the text and copy it yourself." : "복사하지 못했습니다. 문장을 골라 직접 복사해 주세요.";
  }
}

function useSample(kind, focus = true) {
  $("#doc-text").value = sample(kind, EN ? "en" : "ko");
  run();
  if (focus) $("#doc-text").focus({ preventScroll: true });
}

function wire() {
  $("#run-btn").addEventListener("click", run);
  $("#clear-btn").addEventListener("click", () => {
    $("#doc-text").value = "";
    state = null;
    renderEmpty();
    $("#input-status").textContent = t.empty;
    $("#doc-text").focus();
  });
  $("#sample-bad").addEventListener("click", () => useSample("bad"));
  $("#sample-bad-2").addEventListener("click", () => useSample("bad"));
  $("#sample-clean").addEventListener("click", () => useSample("clean"));

  $("#file-input").addEventListener("change", async (e) => {
    const file = (e.target.files || [])[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      $("#input-status").textContent = t.fileBig;
      return;
    }
    try {
      const text = await file.text();
      $("#doc-text").value = text;
      $("#input-status").textContent = t.fileOk(text.split(/\r?\n/).filter((l) => l.trim()).length - 1);
      run();
    } catch (err) {
      $("#input-status").textContent = t.fileError;
    }
  });

  $$(".seg").forEach((b) => {
    b.addEventListener("click", () => {
      filter = b.dataset.sev;
      $$(".seg").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      if (state && state.ok !== false) renderFindings(state);
    });
  });

  $("#copy-report").addEventListener("click", () => copyText(reportText(), $("#report-status")));
  $("#export-md").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    const md = `# ${EN ? "Document control verdict — Revline" : "문서 개정·배포 판정 — Revline"}\n\n` + t.report(state).map((l) => `- ${l}`).join("\n") + "\n";
    download("revline-report.md", md, "text/markdown;charset=utf-8");
    $("#report-status").textContent = t.savedMd;
  });
  $("#export-csv").addEventListener("click", () => {
    if (!state || state.ok === false) return;
    download("revline-register.csv", toCsv(state, EN ? "en" : "ko"), "text/csv;charset=utf-8");
    $("#report-status").textContent = t.savedCsv;
  });
  $("#print-report").addEventListener("click", () => window.print());
}

wire();
useSample("bad", false);
