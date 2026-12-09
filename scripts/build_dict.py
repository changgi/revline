#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Revline 영문 사전을 만든다(키 = 화면에 보이는 한국어 그대로).

  python3 scripts/build_dict.py     → data/i18n-ko-en.json
"""
from __future__ import annotations

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]

DICT = {
    "__title_en": "Revline — which revision is in force",
    "__meta": {
        "og:locale": "en_US",
        "og:title": "Which revision is in force",
        "og:description": "Paste a document revision and distribution register and Revline judges it on registration, revision numbering, revision dates, approval, effective date, distribution control, collection of withdrawn copies and review cycle — with the revision that no longer holds pointed out by row. The register is never sent.",
        "twitter:title": "Revline — which revision is in force",
        "twitter:description": "A revision in force before approval, an old copy never collected, a document revised after withdrawal — by row. In the browser only.",
        "description": "Judge a document revision register on registration, revision numbering, revision dates, approval, effective date, distribution control, collection and review cycle, and see which revision no longer holds, by row. The register never leaves the browser.",
    },
    "__css": "",
    # ── 머리말 · 내비 ─────────────────────────────────────────────
    "Revline 홈": "Revline home",
    "문서 개정·배포 판정": "Document control check",
    "주요 섹션": "Main sections",
    "대장": "Register",
    "판정": "Verdict",
    "문서": "Documents",
    "할 일": "To do",
    "보고서": "Report",
    "기준": "Rules",
    "대장 넣기로 바로 가기": "Skip to the register",
    # ── 히어로 ───────────────────────────────────────────────────
    "이 문서는": "Which revision",
    "어느 판이 유효한가": "is in force",
    "문서 개정·배포 대장을 그대로 넣으면 문서마다 여덟 신호 — 등록번호, 개정번호의 연속, 개정일의 정합, 승인, 시행일, 배포 통제, 폐지본 회수, 검토 주기 — 를 견주어 유효하지 않은 판을 행 번호로 짚습니다. 승인 전에 시행된 판, 회수되지 않은 구본, 폐지된 뒤에 다시 개정된 문서가 있으면 그 대장은 이미 현장과 어긋나 있습니다. 대장은 저장되지도 전송되지도 않습니다.": "Paste a document revision and distribution register as it is: for each document eight signals — the registration number, the continuity of revision numbers, the order of revision dates, approval, the effective date, distribution control, collection of withdrawn copies, and the review cycle — are compared, and the revisions that no longer hold are pointed out by row. If a revision took effect before approval, an old copy was never collected, or a withdrawn document was revised again, the register has already parted ways with the shelf. The register is neither stored nor sent.",
    "바로 판정하기": "Judge the sample",
    "내 대장 넣기": "Try my own register",
    "판정 기준": "Verdict rules",
    "판정 신호": "decision signals",
    "표본 문서": "sample documents",
    "개정": "revisions",
    "전송": "sent",
    "표본 · 한빛기록원 2026년 문서 개정 대장": "Sample · Hanbit Records Centre, 2026 document register",
    "13종 · 24개정 · 지적 16건": "13 documents · 24 revisions · 16 findings",
    "지적 16건": "16 findings",
    "등록·번호": "Register",
    "개정 번호": "Revision line",
    "승인": "Approval",
    "폐지·회수": "Withdrawal",
    "Rev.1 미회수": "Rev.1 not collected",
    "승인 전 시행": "in force before approval",
    "폐지 미회수": "withdrawn, not collected",
    "높은 지적": "high findings",
    "검토 지남": "past review",
    "높음 문서": "documents with high",
    "높음": "High",
    # ── 01 대장 ──────────────────────────────────────────────────
    "01 — 대장": "01 — Register",
    "개정 대장을 그대로 넣으세요": "Paste the revision register as it is",
    "머리글 한 줄과 개정 한 건마다 한 줄이면 됩니다. 쉼표와 탭을 모두 받고, 엑셀에서 복사한 표를 그대로 붙여넣어도 됩니다. 문서번호가 같은 줄끼리 한 문서로 묶어 개정일과 개정번호 차례로 읽습니다. 대장은 브라우저 안에서만 읽습니다.": "One header line and one line per revision is enough. Commas and tabs both work, and a table copied from a spreadsheet pastes as is. Lines with the same document number are read as one document, in revision date and number order. The register is read in the browser only.",
    "문서 개정·배포 대장": "Document revision and distribution register",
    "대장 파일 고르기": "Choose a register file",
    "표본 — 통제가 서지 않은 대장": "Sample — a register without control",
    "표본 — 잘 관리된 대장": "Sample — a well-kept register",
    "판정하기": "Judge",
    "비우기": "Clear",
    "머리글 예 — 문서번호, 문서명, 개정번호, 개정일, 승인일, 승인자, 시행일, 상태, 배포처, 회수일, 검토주기, 검토일, 개정사유. 열 이름이 조금 달라도 알아보고, 없는 열은 건너뜁니다. 상태는 시행·폐지·예고·초안 가운데 하나로 적으면 됩니다.": "Header example — document, title, revision, revision date, approval date, approver, effective date, status, distribution, collection date, review cycle, review date, reason. Column names may differ slightly; absent columns are skipped. Write the status as one of in force, withdrawn, announced or draft.",
    # ── 02 판정 ──────────────────────────────────────────────────
    "02 — 판정": "02 — Verdict",
    "이 대장은 현장과 맞는가": "Does this register match the shelf",
    "신호별 점수는 문서와 개정마다의 충족 비율을 합한 값입니다. 여기에 높은 지적이 붙은 문서의 비율만큼 감점을 적용합니다 — 한 문서라도 유효한 판을 말할 수 없다면 나머지가 좋아도 그 대장을 믿을 수 없기 때문입니다. 점수와 별도로, 높은 지적은 다음 배포 전에 반드시 고칩니다.": "Each signal score sums the pass rate across documents and revisions. A deduction is then applied for the share of documents carrying a high finding — a register one document cannot vouch for cannot be trusted just because the rest look good. Apart from the score, every high finding must be fixed before the next distribution.",
    "문서 통제 점수": "Document control score",
    "보통": "Medium",
    "낮음": "Low",
    "여덟 신호": "Eight signals",
    "발견한 것": "What was found",
    "전체": "All",
    # ── 03 문서와 판 ─────────────────────────────────────────────
    "03 — 문서와 판": "03 — Documents and revisions",
    "어느 문서가 어긋나고, 어느 판이 남았나": "Which document is out of line, and which revision is still out",
    "막대 하나가 문서 한 종이고, 길이는 그 문서의 개정 수입니다. 막대 옆 숫자는 개정 수와 지적 수입니다. 붉은 막대는 높은 지적이 붙은 문서입니다. 표는 개정 한 건마다 개정일·시행일·상태·배포처와 그 행의 판정을 보여 줍니다 — ‘고침’이 붙은 행은 그 판의 효력을 지금 설명할 수 없다는 뜻입니다.": "Each bar is one document and its length is that document's revision count. The number beside the bar is revisions and findings. A red bar is a document with a high finding. The table shows, for every revision, the revision date, effective date, status and distribution with that row's verdict — “fix” means the standing of that revision cannot be explained today.",
    "시행 중": "in force",
    "폐지": "withdrawn",
    "문서별 개정과 지적": "Revisions and findings by document",
    "지적 없음 또는 낮음": "no finding or low",
    "보통 지적": "medium findings",
    "문서·개정별 대장": "Revision register",
    "문서번호": "Document",
    "개정일": "Revised",
    "시행일": "Effective",
    "상태": "Status",
    "배포처": "Distribution",
    # ── 04 할 일 ─────────────────────────────────────────────────
    "04 — 할 일": "04 — To do",
    "이번에 바꿀 세 가지": "Three things to change now",
    "점수를 가장 많이 잃은 신호부터 정합니다. 새 문서를 만드는 것이 아니라 이미 나간 판을 닫는 일이 먼저입니다 — 회수일 한 칸과 승인일 한 칸이 대개 가장 큰 구멍을 메웁니다. 고친 뒤 같은 대장을 다시 넣어 점수와 회수 상태가 어떻게 움직이는지 남기세요.": "Start with the signal that lost the most. Closing revisions already sent out comes before writing anything new — one collection date and one approval date usually fill the largest holes. After fixing, put the same register back in and record how the score and the collection state moved.",
    "확인 목록": "Checklist",
    # ── 05 보고서 ────────────────────────────────────────────────
    "05 — 보고서": "05 — Report",
    "숫자에 조건을 붙여": "Numbers with their conditions",
    "문장마다 그 숫자가 나온 조건(문서 수, 개정 수, 적용한 규칙과 그 근거)을 함께 적습니다. 이 보고서는 대장을 대신 고치지 않고, 감사 대비 점검과 다음 개정 회의에 올릴 근거만 남깁니다.": "Every sentence carries the conditions behind its number — how many documents, how many revisions, which rules and on what basis. This report does not fix the register; it leaves only the grounds for an audit check and the next revision meeting.",
    "문장 복사": "Copy sentences",
    "Markdown 저장": "Save Markdown",
    "CSV 저장": "Save CSV",
    "인쇄 · PDF": "Print · PDF",
    # ── 06 기준 ──────────────────────────────────────────────────
    "06 — 기준": "06 — Rules",
    "무엇을 세고, 무엇은 세지 않는가": "What is counted, and what is not",
    "결재가 성립을 만들고, 등록이 존재를 만든다": "Sign-off creates the document; registration records it",
    "「행정업무의 운영 및 혁신에 관한 규정」 제6조는 문서가 결재권자의 서명 결재로 성립한다고 정하고, 제11조는 문서를 생산하면 지체 없이 생산등록번호를 부여해 등록하라고 정합니다. 제17조는 결재받은 문서의 일부를 고칠 때 재작성해 다시 결재받도록 합니다. 그래서 이 도구는 승인일·승인자가 비어 있는 판, 승인일보다 앞선 시행일, 개정번호가 건너뛴 대장을 높은 지적으로 봅니다.": "Article 6 of the Regulations on the Operation and Innovation of Administrative Affairs provides that a document is established by the signed approval of the approving officer; Article 11 requires a production registration number and registration without delay once a document is produced; Article 17 requires a document to be rewritten and approved again when part of an approved document is changed. Revline therefore treats a revision with no approval date or approver, an effective date earlier than approval, and a register with skipped revision numbers as high findings.",
    "유효한 판은 하나이고, 나머지는 회수되어야 한다": "One revision is in force; the rest must be collected",
    "ISO 9001:2015 7.5.3은 문서화된 정보의 배포·접근·검색·사용과 변경 통제, 보존과 처분을 요구합니다. 문서 한 종의 최신 시행본보다 앞선 판이 배포처에 남아 있고 회수일이 없으면, 현장에는 지금 효력이 없는 판이 돌아다닙니다. 폐지로 적은 판에 회수일이 없는 경우와 폐지 뒤에 다시 개정한 경우도 같은 축에서 봅니다.": "ISO 9001:2015 7.5.3 requires control of the distribution, access, retrieval and use of documented information, control of changes, and retention and disposition. If a revision older than the current in-force version remains at an addressee with no collection date, a version with no standing is circulating on the shelf. A withdrawn revision with no collection date, and a document revised after withdrawal, are read on the same axis.",
    "검토 주기는 문서마다 다르고, 없으면 2년으로 본다": "The review cycle differs by document; without one, two years",
    "검토 주기는 대장의 검토주기 값을 읽고(‘1년’, ‘24개월’ 등), 비어 있으면 2년을 적용합니다. 기준일은 개정일과 검토일 가운데 늦은 날이고, 그 날부터 주기가 지난 문서를 검토 지남으로 봅니다. 이미 폐지로 닫힌 문서는 검토 대상에서 뺍니다.": "The review cycle is read from the register (“1 year”, “24 months”), and two years applies when it is blank. The reference date is the later of the revision date and the review date, and a document past its cycle from that date counts as overdue. A document already closed as withdrawn is left out of review.",
    "이 도구는 대장에 적힌 값만 봅니다. 종이 배포본이 실제로 회수되었는지, 문서함과 공유 드라이브에 어떤 판이 꽂혀 있는지, 결재가 위임전결로 처리되었는지는 확인하지 못합니다. 기관의 문서관리 규정이 이 기준과 다르면 기관 규정을 먼저 따르세요.": "This tool sees only the values written in the register. It cannot verify that paper copies were actually collected, which revision sits in a cabinet or shared drive, or whether approval was delegated. If your institution's document rules differ from these standards, follow the institution first.",
    # ── 바닥글 ───────────────────────────────────────────────────
    "문서 개정·배포 대장을 등록번호·개정번호·개정일·승인·시행일·배포 통제·폐지 회수·검토 주기의 여덟 신호로 판정하고, 유효하지 않은 판을 행 번호로 짚는 정적 페이지입니다. 대장을 저장하거나 어디로 보내지 않습니다.": "A static page that judges a document revision and distribution register on eight signals — registration, revision numbering, revision dates, approval, effective date, distribution control, collection of withdrawn copies and review cycle — and points out the revisions that no longer hold, by row. It neither stores the register nor sends it anywhere.",
    "바닥글 링크": "Footer links",
    "GitHub 저장소": "GitHub repository",
    "사용 안내": "Guide",
    "MIT 라이선스": "MIT licence",
    "만든 사람": "Made by",
    "© 2026 송창기 · MIT License · 개인정보 처리 없음(no server)": "© 2026 Song Chang-gi · MIT License · no personal data processed (no server)",
    "버전": "version",
    "· 외부 CDN 0 · 정적 페이지": "· 0 external CDNs · static page",
    # ── 속성 ─────────────────────────────────────────────────────
    "표본 문서 개정 대장의 판정 요약": "Verdict summary of the sample register",
    "여덟 신호 가운데 넷": "Four of the eight signals",
    "심각도 필터": "Severity filter",
    # ── 본문 밖 ───────────────────────────────────────────────────
    "이 도구는 브라우저에서 대장을 셉니다. JavaScript를 켜 주세요.": "This tool counts the register in your browser. Please turn on JavaScript.",
}


def main() -> int:
    out = ROOT / "data" / "i18n-ko-en.json"
    out.write_text(json.dumps(DICT, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"{out.relative_to(ROOT)} — {len(DICT)} keys")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
