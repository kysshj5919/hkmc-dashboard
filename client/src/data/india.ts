// 인도 조사 자료. 조사 기준일 2026-12-28. 수치는 docs/hkmc-india-research.md에서 옮김
import type { Bullet, Fact, Pin, Src } from "./content";

export const IN_AS_OF = "2026-12-28";
const ITEMS: Bullet[] = [
  { text: "시트커버: 차량 시트 외피(가죽·인조가죽·직물)의 재단과 봉제" },
  { text: "선바이저: 운전석·조수석 상단 햇빛가리개" },
  { text: "헤드라이닝: 차량 실내 천장 내장재" },
  { text: "커스터마이징 제품: 카고 스크린, 매트 등 차량별 맞춤형 내장 액세서리" },
  { text: "첸나이·푸네 두 거점 사이의 품목 분담은 구분하지 않음" },
];
const COORD_NOTE = "핀 위치는 주소의 마을·산업단지 단위 좌표(지도 서비스 조회값). 공장 정문 좌표가 아니라 거리는 참고용";

/* ---------------- 핵심 숫자 ---------------- */
export const IN_HEADLINE: Fact[] = [
  { label: "인도 내 그룹 생산능력", value: "연 142만 5천 대", note: "현대 첸나이 82.4만 + 푸네 17만 + 기아 43.1만", src: ["C_BOARD", "C_PUNE", "KIA_AR"], diff: "hmil-cap" },
  { label: "현대 2026년 1~11월 판매", value: "758,128대", note: "내수 586,373 + 수출 171,755 · 전년 동기 대비 +8.3%", src: ["X_HMC26"] },
  { label: "기아 2026년 1~9월 판매", value: "25만 3천 대", note: "도매 · +22.5% · 점유율 6.3%", src: ["C_KIA3Q26"] },
  { label: "그룹 인도 투자 계획", value: "155억 달러", note: "2026~2032년 · 전담 투자 법인 설립 예정", src: ["C_INV"] },
];

/* ---------------- 주 단위 지표 ---------------- */
export type InState = { id: string; iso: string; name: string; sites: string; nsdp: number; nsdpYear: string; ratio: number | null; src: Src };
export const IN_NATION_NSDP = 219575;
export const IN_STATES: InState[] = [
  { id: "TN", iso: "IN-TN", name: "타밀나두", sites: "현대 첸나이 공장 · (주)용산 첸나이", nsdp: 408027, nsdpYear: "2025-26", ratio: 1.86, src: ["G_RBI", "G_TNIND", "G_TNLAB"] },
  { id: "MH", iso: "IN-MH", name: "마하라슈트라", sites: "현대 푸네 공장 · (주)용산 푸네", nsdp: 347903, nsdpYear: "2025-26", ratio: 1.58, src: ["G_RBI", "K_MAHA"] },
  { id: "AP", iso: "IN-AP", name: "안드라프라데시", sites: "기아 아난타푸르 공장 · 제2공장(계획)", nsdp: 294507, nsdpYear: "2025-26", ratio: 1.34, src: ["G_RBI", "C_KIA2"] },
  { id: "TG", iso: "IN-TG", name: "텔랑가나", sites: "인도기술연구소 · 신규 R&D 센터(건설 중)", nsdp: 418931, nsdpYear: "2025-26", ratio: 1.91, src: ["G_RBI", "G_TS"] },
  { id: "HR", iso: "IN-HR", name: "하리아나", sites: "HMIL 본사 사무소", nsdp: 353182, nsdpYear: "2024-25", ratio: null, src: ["G_RBI"] },
];
export type InMetric = { group: string; label: string; v: Record<string, string>; src?: Src; ours?: boolean };
const U = "미확인";
/** 거점 비교 > 인도 > 지역 지표(주 단위) */
export const IN_STATE_METRICS: InMetric[] = [
  { group: "경제 규모", label: "1인당 순주내생산", v: { TN: "₹408,027", MH: "₹347,903", AP: "₹294,507", TG: "₹418,931", HR: "₹353,182 (2024-25)" }, src: ["G_RBI"] },
  { group: "경제 규모", label: "전국 평균(₹219,575) 대비", v: { TN: "1.86배", MH: "1.58배", AP: "1.34배", TG: "1.91배", HR: "2025-26 값 미발표" }, src: ["G_RBI"] },
  { group: "경제 규모", label: "주내총생산(GSDP)", v: { TN: "₹35,29,052 crore (2025-26, 약 13% 성장)", MH: "약 5,430억 달러 (2025-26 전망, 성장률 7.9%)", AP: U, TG: "미확인 · 1인당 소득 증가율 10.2%", HR: U }, src: ["G_TNIND", "K_MAHA", "G_TS"] },
  { group: "산업 기반", label: "제조업·산업 비중", v: { TN: "제조업이 총부가가치의 25.22%", MH: "인도 GDP의 약 14% · 산업 부문 전력 소비 39.4%", AP: U, TG: U, HR: U }, src: ["G_TNIND", "K_MAHA"] },
  { group: "산업 기반", label: "공장·근로자", v: { TN: "등록 공장 55,415곳 · 근로자 2,780,602명 (2026-07-31)", MH: U, AP: "기아 공장이 직간접 고용 약 24,000명 지원", TG: U, HR: U }, src: ["G_TNLAB", "C_KIA2"] },
  { group: "산업 기반", label: "산업단지", v: { TN: "SIPCOT 54곳 · 50,059.75에이커 · 3,596개사", MH: "MIDC 300곳 이상 · 95년 장기 임대", AP: "기아 제2공장 465에이커(협력사 공동 사용)", TG: "자히라바드 국가투자제조구역(NIMZ) 조성 중", HR: U }, src: ["G_TNIND", "K_MAHA", "C_KIA2", "G_TS"] },
  { group: "산업 기반", label: "자동차 산업 특징", v: { TN: "스리페룸부두르 일대 자동차 클러스터 · 현대 협력사의 60% 이상이 첸나이 주변", MH: "푸네 권역은 자동차·제조업·바이오·IT 중심 · 현대 푸네 협력사 55곳", AP: "기아 공장 부지 945에이커를 협력사와 공동 사용", TG: "연구개발 거점 · 678에이커 주행시험장 건설 중", HR: "HMIL 본사 사무·영업 기능" }, src: ["G_TNIND", "C_HMCCEO", "K_MAHA", "C_PUNE", "C_KIA2", "C_RND"] },
  { group: "물류", label: "완성차 수출 항만", v: { TN: "첸나이항 204,165대 · 카마라자르항 191,825대 (FY2025-26)", MH: U, AP: U, TG: "해당 없음(내륙)", HR: "해당 없음(내륙)" }, src: ["G_PORT"] },
];
/** 거점 비교 > 인도 > 주별 비용·제도 */
export const IN_COST_METRICS: InMetric[] = [
  { group: "전기요금 (고압 산업용)", label: "수요요금 (월, kVA당)", v: { TN: "₹589", MH: "₹650", AP: "₹475", TG: "₹500", HR: U }, src: ["G_TNERC", "G_MERC", "G_APERC", "G_TGERC"] },
  { group: "전기요금 (고압 산업용)", label: "사용량 요금", v: { TN: "₹7.25/kWh", MH: "₹9.25/kVAh (에너지 8.44 + 송전 0.81)", AP: "₹5.55~7.80/kVAh (11kV · 시간대별)", TG: "₹7.65/kVAh (11kV)", HR: U }, src: ["G_TNERC", "G_MERC", "G_APERC", "G_TGERC"] },
  { group: "전기요금 (고압 산업용)", label: "적용 시점", v: { TN: "2024-07-01~ (이후 연례 조정분 미확인)", MH: "2026-04-01~ (2027-04부터 ₹700 · ₹9.05)", AP: "2026-04-01~2027-03-31", TG: "FY2026-27", HR: "—" }, src: ["G_TNERC", "G_MERC", "G_APERC", "G_TGERC"] },
  { group: "산업용지", label: "공공 산업단지 요율", v: { TN: "SIPCOT 단가 미확인", MH: "탈레가온 ₹4,730/㎡ · 탈레가온 2단계 ₹5,730/㎡ · 차칸 1~4단계 ₹5,780/㎡", AP: U, TG: U, HR: U }, src: ["G_MIDC"] },
  { group: "산업용지", label: "공급 방식", v: { TN: "주 산업단지공사(SIPCOT) 분양·임대", MH: "MIDC 95년 장기 임대 · 직접 배정·전자입찰", AP: U, TG: U, HR: U }, src: ["G_TNIND", "K_MAHA"] },
  { group: "임금·노동", label: "재봉업 최저임금 (월)", v: { TN: "₹12,243~12,622 (기본급 7,967~8,346 + 물가수당 4,276)", MH: U, AP: U, TG: U, HR: U }, src: ["G_TNTAIL", "G_TNDA"] },
  { group: "임금·노동", label: "4대 노동법 주 규칙", v: { TN: "초안 3건 의견 검토 단계", MH: "임금·노사관계 규칙 2026-04-28 관보 게재", AP: U, TG: U, HR: U }, src: ["G_TNLAB", "G_MHLAB"] },
  { group: "임금·노동", label: "노사 동향", v: { TN: "2025-26 조정 해결 분규 903건 · 파업 9건", MH: U, AP: U, TG: U, HR: U }, src: ["G_TNLAB"] },
  { group: "투자 지원", label: "주 정책", v: { TN: "산업정책 2021 (후속 정책 준비 중)", MH: "산업·투자·서비스 정책 2025 (2025-12, 5년)", AP: "산업개발정책 4.0 (2024-10-26, 2024~29)", TG: U, HR: U }, src: ["K_AUTO24", "G_TNIND", "K_MAHA", "G_AP"] },
  { group: "투자 지원", label: "주요 혜택", v: { TN: "전기세 5년 100% 면제 · 산업단지 용지 인지세 100% 면제 · 2,000명 이상 고용 시 매출 연동 보조금", MH: "주 GST 연계 보조금 · 자본·이자 보조 · 전력요금 지원 · 전력세 면제 (적격 투자액의 100% 한도)", AP: "자본 보조금 12%(대형 최대 15%) · 주 GST 100% 5년 환급 · 인지세 100% 환급", TG: U, HR: U }, src: ["K_AUTO24", "K_MAHA", "G_AP"] },
  { group: "투자 지원", label: "인허가 창구", v: { TN: "단일창구 포털 · 21일 이내 처리 목표", MH: "단일창구(MAITRI) · 125개 이상 서비스 · 제조시설 인허가 약 20~25개", AP: U, TG: U, HR: U }, src: ["G_TNIND", "K_MAHA"] },
];
export const IN_STATE_NOTE = "인도 인구총조사는 2011년이 마지막이라 지구(district) 단위 인구·소득은 3년 이내 자료가 없어 주 단위로 정리. 1인당 순주내생산은 인도중앙은행 통계편람(2026-07-31) 기준";
export const IN_COST_NOTE = "전기요금은 주 전력규제위원회 요금 명령 기준. 타밀나두는 kWh, 나머지는 kVAh 단위라 단순 비교 불가. 용지 요율은 MIDC 토지 배정 시스템 현행 값(2026-12-28 조회)이며 도로 접면 등에 따라 할증";

