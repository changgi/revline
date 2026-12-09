/*!
 * samples.js — Revline 표본 문서 개정·배포 대장. 한빛기록원의 가상 대장이다. 가상 기관·가상 문서.
 */
const H_KO = "문서번호,문서명,개정번호,개정일,승인일,승인자,시행일,상태,배포처,회수일,검토주기,검토일,개정사유\n";

const KO = {
  bad: H_KO +
    "HB-001,문서관리 규정,Rev.1,2024-03-02,2024-02-26,김규식,2024-03-05,시행,전 부서,,2년,2025-11-20,제정\n" +
    "HB-001,문서관리 규정,Rev.2,2025-04-10,2025-04-03,김규식,2025-04-15,시행,전 부서,2026-05-02,2년,2025-11-20,서식 개정\n" +
    "HB-001,문서관리 규정,Rev.4,2026-03-11,2026-03-04,김규식,2026-03-16,시행,전 부서,,2년,,결재선 변경\n" +
    "HB-002,개인정보 처리지침,Rev.1,2024-06-01,,,2024-06-01,시행,개인정보팀,2026-05-25,3년,,제정\n" +
    "HB-002,개인정보 처리지침,Rev.2,2026-05-08,2026-05-20,박은주,2026-05-15,시행,전 부서,2026-06-01,3년,,보유기간 정비\n" +
    "HB-003,기록물 이관 절차,Rev.1,2024-01-15,2024-01-10,이정학,2024-01-20,시행,기록관리과,2025-03-01,3년,,제정\n" +
    "HB-003,기록물 이관 절차,Rev.2,2023-11-02,2023-10-25,이정학,2023-11-10,시행,기록관리과,2024-01-31,2년,,절차 단축\n" +
    "HB-004,보존환경 점검 지침,Rev.1,2023-08-01,2023-07-25,최윤정,2023-08-05,시행,보존과학과,2025-09-10,1년,2024-07-30,제정\n" +
    "HB-004,보존환경 점검 지침,Rev.2,2025-09-01,2025-08-26,최윤정,2025-09-05,시행,보존과학과,,1년,2025-08-28,측정 항목 추가\n" +
    "HB-005,열람실 운영 규칙,Rev.1,2023-05-10,2023-05-04,정하늘,2023-05-15,시행,전 부서,,2년,,제정\n" +
    "HB-005,열람실 운영 규칙,Rev.2,2024-05-20,2024-05-14,정하늘,2024-05-25,폐지,전 부서,,2년,,규정 통합\n" +
    "HB-006,전자문서 서식 관리 지침,Rev.1,2024-09-02,,,2024-09-06,시행,전 부서,2026-02-15,2년,,제정\n" +
    "HB-006,전자문서 서식 관리 지침,Rev.2,2026-02-03,2026-01-28,,2026-02-09,시행,전 부서,2026-03-02,2년,,서식 개정\n" +
    "HB-007,재난 대응 매뉴얼,Rev.1,2022-10-01,2022-09-20,한상우,2022-10-05,폐지,비상대응팀,2023-03-02,1년,,전면 개편\n" +
    "HB-007,재난 대응 매뉴얼,Rev.2,2023-02-14,2023-02-07,한상우,2023-02-20,시행,비상대응팀,,1년,2026-09-01,전면 개편\n" +
    "HB-008,발간물 배포 규정,Rev.1,2025-01-06,2024-12-30,윤지아,2025-01-10,시행,,,2년,2025-12-15,제정\n" +
    "HB-009,교육 운영 지침,Rev.1,2026-13-05,2026-04-01,서민호,2026-04-08,시행,교육지원과,,1년,,제정\n" +
    "HB-010,용역 계약 관리 지침,Rev.1,2024-02-05,2024-01-30,강태호,2024-02-12,시행,계약팀,2025-02-20,2년,,제정\n" +
    "HB-010,용역 계약 관리 지침,Rev.1,2025-02-18,2025-02-11,강태호,2025-02-24,시행,계약팀,,2년,,개정\n" +
    "HB-011,정보공개 처리 지침,Rev.1,2023-04-03,2023-03-28,문세영,2023-04-10,시행,민원서비스과,,1년,2023-04-05,제정\n" +
    "HB-012,위임전결 규칙,Rev.1,2025-06-02,2025-05-27,백서준,2025-06-09,시행,전 부서,2026-07-01,2년,,제정\n" +
    "HB-012,위임전결 규칙,Rev.2,2026-06-15,2026-06-09,백서준,2026-06-22,시행,전 부서,,2년,,\n" +
    "HB-013,기록물 보존 지침,Rev.1,2025-03-03,2025-02-25,임하준,2025-03-10,시행,보존정책과,2026-03-20,3년,,제정\n" +
    "HB-013,기록물 보존 기준,Rev.2,2026-03-02,2026-02-24,임하준,2026-03-09,시행,보존정책과,2026-04-01,3년,,항목 정비\n" +
    ",복무 관리 규정,Rev.1,2021-03-01,2021-02-20,이현수,2021-03-05,폐지,총무과,,2년,,제정\n",
  clean: H_KO +
    "HB-101,기록물 관리 규정,Rev.1,2023-02-06,2023-01-30,김규식,2023-02-13,시행,전 부서,2026-01-26,2년,2025-12-01,제정\n" +
    "HB-101,기록물 관리 규정,Rev.2,2026-01-12,2026-01-05,김규식,2026-01-19,시행,전 부서,,2년,2026-01-20,서식 정비\n" +
    "HB-102,개인정보 처리지침,Rev.1,2024-05-07,2024-04-29,박은주,2024-05-14,시행,전 부서,,3년,2026-06-02,제정\n" +
    "HB-103,기록물 이관 절차,Rev.1,2025-02-10,2025-02-03,이정학,2025-02-17,시행,기록관리과,2026-11-23,2년,2026-11-16,제정\n" +
    "HB-103,기록물 이관 절차,Rev.2,2026-11-09,2026-11-02,이정학,2026-11-16,시행,기록관리과,,2년,,이관 주기 조정\n" +
    "HB-104,보존환경 점검 지침,Rev.1,2026-03-09,2026-03-02,최윤정,2026-03-16,시행,보존과학과,,1년,2026-09-14,제정\n" +
    "HB-105,열람실 운영 규칙,Rev.1,2024-08-05,2024-07-29,정하늘,2024-08-12,시행,전 부서,2026-08-03,2년,2026-07-20,제정\n" +
    "HB-105,열람실 운영 규칙,Rev.2,2026-07-13,2026-07-06,정하늘,2026-07-20,폐지,전 부서,2026-08-03,2년,,열람 규정 통합\n" +
    "HB-106,재난 대응 매뉴얼,Rev.1,2025-11-03,2025-10-27,한상우,2025-11-10,시행,비상대응팀,,1년,2026-10-26,제정\n",
};

