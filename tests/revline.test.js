import test from "node:test";
import assert from "node:assert/strict";
import { analyze, parseDate, parseRevision, parseStatus, parseCycle, parseTable, toCsv, AXES } from "../assets/revline.js";
import { sample } from "../data/samples.js";

const run = (text, opts = {}) => analyze(text, { today: "2026-12-09T23:59:59+09:00", ...opts });
const HEAD = "문서번호,문서명,개정번호,개정일,승인일,승인자,시행일,상태,배포처,회수일,검토주기,검토일,개정사유\n";

test("the uncontrolled register fails and names the places", () => {
  const r = run(sample("bad", "ko"));
  assert.equal(r.ok, true);
  assert.equal(r.score, 61);
  assert.equal(r.grade, "D");
  assert.equal(r.band, "poor");
  const codes = new Set(r.findings.map((f) => f.code));
  for (const c of ["rev_gap", "approval_missing", "effective_before_approval", "stale_distributed", "withdrawal_uncollected", "revision_after_withdrawal", "distribution_missing", "rev_dup", "review_overdue", "doc_name_conflict", "rev_date_invalid", "doc_missing_no"]) {
    assert.ok(codes.has(c), c);
  }
  assert.equal(r.stats.docs, 13);
  assert.equal(r.stats.revisions, 24);
  assert.equal(r.stats.active, 22);
  assert.equal(r.stats.withdrawn, 2);
  assert.equal(r.findings.length, 16);
  assert.equal(r.stats.highCount, 9);
  assert.equal(r.stats.medCount, 6);
  assert.equal(r.stats.lowCount, 1);
});

test("a well-kept register scores 100 and leaves no finding", () => {
  const r = run(sample("clean", "ko"));
  assert.equal(r.score, 100);
  assert.equal(r.grade, "A");
  assert.equal(r.band, "ready");
  assert.equal(r.findings.length, 0);
  assert.equal(r.stats.docs, 6);
  assert.equal(r.rows.length, 9);
  assert.equal(r.stats.overdue, 0);
});

test("Korean and English editions of each sample agree", () => {
  for (const kind of ["bad", "clean"]) {
    const ko = run(sample(kind, "ko"));
    const en = run(sample(kind, "en"));
    assert.equal(ko.score, en.score, kind);
    assert.deepEqual(ko.axes, en.axes, kind);
    assert.equal(ko.findings.length, en.findings.length, kind);
    assert.equal(ko.stats.docs, en.stats.docs, kind);
  }
});

test("revision labels are read in every form the register uses", () => {
  assert.equal(parseRevision("Rev.2").num, 2);
  assert.equal(parseRevision("제2차").num, 2);
  assert.equal(parseRevision("2.0").num, 2);
  assert.equal(parseRevision("B").num, 2);
  assert.equal(parseRevision("v10").num, 10);
  assert.equal(parseRevision("개정 없음"), null);
});

test("status words are read in Korean and English", () => {
  assert.equal(parseStatus("시행"), "active");
  assert.equal(parseStatus("폐지"), "withdrawn");
  assert.equal(parseStatus("예고"), "announced");
  assert.equal(parseStatus("초안"), "draft");
  assert.equal(parseStatus("In force"), "active");
  assert.equal(parseStatus("Withdrawn"), "withdrawn");
  assert.equal(parseStatus("모름"), "unknown");
});

test("a review cycle is read as months", () => {
  assert.equal(parseCycle("1년"), 12);
  assert.equal(parseCycle("24개월"), 24);
  assert.equal(parseCycle("2 years"), 24);
  assert.equal(parseCycle(""), null);
});

test("dates are read and impossible dates rejected", () => {
  assert.equal(parseDate("2026-12-09"), Date.UTC(2026, 11, 9));
  assert.equal(parseDate("2026.5.1"), Date.UTC(2026, 4, 1));
  assert.equal(parseDate("2026년 5월 1일"), Date.UTC(2026, 4, 1));
  assert.equal(parseDate("2026-13-05"), null);
});

test("a header without a revision date is refused", () => {
  const r = run("문서번호,문서명,개정번호,상태\nHB-1,규정,Rev.1,시행\n");
  assert.equal(r.ok, false);
  assert.equal(r.error, "header");
  assert.ok(r.missing.includes("revisionDate"));
});

test("an empty register is refused", () => {
  assert.equal(run("").error, "empty");
  assert.equal(run(HEAD).error, "empty");
});