/* ---------------- 임금 ---------------- */
export type InWage = { group: "전국 통계" | "법정 최저 (타밀나두)" | "회사"; label: string; value: string; note: string; src: Src };
export const IN_WAGES: InWage[] = [
  { group: "전국 통계", label: "대졸 사무직 초임", value: "월 377달러", note: "전국 평균 · 2024-05 환율(달러당 83.51루피) 기준", src: ["K_NATION"] },
  { group: "전국 통계", label: "고졸 생산직 초임", value: "월 285달러", note: "전국 평균 · 2024-05 환율 기준", src: ["K_NATION"] },
  { group: "전국 통계", label: "전국 평균 임금", value: "월 ₹31,900", note: "범위 ₹8,080~143,000 · 지역·직종별 차이 큼", src: ["K_NATION"] },
  { group: "전국 통계", label: "정규 임금근로자 평균 소득", value: "남성 ₹24,217 · 여성 ₹18,353", note: "2025년 · 조사 정의상 월 기준", src: ["G_PLFS"] },
  { group: "전국 통계", label: "임시근로자 평균 소득", value: "남성 ₹455 · 여성 ₹315", note: "2025년 · 조사 정의상 일 기준", src: ["G_PLFS"] },
  { group: "법정 최저 (타밀나두)", label: "재봉업: 재봉사·기계공", value: "월 ₹12,243~12,622", note: "기본급 ₹7,967~8,346(지역 구분 A~C) + 물가수당 ₹4,276(2026-04-01~)", src: ["G_TNTAIL", "G_TNDA"] },
  { group: "법정 최저 (타밀나두)", label: "재봉업: 재단사", value: "월 ₹12,432~12,844", note: "기본급 ₹8,156~8,568 + 물가수당 ₹4,276", src: ["G_TNTAIL", "G_TNDA"] },
  { group: "법정 최저 (타밀나두)", label: "일반 엔지니어링·제작업 물가수당", value: "월 ₹7,750", note: "물가수당만 · 기본급 미확인", src: ["G_TNDA"] },
  { group: "법정 최저 (타밀나두)", label: "자동차 정비업 물가수당", value: "월 ₹10,301", note: "물가수당만 · 기본급 미확인", src: ["G_TNDA"] },
  { group: "회사", label: "HMIL 임직원 보수 중앙값 인상률", value: "3.54%", note: "FY26", src: ["C_BOARD"] },
  { group: "회사", label: "HMIL 평균 보수 인상률", value: "7.89%", note: "FY26 · 경영진 제외", src: ["C_BOARD"] },
  { group: "회사", label: "현대·기아 인도 공장 생산직 임금", value: "미공개", note: "회사가 공개하지 않는 값", src: [] },
];
export const IN_WAGE_BURDEN: Fact[] = [
  { label: "퇴직연금(PF)", value: "임금의 12%", note: "사용자와 근로자가 같은 비율로 부담 · 20인 이상 사업장", src: ["K_GUIDE25"] },
  { label: "근로자국가보험(ESI)", value: "사용자 3.25% · 근로자 0.75%", note: "10인 이상 사업장", src: ["K_GUIDE25"] },
  { label: "법정 상여", value: "급여의 8.33~20%", note: "20인 이상 사업장의 보수 ₹21,000 미만 근로자", src: ["K_GUIDE25"] },
  { label: "근로시간", value: "하루 8~12시간 · 주 48시간 상한", note: "초과근무는 근로자 동의 필요, 통상임금의 2배 이상", src: ["G_LAB"] },
  { label: "퇴직금", value: "기간제 1년 근속 시 자격", note: "기존 5년 · 산정 기준·한도는 미확인", src: ["G_LAB"] },
  { label: "해고 사전 허가 기준", value: "300인 이상 사업장", note: "기존 100인 이상에서 완화", src: ["K_GUIDE25"] },
];
export const IN_WAGE_NOTE: Bullet[] = [
  { text: "인도 최저임금은 주·업종·숙련도별로 다름. 금액은 기본급에 물가수당을 더한 값", src: ["G_TNDA"] },
  { text: "전국 고용 지표(2025년, 15세 이상): 경제활동참가율 59.3%, 실업률 3.1%(도시 4.8%, 농촌 2.4%), 제조업 종사 비중 12.1%", src: ["G_PLFS"] },
  { text: "2024년 평균 임금 상승률 9.5~9.8% 전망(물가 반영 실질 3~4%)", src: ["K_INVEST"] },
  { text: "마하라슈트라·안드라프라데시의 업종별 최저임금과 주별 실업률·평균 임금은 미확인" },
];