const H_EN = "document,title,revision,revision_date,approval_date,approver,effective_date,status,distribution,collected_date,review_cycle,reviewed_date,reason\n";

const EN = {
  bad: H_EN +
    "HB-001,Document control rules,Rev.1,2024-03-02,2024-02-26,Kim Gyusik,2024-03-05,In force,All divisions,,2 years,2025-11-20,Established\n" +
    "HB-001,Document control rules,Rev.2,2025-04-10,2025-04-03,Kim Gyusik,2025-04-15,In force,All divisions,2026-05-02,2 years,2025-11-20,Form revised\n" +
    "HB-001,Document control rules,Rev.4,2026-03-11,2026-03-04,Kim Gyusik,2026-03-16,In force,All divisions,,2 years,,Approval line changed\n" +
    "HB-002,Privacy guidance,Rev.1,2024-06-01,,,2024-06-01,In force,Privacy team,2026-05-25,3 years,,Established\n" +
    "HB-002,Privacy guidance,Rev.2,2026-05-08,2026-05-20,Park Eunju,2026-05-15,In force,All divisions,2026-06-01,3 years,,Retention revised\n" +
    "HB-003,Transfer procedure,Rev.1,2024-01-15,2024-01-10,Lee Jeonghak,2024-01-20,In force,Records division,2025-03-01,3 years,,Established\n" +
    "HB-003,Transfer procedure,Rev.2,2023-11-02,2023-10-25,Lee Jeonghak,2023-11-10,In force,Records division,2024-01-31,2 years,,Procedure shortened\n" +
    "HB-004,Storage environment checks,Rev.1,2023-08-01,2023-07-25,Choi Yunjung,2023-08-05,In force,Preservation division,2025-09-10,1 year,2024-07-30,Established\n" +
    "HB-004,Storage environment checks,Rev.2,2025-09-01,2025-08-26,Choi Yunjung,2025-09-05,In force,Preservation division,,1 year,2025-08-28,Measurement added\n" +
    "HB-005,Reading room rules,Rev.1,2023-05-10,2023-05-04,Jeong Haneul,2023-05-15,In force,All divisions,,2 years,,Established\n" +
    "HB-005,Reading room rules,Rev.2,2024-05-20,2024-05-14,Jeong Haneul,2024-05-25,Withdrawn,All divisions,,2 years,,Merged into another rule\n" +
    "HB-006,Electronic form guidance,Rev.1,2024-09-02,,,2024-09-06,In force,All divisions,2026-02-15,2 years,,Established\n" +
    "HB-006,Electronic form guidance,Rev.2,2026-02-03,2026-01-28,,2026-02-09,In force,All divisions,2026-03-02,2 years,,Forms revised\n" +
    "HB-007,Disaster response manual,Rev.1,2022-10-01,2022-09-20,Han Sangwoo,2022-10-05,Withdrawn,Emergency team,2023-03-02,1 year,,Full rewrite\n" +
    "HB-007,Disaster response manual,Rev.2,2023-02-14,2023-02-07,Han Sangwoo,2023-02-20,In force,Emergency team,,1 year,2026-09-01,Full rewrite\n" +
    "HB-008,Publication distribution rules,Rev.1,2025-01-06,2024-12-30,Yoon Jia,2025-01-10,In force,,,2 years,2025-12-15,Established\n" +
    "HB-009,Training operations guidance,Rev.1,2026-13-05,2026-04-01,Seo Minho,2026-04-08,In force,Training division,,1 year,,Established\n" +
    "HB-010,Contract management guidance,Rev.1,2024-02-05,2024-01-30,Kang Taeho,2024-02-12,In force,Contracts team,2025-02-20,2 years,,Established\n" +
    "HB-010,Contract management guidance,Rev.1,2025-02-18,2025-02-11,Kang Taeho,2025-02-24,In force,Contracts team,,2 years,,Revised\n" +
    "HB-011,Information disclosure guidance,Rev.1,2023-04-03,2023-03-28,Moon Seyoung,2023-04-10,In force,Citizen services,,1 year,2023-04-05,Established\n" +
    "HB-012,Delegation of authority,Rev.1,2025-06-02,2025-05-27,Baek Seojun,2025-06-09,In force,All divisions,2026-07-01,2 years,,Established\n" +
    "HB-012,Delegation of authority,Rev.2,2026-06-15,2026-06-09,Baek Seojun,2026-06-22,In force,All divisions,,2 years,,\n" +
    "HB-013,Preservation guidance,Rev.1,2025-03-03,2025-02-25,Lim Hajun,2025-03-10,In force,Preservation policy,2026-03-20,3 years,,Established\n" +
    "HB-013,Preservation standard,Rev.2,2026-03-02,2026-02-24,Lim Hajun,2026-03-09,In force,Preservation policy,2026-04-01,3 years,,Items revised\n" +
    ",Personnel management rules,Rev.1,2021-03-01,2021-02-20,Lee Hyunsoo,2021-03-05,Withdrawn,General affairs,,2 years,,Established\n",
  clean: H_EN +
    "HB-101,Records management rules,Rev.1,2023-02-06,2023-01-30,Kim Gyusik,2023-02-13,In force,All divisions,2026-01-26,2 years,2025-12-01,Established\n" +
    "HB-101,Records management rules,Rev.2,2026-01-12,2026-01-05,Kim Gyusik,2026-01-19,In force,All divisions,,2 years,2026-01-20,Forms revised\n" +
    "HB-102,Privacy guidance,Rev.1,2024-05-07,2024-04-29,Park Eunju,2024-05-14,In force,All divisions,,3 years,2026-06-02,Established\n" +
    "HB-103,Transfer procedure,Rev.1,2025-02-10,2025-02-03,Lee Jeonghak,2025-02-17,In force,Records division,2026-11-23,2 years,2026-11-16,Established\n" +
    "HB-103,Transfer procedure,Rev.2,2026-11-09,2026-11-02,Lee Jeonghak,2026-11-16,In force,Records division,,2 years,,Cycle adjusted\n" +
    "HB-104,Storage environment checks,Rev.1,2026-03-09,2026-03-02,Choi Yunjung,2026-03-16,In force,Preservation division,,1 year,2026-09-14,Established\n" +
    "HB-105,Reading room rules,Rev.1,2024-08-05,2024-07-29,Jeong Haneul,2024-08-12,In force,All divisions,2026-08-03,2 years,2026-07-20,Established\n" +
    "HB-105,Reading room rules,Rev.2,2026-07-13,2026-07-06,Jeong Haneul,2026-07-20,Withdrawn,All divisions,2026-08-03,2 years,,Merged into another rule\n" +
    "HB-106,Disaster response manual,Rev.1,2025-11-03,2025-10-27,Han Sangwoo,2025-11-10,In force,Emergency team,,1 year,2026-10-26,Established\n",
};

export function sample(kind, lang = "ko") {
  const box = lang === "en" ? EN : KO;
  return box[kind] || box.bad;
}

export const SAMPLES = { ko: KO, en: EN };