test("a skipped revision number is a medium finding", () => {
  const text = HEAD +
    "HB-1,규정,Rev.1,2026-01-05,2026-01-02,김,2026-01-10,시행,전 부서,,2년,2026-06-01,제정\n" +
    "HB-1,규정,Rev.3,2026-06-05,2026-06-02,김,2026-06-10,시행,전 부서,,2년,,항목 추가\n";
  const r = run(text);
  const f = r.findings.find((x) => x.code === "rev_gap");
  assert.ok(f);
  assert.equal(f.severity, "med");
  assert.deepEqual(f.data, { from: 1, to: 3 });
});

test("a revision in force before approval is high", () => {
  const text = HEAD +
    "HB-2,지침,Rev.1,2026-03-02,2026-03-10,박,2026-03-05,시행,전 부서,,1년,2026-06-01,제정\n";
  const r = run(text);
  const f = r.findings.find((x) => x.code === "effective_before_approval");
  assert.ok(f);
  assert.equal(f.severity, "high");
  assert.equal(f.data.date, "2026-03-05");
  assert.equal(f.data.approval, "2026-03-10");
});

test("an older revision still out is high, a collected one is not", () => {
  const base = (collected) => HEAD +
    `HB-3,절차,Rev.1,2025-01-05,2025-01-02,이,2025-01-10,시행,기록관리과,${collected},2년,2025-06-01,제정\n` +
    "HB-3,절차,Rev.2,2026-01-05,2026-01-02,이,2026-01-10,시행,기록관리과,,2년,,개정\n";
  const open = run(base(""));
  assert.ok(open.findings.some((f) => f.code === "stale_distributed"));
  const closed = run(base("2026-01-20"));
  assert.ok(!closed.findings.some((f) => f.code === "stale_distributed"));
  assert.equal(closed.score, 100);
});

test("a withdrawn revision without a collection date is high", () => {
  const text = HEAD +
    "HB-4,규칙,Rev.1,2025-01-05,2025-01-02,정,2025-01-10,폐지,전 부서,,2년,2025-06-01,통합\n";
  const r = run(text);
  const f = r.findings.find((x) => x.code === "withdrawal_uncollected");
  assert.ok(f);
  assert.equal(f.severity, "high");
});

test("a review past its cycle is flagged, and a closed document is not", () => {
  const open = run(HEAD + "HB-5,지침,Rev.1,2024-01-05,2024-01-02,최,2024-01-10,시행,전 부서,,1년,2024-02-01,제정\n");
  const f = open.findings.find((x) => x.code === "review_overdue");
  assert.ok(f);
  assert.equal(f.severity, "med");
  assert.equal(f.data.due, "2025-02-01");

  const closed = run(HEAD +
    "HB-6,지침,Rev.1,2022-01-05,2022-01-02,최,2022-01-10,시행,전 부서,,1년,,제정\n" +
    "HB-6,지침,Rev.2,2023-01-05,2023-01-02,최,2023-01-10,폐지,전 부서,2023-02-01,1년,,폐지\n");
  assert.ok(!closed.findings.some((x) => x.code === "review_overdue"));
});

test("the same revision twice is high and counted once", () => {
  const text = HEAD +
    "HB-7,규정,Rev.1,2025-01-05,2025-01-02,강,2025-01-10,시행,계약팀,2026-01-20,2년,,제정\n" +
    "HB-7,규정,Rev.1,2026-01-05,2026-01-02,강,2026-01-10,시행,계약팀,,2년,,개정\n";
  const r = run(text);
  const f = r.findings.find((x) => x.code === "rev_dup");
  assert.ok(f);
  assert.equal(f.severity, "high");
  assert.equal(f.data.firstLine, 2);
  assert.equal(f.data.line, 3);
});

test("the CSV export follows the language", () => {
  const r = run(sample("clean", "ko"));
  const ko = toCsv(r, "ko");
  const en = toCsv(r, "en");
  assert.ok(ko.startsWith("문서번호,문서명,개정"));
  assert.ok(en.startsWith("document,title,revision"));
  assert.equal(ko.trim().split("\n").length, en.trim().split("\n").length);
  assert.equal(ko.trim().split("\n").length, r.rows.length + 1);
});

test("the eight signals add up to one hundred", () => {
  assert.equal(AXES.length, 8);
  assert.equal(AXES.reduce((a, s) => a + s.max, 0), 100);
});