/* ---------------- 생산 ---------------- */
export type InPlant = { id: string; name: string; state: string; cap: number; plan: string; models: string; ytd: string; util: string; src: Src };
export const IN_PLANTS: InPlant[] = [
  { id: "SITE-IN-01", name: "현대 첸나이 공장", state: "타밀나두", cap: 824000, plan: "유지", models: "크레타, 크레타 일렉트릭, 알카자르, 엑스터, i20, 그랜드 i10 니오스, 아우라, 베르나", ytd: "2026년 1~11월 약 62만 대", util: "연환산 약 82%", src: ["C_BOARD", "X_HMC26"] },
  { id: "SITE-IN-03", name: "현대 푸네 공장", state: "마하라슈트라", cap: 170000, plan: "2030년 320,000대", models: "신형 베뉴 전용", ytd: "2026년 1~11월 138,063대", util: "연환산 약 89%", src: ["C_PUNE", "C_PUNE_IN", "X_HMC26"] },
  { id: "SITE-IN-02", name: "기아 아난타푸르 공장", state: "안드라프라데시", cap: 431000, plan: "제2공장 200,000대 추가(2030년 초)", models: "셀토스, 쏘넷, 카렌스, 시로스, 쏘렌토, 카니발", ytd: "2026년 1~10월 310,759대", util: "연환산 약 86.5%", src: ["KIA_AR", "C_KIA2", "X_KIA26"] },
];
export const IN_PROD: { who: string; period: string; units: number; note: string; src: Src }[] = [
  { who: "HMIL 생산", period: "FY25 (2024-04~2025-03)", units: 762900, note: "—", src: ["C_BOARD"] },
  { who: "HMIL 생산", period: "FY26 (2025-04~2026-03)", units: 769280, note: "내수용 577,606 + 수출용 191,674", src: ["C_AR26"] },
  { who: "HMIL 생산", period: "2024년", units: 765881, note: "역년 기준", src: ["X_HMIL"] },
  { who: "현대 인도 생산", period: "2025년", units: 772830, note: "능력 820,000 기준 가동률 94.2%", src: ["HMC_AR"] },
  { who: "기아 인도 생산", period: "2025년", units: 314100, note: "가동률 72.9%", src: ["KIA_AR"] },
  { who: "기아 인도 공장 출고", period: "2026년 1~10월", units: 310759, note: "연환산 능력 대비 약 86.5%(해석)", src: ["X_KIA26"] },
];
export const IN_PROD_NOTES: Bullet[] = [
  { text: "HMIL 총 생산능력은 2030년 약 114만 대 계획. 기아는 제2공장 가동 시 두 공장 합산 연 60만 대 이상", src: ["C_PUNE_IN", "C_KIA2"] },
  { text: "현지화율: 2021년 80% → 2026년 84% → 2030년 90% 이상 목표", src: ["C_HMCCEO", "C_Q2FY27"] },
  { text: "협력사 구성: 인도 기반 75%, 그룹 계열 25%. 현지 협력사 1,400곳 이상, 60% 이상이 첸나이 주변", src: ["C_HMCCEO"] },
  { text: "2026년 공장별 물량과 연환산 가동 수준은 판매(출고) 대수를 능력으로 나눈 값. 회사 발표 가동률 아님", interp: true },
  { text: "첸나이 공장 차종은 판매 자료의 차종 목록에서 푸네 전용인 신형 베뉴를 뺀 것. 회사가 공장별 차종표를 따로 공개하지는 않음", interp: true },
];

/* ---------------- 판매 ---------------- */
export type InModel = { name: string; d25: number | null; e25: number | null; d26: number; e26: number; plant: "첸나이" | "푸네" };
export const IN_HMC_MODELS: InModel[] = [
  { name: "크레타", d25: 193065, e25: 5349, d26: 168891, e26: 6380, plant: "첸나이" },
  { name: "베뉴 (구형+신형)", d25: 115355, e25: 6687, d26: 126249, e26: 11903, plant: "푸네" },
  { name: "그랜드 i10 니오스", d25: 53660, e25: 49110, d26: 55937, e26: 53018, plant: "첸나이" },
  { name: "아우라", d25: 61951, e25: 41530, d26: 70559, e26: 37050, plant: "첸나이" },
  { name: "엑스터", d25: 67908, e25: 4267, d26: 78339, e26: 4390, plant: "첸나이" },
  { name: "i20", d25: 46273, e25: 4969, d26: 57375, e26: 7999, plant: "첸나이" },
  { name: "베르나", d25: 11057, e25: 63253, d26: 8458, e26: 44872, plant: "첸나이" },
  { name: "알카자르", d25: 13636, e25: 10951, d26: 8607, e26: 5919, plant: "첸나이" },
  { name: "크레타 일렉트릭", d25: 8057, e25: 412, d26: 6363, e26: 222, plant: "첸나이" },
  { name: "i20 기반 CUV (BC4i)", d25: null, e25: null, d26: 5527, e26: 2, plant: "첸나이" },
  { name: "투싼", d25: 682, e25: 0, d26: 68, e26: 0, plant: "첸나이" },
  { name: "아이오닉 5", d25: 234, e25: 0, d26: 0, e26: 0, plant: "첸나이" },
];
export const IN_HMC_TOTAL = { d25: 571878, e25: 186528, d26: 586373, e26: 171755 };
export const IN_HMC_TREND: { period: string; dom: number; exp: number; src: Src }[] = [
  { period: "FY24", dom: 614721, exp: 163155, src: ["C_BOARD"] },
  { period: "FY25", dom: 598666, exp: 163386, src: ["C_BOARD"] },
  { period: "FY26", dom: 584906, exp: 190125, src: ["C_BOARD"] },
  { period: "2024년", dom: 605433, exp: 158686, src: ["X_HMIL"] },
  { period: "2025년", dom: 571878, exp: 186528, src: ["X_HMC25"] },
  { period: "2026년 1~11월", dom: 586373, exp: 171755, src: ["X_HMC26"] },
];
export const IN_KIA_MODELS: { name: string; units: number }[] = [
  { name: "셀토스", units: 119416 },
  { name: "쏘넷", units: 109166 },
  { name: "카렌스", units: 66757 },
  { name: "시로스", units: 10456 },
  { name: "쏘렌토", units: 4252 },
  { name: "카니발", units: 712 },
];
export const IN_KIA_TOTAL = 310759;
export const IN_KIA_TREND: Fact[] = [
  { label: "2024년 소매", value: "24만 5천 대", note: "2025년 증가율의 비교 기준", src: ["C_KIA4Q25"] },
  { label: "2025년 소매", value: "28만 대", note: "+14.4% · 점유율 6.1%", src: ["C_KIA4Q25"], diff: "kia-in-share" },
  { label: "2026년 1~9월 도매", value: "25만 3천 대", note: "+22.5% · 점유율 6.3%", src: ["C_KIA3Q26"] },
  { label: "2026년 3분기 도매", value: "8만 9천 대", note: "+38.5% · 점유율 6.5%", src: ["C_KIA3Q26"] },
  { label: "2026년 목표", value: "33만 대", note: "연초 30만 2천 대에서 상향", src: ["C_KIA3Q26"], diff: "kia-in-target" },
  { label: "2030년 목표", value: "41만 대", note: "점유율 7.6% · 차종 10개 · 대리점 800개", src: ["C_KIACEO"] },
];
export const IN_SALES_NOTES: Bullet[] = [
  { text: "현대 2026년 1~11월 전년 동기 대비: 합계 +8.3%, 내수 +10.7%, 수출 +0.9%. 2026년 11월 한 달 70,550대(내수 51,850, 수출 18,700)", src: ["X_HMC25", "X_HMC26", "C_NOV26"] },
  { text: "내수 집중: 크레타(일렉트릭 포함) 29.9%, 베뉴 21.5%, 엑스터 13.4%. 세 차종이 내수의 약 64.8%", src: ["X_HMC26"] },
  { text: "수출 주력: 그랜드 i10 니오스 53,018대, 베르나 44,872대, 아우라 37,050대. 세 차종이 수출의 78.6%", src: ["X_HMC26"] },
  { text: "반기(2026-04~09) 397,154대. 내수 305,146대(+12.3%), 수출 92,008대(−7.6%). 내수 구성은 SUV 69%, 해치백 18%, 세단 13%", src: ["C_Q2FY27"] },
  { text: "인도 승용차 내수 FY26 4,643,439대(+7.9%). FY2025 점유율은 마루티 스즈키 약 41%, 현대 13.2%(2위)", src: ["C_MDA", "K_AUTO25"] },
  { text: "현대 계획: FY2030까지 ₹45,000 crore 투자, 신차 26종, 2027년 현지 생산 전용 전기 SUV·제네시스 출시, 내수 점유율 15% 이상, 수출 비중 최대 30%", src: ["C_INVDAY"] },
  { text: "기아 계획: 2027년 이후 쏘넷·카렌스·셀토스에 하이브리드 추가, 현지 전략형 소형 전기 SUV 투입", src: ["C_KIACEO"] },
  { text: "기아 2025년 차종별 인도 공장 출고 파일은 미확인. 쏘렌토는 2026년 8월부터 출고 집계 시작", src: ["X_KIA26"] },
];
export const IN_SALES_BASIS = "현대는 인도 공장 출고 기준(원자료의 개발 코드명을 차종명으로 옮김). 기아는 인도 공장 출고(내수+수출) 기준";

/* ---------------- 핀: 인도 ---------------- */
export const IN_PLANT_IDS = ["SITE-IN-01", "SITE-IN-03", "SITE-IN-02"];
export const IN_PINS: Pin[] = [
  {
    id: "ours-chennai", level: "in", kind: "ours", name: "(주)용산 첸나이 법인", short: "용산 첸나이", place: "타밀나두주 티루발루르 지구 파파람바캄", state: "타밀나두", group: "(주)용산",
    lat: 13.0607, lng: 79.9553, stateId: "TN", flyAlt: 0.03,
    summary: "현대 첸나이 공장과 같은 권역에 있는 (주)용산의 인도 첫 거점. 2006년 12월 법인 설립",
    kpis: [
      { label: "품목", value: "내장재 4종", note: "시트커버·선바이저·헤드라이닝·커스터마이징 제품" },
      { label: "현대 첸나이 공장까지", value: "약 8km", note: "직선거리 · 좌표 기준 참고값" },
      { label: "재봉업 최저임금", value: "월 ₹12,243~12,622", note: "재봉사·기계공 · 기본급 + 물가수당(2026-04-01~)", src: ["G_TNTAIL", "G_TNDA"] },
      { label: "고압 산업용 전기요금", value: "₹7.25/kWh", note: "수요요금 ₹589/kVA · 2024-07-01~ · 이후 조정분 미확인", src: ["G_TNERC"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "법인", value: "Yong San Automotive India", note: "2006년 12월 첸나이 법인 설립", src: ["YS_HIST", "YS_SITE"] },
        { label: "위치", value: "티루발루르 지구 파파람바캄", note: "사내 확인 주소 기준 · 핀은 마을 단위 근사" },
      ] },
      { title: "생산 품목", bullets: ITEMS },
      { title: "인근 여건", bullets: [
        { text: "현대 첸나이 공장은 연 824,000대 규모로 인도 물량 대부분 생산. 현대의 현지 협력사 60% 이상이 첸나이 주변에 위치", src: ["C_BOARD", "C_HMCCEO"] },
        { text: "타밀나두 등록 공장 55,415곳, 공장 근로자 2,780,602명. 첸나이 인근에 한국 제조기업이 가장 많이 진출", src: ["G_TNLAB", "K_GUIDE25"] },
        { text: "폭스콘의 대규모 채용으로 첸나이 주변 노동력이 연쇄 이동한 사례가 있음", src: ["K_GUIDE25"] },
        { text: "타밀나두의 4대 노동법 주 규칙은 초안 검토 단계라 세부 적용 시점은 미정", src: ["G_TNLAB"] },
        { text: "봉제 비중이 큰 시트커버는 인건비 영향이 큼. 대형 공장 채용 시 인력 이동 가능성 점검 필요", interp: true },
        { text: COORD_NOTE },
      ] },
    ],
  },
  {
    id: "ours-pune", level: "in", kind: "ours", name: "(주)용산 푸네 공장", short: "용산 푸네", place: "마하라슈트라주 푸네 지구 케드 카네르사르 (Khed City)", state: "마하라슈트라", group: "(주)용산",
    lat: 18.8132, lng: 73.9888, stateId: "MH", flyAlt: 0.07,
    summary: "현대 푸네 공장 가동에 맞춰 2025년 4월 세운 (주)용산의 인도 두 번째 거점",
    kpis: [
      { label: "품목", value: "내장재 4종", note: "시트커버·선바이저·헤드라이닝·커스터마이징 제품" },
      { label: "현대 푸네 공장까지", value: "약 34km", note: "직선거리 · 좌표 기준 참고값" },
      { label: "고압 산업용 전기요금", value: "₹9.25/kVAh", note: "수요요금 ₹650/kVA · 2026-04-01~", src: ["G_MERC"] },
      { label: "인근 공공 산업단지 요율", value: "㎡당 ₹5,780", note: "MIDC 차칸 1~4단계 · Khed City는 민간 운영 단지라 MIDC 요율 없음", src: ["G_MIDC"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "법인", value: "Yong San Automotive India", note: "2025년 4월 푸네공장 설립", src: ["YS_HIST", "YS_SITE"] },
        { label: "위치", value: "푸네 지구 케드 카네르사르 (Khed City 산업단지)", note: "사내 확인 주소 기준 · 핀은 산업단지 단위 근사" },
      ] },
      { title: "생산 품목", bullets: ITEMS },
      { title: "인근 여건", bullets: [
        { text: "현대 푸네 공장은 연 170,000대에서 2030년 320,000대로 증설 계획. 현재는 신형 베뉴 전용", src: ["C_PUNE", "C_PUNE_IN"] },
        { text: "현대 푸네 협력사 55곳이 마하라슈트라에 약 ₹4,600 crore 투자, 공급망의 약 절반이 공장 반경 50km 이내", src: ["C_PUNE"] },
        { text: "(주)용산 푸네 공장은 직선거리 약 34km로 회사가 밝힌 반경 50km 범위 안", interp: true },
        { text: "마하라슈트라 고압 산업용 요금은 사용량 요금이 내리고(9.42 → 9.25 → 9.05) 수요요금이 오르는(600 → 650 → 700) 구조", src: ["G_MERC"] },
        { text: "마하라슈트라는 임금법·노사관계법 주 규칙을 2026-04-28 관보에 게재", src: ["G_MHLAB"] },
        { text: COORD_NOTE },
      ] },
    ],
  },
  {
    id: "SITE-IN-01", level: "in", kind: "plant", name: "현대 첸나이 공장 (HMIL)", short: "현대 첸나이", place: "타밀나두주 칸치푸람 지구 이룽가투코타이 SIPCOT 산업단지", state: "타밀나두", group: "타밀나두",
    lat: 12.9989, lng: 79.9908, stateId: "TN", flyAlt: 0.03,
    summary: "HMIL 등록 주소지이자 인도 최대 공장. 푸네 전용인 베뉴를 뺀 현대 인도 차종 대부분 생산",
    kpis: [
      { label: "생산능력", value: "연 824,000대", note: "HMIL 이사회 보고서 기준", src: ["C_BOARD"], diff: "hmil-cap" },
      { label: "2026년 1~11월 물량", value: "약 62만 대", note: "판매 기준 추정 · 연환산 약 82%", src: ["X_HMC26"] },
      { label: "HMIL FY26 생산", value: "769,280대", note: "내수용 577,606 + 수출용 191,674", src: ["C_AR26"] },
      { label: "HMIL 정규직", value: "4,068명", note: "2026-03-31 · 그룹 인도 고용 24,000명 이상", src: ["C_BOARD", "C_INV"] },
    ],
    production: [{ year: 2024, actual: 765881 }, { year: 2025, capacity: 820000, actual: 772830 }],
    prodNote: "HMIL 전체 생산(2025년 10월부터 푸네 포함). 2025년 능력 820,000대는 본사 사업보고서 관리기준",
    prodSrc: ["X_HMIL", "HMC_AR"],
    models: [
      { name: "크레타", power: "내연기관", since: "2026년 1~11월 175,271대", brand: "현대" },
      { name: "크레타 일렉트릭", power: "전기차", since: "6,585대", brand: "현대" },
      { name: "그랜드 i10 니오스", power: "내연기관", since: "108,955대", brand: "현대" },
      { name: "아우라", power: "내연기관", since: "107,609대", brand: "현대" },
      { name: "엑스터", power: "내연기관", since: "82,729대", brand: "현대" },
      { name: "i20", power: "내연기관", since: "65,374대", brand: "현대" },
      { name: "베르나", power: "내연기관", since: "53,330대", brand: "현대" },
      { name: "알카자르", power: "내연기관", since: "14,526대", brand: "현대" },
    ],
    modelSrc: ["X_HMC26"],
    sections: [
      { title: "기본 정보", bullets: [
        { text: "주소 Plot No. H-1, SIPCOT Industrial Park, Irrungattukottai, Sriperumbudur Taluk, Kancheepuram District, Tamil Nadu 602117", src: ["C_AR26"] },
        { text: "1996년 건설 시작, 2007년 제2공장 가동", src: ["C_AR26"] },
        { text: "현대차 82.50%, 일반 주주 17.50%(인도 증시 상장)", src: ["C_SHP"] },
        { text: "FY26 전력의 100%를 재생에너지로 조달. 그룹이 첸나이에 직업훈련기관(HATS) 설립 계획", src: ["C_AR26", "C_INV"] },
      ] },
      { title: "주변 여건", bullets: [
        { text: "현지 협력사 1,400곳 이상 중 60% 이상이 첸나이 주변에 위치", src: ["C_HMCCEO"] },
        { text: "수출 항만: 첸나이항 FY2025-26 완성차 204,165대, 카마라자르항 191,825대(+18.86%)", src: ["G_PORT"] },
        { text: "차종별 대수는 인도 공장 출고(내수+수출) 기준이며 공장 배치는 판매 자료로 정리한 것", interp: true },
      ] },
    ],
  },
  {
    id: "SITE-IN-03", level: "in", kind: "plant", name: "현대 푸네 공장 (HMIL)", short: "현대 푸네", place: "마하라슈트라주 푸네 지구 탈레가온 MIDC 2단계", state: "마하라슈트라", group: "마하라슈트라",
    lat: 18.7558, lng: 73.6731, stateId: "MH", flyAlt: 0.07,
    summary: "HMIL 세 번째 공장. 2025년 10월 승용차 생산 개시, 2026-10-14 개소식. 인도에서 증설 폭이 가장 큰 거점",
    kpis: [
      { label: "생산능력", value: "연 170,000대", note: "2030년 320,000대 계획", src: ["C_PUNE"] },
      { label: "2026년 1~11월 물량", value: "138,063대", note: "신형 베뉴 · 연환산 약 89%", src: ["X_HMC26"] },
      { label: "투자", value: "₹11,000 crore", note: "1,100억 루피 · 단계 집행", src: ["C_PUNE"] },
      { label: "엔진 공장", value: "연 150,000기", src: ["C_PUNE"] },
    ],
    models: [{ name: "신형 베뉴", power: "혼합", since: "2025-10~ · 35개국 이상 수출 계획", brand: "현대" }],
    modelSrc: ["C_PUNE", "C_PUNE_IN"],
    sections: [
      { title: "기본 정보", bullets: [
        { text: "주소 Plot No. A-16, MIDC, Talegaon Industrial Area, Phase-II Expansion, Tehsil-Maval, Dist. Pune 410 507", src: ["C_PUNE_ADDR"] },
        { text: "내연기관·하이브리드 혼류 생산이 가능한 설계. AI 품질 검사, 예지 정비 적용", src: ["C_PUNE", "C_PUNE_IN"] },
        { text: "HMIL 총 생산능력은 2030년 약 114만 대 계획", src: ["C_PUNE_IN"] },
      ] },
      { title: "협력사", bullets: [
        { text: "협력사 55곳이 마하라슈트라에 약 ₹4,600 crore 투자. 공급망의 약 절반이 공장 반경 50km 이내, 1·2차 협력사 고용 18,000명 이상", src: ["C_PUNE"] },
        { text: "MIDC 탈레가온 산업단지 요율은 ㎡당 ₹4,730, 2단계 ₹5,730(2026-12-28 조회)", src: ["G_MIDC"] },
        { text: "증설 때 추가될 차종과 내장 품목 배정 시점 확인 필요", interp: true },
      ] },
    ],
  },
  {
    id: "SITE-IN-02", level: "in", kind: "plant", name: "기아 아난타푸르 공장 (Kia India)", short: "기아 아난타푸르", place: "안드라프라데시주 페누콘다 에라만치", state: "안드라프라데시", group: "안드라프라데시",
    lat: 14.1637, lng: 77.6196, stateId: "AP", flyAlt: 0.16,
    summary: "기아 인디아의 등록 주소지이자 유일한 완성차 공장. 2019년 양산 시작, 2030년 초 제2공장 계획",
    kpis: [
      { label: "2025년 생산", value: "314,100대", note: "능력 431,000대 · 가동률 72.9%", src: ["KIA_AR"] },
      { label: "2026년 1~10월 출고", value: "310,759대", note: "연환산 능력 대비 약 86.5%(해석)", src: ["X_KIA26"] },
      { label: "제2공장", value: "연 200,000대", note: "2030년 초 생산 · 20억 달러(협력사 포함) · 465에이커", src: ["C_KIA2"] },
      { label: "고용", value: "약 24,000명", note: "직간접 · 제2공장으로 약 12,000명 추가 예상", src: ["C_KIA2"] },
    ],
    production: [{ year: 2025, capacity: 431000, actual: 314100 }],
    prodSrc: ["KIA_AR"],
    models: [
      { name: "셀토스", power: "내연기관", since: "2026년 1~10월 119,416대 · 신형 2025-12~", brand: "기아" },
      { name: "쏘넷", power: "내연기관", since: "109,166대", brand: "기아" },
      { name: "카렌스", power: "내연기관", since: "66,757대", brand: "기아" },
      { name: "시로스", power: "내연기관", since: "10,456대 · 2025-01~", brand: "기아" },
      { name: "쏘렌토", power: "내연기관", since: "4,252대 · 2026-08~", brand: "기아" },
      { name: "카니발", power: "내연기관", since: "712대", brand: "기아" },
    ],
    modelSrc: ["X_KIA26", "KIA_AR"],
    sections: [
      { title: "기본 정보", bullets: [
        { text: "등록 주소 NH-44, SY. No. 151-2, Erramanchi, Penukonda Mandal, Anantapur, Andhra Pradesh. 우편번호는 자료마다 달라 미확인", src: ["C_KIA_REG"] },
        { text: "기아 99.99% 보유. 2017-04 주 정부와 양해각서, 2019년 양산", src: ["KIA_AR", "C_KIA2"] },
        { text: "부지 945에이커(협력사 공동 사용), 누적 투자 29억 달러", src: ["C_KIA2"] },
      ] },
      { title: "제2공장과 주 여건", bullets: [
        { text: "제2공장은 프레스·용접·도장·조립 4개 공정, 내연기관·전기차 신차 투입 목적. 가동 시 두 공장 합산 연 60만 대 이상", src: ["C_KIA2"] },
        { text: "안드라프라데시 산업개발정책 4.0: 자본 보조금 12%(대형 최대 15%), 주 GST 순납부액 100% 5년 환급, 인지세 100% 환급", src: ["G_AP"] },
        { text: "안드라프라데시 고압 산업용 전기요금: 수요요금 ₹475/kVA, 사용량 요금 시간대별 ₹5.55~7.80/kVAh(11kV, FY2026-27)", src: ["G_APERC"] },
        { text: "(주)용산 거점 중 가장 가까운 첸나이에서도 직선 약 280km. 기아 물량 확대 시 납품 거리와 현지 거점 필요 여부 검토 대상", interp: true },
      ] },
    ],
  },
  {
    id: "HQ-IN-GURUGRAM", level: "in", kind: "hq", name: "HMIL 본사 사무소", short: "HMIL 본사", place: "하리아나주 구루그람 섹터 29", state: "하리아나", group: "하리아나",
    lat: 28.4705, lng: 77.065, stateId: "HR", flyAlt: 0.2, inSales: "현대",
    summary: "현대차 인도법인의 본사 사무·영업·대외 기능이 있는 곳. 공장은 타밀나두와 마하라슈트라에 있음",
    kpis: [
      { label: "현대차 지분", value: "82.50%", note: "일반 주주 17.50% · 인도 증시 상장", src: ["C_SHP"] },
      { label: "2026년 1~11월 판매", value: "758,128대", note: "내수 586,373 + 수출 171,755", src: ["X_HMC26"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "Plot No. C11 & C11A, City Centre, Urban Estate II, Sector 29, Gurugram 122001", src: ["C_INVDAY"] },
        { label: "자회사", value: "HMIE · Hyundai India Insurance Broking", note: "2026-03-31 기준 두 곳", src: ["C_BOARD"] },
        { label: "기아 인디아 사무소", value: "미확인", note: "고객 창구(Kia360)는 구루그람 DLF City Phase 2로 안내. 본사 사무소 주소는 1차 자료로 확인 못함", src: ["C_KIA360"] },
      ] },
      { title: "계획", bullets: [
        { text: "FY2030까지 ₹45,000 crore 투자, 신차 26종(신규 차명 7종 포함)", src: ["C_INVDAY"] },
        { text: "목표: 내수 점유율 15% 이상, 수출 비중 최대 30%, 유틸리티 차량 비중 80% 초과", src: ["C_INVDAY"] },
        { text: "그룹이 155억 달러 투자 집행을 맡을 인도 전담 투자 법인 설립 예정. 법인명·지분·시기는 미공개", src: ["C_INV"] },
      ] },
    ],
  },
  {
    id: "RD-IN-HYDERABAD", level: "in", kind: "rd", name: "인도기술연구소 (HMIE) · 기아 디자인 인디아", short: "인도기술연구소", place: "텔랑가나주 하이데라바드", state: "텔랑가나", group: "텔랑가나",
    lat: 17.4474, lng: 78.3762, stateId: "TG", flyAlt: 0.16,
    summary: "인도와 아세안 시장용 소형차 개발을 맡는 연구개발 거점. HMIL의 100% 자회사",
    kpis: [
      { label: "설립", value: "2006년", note: "남양연구소 지원 조직으로 출발", src: ["J_IN"] },
      { label: "지분", value: "HMIL 100%", note: "Hyundai Motor India Engineering", src: ["HMC_AR"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "Opp. Hi-Tech City Railway Station, Hyderabad", src: ["HMC_NET"] },
        { label: "기아 디자인", value: "Kia Design India", note: "디지털 모델링, 화면·사용성 연구", src: ["KIA_DESIGN"] },
      ] },
      { title: "역할", bullets: [
        { text: "크레타, 베뉴, 쏘넷, 시로스, 엑스터 등 인도 전략 모델의 현지화 개발에 참여", src: ["J_IN"] },
        { text: "약 100km 떨어진 자히라바드에 신규 R&D 센터 건설 중(2028년 말 운영 목표)", src: ["C_RND"] },
        { text: "인도 전략 차종의 내장 사양이 현지에서 결정되는 비중이 커질 수 있어 개발 단계 접점이 중요", interp: true },
      ] },
    ],
  },
  {
    id: "RD-IN-ZAHEERABAD", level: "in", kind: "rd", name: "인도 신규 R&D 센터 · 주행시험장", short: "신규 R&D 센터", place: "텔랑가나주 자히라바드 · 건설 중", state: "텔랑가나", group: "텔랑가나",
    lat: 17.6797, lng: 77.6096, stateId: "TG", flyAlt: 0.16,
    summary: "2026-12-09 착공한 그룹의 인도 신규 연구개발 거점. 2028년 말 운영 목표",
    kpis: [
      { label: "주행시험장", value: "678에이커", note: "시험로 14개 · 고속 주회로 포함", src: ["C_RND"] },
      { label: "일정", value: "2028년 말 운영", note: "2026-12-09 착공", src: ["C_RND"] },
      { label: "연구개발 투자", value: "약 7억 달러", note: "그룹 인도 투자 155억 달러 중", src: ["C_INV"] },
    ],
    sections: [
      { title: "기본 정보", bullets: [
        { text: "위치는 하이데라바드에서 약 100km 떨어진 자히라바드. 주행시험장과 파일럿 센터로 구성", src: ["C_RND"] },
        { text: "인도·글로벌 시장용 차량 개발·검증, 기존 연구소 역량 확대가 목적", src: ["C_RND"] },
        { text: "자히라바드에는 국가투자제조구역(NIMZ)이 조성 중", src: ["G_TS"] },
        { text: "핀은 자히라바드 시 중심 좌표. 부지의 정확한 위치는 미확인" },
      ] },
    ],
  },
];

/* ---------------- 사업환경 ---------------- */
export const IN_POLICIES = [
  { title: "상품·서비스세(GST) 개편", headline: "소형차·부품 18%", body: "2025-09-22 시행. 소형차 28% → 18%, 자동차 부품 28% → 18%(품목 코드 무관), 대형차는 40% 단일 세율. 소형차 기준은 전장 4m 이하·휘발유 1,200cc 이하", impact: "베뉴·엑스터·쏘넷·시로스 등 4m 이하 차종 수요에 유리. 부품 세율 인하로 납품 단가 구조 점검 필요", src: ["G_GST", "G_GSTFAQ", "K_GST"] },
  { title: "4대 노동법", headline: "2025-11-21 시행", body: "임금·노사관계·사회보장·산업안전보건 4개 법이 기존 중앙 노동법 29개를 통합. 기간제 근로자에게 정규직과 같은 임금·복지, 1년 근속 시 퇴직금 자격. 초과근무는 통상임금의 2배 이상", impact: "봉제 인력 운영 방식(기간제·초과근무)의 비용 영향 점검. 주 규칙은 마하라슈트라가 앞서고 타밀나두는 초안 단계", src: ["G_LAB", "G_MHLAB", "G_TNLAB"] },
  { title: "한-인도 CEPA", headline: "개선 협상 12차", body: "2010-01 발효. 개선 협상 12차 회의가 2026-05-25~27 뉴델리에서 개최. 세율 역전, 원산지 검증 강화, 모델 변경 시 품목 분류가 바뀌면 원산지 재판정 필요", impact: "한국산 원단·부자재 수입 시 원산지 요건과 품목 분류 사전 확인 필요", src: ["G_CEPA", "K_CEPA", "K_FTA"] },
  { title: "인도-미국 무역협정", headline: "기준 관세 17%", body: "2025-08-27 미국이 인도산 대부분에 총 50% 관세. 2026-02-07 공동성명(18%), 2026-12-15 잠정 협정 실질 타결(17%). 자동차 부품은 향후 232조 관세에 대한 보호 확보. 서명·발효일 미정", impact: "인도 생산 부품의 미국 수출 조건이 달라질 수 있음. 세부 양허표 공개 뒤 확인", src: ["K_US", "G_US1", "G_US2"] },
  { title: "인도-EU·영국 협정", headline: "EU 2026-12 서명", body: "인도-EU FTA는 2026-01-27 타결, 2026-12 서명. 자동차는 물량 한도(쿼터) 방식 개방, 발효일 미확인. 인도-영국 CETA는 2026-07-15 발효(영국산 자동차 110% → 10%, 쿼터)", impact: "완성차 수입 경쟁과 인도산 부품 수출 여건에 영향. 정부가 우회 수출 차단용 최소 현지 부가가치 요건 검토", src: ["G_EU1", "G_EU2", "K_FTA", "K_BYPASS"] },
  { title: "부품 인증(BIS)", headline: "해외 공장 4~9개월", body: "인도표준국(BIS) 인증과 품질관리명령 대상 확대. 해외 공장 인증은 온라인 전용, 통상 4~9개월", impact: "수입 자재가 인증·품질관리명령 대상인지 사전 확인 필요", src: ["K_BIS"] },
  { title: "생산연계 인센티브(PLI-Auto)", headline: "국내 부가가치 50%", body: "예산 ₹25,938 crore, 국내 부가가치 50% 이상 요건. 누적 지급 ₹6,771.64 crore(2026-11-25)", impact: "완성차 업체의 현지화율 요구(현대 2030년 90% 이상)와 맞물려 자재의 인도 내 조달 비중 압력", src: ["G_PLI", "C_HMCCEO"] },
  { title: "연비 규제(CAFE)", headline: "2027-04-01 적용", body: "2027-04-01~2032-03-31 적용. 기준 연료소비량 3.996 → 3.3273ℓ/100km. 전기차·하이브리드에 가중 인정", impact: "하이브리드·전기차 신차 투입이 늘어 신규 차종 수주 기회", src: ["G_CAFE"] },
  { title: "전기차 정책", headline: "승용 전기차 비중 약 3%", body: "FY2025 승용차 판매 중 전기차 약 3%, 정부 목표는 2030년 30%. PM E-DRIVE는 2028-03-31까지 연장(트럭·버스 중심). 전기 승용차 제조 촉진 제도는 신청 없음", impact: "내장재는 동력원과 관계없이 차량 대수에 따라 수요 발생", src: ["K_AUTO25", "K_STR26", "G_EDRIVE", "G_SPM"] },
];
export const IN_PARTS: Bullet[] = [
  { text: "자동차 부품 내수 FY2024 741억 달러. 내장재 부문이 가장 빠른 성장", src: ["K_AUTO25"] },
  { text: "부품 수입 FY2024 209억 달러. 중국·독일·한국·일본이 약 58%", src: ["K_AUTO25"] },
  { text: "완성차 업체는 현지 생산·개발 역량과 신속한 납기를 갖춘 협력사 선호", src: ["K_PLAZA"] },
  { text: "가격 중시, 기존 공급사 교체 가능성 낮음. 신규 진입은 출시 예정 차종 대응이 유리", src: ["K_AUTO25"] },
  { text: "1차 협력사가 완성차 업체와 직접 계약해 적기공급 방식으로 납품", src: ["K_SUSP"] },
  { text: "한국의 대인도 누적 투자 약 84억 달러(2024-06), 제조업 비중 약 77%", src: ["K_INVEST"] },
];
export const IN_MACRO: Bullet[] = [
  { text: "성장률 전망: 2025년 6.2%, 2026년 6.3%. 2026년 연평균 환율 전망 달러당 87.5루피", src: ["K_STR26"] },
  { text: "인도는 세계 3위 자동차 시장. FY2025 승용차 430만 대, FY2030 580만 대 전망", src: ["K_AUTO25"] },
  { text: "법인세: 내국법인 기본세율 22%(부가세 포함 실효 25.168%). 신규 제조법인 15% 특례는 2024-03-31 설립분까지로 종료", src: ["K_NATION"] },
  { text: "수입 관세: CEPA 세율은 기본관세·사회복지부과금에 적용, 농업인프라개발세에는 미적용", src: ["K_CUSTOMS"] },
  { text: "FY27 예산안은 보조금 확대보다 세제·관세·통관 정비 중심. 관세 구조 15단계 → 8단계", src: ["K_FY27"] },
  { text: "위험 요인: 주별 규제 차이, 복잡한 행정 절차, 루피 약세, 높은 물류비", src: ["K_STR26"] },
];
export const IN_TIMELINE = [
  { date: "2025-09-22", sort: "2025-09-22", text: "GST 개편 시행(소형차·부품 18%)", src: ["G_GST"] },
  { date: "2025-10", sort: "2025-10-15", text: "현대 푸네 공장 승용차 생산 개시", src: ["C_BOARD"] },
  { date: "2025-11-21", sort: "2025-11-21", text: "4대 노동법 시행", src: ["G_LAB"] },
  { date: "2026-07-15", sort: "2026-07-15", text: "인도-영국 CETA 발효", src: ["K_FTA"] },
  { date: "2026-10-13", sort: "2026-10-13", text: "현대차그룹 인도 155억 달러 투자 발표", src: ["C_INV"] },
  { date: "2026-10-14", sort: "2026-10-14", text: "현대 푸네 공장 개소식", src: ["C_PUNE"] },
  { date: "2026-11-12", sort: "2026-11-12", text: "기아 인도 제2공장 발표", src: ["C_KIA2"] },
  { date: "2026-12-09", sort: "2026-12-09", text: "인도 신규 R&D 센터 착공", src: ["C_RND"] },
  { date: "2026-12-15", sort: "2026-12-15", text: "인도-미국 잠정 무역협정 실질 타결", src: ["G_US2"] },
  { date: "2026-12", sort: "2026-12-17", text: "인도-EU FTA 서명(발효일 미확인)", src: ["G_EU2"] },
  { date: "2027", sort: "2027-03-01", text: "현대 인도 생산 전용 전기 SUV·제네시스 출시", src: ["C_INVDAY"], future: true },
  { date: "2027-04-01", sort: "2027-04-01", text: "새 연비 규제 적용 시작", src: ["G_CAFE"], future: true },
  { date: "2028년 말", sort: "2028-12-01", text: "인도 신규 R&D 센터 운영 목표", src: ["C_RND"], future: true },
  { date: "2030", sort: "2030-06-01", text: "현대 푸네 32만 대, 기아 제2공장 생산(연초), HMIL 신차 26종 완료 목표", src: ["C_PUNE", "C_KIA2", "C_INVDAY"], future: true },
];

/* ---------------- 시사점 ---------------- */
export const IN_INSIGHTS = [
  { n: 1, group: "판매" as const, title: "물량이 몰린 차종이 뚜렷함", body: "현대 내수의 약 65%가 크레타·베뉴·엑스터, 기아 인도 공장 출고의 약 74%가 셀토스·쏘넷", check: "시트커버·헤드라이닝·선바이저 수주 물량과 재고 기준을 이 5개 차종 중심으로 점검", src: ["X_HMC26", "X_KIA26"] },
  { n: 2, group: "판매" as const, title: "내수 회복 국면", body: "현대 내수는 FY24 이후 2년 감소 뒤 2026년 1~11월 +10.7%로 반등. 기아는 2026년 목표를 33만 대로 상향. 2025-09 GST 인하(소형차 18%)가 4m 이하 차종 수요에 유리", check: "베뉴·엑스터·쏘넷·시로스 등 4m 이하 차종의 월별 물량 계획 재확인", src: ["C_BOARD", "X_HMC26", "C_KIA3Q26", "G_GST"] },
  { n: 3, group: "판매" as const, title: "신차 일정이 수주 기회", body: "현대 2030년까지 26종, 기아 판매 차종 10개로 확대, 하이브리드·현지 전용 전기 SUV 투입. 기존 공급사 교체는 드물어 신차 개발 단계 참여가 중요", check: "신차별 개발 일정과 내장 품목 견적 요청 시점 파악", src: ["C_INVDAY", "C_KIACEO", "K_AUTO25"] },
  { n: 4, group: "판매" as const, title: "수출 비중 확대", body: "현대는 수출 비중 최대 30% 목표. 수출 주력은 그랜드 i10 니오스·베르나·아우라로 내수 주력과 다름", check: "수출 차종과 내수 차종의 내장 사양 차이 확인", src: ["C_INVDAY", "X_HMC26"] },
  { n: 5, group: "생산" as const, title: "푸네: 증설 폭이 가장 큼", body: "17만 대 → 2030년 32만 대. 현재는 신형 베뉴 한 차종. (주)용산 푸네 공장은 현대 푸네 공장과 직선 약 34km로 회사가 밝힌 반경 50km 범위 안", check: "증설 때 추가될 차종과 내장 품목 배정 시점 확인", src: ["C_PUNE", "C_PUNE_IN"] },
  { n: 6, group: "생산" as const, title: "첸나이: 기존 주력 거점", body: "82.4만 대 규모로 물량 대부분 차지. (주)용산 첸나이 법인과 직선 약 8km. 베뉴는 푸네로 이관됨", check: "베뉴처럼 추가로 이관될 차종이 있는지 확인", src: ["C_BOARD", "X_HMC26"] },
  { n: 7, group: "생산" as const, title: "기아 아난타푸르: 거리 변수", body: "(주)용산 거점에서 가장 가까운 첸나이 기준 직선 약 280km. 제2공장(2030년 초, 20만 대)은 협력사 공동 부지 465에이커로 계획", check: "기아 물량 확대 시 납품 거리와 현지 거점 필요 여부 검토", src: ["C_KIA2"] },
  { n: 8, group: "생산" as const, title: "현지화율 90% 목표", body: "현대 현지화율 2026년 84% → 2030년 90% 이상. 원단·부자재의 인도 내 조달 비중 요구가 커질 가능성", check: "한국·중국산 자재 의존 품목 점검", src: ["C_HMCCEO", "C_Q2FY27"] },
  { n: 9, group: "납품·운영" as const, title: "노동법 대응", body: "2025-11-21 시행된 4대 노동법으로 기간제 근로자 처우·퇴직금, 초과근무 수당 기준이 바뀜. 주 규칙은 마하라슈트라가 관보 게재, 타밀나두는 초안 검토 단계", check: "두 거점의 주 규칙 적용 시점과 인력 운영 비용 영향 점검", src: ["G_LAB", "G_MHLAB", "G_TNLAB"] },
  { n: 10, group: "납품·운영" as const, title: "인건비와 인력 이동", body: "타밀나두 재봉업 최저임금은 재봉사 기준 월 ₹12,243~12,622(기본급 + 물가수당). 첸나이 권역은 대형 공장 채용에 따른 인력 이동 사례 존재", check: "봉제 인력 임금 수준을 법정 최저와 인근 공장 수준에 대조", src: ["G_TNTAIL", "G_TNDA", "K_GUIDE25"] },
  { n: 11, group: "납품·운영" as const, title: "에너지 비용", body: "마하라슈트라 고압 산업용 요금은 사용량 요금이 내리고 수요요금이 오르는 구조(2027-04부터 ₹700/kVA). 타밀나두는 매년 7월 조정", check: "계약 전력 수준과 최대 수요 관리", src: ["G_MERC", "G_TNERC"] },
  { n: 12, group: "납품·운영" as const, title: "인증·통관과 수출 여건", body: "수입 자재는 BIS 인증·품질관리명령 대상 여부와 CEPA 원산지 요건 확인 필요. 인도-미국 협정과 인도-EU FTA로 인도 생산 부품의 수출 조건이 달라질 수 있음", check: "모델 변경 시 품목 분류 변동과 원산지 재판정 여부 확인", src: ["K_BIS", "K_CEPA", "G_US2", "G_EU2"] },
];
