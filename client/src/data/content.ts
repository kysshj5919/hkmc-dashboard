// 세계 공통·미국 조사 기준일 2026-11-24. 수치는 docs/hkmc-global-us-research.md에서 옮김. 인도는 data/india.ts
import { IN_PINS } from "./india";
export const AS_OF = "2026-11-24";
// 판매 실적과 지역 지표를 추가로 조사한 날
export const UPDATED = "2026-12-07";

export type Src = string[];
export type Fact = { label: string; value: string; note?: string; src?: Src; /** 자료끼리 값이 다른 항목(DIFFS의 키) */ diff?: string };
export type Bullet = { text: string; src?: Src; interp?: boolean };
export type Section = { title: string; facts?: Fact[]; bullets?: Bullet[] };
export type Model = { name: string; power: "내연기관" | "하이브리드" | "전기차" | "혼합"; since: string; brand: "현대" | "기아" | "제네시스"; /** SALES의 id */ sale?: string };
export type ProdYear = { year: number; capacity?: number; actual: number };
export type PinKind = "plant" | "material" | "hq" | "rd" | "ours" | "country";

export type Pin = {
  id: string;
  level: "world" | "us" | "in";
  kind: PinKind;
  name: string;
  short: string;
  place: string;
  state?: string;
  group: string;
  /** 세계 지도 본부·연구개발 핀이 속한 국가 */
  country?: string;
  lat: number;
  lng: number;
  summary: string;
  kpis?: Fact[];
  production?: ProdYear[];
  prodNote?: string;
  prodSrc?: Src;
  models?: Model[];
  modelSrc?: Src;
  regionId?: string;
  /** 인도 핀: 주 단위 지표(IN_STATES의 id) */
  stateId?: string;
  /** 인도 핀: 해당 브랜드의 인도 판매를 상세 패널에 표시 */
  inSales?: "현대" | "기아";
  /** 판매 본부 핀: 해당 브랜드의 미국 판매를 상세 패널에 표시 */
  sales?: "현대" | "기아";
  sections: Section[];
  flyAlt?: number;
};

export const KIND_LABEL: Record<PinKind, string> = {
  plant: "완성차 공장",
  material: "배터리·소재",
  hq: "본부·판매",
  rd: "연구개발·시험",
  ours: "(주)용산",
  country: "국가 단위",
};

/* ---------------- 지역 지표 (카운티 단위) ---------------- */
export type Region = {
  id: string; fips: string; name: string; state: string; sites: string; group: "plant" | "office" | "ours";
  pop: number; popChg: number; medAge: number; u18: number; o65: number; laborForce: number; unemp: number; lfpr: number;
  jobs: number; mfgJobs: number; autoJobs: number | null; partsJobs: number | null; allWage: number; mfgWage: number;
  income: number; pci: number; poverty: number; home: number; rent: number; hs: number; college: number; commute: number;
  estab: number; mfgEstab: number; src: Src;
};
export const REGIONS: Region[] = [
  { id: "bryan", fips: "13029", name: "브라이언 카운티", state: "조지아", sites: "메타플랜트", group: "plant", pop: 52062, popChg: 16.4, medAge: 35, u18: 27.2, o65: 13.1, laborForce: 24391, unemp: 2.8, lfpr: 65.2, jobs: 13308, mfgJobs: 1790, autoJobs: null, partsJobs: null, allWage: 1087, mfgWage: 2008, income: 103408, pci: 45011, poverty: 7.5, home: 343200, rent: 1618, hs: 92.7, college: 36.1, commute: 32, estab: 1139, mfgEstab: 40, src: ["CEN_BRYAN"] },
  { id: "troup", fips: "13285", name: "트룹 카운티", state: "조지아", sites: "기아 조지아", group: "plant", pop: 72844, popChg: 4.9, medAge: 37, u18: 24.1, o65: 17.8, laborForce: 39932, unemp: 3, lfpr: 61.7, jobs: 42864, mfgJobs: 13055, autoJobs: 7820, partsJobs: 3928, allWage: 1154, mfgWage: 1428, income: 56776, pci: 33649, poverty: 14.9, home: 217200, rent: 1087, hs: 89, college: 23.8, commute: 23.1, estab: 1829, mfgEstab: 116, src: ["CEN_TROUP"] },
  { id: "mgm", fips: "01101", name: "몽고메리 카운티", state: "앨라배마", sites: "HMMA", group: "plant", pop: 225891, popChg: -1.3, medAge: 37.1, u18: 22.9, o65: 18.2, laborForce: 103905, unemp: 3.1, lfpr: 57.8, jobs: 132159, mfgJobs: 14835, autoJobs: 7039, partsJobs: 1599, allWage: 1230, mfgWage: 1436, income: 59386, pci: 34594, poverty: 20.2, home: 171900, rent: 1092, hs: 89.2, college: 34.5, commute: 21.6, estab: 7453, mfgEstab: 234, src: ["CEN_MGM"] },
  { id: "lee", fips: "01081", name: "리 카운티", state: "앨라배마", sites: "(주)용산 오펠리카 공장", group: "ours", pop: 189881, popChg: 8.9, medAge: 34, u18: 20.1, o65: 14.6, laborForce: 91918, unemp: 2.5, lfpr: 59.7, jobs: 68299, mfgJobs: 6905, autoJobs: 1859, partsJobs: 1792, allWage: 1075, mfgWage: 1304, income: 65824, pci: 35940, poverty: 16.9, home: 262200, rent: 1058, hs: 92.1, college: 42.4, commute: 22.3, estab: 4623, mfgEstab: 205, src: ["CEN_LEE"] },
  { id: "butts", fips: "13035", name: "버츠 카운티", state: "조지아", sites: "(주)용산 잭슨 공장", group: "ours", pop: 27218, popChg: 7, medAge: 37.8, u18: 20.2, o65: 17.6, laborForce: 11299, unemp: 3.3, lfpr: 54.3, jobs: 8528, mfgJobs: 1023, autoJobs: null, partsJobs: null, allWage: 965, mfgWage: 931, income: 69241, pci: 29546, poverty: 13.4, home: 240600, rent: 941, hs: 84.4, college: 14.4, commute: 29, estab: 550, mfgEstab: 18, src: ["CEN_BUTTS"] },
  { id: "orange", fips: "06059", name: "오렌지 카운티", state: "캘리포니아", sites: "현대차 북미 본부 · 기아 아메리카 본사 · 현대 디자인센터", group: "office", pop: 3149507, popChg: -1.2, medAge: 39.4, u18: 19.5, o65: 18.5, laborForce: 1637119, unemp: 4.1, lfpr: 65.5, jobs: 1663220, mfgJobs: 149494, autoJobs: 17039, partsJobs: 2089, allWage: 1632, mfgWage: 2319, income: 116289, pci: 54557, poverty: 9.7, home: 962600, rent: 2434, hs: 87.1, college: 44.1, commute: 26.7, estab: 152412, mfgEstab: 5160, src: ["CEN_ORANGE"] },
  { id: "sanbern", fips: "06071", name: "샌버너디노 카운티", state: "캘리포니아", sites: "치노 랩 · 북미품질센터", group: "office", pop: 2224091, popChg: 1.9, medAge: 34.7, u18: 24.1, o65: 14.6, laborForce: 1044326, unemp: 5.4, lfpr: 61.4, jobs: 848961, mfgJobs: 50785, autoJobs: 2621, partsJobs: 372, allWage: 1226, mfgWage: 1487, income: 85478, pci: 34343, poverty: 12.6, home: 505000, rent: 1801, hs: 82.5, college: 23.3, commute: 32.6, estab: 79726, mfgEstab: 1992, src: ["CEN_SANBERN"] },
  { id: "kern", fips: "06029", name: "컨 카운티", state: "캘리포니아", sites: "캘리포니아 주행시험장", group: "office", pop: 927068, popChg: 2, medAge: 32.7, u18: 27.1, o65: 13.4, laborForce: 412807, unemp: 9, lfpr: 58.5, jobs: 347044, mfgJobs: 13559, autoJobs: 1964, partsJobs: 37, allWage: 1187, mfgWage: 1677, income: 70210, pci: 29699, poverty: 18.6, home: 338300, rent: 1300, hs: 77, college: 18.8, commute: 24.4, estab: 28956, mfgEstab: 490, src: ["CEN_KERN"] },
  { id: "washtenaw", fips: "26161", name: "워시트노 카운티", state: "미시간", sites: "미국기술연구소 본부(HATCI)", group: "office", pop: 370214, popChg: -0.6, medAge: 35, u18: 17.2, o65: 17.7, laborForce: 207282, unemp: 4.3, lfpr: 63, jobs: 219230, mfgJobs: 11228, autoJobs: 2643, partsJobs: 2385, allWage: 1476, mfgWage: 1654, income: 89180, pci: 52714, poverty: 13.9, home: 374100, rent: 1463, hs: 96, college: 58.7, commute: 23.5, estab: 10012, mfgEstab: 470, src: ["CEN_WASHTENAW"] },
];
export const REGION_GROUP_LABEL: Record<Region["group"], string> = { plant: "생산 거점", office: "본사·연구 거점", ours: "(주)용산 공장" };
export const REGION_NOTE = "인구는 2025-07-01 추정치, 소득·주거·교육·통근·중위연령은 2020~2024년 5개년 조사, 실업률은 2025년 평균(10월 제외 11개월), 일자리·임금·사업체는 2025년 연평균(사업장 소재지 기준)";
export const REGION_SRC: Src = ["ACS_DP05", "BLS_LAUS", "BLS_QCEW"];

/* ---------------- 주 단위 비용·제도 ---------------- */
export type StateRow = {
  id: string; name: string; sites: string; corpTax: string; salesTax: string; salesNote: string; minWage: string; minWageNote?: string;
  power: number; powerPrev: number; union: number; unionPrev: number; rtw: string; rtwNote?: string; src: Src;
};
export const STATES: StateRow[] = [
  { id: "GA", name: "조지아", sites: "메타플랜트 · 기아 조지아 · (주)용산 잭슨 공장", corpTax: "4.99%", salesTax: "4%", salesNote: "지방세 별도", minWage: "7.25달러", minWageNote: "연방 기준 적용", power: 13.05, powerPrev: 8.2, union: 5.1, unionPrev: 3.8, rtw: "있음", rtwNote: "주법으로 노조 가입 강제 금지", src: ["GA_DOR", "GA_SALES", "DOL", "EIA", "BLS_UNION", "GA_DOL"] },
  { id: "AL", name: "앨라배마", sites: "HMMA · (주)용산 오펠리카 공장", corpTax: "6.5%", salesTax: "4%", salesNote: "지방세 별도 · 평균 합산 약 8%", minWage: "7.25달러", minWageNote: "주법 없음 · 연방 기준", power: 8.11, powerPrev: 7.76, union: 6.3, unionPrev: 6.6, rtw: "있음", rtwNote: "주 상무부 안내 기준", src: ["AL_DOR", "AL_TAXSUM", "DOL", "EIA", "BLS_UNION", "AL_COM"] },
  { id: "CA", name: "캘리포니아", sites: "북미 본부 · 기아 아메리카 본사 · 디자인센터 · 치노 랩 · 주행시험장 · CRADLE", corpTax: "8.84%", salesTax: "7.25%", salesNote: "지역세 0.10~2.00% 별도", minWage: "16.90달러", power: 24.12, powerPrev: 23.84, union: 14.9, unionPrev: 14.5, rtw: "미확인", rtwNote: "주정부 자료로 확인하지 못함", src: ["CA_FTB", "CA_CDTFA", "DOL", "EIA", "BLS_UNION"] },
  { id: "MI", name: "미시간", sites: "미국기술연구소 본부(HATCI)", corpTax: "6.0%", salesTax: "6%", salesNote: "지방 판매세 없음", minWage: "13.73달러", minWageNote: "2027-01-01 15.00달러 예정", power: 8.99, powerPrev: 8.4, union: 13.0, unionPrev: 13.4, rtw: "없음", rtwNote: "2024-02-13 민간 부문 폐지", src: ["MI_CIT", "MI_SALES", "DOL", "EIA", "BLS_UNION", "MI_LEO"] },
];
export const STATE_NOTE = "법인세율·판매세율은 주 세무당국 현행 안내(2026-11-25 확인), 전기요금은 2026년 8월 산업용 kWh당 센트, 노조 조직률은 2025년 임금근로자 중 조합원 비율";

/* ---------------- 전기요금 ---------------- */
export const POWER = [
  { state: "캘리포니아", now: 24.12, prev: 23.84 },
  { state: "조지아", now: 13.05, prev: 8.2, flag: "전년 대비 급등 · 한 달 치 잠정 통계(재확인 필요)" },
  { state: "미국 평균", now: 9.64, prev: 8.98, avg: true },
  { state: "미시간", now: 8.99, prev: 8.4 },
  { state: "앨라배마", now: 8.11, prev: 7.76 },
];

/* ---------------- 임금 ---------------- */
export type Wage = { id: string; label: string; group: "회사 공고" | "지역 통계" | "법정 최저"; low: number; high?: number; note: string; src: Src };
export const WAGES: Wage[] = [
  { id: "w1", label: "메타플랜트 생산직", group: "회사 공고", low: 24.18, note: "교대수당 1.50달러 별도 · 공고일 2026-11-04", src: ["W_HMGMA"] },
  { id: "w2", label: "기아 조지아 생산직", group: "회사 공고", low: 20.52, high: 30.4, note: "시작~최고 · 2교대 +2.00, 3교대 +1.50달러", src: ["W_KIA"] },
  { id: "w3", label: "HMMA 신규 53개 직무 평균", group: "회사 공고", low: 30.03, note: "증설로 생기는 일자리 평균. 생산직 신입 시급이 아님", src: ["AL_GOV"] },
  { id: "w4", label: "서배너 권역 생산직군", group: "지역 통계", low: 26.84, note: "2025년 5월 · 전 직종 28.24달러", src: ["BLS_SAV"] },
  { id: "w5", label: "몽고메리 권역 생산직군", group: "지역 통계", low: 23.3, note: "2025년 5월 · 전 직종 26.80달러", src: ["BLS_MGM"] },
  { id: "w6", label: "몽고메리 권역 기타 조립·가공원", group: "지역 통계", low: 22.22, note: "일자리 7,410개 · 전국 평균 대비 4.96배 밀집", src: ["BLS_MGM"] },
  { id: "w7", label: "미국 평균 생산직군", group: "지역 통계", low: 24.81, note: "전 직종 33.54달러", src: ["BLS_MGM"] },
  { id: "w8", label: "조지아·앨라배마", group: "법정 최저", low: 7.25, note: "연방 최저임금 적용", src: ["DOL"] },
  { id: "w9", label: "캘리포니아", group: "법정 최저", low: 16.9, note: "주 최저임금", src: ["DOL"] },
  { id: "w10", label: "미시간", group: "법정 최저", low: 13.73, note: "주 최저임금 · 2027-01-01 15.00달러 예정", src: ["DOL"] },
];

/* ---------------- 글로벌 생산 거점 ---------------- */
export type PlantRow = { diff?: string; id: string; co: "현대차" | "기아" | "현대차·기아"; entity: string; country: string; city?: string; capacity: number; actual: number; util: number; us?: boolean };
export const PLANTS: PlantRow[] = [
  { id: "SITE-KR-01", co: "현대차", entity: "현대자동차", country: "한국", city: "울산·아산·전주", capacity: 1808000, actual: 1846837, util: 102.1 },
  { id: "SITE-KR-02", co: "기아", entity: "기아", country: "한국", city: "광명·화성·광주, 서산 위탁", capacity: 1596000, actual: 1597342, util: 100.1 },
  { id: "SITE-IN-01", co: "현대차", entity: "HMIL", country: "인도", capacity: 824000, actual: 772830, util: 93.8, diff: "hmil-cap" },
  { id: "SITE-IN-02", co: "기아", entity: "Kia India", country: "인도", capacity: 431000, actual: 314100, util: 72.9 },
  { id: "SITE-MX-01", co: "기아", entity: "Kia Mexico", country: "멕시코", city: "누에보레온 페스케리아", capacity: 400000, actual: 288100, util: 72.0 },
  { id: "SITE-US-01", co: "현대차", entity: "HMMA", country: "미국", city: "앨라배마 몽고메리", capacity: 360000, actual: 362000, util: 100.6, us: true, diff: "hmma-cap" },
  { id: "SITE-US-03", co: "기아", entity: "Kia Georgia", country: "미국", city: "조지아 웨스트포인트", capacity: 347000, actual: 355000, util: 102.3, us: true, diff: "kiaga-cap" },
  { id: "SITE-SK-01", co: "기아", entity: "Kia Slovakia", country: "슬로바키아", city: "테플리치카 나드 바홈", capacity: 340000, actual: 296550, util: 87.2 },
  { id: "SITE-CZ-01", co: "현대차", entity: "HMMC", country: "체코", capacity: 330000, actual: 276175, util: 83.7 },
  { id: "SITE-BR-01", co: "현대차", entity: "HMB", country: "브라질", capacity: 210000, actual: 214139, util: 102.0 },
  { id: "SITE-TR-01", co: "현대차", entity: "HMTR", country: "튀르키예", capacity: 200000, actual: 197000, util: 98.5 },
  { id: "SITE-ID-01", co: "현대차", entity: "HMMI", country: "인도네시아", capacity: 150000, actual: 70900, util: 47.3 },
  { id: "SITE-VN-01", co: "현대차", entity: "HTMV", country: "베트남", capacity: 113000, actual: 42540, util: 37.6 },
  { id: "SITE-US-02", co: "현대차·기아", entity: "HMGMA", country: "미국", city: "조지아 엘라벨", capacity: 100000, actual: 65320, util: 65.3, us: true, diff: "hmgma-cap" },
];

export const REGION_COUNTS = [
  { region: "유럽", hq: "1", prod: "2", sales: "12", rd: "1", etc: "5" },
  { region: "인도·중동·아프리카", hq: "2", prod: "1", sales: "1", rd: "1", etc: "1" },
  { region: "중국", hq: "1", prod: "2", sales: "2", rd: "4", etc: "5" },
  { region: "북미", hq: "1", prod: "5", sales: "5", rd: "1", etc: "6" },
  { region: "아시아태평양", hq: "1", prod: "6", sales: "8", rd: "1", etc: "표기 없음" },
  { region: "중남미", hq: "1", prod: "표기 없음", sales: "표기 없음", rd: "표기 없음", etc: "표기 없음" },
  { region: "합계", hq: "7", prod: "16", sales: "28", rd: "8", etc: "17" },
];

/* ---------------- 법인 지분 ---------------- */
export type JvType = "solo" | "intra" | "external" | "unknown";
export const JV_LABEL: Record<JvType, string> = { solo: "그룹 단독", intra: "그룹 내 합작", external: "외부 합작", unknown: "미확인 포함" };
export type Holder = { name: string; pct: number | null; out?: boolean; unknown?: boolean };
export type Entity = { id: string; name: string; ko?: string; biz: string; country: string; us: boolean; /** 조사국 화면에만 보이는 법인 */ only?: "in"; jv: JvType; holders: Holder[]; note?: string; src: Src; diff?: string };
const AR: Src = ["HMC_AR", "KIA_AR"];
export const ENTITIES: Entity[] = [
  { id: "ENT-US-02", name: "Hyundai Motor Manufacturing Alabama (HMMA)", biz: "완성차 제조", country: "미국", us: true, jv: "solo", holders: [{ name: "HMA", pct: 100 }], src: AR },
  { id: "ENT-US-03", name: "Hyundai Motor Group Metaplant America (HMGMA)", biz: "완성차 제조", country: "미국", us: true, jv: "intra", holders: [{ name: "HMA", pct: 60 }, { name: "기아 측", pct: 40 }], src: AR },
  { id: "ENT-US-05", name: "Kia Georgia", biz: "완성차 제조", country: "미국", us: true, jv: "solo", holders: [{ name: "Kia America", pct: 100 }], src: AR },
  { id: "ENT-US-15", name: "HL-GA Battery Company", biz: "배터리 셀", country: "미국", us: true, jv: "external", holders: [{ name: "현대차그룹", pct: 50 }, { name: "LG에너지솔루션", pct: 50, out: true }], note: "한국 기업 간 합작 · 기준일 2024-12-31", src: ["LGES_AUDIT"] },
  { id: "ENT-US-16", name: "HYUNDAI-POSCO Louisiana Steel (HPLS)", biz: "전기로 제철", country: "미국", us: true, jv: "external", holders: [{ name: "현대제철", pct: 50 }, { name: "포스코", pct: 20, out: true }, { name: "현대차", pct: 15 }, { name: "기아", pct: 15 }], note: "2026년 1월 출자 개시 기준", src: ["STEEL_KO"] },
  { id: "ENT-US-17", name: "현대차그룹·SK온 배터리 합작법인", biz: "배터리 셀", country: "미국", us: true, jv: "unknown", holders: [{ name: "지분율 미확인", pct: null, unknown: true }], note: "SK온과 합작. 지분율·정식 명칭·세부 위치 미확인", src: ["HMGMA_OPEN"] },
  { id: "ENT-US-01", name: "Hyundai Motor America (HMA)", biz: "판매", country: "미국", us: true, jv: "solo", holders: [{ name: "현대차", pct: 100 }], src: AR },
  { id: "ENT-US-04", name: "Kia America", biz: "판매", country: "미국", us: true, jv: "solo", holders: [{ name: "기아", pct: 100 }], src: AR },
  { id: "ENT-US-07", name: "Genesis Motor America", biz: "판매", country: "미국", us: true, jv: "solo", holders: [{ name: "HMA", pct: 100 }], src: AR },
  { id: "ENT-US-06", name: "Hyundai America Technical Center (HATCI)", biz: "연구개발", country: "미국", us: true, jv: "solo", holders: [{ name: "현대차", pct: 100 }], src: AR },
  { id: "ENT-US-08", name: "Hyundai Capital America (HCA)", biz: "금융", country: "미국", us: true, jv: "intra", holders: [{ name: "HMA", pct: 80 }, { name: "기아", pct: 20 }], src: AR },
  { id: "ENT-US-09", name: "Hyundai Translead", biz: "트레일러 등 특장 제조", country: "미국", us: true, jv: "solo", holders: [{ name: "현대차", pct: 100 }], src: AR },
  { id: "ENT-US-10", name: "HTWO Logistics", biz: "완성차 판매 물류", country: "미국", us: true, jv: "unknown", holders: [{ name: "현대차 측", pct: 75 }, { name: "미확인", pct: 25, unknown: true }], src: AR },
  { id: "ENT-US-11", name: "HMG Global", biz: "신사업 투자·관리", country: "미국", us: true, jv: "intra", holders: [{ name: "현대차", pct: 49.5 }, { name: "기아", pct: 30.5 }, { name: "미확인", pct: 20, unknown: true }], src: AR },
  { id: "ENT-US-12", name: "Motional AD", biz: "자율주행", country: "미국", us: true, jv: "external", holders: [{ name: "현대차", pct: 45.04 }, { name: "기아", pct: 24.25 }, { name: "외부 주주 등(상세 미확인)", pct: 30.71, unknown: true }], src: AR },
  { id: "ENT-US-13", name: "Supernal", biz: "도심항공 기체 개발", country: "미국", us: true, jv: "intra", holders: [{ name: "현대차", pct: 44.44 }, { name: "기아", pct: 22.22 }, { name: "미확인", pct: 33.34, unknown: true }], src: AR },
  { id: "ENT-US-14", name: "Robotics and AI Institute", biz: "AI 연구", country: "미국", us: true, jv: "intra", holders: [{ name: "현대차", pct: 47.5 }, { name: "기아", pct: 28.5 }, { name: "미확인", pct: 24, unknown: true }], src: AR },
  { id: "ENT-KR-01", name: "기아", biz: "완성차", country: "한국", us: false, jv: "intra", holders: [{ name: "현대차", pct: 35.17 }, { name: "그 외 주주(상장사)", pct: 64.83, out: true }], note: "상장사, 최대주주 현대차", src: ["HMC_AR"], diff: "kia-stake" },
  { id: "ENT-CN-01", name: "북경현대 (BHMC)", biz: "완성차 제조", country: "중국", us: false, jv: "external", holders: [{ name: "현대차", pct: 50 }, { name: "현지 기업", pct: 50, out: true }], note: "현지 기업과 합작", src: ["HMC_AR"] },
  { id: "ENT-CN-03", name: "강소열달기아 (KCN)", biz: "완성차 제조", country: "중국", us: false, jv: "external", holders: [{ name: "기아", pct: 50 }, { name: "현지 기업", pct: 50, out: true }], note: "현지 기업과 합작", src: ["KIA_AR"] },
  { id: "ENT-CN-02", name: "Hyundai Motor Group China (HMGC)", biz: "투자 지주", country: "중국", us: false, jv: "unknown", holders: [{ name: "현대차", pct: 60 }, { name: "미확인", pct: 40, unknown: true }], src: ["HMC_AR"] },
  { id: "ENT-VN-01", name: "Hyundai Thanh Cong Vietnam (HTMV)", biz: "완성차 제조", country: "베트남", us: false, jv: "external", holders: [{ name: "현대차", pct: 50 }, { name: "탄콩(현지 기업)", pct: 50, out: true }], note: "현지 기업과 합작", src: ["HMC_AR"] },
  { id: "ENT-IN-01", name: "Hyundai Motor India Ltd. (HMIL)", biz: "완성차 제조·판매", country: "인도", us: false, jv: "solo", holders: [{ name: "현대차", pct: 82.5 }, { name: "일반 주주(인도 증시 상장)", pct: 17.5, out: true }], note: "인도 증시 상장 · 현대차 보유 670,346,400주 · 인도 기업과의 합작 아님", src: ["C_SHP"] },
  { id: "ENT-IN-02", name: "Kia India Pvt. Ltd.", biz: "완성차 제조·판매", country: "인도", us: false, jv: "solo", holders: [{ name: "기아", pct: 99.99 }], note: "인도 기업과의 합작 아님", src: ["KIA_AR"] },
  { id: "ENT-IN-03", name: "Hyundai Motor India Engineering Pvt. Ltd. (HMIE)", ko: "인도기술연구소", biz: "연구개발", country: "인도", us: false, only: "in", jv: "solo", holders: [{ name: "HMIL", pct: 100 }], src: ["HMC_AR"] },
  { id: "ENT-IN-04", name: "Hyundai India Insurance Broking Pvt. Ltd.", biz: "보험 중개", country: "인도", us: false, only: "in", jv: "unknown", holders: [{ name: "HMIL · 지분율 미확인", pct: null, unknown: true }], note: "HMIL 자회사로 공시. 지분율은 확인 못함", src: ["C_BOARD"] },
  { id: "ENT-IN-05", name: "FPEL TN Wind Farm Pvt. Ltd.", biz: "풍력 발전(전력 조달용)", country: "인도", us: false, only: "in", jv: "external", holders: [{ name: "HMIL", pct: 26.49 }, { name: "나머지 주주 미확인", pct: 73.51, unknown: true }], note: "소수 지분 투자", src: ["C_BOARD"] },
  { id: "ENT-TR-01", name: "Hyundai Motor Türkiye (HMTR)", biz: "완성차 제조", country: "튀르키예", us: false, jv: "solo", holders: [{ name: "현대차", pct: 97 }, { name: "미확인", pct: 3, unknown: true }], src: ["HMC_AR"] },
  { id: "ENT-CZ-01", name: "Hyundai Motor Manufacturing Czech (HMMC)", biz: "완성차 제조", country: "체코", us: false, jv: "solo", holders: [{ name: "현대차", pct: 100 }], src: ["HMC_AR"] },
  { id: "ENT-SK-01", name: "Kia Slovakia", biz: "완성차 제조", country: "슬로바키아", us: false, jv: "solo", holders: [{ name: "기아", pct: 100 }], src: ["KIA_AR"] },
  { id: "ENT-MX-01", name: "Kia Mexico", biz: "완성차 제조", country: "멕시코", us: false, jv: "solo", holders: [{ name: "기아", pct: 100 }], src: ["KIA_AR"] },
  { id: "ENT-BR-01", name: "Hyundai Motor Brasil (HMB)", biz: "완성차 제조", country: "브라질", us: false, jv: "solo", holders: [{ name: "현대차", pct: 100 }], src: ["HMC_AR"] },
  { id: "ENT-ID-01", name: "Hyundai Motor Manufacturing Indonesia (HMMI)", biz: "완성차 제조", country: "인도네시아", us: false, jv: "solo", holders: [{ name: "현대차", pct: 100 }], src: ["HMC_AR"] },
  { id: "ENT-SG-01", name: "HMGICS", biz: "혁신센터 겸 소규모 제조", country: "싱가포르", us: false, jv: "unknown", holders: [{ name: "현대차", pct: 40 }, { name: "기아", pct: 30 }, { name: "미확인", pct: 30, unknown: true }], src: AR },
  { id: "ENT-KZ-01", name: "Kia Qazaqstan", biz: "완성차 및 부품 판매", country: "카자흐스탄", us: false, jv: "external", holders: [{ name: "기아", pct: 50 }, { name: "상대방 미확인", pct: 50, unknown: true }], src: ["KIA_AR"] },
];

/* ---------------- 핀: 미국 ---------------- */
export const US_PINS: Pin[] = [
  {
    id: "ours-opelika", level: "us", kind: "ours", name: "(주)용산 오펠리카 공장", short: "오펠리카", place: "앨라배마주 리 카운티 오펠리카", state: "앨라배마", group: "(주)용산",
    lat: 32.645, lng: -85.378, regionId: "lee", flyAlt: 0.16,
    summary: "HKMC 미국 공장 세 곳 중 두 곳(기아 조지아, HMMA)과 같은 권역에 있는 (주)용산 생산 거점",
    kpis: [
      { label: "품목", value: "내장재 4종", note: "시트커버·선바이저·헤드라이닝·커스터마이징 제품" },
      { label: "법정 최저임금", value: "7.25달러", note: "앨라배마는 주법이 없어 연방 기준", src: ["DOL"] },
      { label: "산업용 전기요금", value: "8.11센트", note: "앨라배마 · 2026년 8월 · kWh당", src: ["EIA"] },
    ],
    sections: [
      { title: "생산 품목", bullets: [
        { text: "시트커버: 차량 시트 외피(가죽·인조가죽·직물)의 재단과 봉제" },
        { text: "선바이저: 운전석·조수석 상단 햇빛가리개" },
        { text: "헤드라이닝: 차량 실내 천장 내장재" },
        { text: "커스터마이징 제품: 카고 스크린, 매트 등 차량별 맞춤형 내장 액세서리" },
        { text: "두 공장 사이의 품목 분담은 받은 정보에 없어 구분하지 않았음" },
      ] },
      { title: "인근 인력 시장", bullets: [
        { text: "인접한 몽고메리 권역의 기타 조립·가공원 평균 시급은 22.22달러, 생산직군 평균은 23.30달러임(2025년 5월)", src: ["BLS_MGM"] },
        { text: "약 39km 떨어진 기아 조지아의 생산직 시작 시급은 20.52달러, 최고 30.40달러임", src: ["W_KIA"] },
        { text: "리 카운티 제조업 평균 주급은 1,304달러, 전 산업 1,075달러(2025년). 오번·오펠리카 권역의 직종별 임금 통계는 미확인" },
        { text: "봉제는 사람 손이 많이 가는 공정이라 완성차 공장과 같은 인력을 두고 경쟁하게 됨", interp: true },
      ] },
    ],
  },
  {
    id: "ours-jackson", level: "us", kind: "ours", name: "(주)용산 잭슨 공장", short: "잭슨", place: "조지아주 버츠 카운티 잭슨 (주 위치는 가정)", state: "조지아", group: "(주)용산",
    lat: 33.294, lng: -83.966, regionId: "butts", flyAlt: 0.16,
    summary: "조지아 중부에 있는 (주)용산 생산 거점. 잭슨을 조지아주 잭슨으로 가정해 표시(확인 필요)",
    kpis: [
      { label: "품목", value: "내장재 4종", note: "시트커버·선바이저·헤드라이닝·커스터마이징 제품" },
      { label: "조지아 법인세율", value: "4.99%", note: "주 세무당국 현행 안내", src: ["GA_DOR"] },
      { label: "산업용 전기요금", value: "13.05센트", note: "조지아 · 2026년 8월 · 재확인 필요", src: ["EIA"] },
    ],
    sections: [
      { title: "생산 품목", bullets: [
        { text: "시트커버, 선바이저, 헤드라이닝, 커스터마이징 제품(카고 스크린, 매트 등)" },
        { text: "두 공장 사이의 품목 분담은 받은 정보에 없어 구분하지 않았음" },
      ] },
      { title: "조지아주 여건", bullets: [
        { text: "조지아주는 2026-01-01부로 항만 관련 세제 혜택을 폐지했음. 남은 대표 혜택은 제조업 투자세액공제, 일자리 세액공제, 연구개발 세액공제임", src: ["K_SUMMIT"] },
        { text: "조지아 퀵스타트는 주정부가 기업 맞춤형으로 인력을 교육해 주는 제도임. 메타플랜트 옆 교육센터는 협력사 인력도 대상임", src: ["QS"] },
        { text: "법정 최저임금은 연방 7.25달러가 적용됨", src: ["DOL"] },
        { text: "버츠 카운티는 인구 2.7만 명, 제조업 일자리 1,023개, 대졸 이상 14.4%의 소규모 카운티. 인력은 주변 카운티에서 통근하는 구조일 가능성이 큼", src: ["CEN_BUTTS"], interp: true },
      ] },
    ],
  },
  {
    id: "SITE-US-02", level: "us", kind: "plant", name: "메타플랜트 아메리카 (HMGMA)", short: "메타플랜트", place: "조지아주 브라이언 카운티 엘라벨", state: "조지아", group: "조지아",
    lat: 32.158, lng: -81.455, regionId: "bryan", flyAlt: 0.16,
    summary: "현대차와 기아가 함께 쓰는 신공장임. 미국 증설 물량이 이곳에 집중됨",
    kpis: [
      { label: "2025년 생산실적", value: "65,320대", note: "2024년 3,632대", src: ["HMC_AR"] },
      { label: "가동률", value: "65.3%", note: "관리기준 능력 100,000대", src: ["HMC_AR"], diff: "hmgma-cap" },
      { label: "생산직 기본시급", value: "24.18달러", note: "교대수당 1.50달러 별도 · 2026-11-04 공고", src: ["W_HMGMA"] },
      { label: "직원", value: "약 2,000명", note: "2026-06 기준 · 2031년 8,500명 목표", src: ["KIA_SPORTAGE", "HMGMA_OPEN"] },
    ],
    production: [{ year: 2024, capacity: 10000, actual: 3632 }, { year: 2025, capacity: 100000, actual: 65320 }],
    prodNote: "2028년까지 20만 대를 더해 총 50만 대 목표(27억 달러, 일자리 3,000개). 증설분은 발표만 됐고 아직 설치 전",
    prodSrc: ["HMC_AR", "HMGMA_OPEN", "CEO25", "CEO26"],
    models: [
      { name: "아이오닉 5", power: "전기차", since: "2024년~", brand: "현대", sale: "ioniq5" },
      { name: "아이오닉 9", power: "전기차", since: "2025년~", brand: "현대", sale: "ioniq9" },
      { name: "스포티지 하이브리드", power: "하이브리드", since: "2026-06-02~", brand: "기아", sale: "sportage" },
    ],
    modelSrc: ["HMC_AR", "KIA_SPORTAGE"],
    sections: [
      { title: "기본 정보", bullets: [
        { text: "주소 1500 Genesis Dr., Ellabell. 부지 2,906에이커. 2024-10-03 첫 차량 생산, 2025-03-26 준공식", src: ["HMGMA_HOME", "HMGMA_OPEN"] },
        { text: "지분은 현대차 미국법인(HMA) 60%, 기아 측 40%임. 미국 기업이나 주정부와의 합작이 아님", src: ["HMC_AR", "KIA_AR"] },
        { text: "스포티지 하이브리드는 메타플랜트의 첫 기아 차종이자 첫 하이브리드임. 기아는 웨스트포인트와 합쳐 연 최대 55만 대 생산이 가능하다고 밝혔음", src: ["KIA_SPORTAGE"] },
        { text: "웨이모 로보택시용 아이오닉 5를 조립하며 2026년 4분기 첫 인도 예정임", src: ["CEO26"] },
      ] },
      { title: "부지 내 계열사", facts: [
        { label: "현대트랜시스", value: "시트", note: "연 42만 대분", src: ["HMGMA_STORY"] },
        { label: "현대모비스", value: "배터리 시스템, 콕핏·프런트엔드·섀시·PE 시스템 모듈", note: "배터리 시스템 연 30만 대분", src: ["HMGMA_STORY"] },
        { label: "현대글로비스", value: "통합물류센터, 차량출고센터(VPC)", note: "수소트럭 21대 운영", src: ["HMGMA_STORY", "HMGMA_OPEN"] },
        { label: "현대제철", value: "스틸서비스센터", note: "초고장력 강판 가공", src: ["HMGMA_STORY"] },
        { label: "HL-GA Battery", value: "배터리 셀", note: "LG에너지솔루션 합작 · 목표 연 30GWh", src: ["HMGMA_STORY"] },
      ] },
      { title: "협력사와 인력 양성", bullets: [
        { text: "2024년 말 기준 조지아 12개 카운티에서 메타플랜트 협력사가 25억 달러 이상 투자와 약 6,900개 일자리를 발표했음", src: ["HMGMA_OPEN"] },
        { text: "조지아항만청은 인근에 22개 협력사가 자리 잡았다고 밝혔음", src: ["GPA"] },
        { text: "조지아 퀵스타트가 공장 옆에 80,000제곱피트 규모 교육센터를 지어 현대차, 계열사, 협력사 인력을 맞춤 교육함", src: ["QS"] },
        { text: "보스턴 다이내믹스가 2026-09-21 부지 안에 로봇 응용센터(RMAC)를 열어 휴머노이드 로봇에 부품 서열 작업을 훈련시키고 있음", src: ["BD_RMAC"] },
      ] },
      { title: "물류", bullets: [
        { text: "서배너항에서 서쪽으로 약 30마일 거리임. 서배너항은 주 40회 선박 기항, 하루 트럭 게이트 처리 15,000건, 주 42편의 복층 열차를 운영함", src: ["GPA"] },
        { text: "브런즈윅항은 완성차 수출입 항만으로, 4번째 자동차 전용선 선석을 2027년 12월 개장 목표로 짓고 있음", src: ["GPA"] },
      ] },
      { title: "운영 리스크", bullets: [
        { text: "2025-09-04 연방 수사기관이 부지 내 HL-GA 배터리 공장에서 수색영장을 집행해 475명 이상을 불법 취업 혐의로 적발했다고 발표했음", src: ["DOJ"] },
        { text: "KOTRA는 이 사건을 비자 종류와 실제 업무가 맞지 않을 때의 위험 사례로 들고, 출장·파견 인력의 활동 범위를 다시 점검하라고 권고함", src: ["K_VISA"] },
        { text: "인구 5만 명대의 카운티라 목표 인원 8,500명을 카운티 안에서만 채우기 어려움. 인구 증가율과 주거비가 높아 인력 확보 비용이 오를 수 있음", interp: true },
      ] },
    ],
  },
  {
    id: "SITE-US-03", level: "us", kind: "plant", name: "기아 조지아 공장 (Kia Georgia)", short: "기아 조지아", place: "조지아주 트룹 카운티 웨스트포인트", state: "조지아", group: "조지아",
    lat: 32.918, lng: -85.125, regionId: "troup", flyAlt: 0.16,
    summary: "가동률이 100%를 넘는 기아의 미국 주력 공장임",
    kpis: [
      { label: "2025년 생산실적", value: "355,000대", note: "2024년 354,100대", src: ["KIA_AR"] },
      { label: "가동률", value: "102.3%", note: "관리기준 능력 347,000대", src: ["KIA_AR"], diff: "kiaga-cap" },
      { label: "생산직 시급", value: "20.52~30.40달러", note: "시작~최고 · 2교대 +2.00, 3교대 +1.50달러", src: ["W_KIA"] },
      { label: "직원", value: "3,200명 이상", note: "협력사·계열 포함 15,000명 이상", src: ["KIA_SPORTAGE", "KIAGA_HOME"] },
    ],
    production: [{ year: 2023, actual: 358000 }, { year: 2024, actual: 354100 }, { year: 2025, capacity: 347000, actual: 355000 }],
    prodSrc: ["KIA_AR", "KIA_TELL"],
    models: [
      { name: "텔루라이드", power: "내연기관", since: "2019-01~ · 신형 2025-12~", brand: "기아", sale: "telluride" },
      { name: "쏘렌토", power: "내연기관", since: "2020-09~", brand: "기아", sale: "sorento" },
      { name: "스포티지", power: "내연기관", since: "2022-02~", brand: "기아", sale: "sportage" },
      { name: "EV9", power: "전기차", since: "2024-05~", brand: "기아", sale: "ev9" },
      { name: "EV6", power: "전기차", since: "2025-01~", brand: "기아", sale: "ev6" },
    ],
    modelSrc: ["KIA_AR", "KIAGA_HOME"],
    sections: [
      { title: "기본 정보", bullets: [
        { text: "주소 7777 Kia Parkway, West Point. 법인 설립 2006년 10월, 2009년부터 가동, 부지 2,200에이커", src: ["KIA_AR", "GPA"] },
        { text: "Kia America가 100% 보유함", src: ["KIA_AR"] },
        { text: "2026-02-24 2027년형 텔루라이드 생산 개시와 누적 500만 대를 기념했음", src: ["KIA_TELL"] },
        { text: "HMMA가 만든 엔진을 공급받음", src: ["HMMA_FACT"] },
      ] },
      { title: "읽는 법", bullets: [
        { text: "브라이언 카운티보다 소득과 주거비가 낮고, 시작 시급(20.52달러)도 메타플랜트(24.18달러)보다 낮음", interp: true },
        { text: "트룹 카운티 제조업 평균 주급은 1,428달러, 자동차 제조 일자리 7,820개(2025년). 웨스트포인트 권역의 직종별 임금 통계는 미확인" },
      ] },
    ],
  },
  {
    id: "SITE-US-01", level: "us", kind: "plant", name: "현대 앨라배마 공장 (HMMA)", short: "HMMA", place: "앨라배마주 몽고메리", state: "앨라배마", group: "앨라배마",
    lat: 32.283, lng: -86.336, regionId: "mgm", flyAlt: 0.16,
    summary: "2005년부터 가동한 현대차의 미국 첫 공장임. 하이브리드와 EREV 생산으로 전환 중임",
    kpis: [
      { label: "2025년 생산실적", value: "362,000대", note: "2024년 358,000대, 2023년 369,000대", src: ["HMC_AR"] },
      { label: "가동률", value: "100.6%", note: "관리기준 능력 360,000대", src: ["HMC_AR"], diff: "hmma-cap" },
      { label: "생산직 기본시급", value: "미확인", note: "신규 53개 직무 평균은 30.03달러", src: ["AL_GOV"] },
      { label: "직원", value: "4,200명", note: "3교대", src: ["AL_GOV", "HMMA_FACT"] },
    ],
    production: [{ year: 2023, actual: 369000 }, { year: 2024, actual: 358000 }, { year: 2025, capacity: 360000, actual: 362000 }],
    prodSrc: ["HMC_AR", "HMMA_FACT"],
    models: [
      { name: "투싼", power: "내연기관", since: "생산 중", brand: "현대", sale: "tucson" },
      { name: "싼타페 · 싼타페 하이브리드", power: "혼합", since: "생산 중", brand: "현대", sale: "santafe" },
      { name: "싼타크루즈", power: "내연기관", since: "생산 중", brand: "현대", sale: "santacruz" },
      { name: "GV70 · 일렉트리파이드 GV70", power: "혼합", since: "생산 중", brand: "제네시스", sale: "gv70" },
    ],
    modelSrc: ["HMMA_FACT"],
    sections: [
      { title: "기본 정보", bullets: [
        { text: "2005년 생산 시작, 부지 1,744에이커. HMA가 100% 보유함", src: ["HMMA_FACT", "HMC_AR"] },
        { text: "엔진도 생산해 기아 조지아와 기아 멕시코 공장에 공급함", src: ["HMMA_FACT"] },
      ] },
      { title: "전환 계획", bullets: [
        { text: "2026-10-28 프로젝트 게임 체인저 발표. 하이브리드 엔진을 포함한 다종 엔진 생산과 EREV 기술을 도입하고, 차세대 투싼(하이브리드 포함)과 신형 싼타페를 생산함", src: ["AL_GOV"] },
        { text: "싼타페 EREV는 앨라배마 공장에서 생산함", src: ["CEO26"] },
      ] },
      { title: "경제 효과와 생태계", bullets: [
        { text: "공장과 협력사의 연간 경제효과 50억 달러 이상, 누적 투자 약 22억 달러", src: ["AL_GOV"] },
        { text: "앨라배마주 내 연간 구매액 31억 달러", src: ["HMMA_FACT"] },
        { text: "앨라배마에는 혼다, 현대, 마쓰다·토요타, 메르세데스의 조립공장이 있고 자동차 제조 직접 고용이 5만 명을 넘음", src: ["AIDT"] },
        { text: "AIDT는 주 상무부 산하 인력 양성 기관으로, 신규·증설 기업에 채용과 교육을 지원함", src: ["AIDT"] },
        { text: "20년 넘게 가동한 공장이라 협력사 기반이 이미 형성돼 있음. 인구는 줄고 있어 기존 숙련 인력 유지가 과제임", interp: true },
      ] },
    ],
  },
  {
    id: "SITE-US-06", level: "us", kind: "material", name: "루이지애나 제철소 (HPLS)", short: "루이지애나 제철소", place: "루이지애나주 어센션 패리시 도널드슨빌", state: "루이지애나", group: "루이지애나",
    lat: 30.101, lng: -90.994, flyAlt: 0.3,
    summary: "미국산 자동차용 강판을 만들 전기로 제철소임. 2029년 양산이 목표임",
    kpis: [
      { label: "투자", value: "58억 달러", note: "50%는 외부 조달", src: ["STEEL_EN", "STEEL_KO"] },
      { label: "생산 규모", value: "연 270만 톤", note: "열연·냉연 강판, 주로 자동차용", src: ["STEEL_EN"] },
      { label: "상업생산", value: "2029년 목표", src: ["STEEL_EN"] },
      { label: "일자리", value: "5,400개", note: "직접 1,300개", src: ["STEEL_EN"] },
    ],
    sections: [
      { title: "지분", facts: [
        { label: "현대제철", value: "50%", src: ["STEEL_KO"] },
        { label: "포스코", value: "20%", note: "그룹 외부 주주", src: ["STEEL_KO"] },
        { label: "현대차", value: "15%", src: ["STEEL_KO"] },
        { label: "기아", value: "15%", src: ["STEEL_KO"] },
      ] },
      { title: "기본 정보", bullets: [
        { text: "리버플렉스 메가파크에 위치하며, 프로젝트 계약의 70%가 루이지애나 기업과 체결됐음", src: ["LED"] },
        { text: "산업용 전기요금은 kWh당 6.10센트로 조사 대상 주 가운데 가장 낮음(2026년 8월)", src: ["EIA"] },
        { text: "완성차 거점은 아니지만 미국산 강판 조달과 직결됨. 내장재 품목에는 직접 영향이 작음", interp: true },
      ] },
    ],
  },
  {
    id: "SITE-US-HQ1", level: "us", kind: "hq", name: "현대차 북미 본부 (HMNA · HMA)", short: "현대차 북미 본부", place: "캘리포니아주 파운틴밸리", state: "캘리포니아", group: "캘리포니아",
    lat: 33.709, lng: -117.954, regionId: "orange", flyAlt: 0.25,
    summary: "미국·캐나다·멕시코 판매법인과 제네시스를 총괄하고 두 미국 공장의 운영을 감독함",
    kpis: [
      { label: "2025년 북미 판매", value: "1,192,919대", note: "소매 · 현대·제네시스 · 전년 대비 +8%", src: ["S_HMC25"] },
      { label: "2025년 미국 판매", value: "984,017대", note: "현대 901,686 + 제네시스 82,331 · +8%", src: ["S_HMC25", "S_HMA25"], diff: "hmc-us-sales" },
      { label: "2026년 1~11월 미국 판매", value: "837,142대", note: "현대 브랜드 · 전년 동기 대비 +2% · 하이브리드 +42%", src: ["S_HMA26"] },
      { label: "2025년 전동화 차량 비중", value: "30%", note: "미국 소매 기준 · 하이브리드 +36%, 전기차 +7%", src: ["S_HMA25"] },
    ],
    sales: "현대",
    sections: [
      { title: "기본 정보", bullets: [
        { text: "HMNA는 2018년 설립됐고 앨라배마 공장과 메타플랜트의 운영을 감독함", src: ["HMNA"] },
        { text: "2030년까지 미국 판매 차량의 약 80%를 미국에서 조립하고, 미국 내 부품 조달 비중도 약 80%로 높이는 것이 목표임", src: ["HMNA"] },
        { text: "딜러 1,400곳, 2026~2030년 신차·대폭 개선 모델 36종 계획", src: ["HMNA"] },
        { text: "2030년 북미 판매 목표 144만 대", src: ["S_HMC25"] },
        { text: "캘리포니아는 최저임금 16.90달러, 산업용 전기요금이 미국 평균의 약 2.5배로 사업비가 높음", src: ["DOL", "EIA"] },
        { text: "생산이 아니라 의사결정 기능이 모인 곳임. 협력사에는 구매·품질 협의 창구가 되는 지역임", interp: true },
      ] },
    ],
  },
  {
    id: "SITE-US-HQ2", level: "us", kind: "hq", name: "기아 아메리카 본사 · 현대 디자인센터", short: "어바인", place: "캘리포니아주 어바인", state: "캘리포니아", group: "캘리포니아",
    lat: 33.68, lng: -117.78, regionId: "orange", flyAlt: 0.25,
    summary: "기아 미국 판매 본사와 현대 미국 디자인·엔지니어링 센터가 있는 도시",
    kpis: [
      { label: "2025년 기아 미국 판매", value: "852,155대", note: "총판매 · 전년 대비 +7% · 3년 연속 최고", src: ["S_KIA25"], diff: "kia-us-sales" },
      { label: "2026년 1~11월 미국 판매", value: "820,121대", note: "전년 동기 대비 +6% · 소매 741,033대", src: ["S_KIA26"] },
      { label: "2025년 미국 시장점유율", value: "5.2%", note: "전년 대비 +0.2%p", src: ["KIA_AR"] },
      { label: "2025년 친환경차 비중", value: "20.7%", note: "미국 소매 기준 · 전년 17.9%", src: ["KIA_AR"] },
    ],
    sales: "기아",
    sections: [
      { title: "시설", facts: [
        { label: "Kia America", value: "판매 본사", note: "기아 100% 보유", src: ["KIA_SPORTAGE", "KIA_AR"] },
        { label: "미국 디자인·엔지니어링 센터", value: "90,000제곱피트", src: ["CPG"] },
      ] },
      { title: "읽는 법", bullets: [
        { text: "내장재의 색상·소재는 디자인 단계에서 정해짐. 미국 전용 차종의 디자인 기능이 이 지역에 있음", interp: true },
      ] },
    ],
  },
  {
    id: "SITE-US-RD3", level: "us", kind: "rd", name: "치노 랩 · 북미품질센터", short: "치노", place: "캘리포니아주 치노", state: "캘리포니아", group: "캘리포니아",
    lat: 34.012, lng: -117.689, regionId: "sanbern", flyAlt: 0.25,
    summary: "파워트레인 연구 랩과 북미 품질 기능이 있음",
    sections: [{ title: "기본 정보", bullets: [{ text: "파워트레인 연구 랩, 북미품질센터", src: ["CPG"] }] }],
  },
  {
    id: "SITE-US-RD2", level: "us", kind: "rd", name: "캘리포니아 주행시험장", short: "주행시험장", place: "캘리포니아주 캘리포니아시티", state: "캘리포니아", group: "캘리포니아",
    lat: 35.126, lng: -117.986, regionId: "kern", flyAlt: 0.25,
    summary: "모하비 사막에 있는 차량 시험장임",
    kpis: [{ label: "부지", value: "4,500에이커", src: ["CPG"] }, { label: "개장", value: "2005년", note: "8,000만 달러 시설", src: ["CPG"] }],
    sections: [{ title: "기본 정보", bullets: [{ text: "HATCI가 운영하는 주행시험장임", src: ["CPG"] }] }],
  },
  {
    id: "SITE-US-RD5", level: "us", kind: "rd", name: "CRADLE", short: "CRADLE", place: "캘리포니아주 실리콘밸리 (대략 위치)", state: "캘리포니아", group: "캘리포니아",
    lat: 37.39, lng: -122.03, flyAlt: 0.25,
    summary: "신기술 발굴 거점임",
    sections: [{ title: "기본 정보", bullets: [{ text: "실리콘밸리에 있는 신기술 거점. 세부 주소는 확인한 자료에 없음", src: ["CPG"] }, { text: "세부 위치 미확인으로 지역 지표 미연결" }] }],
  },
  {
    id: "SITE-US-RD1", level: "us", kind: "rd", name: "미국기술연구소 본부 (HATCI)", short: "HATCI", place: "미시간주 슈피리어 타운십", state: "미시간", group: "미시간",
    lat: 42.27, lng: -83.63, regionId: "washtenaw", flyAlt: 0.3,
    summary: "미국 시장용 차량의 엔지니어링과 시험을 맡는 연구소 본부임",
    kpis: [
      { label: "시설 규모", value: "220,000제곱피트", src: ["CPG"] },
      { label: "지역 투자", value: "7억 3,900만 달러 이상", note: "지난 10년", src: ["HATCI"] },
    ],
    sections: [
      { title: "기본 정보", bullets: [
        { text: "현대차가 100% 보유함", src: ["HMC_AR"] },
        { text: "2023년 이후 사고조사 랩(59,000제곱피트), 고전압 배터리 랩, 충돌시험 시설, 500m 트랙을 증설했음", src: ["HATCI"] },
        { text: "KOTRA 디트로이트무역관이 매년 한·미 미래모빌리티 파트너링 상담회를 열어 미국 완성차·부품사와 한국 부품사를 연결함", src: ["K_PARTS"] },
      ] },
    ],
  },
];

export const UNPINNED = [
  { name: "HL-GA 배터리 공장", note: "메타플랜트 부지 안에 있어 메타플랜트 핀에 포함" },
  { name: "현대차그룹·SK온 합작 배터리 공장", note: "조지아주. 세부 위치 미확인이라 핀 없음. 2026년 내 가동 목표" },
  { name: "기아 중남미권역본부", note: "플로리다주 마이애미. 기아 채용 사이트 안내 기준이며 주소 미확인이라 핀 없음" },
];

/* ---------------- 핀: 세계 ---------------- */
const prodFact = (id: string): Fact => {
  const p = PLANTS.find((x) => x.id === id)!;
  return { label: `${p.entity}${p.city ? " · " + p.city : ""}`, value: `${p.actual.toLocaleString()}대`, note: `능력 ${p.capacity.toLocaleString()}대 · 가동률 ${p.util.toFixed(1)}%`, src: [p.co === "기아" ? "KIA_AR" : "HMC_AR"], diff: p.diff };
};
const CAP_NOTE = "수도 위치에 표시한 국가 단위 핀임. 공장의 도시 위치는 해당 국가를 조사하는 달에 확정함";
const COUNTRY_PINS: Pin[] = [
  {
    id: "C-US", level: "world", kind: "country", name: "미국", short: "미국", place: "상세 조사 국가", group: "북미", lat: 36.5, lng: -92, flyAlt: 0.8,
    summary: "완성차 공장 3곳(앨라배마 1, 조지아 2)과 본부·연구개발 거점이 있음. 미국 지도에서 도시별로 볼 수 있음",
    kpis: [
      { label: "2025년 3개 공장 생산", value: "782,320대", src: ["HMC_AR", "KIA_AR"] },
      { label: "생산법인 소유", value: "그룹 내부 100%", note: "현지 기업 합작 아님", src: ["HMC_AR", "KIA_AR"] },
      { label: "2025년 미국 판매", value: "1,836,172대", note: "현대·제네시스 984,017 + 기아 852,155", src: ["S_HMC25", "S_KIA25"] },
      { label: "2025~2028년 투자 계획", value: "260억 달러", note: "직접 일자리 25,000개", src: ["INV26"] },
    ],
    sections: [
      { title: "2025년 생산", facts: [prodFact("SITE-US-01"), prodFact("SITE-US-03"), prodFact("SITE-US-02")] },
      { title: "그룹 계획", bullets: [
        { text: "2030년까지 글로벌 생산능력 127만 대 추가 중 북미가 50만 대임. 북미 현지 조달 비중 목표를 60%에서 80%로 올렸음", src: ["CEO26"] },
        { text: "2025~2028년 투자에는 루이지애나 제철소, 완성차 증설, 연 3만 대 규모 로봇 시설이 포함됨. 로봇 시설의 위치는 미확인임", src: ["INV26"] },
      ] },
    ],
  },
  {
    id: "C-KR", level: "world", kind: "country", name: "한국", short: "한국", place: "국가 단위 표시", group: "아시아태평양", lat: 37.5665, lng: 126.978, flyAlt: 1.1,
    summary: "현대차·기아 본사와 남양연구소, 두 회사의 최대 생산 거점이 있음",
    kpis: [
      { label: "현대차 국내 생산", value: "1,846,837대", note: "가동률 102.1%", src: ["HMC_AR"] },
      { label: "기아 국내 생산", value: "1,597,342대", note: "가동률 100.1%", src: ["KIA_AR"] },
      { label: "현대차의 기아 지분", value: "35.17%", src: ["HMC_AR"], diff: "kia-stake" },
    ],
    sections: [
      { title: "2025년 생산", facts: [prodFact("SITE-KR-01"), prodFact("SITE-KR-02")] },
      { title: "표시 기준", bullets: [{ text: CAP_NOTE }] },
    ],
  },
  {
    id: "C-IN", level: "world", kind: "country", name: "인도", short: "인도", place: "상세 조사 국가", group: "인도·중동·아프리카", lat: 21.5, lng: 78.5, flyAlt: 0.9,
    summary: "완성차 공장 3곳(타밀나두, 마하라슈트라, 안드라프라데시)과 본사 사무소·연구개발 거점이 있음. 인도 지도에서 주·도시별로 볼 수 있음",
    kpis: [
      { label: "인도 내 그룹 생산능력", value: "연 142만 5천 대", note: "현대 첸나이 82.4만 + 푸네 17만 + 기아 43.1만", src: ["C_BOARD", "C_PUNE", "KIA_AR"], diff: "hmil-cap" },
      { label: "현대 2026년 1~11월 판매", value: "758,128대", note: "내수 586,373 + 수출 171,755 · +8.3%", src: ["X_HMC26"] },
      { label: "생산법인 소유", value: "현대차 82.50% · 기아 99.99%", note: "인도 기업과의 합작 아님", src: ["C_SHP", "KIA_AR"] },
      { label: "2026~2032년 투자 계획", value: "155억 달러", note: "전담 투자 법인 설립 예정", src: ["C_INV"] },
    ],
    sections: [
      { title: "2025년 생산", facts: [prodFact("SITE-IN-01"), prodFact("SITE-IN-02")] },
      { title: "최근 변화", bullets: [
        { text: "현대 푸네 공장이 2025년 10월 생산을 시작해 2026-10-14 개소. 연 17만 대에서 2030년 32만 대로 증설 계획", src: ["C_PUNE"] },
        { text: "기아 제2공장(연 20만 대, 2030년 초 생산) 발표", src: ["C_KIA2"] },
        { text: "텔랑가나주 자히라바드 신규 R&D 센터 2026-12-09 착공", src: ["C_RND"] },
      ] },
      { title: "표시 기준", bullets: [
        { text: "세계 화면은 국가 단위 핀 1개. 공장·본사·연구개발 거점은 인도 지도에서 주·도시 단위로 표시" },
        { text: "2025년 생산표에는 첸나이와 기아 공장만 포함. 푸네 공장은 2025년 10월 생산 시작이라 연간 값 없음" },
      ] },
    ],
  },
  {
    id: "C-CN", level: "world", kind: "country", name: "중국", short: "중국", place: "국가 단위 표시", group: "중국", lat: 39.9, lng: 116.4, flyAlt: 1.1,
    summary: "현지 기업과 50:50으로 합작한 공장이 있는 국가임. 생산량은 연결 실적에 들어가지 않음",
    sections: [
      { title: "지분", facts: [
        { label: "북경현대 (BHMC)", value: "현대차 50%", note: "현지 기업과 합작", src: ["HMC_AR"] },
        { label: "강소열달기아 (KCN)", value: "기아 50%", note: "현지 기업과 합작", src: ["KIA_AR"] },
        { label: "Hyundai Motor Group China", value: "현대차 60%", note: "투자 지주 성격", src: ["HMC_AR"] },
      ] },
      { title: "유의 사항", bullets: [
        { text: "두 합작 공장의 생산능력과 실적은 사업보고서 생산표에 없음", src: ["HMC_AR", "KIA_AR"] },
        { text: CAP_NOTE },
      ] },
    ],
  },
  {
    id: "C-MX", level: "world", kind: "country", name: "멕시코", short: "멕시코", place: "누에보레온주 페스케리아", group: "북미", lat: 25.78, lng: -100.05, flyAlt: 1.0,
    summary: "기아의 북미 두 번째 공장이 있음. USMCA 원산지 기준의 영향을 직접 받음",
    sections: [
      { title: "2025년 생산", facts: [prodFact("SITE-MX-01")] },
      { title: "기본 정보", bullets: [
        { text: "기아가 100% 보유함", src: ["KIA_AR"] },
        { text: "미국 HMMA가 만든 엔진을 공급받음", src: ["HMMA_FACT"] },
      ] },
    ],
  },
  {
    id: "C-SK", level: "world", kind: "country", name: "슬로바키아", short: "슬로바키아", place: "테플리치카 나드 바홈", group: "유럽", lat: 49.23, lng: 18.79, flyAlt: 0.9,
    summary: "기아의 유럽 생산 거점임",
    sections: [{ title: "2025년 생산", facts: [prodFact("SITE-SK-01")] }, { title: "지분", bullets: [{ text: "기아가 100% 보유함", src: ["KIA_AR"] }] }],
  },
  {
    id: "C-CZ", level: "world", kind: "country", name: "체코", short: "체코", place: "국가 단위 표시", group: "유럽", lat: 50.08, lng: 14.44, flyAlt: 0.9,
    summary: "현대차의 유럽 생산 거점임",
    sections: [{ title: "2025년 생산", facts: [prodFact("SITE-CZ-01")] }, { title: "지분", bullets: [{ text: "현대차가 100% 보유함", src: ["HMC_AR"] }, { text: CAP_NOTE }] }],
  },
  {
    id: "C-TR", level: "world", kind: "country", name: "튀르키예", short: "튀르키예", place: "국가 단위 표시", group: "유럽", lat: 39.93, lng: 32.86, flyAlt: 1.0,
    summary: "현대차의 생산 거점임",
    sections: [{ title: "2025년 생산", facts: [prodFact("SITE-TR-01")] }, { title: "지분", bullets: [{ text: "현대차가 97% 보유함", src: ["HMC_AR"] }, { text: CAP_NOTE }] }],
  },
  {
    id: "C-BR", level: "world", kind: "country", name: "브라질", short: "브라질", place: "국가 단위 표시", group: "중남미", lat: -15.79, lng: -47.88, flyAlt: 1.2,
    summary: "현대차의 중남미 생산 거점임",
    sections: [{ title: "2025년 생산", facts: [prodFact("SITE-BR-01")] }, { title: "지분", bullets: [{ text: "현대차가 100% 보유함", src: ["HMC_AR"] }, { text: CAP_NOTE }] }],
  },
  {
    id: "C-VN", level: "world", kind: "country", name: "베트남", short: "베트남", place: "국가 단위 표시", group: "아시아태평양", lat: 21.03, lng: 105.85, flyAlt: 1.0,
    summary: "현지 기업 탄콩과 50:50으로 합작한 공장임",
    sections: [{ title: "2025년 생산", facts: [prodFact("SITE-VN-01")] }, { title: "지분", bullets: [{ text: "현대차 50%, 현지 기업(탄콩) 50%. 지분은 절반이지만 현대차 연결 실적에 포함됨", src: ["HMC_AR"] }, { text: CAP_NOTE }] }],
  },
  {
    id: "C-ID", level: "world", kind: "country", name: "인도네시아", short: "인도네시아", place: "국가 단위 표시", group: "아시아태평양", lat: -6.175, lng: 106.827, flyAlt: 1.0,
    summary: "현대차의 아세안 생산 거점임",
    sections: [{ title: "2025년 생산", facts: [prodFact("SITE-ID-01")] }, { title: "지분", bullets: [{ text: "현대차가 100% 보유함", src: ["HMC_AR"] }, { text: CAP_NOTE }] }],
  },
  {
    id: "C-SG", level: "world", kind: "country", name: "싱가포르", short: "싱가포르", place: "HMGICS · 2 Bulim Link", group: "아시아태평양", lat: 1.356, lng: 103.69, flyAlt: 0.9,
    summary: "혁신센터 겸 소규모 제조 시설이 있음",
    sections: [{ title: "지분", facts: [
      { label: "현대차", value: "40%", src: ["HMC_AR"] }, { label: "기아", value: "30%", src: ["KIA_AR"] }, { label: "나머지 30%", value: "미확인" },
    ] }, { title: "유의 사항", bullets: [{ text: "연결 생산실적에 포함되지 않음" }, { text: "현대차그룹 싱가포르 글로벌 혁신센터(HMGICS)의 주소는 2 Bulim Link임", src: ["HMC_NET"] }] }],
  },
  {
    id: "C-SA", level: "world", kind: "country", name: "사우디아라비아", short: "사우디", place: "국가 단위 표시", group: "인도·중동·아프리카", lat: 24.71, lng: 46.68, flyAlt: 1.0,
    summary: "2025년에 설립한 신규 생산법인(HMMME)임",
    sections: [{ title: "계획", facts: [
      { label: "가동", value: "2026년 4분기 예정", src: ["SR26", "CEO25"] }, { label: "규모", value: "연 5만 대", src: ["CEO25"] }, { label: "지분 구조", value: "미확인" },
    ] }, { title: "표시 기준", bullets: [{ text: CAP_NOTE }] }],
  },
  {
    id: "C-KZ", level: "world", kind: "country", name: "카자흐스탄", short: "카자흐스탄", place: "국가 단위 표시", group: "인도·중동·아프리카", lat: 51.17, lng: 71.43, flyAlt: 1.0,
    summary: "기아가 50%를 가진 법인이 있음",
    sections: [{ title: "지분", facts: [
      { label: "Kia Qazaqstan", value: "기아 50%", note: "합작 상대방 미확인", src: ["KIA_AR"] }, { label: "생산 규모", value: "미확인" },
    ] }, { title: "표시 기준", bullets: [{ text: CAP_NOTE }] }],
  },
];

/* ---------------- 핀: 세계 본부·연구개발 (미국 외) ---------------- */
const CITY_NOTE = "도시 단위의 대략적인 위치임. 건물 좌표가 아님";
const NET_NOTE = "주소는 현대차 공식 사이트의 글로벌 네트워크 안내를 따랐음. 게시일이 없는 현행 페이지이며 2026-11-24에 확인했음";
const KIA_NET_NOTE = "기아 권역본부의 도시는 기아 채용 사이트의 현행 안내를 따랐고, 주소는 미확인임. 권역본부 직제는 2025 사업보고서의 임원 현황으로 확인했음";
export const WORLD_SITE_PINS: Pin[] = [
  /* 한국 */
  {
    id: "HQ-KR-SEOUL", level: "world", kind: "hq", name: "현대차·기아 본사", short: "양재 본사", place: "서울 서초구 헌릉로 12", country: "한국", group: "아시아태평양", lat: 37.4643, lng: 127.0428, flyAlt: 0.1,
    summary: "현대자동차와 기아가 함께 쓰는 본사임",
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "서울 서초구 헌릉로 12", src: ["HMC_NET", "KIA_WORK"] },
        { label: "현대차의 기아 지분", value: "35.17%", src: ["HMC_AR"], diff: "kia-stake" },
      ] },
      { title: "표시 기준", bullets: [{ text: CITY_NOTE }] },
    ],
  },
  {
    id: "RD-KR-NAMYANG", level: "world", kind: "rd", name: "남양연구소 (현대·기아 기술연구소)", short: "남양연구소", place: "경기 화성시 현대연구소로 150", country: "한국", group: "아시아태평양", lat: 37.165, lng: 126.815, flyAlt: 0.1,
    summary: "현대차와 기아가 함께 쓰는 중심 연구소임. 해외 기술연구소는 이곳과 협업해 현지 모델을 개발함",
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "경기 화성시 현대연구소로 150", src: ["HMC_NET"] },
        { label: "기아 글로벌 디자인", value: "남양 소재", note: "미국·유럽·중국·인도 스튜디오와 협업", src: ["KIA_DESIGN"] },
      ] },
      { title: "해외 연구소와의 관계", bullets: [
        { text: "인도기술연구소는 2006년 남양연구소 지원 조직으로 출발했음", src: ["J_IN"] },
        { text: "중국·일본 연구소도 남양연구소와 함께 현지 기능을 개발한 사례가 소개됐음", src: ["J_CN", "J_JP"] },
      ] },
      { title: "표시 기준", bullets: [{ text: CITY_NOTE }] },
    ],
  },
  {
    id: "RD-KR-MABUK", level: "world", kind: "rd", name: "환경기술연구소", short: "환경기술연구소", place: "경기 용인시 기흥구 마북로 240번길 17-5", country: "한국", group: "아시아태평양", lat: 37.2975, lng: 127.118, flyAlt: 0.1,
    summary: "현대차·기아의 연구개발 거점 가운데 하나로 용인 마북에 있음",
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "경기 용인시 기흥구 마북로 240번길 17-5", src: ["KIA_WORK"] },
        { label: "연구 분야", value: "미확인", note: "공식 안내에는 주소만 있음" },
      ] },
      { title: "표시 기준", bullets: [{ text: CITY_NOTE }] },
    ],
  },
  /* 독일 */
  {
    id: "HQ-DE-OFFENBACH", level: "world", kind: "hq", name: "현대차 유럽법인 (Hyundai Motor Europe)", short: "현대 유럽법인", place: "독일 헤센주 오펜바흐", country: "독일", group: "유럽", lat: 50.1087, lng: 8.7335, flyAlt: 0.045,
    summary: "현대차의 유럽 마케팅과 판매를 맡는 법인임. 독일 판매법인도 같은 주소를 씀",
    kpis: [
      { label: "현대차 지분", value: "100%", note: "Hyundai Motor Europe GmbH", src: ["HMC_AR"] },
      { label: "사업 내용", value: "마케팅·완성차 판매", src: ["HMC_AR"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "Kaiserleipromenade 5, 63067 Offenbach", src: ["HMC_NET"] },
        { label: "같은 주소의 법인", value: "Hyundai Motor Deutschland", note: "독일 판매법인, 현대차 100%", src: ["HMC_NET", "HMC_AR"] },
      ] },
      { title: "표시 기준", bullets: [{ text: NET_NOTE }, { text: CITY_NOTE }] },
    ],
  },
  {
    id: "HQ-DE-FRANKFURT", level: "world", kind: "hq", name: "기아 유럽본부 · 기아 유럽디자인센터", short: "기아 유럽본부", place: "독일 헤센주 프랑크푸르트", country: "독일", group: "유럽", lat: 50.1128, lng: 8.648, flyAlt: 0.045,
    summary: "기아의 유럽 지주회사와 유럽 디자인 스튜디오가 있는 도시임",
    kpis: [
      { label: "기아 지분", value: "100%", note: "Kia Europe GmbH · 지주회사", src: ["KIA_AR"] },
      { label: "설립", value: "2002년 5월", src: ["KIA_AR"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "Kia Europe 주소", value: "Theodor-Heuss-Allee 11, 60486 Frankfurt am Main", src: ["KIA_AR"] },
        { label: "같은 주소의 법인", value: "Kia Deutschland", note: "독일 판매법인", src: ["KIA_AR"] },
        { label: "기아 디자인 유럽", value: "프랑크푸르트 소재", note: "유럽 시장용 디자인 개발", src: ["KIA_DESIGN"] },
      ] },
      { title: "참고", bullets: [
        { text: "현대차그룹은 2023년 프랑크푸르트에 UX 스튜디오를 세웠음. 세부 주소는 미확인임", src: ["J_EU"] },
        { text: CITY_NOTE },
      ] },
    ],
  },
  {
    id: "RD-DE-RUSSELSHEIM", level: "world", kind: "rd", name: "유럽기술연구소 (HMETC) · 현대 유럽디자인센터", short: "유럽기술연구소", place: "독일 헤센주 뤼셀스하임", country: "독일", group: "유럽", lat: 49.993, lng: 8.42, flyAlt: 0.045,
    summary: "1995년에 세운 현대차그룹의 유럽 연구개발 거점임. 현대차와 기아의 유럽 전용 모델 개발을 맡아 왔음",
    kpis: [
      { label: "임직원", value: "약 500명", src: ["J_EU"] },
      { label: "현대차 지분", value: "100%", note: "HMETC", src: ["HMC_AR"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "Hyundai-Platz, 65428 Rüsselsheim", src: ["HMC_NET"] },
        { label: "같은 주소의 조직", value: "Hyundai Design Center Europe", src: ["HMC_NET"] },
        { label: "설립", value: "1995년", src: ["J_EU"] },
      ] },
      { title: "역할과 시설", bullets: [
        { text: "유럽 전용 모델인 기아 씨드와 현대 i30 개발을 주도했고, 고성능 브랜드 N의 주행 성능 검증을 맡았음", src: ["J_EU"] },
        { text: "스퀘어 캠퍼스를 새로 지어 개발 시설을 넓혔고, 그룹에서 가장 큰 4륜 소음·진동 시험 설비를 들였음", src: ["J_EU", "EU_TEST"] },
        { text: "스퀘어 캠퍼스의 개소 시점은 자료마다 다르게 적혀 있어 확정하지 않았음" },
      ] },
      { title: "표시 기준", bullets: [{ text: NET_NOTE }, { text: CITY_NOTE }] },
    ],
  },
  {
    id: "RD-DE-NURBURG", level: "world", kind: "rd", name: "뉘르부르크링 테스트센터", short: "뉘르부르크링", place: "독일 라인란트팔츠주 뉘르부르크", country: "독일", group: "유럽", lat: 50.34, lng: 6.95, flyAlt: 0.12,
    summary: "뉘르부르크링 서킷 옆에 있는 주행 시험 시설임. 현대·기아·제네시스 차량의 주행 성능과 내구성을 검증함",
    sections: [
      { title: "기본 정보", facts: [
        { label: "내구 시험 시작", value: "2011년", src: ["EU_TEST"] },
        { label: "테스트센터 설립", value: "2013년", src: ["EU_TEST"] },
        { label: "최근 증설", value: "834㎡ 추가", note: "2025년 1월 발표", src: ["EU_TEST"] },
      ] },
      { title: "역할", bullets: [
        { text: "유럽기술연구소가 유럽 판매 차량과 주요 글로벌 모델의 승차감·핸들링, 소음·진동 성능을 이곳에서 다듬음", src: ["J_EU"] },
        { text: CITY_NOTE },
      ] },
    ],
  },
  /* 중국 */
  {
    id: "HQ-CN-BEIJING", level: "world", kind: "hq", name: "현대차그룹 중국 유한공사 (HMGC)", short: "HMGC 베이징", place: "중국 베이징 차오양구", country: "중국", group: "중국", lat: 39.9575, lng: 116.462, flyAlt: 0.05,
    summary: "현대차그룹의 중국 투자 법인임",
    kpis: [
      { label: "현대차 지분", value: "60%", note: "사업 내용: 투자", src: ["HMC_AR"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "No.38 Xiaoyun Road, Chaoyang District, Beijing", note: "hyundai-motor Tower 25층", src: ["HMC_NET"] },
      ] },
      { title: "표시 기준", bullets: [{ text: NET_NOTE }, { text: CITY_NOTE }] },
    ],
  },
  {
    id: "RD-CN-YANTAI", level: "world", kind: "rd", name: "중국기술연구소 · 기아 넥스트 디자인 차이나", short: "중국기술연구소", place: "중국 산둥성 옌타이", country: "중국", group: "중국", lat: 37.53, lng: 121.39, flyAlt: 0.3,
    summary: "2013년에 연 중국 연구개발 거점임. 중국 전용 모델을 현지에서 개발함",
    sections: [
      { title: "기본 정보", facts: [
        { label: "위치", value: "산둥성 옌타이시", note: "세부 주소 미확인", src: ["J_CN"] },
        { label: "개소", value: "2013년", src: ["J_CN"] },
        { label: "기아 디자인", value: "Kia Next Design China", note: "중국 전용 차량 디자인", src: ["KIA_DESIGN"] },
      ] },
      { title: "역할", bullets: [
        { text: "쿠스토, 일렉시오 등 중국 전용 모델을 개발했음", src: ["J_CN"] },
        { text: CITY_NOTE },
      ] },
    ],
  },
  {
    id: "RD-CN-SHANGHAI", level: "world", kind: "rd", name: "AVP 차이나 · 기아 퓨처 디자인 차이나", short: "상하이", place: "중국 상하이 황푸구", country: "중국", group: "중국", lat: 31.2304, lng: 121.485, flyAlt: 0.3,
    summary: "소프트웨어 중심 차량 기술을 연구하는 조직과 기아의 중국 디자인 전략 스튜디오가 있는 도시임",
    sections: [
      { title: "기본 정보", facts: [
        { label: "AVP 차이나", value: "2021년 6월 설립", note: "2025년에 중국선행기술연구소에서 이름 변경", src: ["J_CN"] },
        { label: "위치", value: "상하이시 황푸구", note: "세부 주소 미확인", src: ["J_CN"] },
        { label: "기아 디자인", value: "Kia Future Design China", note: "중국 디자인 흐름 분석", src: ["KIA_DESIGN"] },
        { label: "기아중국", value: "상하이", note: "기아 채용 사이트 안내 기준, 주소 미확인", src: ["KIA_NET"] },
      ] },
      { title: "역할과 계획", bullets: [
        { text: "AI 에이전트, 동작 인식 등 차량 소프트웨어 기능과 사용자 경험을 연구함", src: ["J_CN"] },
        { text: "2026년 7월 상하이에 UX 스튜디오를 열 예정이라고 발표했음. 실제 개관 여부는 미확인임", src: ["J_CN"] },
        { text: CITY_NOTE },
      ] },
    ],
  },
  {
    id: "RD-CN-CHENGDU", level: "world", kind: "rd", name: "중국상용기술연구소", short: "중국상용연구소", place: "중국 쓰촨성 청두", country: "중국", group: "중국", lat: 30.6, lng: 104.07, flyAlt: 0.3,
    summary: "2012년에 연 상용차 연구개발 거점임",
    sections: [
      { title: "기본 정보", facts: [
        { label: "위치", value: "쓰촨성 청두시", note: "세부 주소 미확인", src: ["J_CN"] },
        { label: "개소", value: "2012년", src: ["J_CN"] },
      ] },
      { title: "표시 기준", bullets: [{ text: CITY_NOTE }] },
    ],
  },
  /* 일본 */
  {
    id: "RD-JP-YOKOHAMA", level: "world", kind: "rd", name: "일본기술연구소 · Hyundai Mobility Japan", short: "일본기술연구소", place: "일본 가나가와현 요코하마", country: "일본", group: "아시아태평양", lat: 35.4575, lng: 139.6325, flyAlt: 0.3,
    summary: "1995년에 세운 연구소로 2012년 요코하마로 옮겼음. 일본 판매법인도 같은 지구에 있음",
    kpis: [
      { label: "설립", value: "1995년", note: "2012년 요코하마로 통합 이전", src: ["J_JP"] },
      { label: "현대차 지분", value: "100%", note: "판매법인 HMJ", src: ["HMC_AR"] },
    ],
    sections: [
      { title: "기본 정보", facts: [
        { label: "연구소 주소", value: "Minatomirai Center Bldg 16F, 3-6-1 Minatomirai, Yokohama", src: ["HMC_NET"] },
        { label: "판매법인 주소", value: "Yokohama Connect Square 9F, 3-3-3 Minatomirai, Yokohama", src: ["HMC_NET"] },
      ] },
      { title: "역할과 시설", bullets: [
        { text: "전고체 배터리, 재활용 소재, 전력변환 기술처럼 일본이 강한 분야의 소재·요소 기술을 연구함", src: ["J_JP"] },
        { text: "2024년 신야마시타 차량시험 연구소를 열었음", src: ["J_JP"] },
        { text: NET_NOTE },
        { text: CITY_NOTE },
      ] },
    ],
  },
  /* 동남아 */
  {
    id: "HQ-ID-JAKARTA", level: "world", kind: "hq", name: "현대차 아세안 본부", short: "아세안 본부", place: "인도네시아 자카르타", country: "인도네시아", group: "아시아태평양", lat: -6.2338, lng: 106.8235, flyAlt: 0.06,
    summary: "현대차의 아세안 지역 본부임",
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "Wisma Mulia 25층, Jl. Jend. Gatot Subroto No. 42, Jakarta Selatan", src: ["HMC_NET"] },
      ] },
      { title: "표시 기준", bullets: [{ text: NET_NOTE }, { text: CITY_NOTE }] },
    ],
  },
  {
    id: "HQ-MY-KL", level: "world", kind: "hq", name: "기아 아태권역본부", short: "기아 아태본부", place: "말레이시아 쿠알라룸푸르", country: "말레이시아", group: "아시아태평양", lat: 3.15, lng: 101.7, flyAlt: 0.3,
    summary: "기아의 아시아태평양 권역본부임",
    sections: [
      { title: "기본 정보", facts: [
        { label: "위치", value: "쿠알라룸푸르", note: "주소 미확인", src: ["KIA_NET"] },
        { label: "관련 법인", value: "Kia Asia Pacific Sdn. Bhd.", note: "기아 100%", src: ["KIA_AR"] },
      ] },
      { title: "표시 기준", bullets: [{ text: KIA_NET_NOTE }, { text: CITY_NOTE }] },
    ],
  },
  /* 중동 */
  {
    id: "HQ-AE-DUBAI", level: "world", kind: "hq", name: "현대차 · 기아 아중동권역본부", short: "아중동 본부", place: "아랍에미리트 두바이", country: "아랍에미리트", group: "인도·중동·아프리카", lat: 25.1857, lng: 55.2644, flyAlt: 0.3,
    summary: "현대차와 기아가 각각 중동·아프리카 권역본부를 둔 도시임",
    sections: [
      { title: "기본 정보", facts: [
        { label: "현대차 아중동권역본부", value: "Suite 2402, U-Bora Tower, Business Bay, Dubai", src: ["HMC_NET"] },
        { label: "기아 아중동권역본부", value: "두바이", note: "주소 미확인", src: ["KIA_NET"] },
        { label: "기아 관련 법인", value: "Kia Middle East & Africa FZE", note: "기아 100%", src: ["KIA_AR"] },
      ] },
      { title: "표시 기준", bullets: [{ text: NET_NOTE }, { text: KIA_NET_NOTE }, { text: CITY_NOTE }] },
    ],
  },
  /* 중남미 */
  {
    id: "HQ-BR-SAOPAULO", level: "world", kind: "hq", name: "현대차 브라질 · 중남미 사무소", short: "중남미 사무소", place: "브라질 상파울루", country: "브라질", group: "중남미", lat: -23.61, lng: -46.6975, flyAlt: 0.3,
    summary: "현대차 브라질 법인의 사무소이자 중남미 지역 사무소임",
    sections: [
      { title: "기본 정보", facts: [
        { label: "주소", value: "Av. das Nações Unidas, 14.171, Torre Crystal, São Paulo", src: ["HMC_NET"] },
      ] },
      { title: "표시 기준", bullets: [{ text: NET_NOTE }, { text: CITY_NOTE }] },
    ],
  },
];
export const WORLD_PINS: Pin[] = [...COUNTRY_PINS, ...WORLD_SITE_PINS];
/** 본부·연구개발 핀만 있는 국가(국가 핀 없음)의 지도 시점 */
export const SITE_COUNTRIES: { iso: string; name: string; lat: number; lng: number; alt: number; label: [number, number]; side: "left" | "right" | "top" }[] = [
  { iso: "276", name: "독일", lat: 50.2, lng: 8.0, alt: 0.16, label: [50.15, 8.2], side: "left" },
  { iso: "392", name: "일본", lat: 35.5, lng: 139.4, alt: 0.3, label: [35.4575, 139.6325], side: "right" },
  { iso: "784", name: "아랍에미리트", lat: 25.0, lng: 55.0, alt: 0.3, label: [25.1857, 55.2644], side: "top" },
  { iso: "458", name: "말레이시아", lat: 3.5, lng: 102.0, alt: 0.3, label: [3.15, 101.7], side: "top" },
];

export { IN_PINS };
export const ALL_PINS: Pin[] = [...US_PINS, ...IN_PINS, ...WORLD_PINS];
export const HKMC_PLANT_IDS = ["SITE-US-01", "SITE-US-03", "SITE-US-02"];

/* ---------------- 사업환경 ---------------- */
export type Policy = { title: string; headline: string; body: string; impact: string; src: Src };
export const POLICIES: Policy[] = [
  { title: "자동차·부품 관세", headline: "한국산 15%", body: "무역확장법 232조로 자동차·부품에 25%가 부과됐고, 한미 합의로 한국산은 15%로 낮아졌음. 2025-11-01자로 소급 적용되며 픽업트럭은 25%가 유지됨", impact: "한국에서 들여오는 원단·가죽·반제품의 원가에 직접 반영됨", src: ["K_TRADE", "TARIFF"] },
  { title: "USMCA 원산지 기준", headline: "역내가치비율 75%", body: "승용차 역내가치비율 75%, 철강·알루미늄 70%, 고임금 노동 부가가치 40~45%. 2026년 7월 공동검토가 예정돼 있었고 85% 상향 가능성이 거론됐음. 검토 결과는 이번 조사에서 확인하지 못했음", impact: "완성차 회사가 협력사에 북미산 소재 사용을 요구하는 근거가 됨", src: ["K_TRADE", "K_USMCA"] },
  { title: "신차 시장 구성", headline: "하이브리드 15.1%", body: "2025년 신차 시장은 약 1,680만 대임. 내연기관 74.2%, 하이브리드 계열 254만 대(15.1%), 전기차 128.7만 대(7.7%)", impact: "내장재는 동력원과 관계없이 차량 대수에 따라 수요가 생김", src: ["K_PARTS"] },
  { title: "연비 규제", headline: "갤런당 34.5마일", body: "새 규제안은 2031년식 기업평균연비 목표를 갤런당 50마일에서 34.5마일로 낮췄음", impact: "전기차 전환 압력이 줄어 내연기관·하이브리드 생산이 길어질 수 있음", src: ["K_PARTS"] },
  { title: "배터리 세제", headline: "45X 2033년까지", body: "첨단제조 세액공제(셀 1kWh당 35달러)는 2033년까지 유지됨. 우려국 자본 요건 심사가 강화됐음", impact: "내장재 품목에는 직접 영향이 없고, 전기차 생산 물량을 통해 간접 영향이 있음", src: ["K_BATTERY"] },
  { title: "청정에너지 투자", headline: "140억 달러 취소·지연", body: "2025년 1~5월 140억 달러 규모의 청정에너지 투자가 취소되거나 지연됐음", impact: "전기차 전용 물량 계획은 변동 가능성을 감안해야 함", src: ["K_CANCEL"] },
];
export const LABOR: Bullet[] = [
  { text: "미국 제조업 인건비지수는 2024년 1분기 158에서 2025년 2분기 165로 올랐음. 외국인 노동자는 제조업 인력의 약 20%를 차지함", src: ["K_LABOR"] },
  { text: "H-1B는 2025년부터 해외 신규 발급에 약 10만 달러 수수료가 붙음", src: ["K_VISA"] },
  { text: "ESTA와 B-1은 회의·협상·교육 등 비생산 활동에만 쓸 수 있음. 장비 설치·시운전 인력이 특히 주의 대상임", src: ["K_VISA"] },
];
export const SOUTHEAST: Bullet[] = [
  { text: "조지아·앨라배마·플로리다·테네시·캐롤라이나에 한국 기업 약 280개사가 진출해 있음", src: ["K_SEMINAR"] },
  { text: "조지아주는 2026-01-01부로 항만 관련 세제 혜택을 폐지했고 법인세율은 4.99%임. 대표 혜택은 제조업 투자세액공제, 일자리 세액공제, 연구개발 세액공제임", src: ["K_SUMMIT"] },
  { text: "현대차그룹은 협력사를 납품 결과뿐 아니라 차량별 생산정보를 해석해 정확한 순서로 생산·공급하는 종합 역량으로 평가한다고 KOTRA 서밋에서 소개됐음", src: ["K_SUMMIT"] },
  { text: "조지아는 2018년 이후 전기차 관련 투자 발표가 약 273억 달러이고, 육로로 2일 안에 미국 시장의 80%에 닿음", src: ["K_GEORGIA"] },
];
export type Tl = { date: string; sort: string; text: string; src: Src; future?: boolean };
export const TIMELINE: Tl[] = [
  { date: "2025-09-04", sort: "2025-09-04", text: "메타플랜트 부지 내 HL-GA 공장 연방 단속, 475명 이상 적발", src: ["DOJ"] },
  { date: "2025-11-01", sort: "2025-11-01", text: "한국산 자동차·부품 관세 15% 소급 적용 시작", src: ["TARIFF"] },
  { date: "2025-12", sort: "2025-12-15", text: "기아 조지아 신형 텔루라이드 양산", src: ["KIA_AR"] },
  { date: "2026-01-01", sort: "2026-01-01", text: "조지아주 항만 관련 세제 혜택 폐지", src: ["K_SUMMIT"] },
  { date: "2026-06-02", sort: "2026-06-02", text: "메타플랜트 기아 스포티지 하이브리드 생산 개시", src: ["KIA_SPORTAGE"] },
  { date: "2026-07", sort: "2026-07-01", text: "USMCA 공동검토 예정 시점(결과 미확인)", src: ["K_USMCA"] },
  { date: "2026-09-05", sort: "2026-09-05", text: "루이지애나 제철소 기공", src: ["STEEL_EN"] },
  { date: "2026-09-21", sort: "2026-09-21", text: "메타플랜트 로봇 응용센터(RMAC) 개소", src: ["BD_RMAC"] },
  { date: "2026-10-28", sort: "2026-10-28", text: "HMMA 프로젝트 게임 체인저 발표(차세대 투싼·신형 싼타페)", src: ["AL_GOV"] },
  { date: "2026년 4분기", sort: "2026-12-01", text: "웨이모 로보택시용 아이오닉 5 첫 인도, 사우디 공장 가동 예정", src: ["CEO26", "SR26"], future: true },
  { date: "2027-12", sort: "2027-12-01", text: "브런즈윅항 4번째 자동차 전용선 선석 개장 목표", src: ["GPA"], future: true },
  { date: "2028", sort: "2028-06-01", text: "메타플랜트 총 50만 대 체제 목표", src: ["CEO25"], future: true },
  { date: "2029", sort: "2029-06-01", text: "루이지애나 제철소 상업생산 목표", src: ["STEEL_EN"], future: true },
  { date: "2030", sort: "2030-06-01", text: "북미 생산능력 +50만 대, 현지 조달 80% 목표", src: ["CEO26"], future: true },
  { date: "2031", sort: "2031-06-01", text: "메타플랜트 고용 8,500명 목표", src: ["HMGMA_OPEN"], future: true },
];

/* ---------------- 판매: 미국 ---------------- */
export type Brand = "현대" | "기아" | "제네시스";
export type SaleRow = {
  id: string; brand: Brand; name: string;
  y23: number | null; y24: number | null; y25: number | null; ytd26: number | null; ytd25: number | null;
  /** 미국 공장에서 만드는 차종이면 생산 공장 */
  plant?: string; plantId?: string; note?: string;
};
export const SALES: SaleRow[] = [
  { id: "tucson", brand: "현대", name: "투싼", y23: 209624, y24: 206126, y25: 234230, ytd26: 214215, ytd25: 212037, plant: "HMMA", plantId: "SITE-US-01" },
  { id: "elantra", brand: "현대", name: "엘란트라", y23: 134149, y24: 136698, y25: 148200, ytd26: 148929, ytd25: 136825 },
  { id: "santafe", brand: "현대", name: "싼타페", y23: 131574, y24: 119010, y25: 142404, ytd26: 137608, ytd25: 127964, plant: "HMMA", plantId: "SITE-US-01" },
  { id: "palisade", brand: "현대", name: "팰리세이드", y23: 89509, y24: 110055, y25: 123929, ytd26: 119447, ytd25: 112237 },
  { id: "kona", brand: "현대", name: "코나", y23: 79116, y24: 82172, y25: 74814, ytd26: 67075, ytd25: 68030 },
  { id: "sonata", brand: "현대", name: "쏘나타", y23: 45344, y24: 69343, y25: 60094, ytd26: 60556, ytd25: 54238 },
  { id: "ioniq5", brand: "현대", name: "아이오닉 5", y23: 33918, y24: 44400, y25: 47039, ytd26: 35035, ytd25: 44760, plant: "메타플랜트", plantId: "SITE-US-02" },
  { id: "venue", brand: "현대", name: "베뉴", y23: 28009, y24: 24607, y25: 29805, ytd26: 28754, ytd25: 27943 },
  { id: "santacruz", brand: "현대", name: "싼타크루즈", y23: 36675, y24: 32033, y25: 25499, ytd26: 17385, ytd25: 23889, plant: "HMMA", plantId: "SITE-US-01" },
  { id: "ioniq6", brand: "현대", name: "아이오닉 6", y23: 12999, y24: 12264, y25: 10478, ytd26: 1348, ytd25: 10019 },
  { id: "ioniq9", brand: "현대", name: "아이오닉 9", y23: null, y24: 0, y25: 5189, ytd26: 6790, ytd25: 4809, plant: "메타플랜트", plantId: "SITE-US-02" },
  { id: "gv70", brand: "제네시스", name: "GV70", y23: null, y24: null, y25: 33876, ytd26: null, ytd25: null, plant: "HMMA", plantId: "SITE-US-01", note: "2025년 외 차종별 수치 미확인" },
  { id: "sportage", brand: "기아", name: "스포티지", y23: 140780, y24: 161917, y25: 182823, ytd26: 183133, ytd25: 165954, plant: "기아 조지아 · 메타플랜트", plantId: "SITE-US-03", note: "하이브리드는 2026-06부터 메타플랜트 생산" },
  { id: "k4", brand: "기아", name: "K4·포르테", y23: 123953, y24: 139778, y25: 140514, ytd26: 132109, ytd25: 126919 },
  { id: "telluride", brand: "기아", name: "텔루라이드", y23: 110765, y24: 115504, y25: 123281, ytd26: 136952, ytd25: 111123, plant: "기아 조지아", plantId: "SITE-US-03" },
  { id: "sorento", brand: "기아", name: "쏘렌토", y23: 88625, y24: 95154, y25: 94772, ytd26: 94021, ytd25: 87433, plant: "기아 조지아", plantId: "SITE-US-03", note: "하이브리드 계열은 미국 조립 대상에서 제외" },
  { id: "k5", brand: "기아", name: "K5", y23: 64772, y24: 46311, y25: 72751, ytd26: 73284, ytd25: 66642 },
  { id: "carnival", brand: "기아", name: "카니발", y23: 43687, y24: 49726, y25: 71917, ytd26: 74657, ytd25: 65172 },
  { id: "seltos", brand: "기아", name: "셀토스", y23: 60053, y24: 59958, y25: 56798, ytd26: 72654, ytd25: 51973 },
  { id: "soul", brand: "기아", name: "쏘울", y23: 61263, y24: 52397, y25: 50133, ytd26: 3480, ytd25: 47679 },
  { id: "niro", brand: "기아", name: "니로", y23: 36300, y24: 30094, y25: 31182, ytd26: 24966, ytd25: 28037 },
  { id: "ev9", brand: "기아", name: "EV9", y23: 1118, y24: 22017, y25: 15051, ytd26: 14830, ytd25: 14032, plant: "기아 조지아", plantId: "SITE-US-03" },
  { id: "ev6", brand: "기아", name: "EV6", y23: 18879, y24: 21715, y25: 12933, ytd26: 7643, ytd25: 12188, plant: "기아 조지아", plantId: "SITE-US-03" },
  { id: "ev3", brand: "기아", name: "EV3", y23: null, y24: null, y25: null, ytd26: 2392, ytd25: 0 },
];
export type BrandSale = { brand: Brand; y23: number; y24: number; y25: number; ytd26: number | null; ytd25: number | null; note: string; src: Src; diff?: string };
export const BRAND_SALES: BrandSale[] = [
  { brand: "현대", y23: 801195, y24: 836802, y25: 901686, ytd26: 837142, ytd25: 822756, note: "총판매 · 2025년 소매 772,712대", src: ["S_HMA24", "S_HMA25", "S_HMA26"], diff: "hmc-us-sales" },
  { brand: "기아", y23: 782451, y24: 796488, y25: 852155, ytd26: 820121, ytd25: 777152, note: "총판매 · 2026년 1~11월 소매 741,033대", src: ["S_KIA24", "S_KIA25", "S_KIA26"], diff: "kia-us-sales" },
  { brand: "제네시스", y23: 69175, y24: 75003, y25: 82331, ytd26: null, ytd25: null, note: "2026년 누계는 회사 자료로 미확인", src: ["S_GEN23", "S_GEN24", "S_HMC25"] },
];
/** 2025년 미국 판매 대비 미국 공장 생산 (단순 비율) */
export const SALES_VS_PROD = [
  { label: "현대·제네시스", sales: 984017, prod: 427320, prodNote: "HMMA 362,000 + 메타플랜트 65,320" },
  { label: "기아", sales: 852155, prod: 355000, prodNote: "기아 조지아 355,000" },
  { label: "합계", sales: 1836172, prod: 782320, prodNote: "미국 3개 공장" },
];
export const SALES_NOTE = "판매량은 수입분 포함, 생산량은 수출분 포함. 차종별 현지 생산 비중은 미확인이라 판매량을 미국 공장 생산량으로 읽으면 안 됨";
export const SALES_SRC: Src = ["S_HMA24", "S_HMA25", "S_HMA26", "S_KIA24", "S_KIA25", "S_KIA26"];
export const SALES_MIX: Bullet[] = [
  { text: "현대: 2025년 미국 소매의 30%가 전동화 차량. 하이브리드 +36%, 전기차 +7%", src: ["S_HMA25"] },
  { text: "현대: 2026년 1~11월 하이브리드 판매 +42%, 11월 전동화 차량 비중 약 30%", src: ["S_HMA26"] },
  { text: "기아: 2025년 전동화 모델 판매 +24%, 미국 소매의 친환경차 비중 20.7%(전년 17.9%), RV 비중 75.0%", src: ["S_KIA25", "KIA_AR"] },
  { text: "기아: 2026년 11월 전동화 모델 +51%, 하이브리드 +56%", src: ["S_KIA26"] },
  { text: "전기차 전용 차종은 감소세. 2026년 1~11월 아이오닉 5 −22%, 아이오닉 6 −87%, EV6 −37%", src: ["S_HMA26", "S_KIA26"] },
];

/* ---------------- 판매: 세계 권역 ---------------- */
export type RegionSale = { region: string; prod: number | null; prodNote?: string; y25: number | null; chg25: string; ytd26: number | null; chg26: string; hl?: boolean };
const prodOf = (...countries: string[]) => PLANTS.filter((p) => countries.includes(p.country)).reduce((a, p) => a + p.actual, 0);
export const REGION_SALES: RegionSale[] = [
  { region: "북미", prod: prodOf("미국", "멕시코"), prodNote: "미국 3곳 + 기아 멕시코", y25: 1192919, chg25: "+8%", ytd26: 920555, chg26: "+2.8%", hl: true },
  { region: "한국", prod: prodOf("한국"), prodNote: "수출분 포함", y25: 712954, chg25: "+1%", ytd26: 455113, chg26: "−16%" },
  { region: "유럽", prod: prodOf("체코", "슬로바키아", "튀르키예"), prodNote: "체코 · 슬로바키아 · 튀르키예", y25: 603782, chg25: "전년 수준", ytd26: 415233, chg26: "−9.2%" },
  { region: "인도", prod: prodOf("인도"), prodNote: "현대 · 기아 인도", y25: 574536, chg25: "미표기", ytd26: 444301, chg26: "+9.5%" },
  { region: "중남미", prod: prodOf("브라질"), prodNote: "브라질", y25: 321338, chg25: "+3%", ytd26: 240683, chg26: "+5.4%" },
  { region: "중동·아프리카", prod: null, prodNote: "사우디 공장 가동 예정", y25: 317270, chg25: "+5%", ytd26: 179938, chg26: "−23.4%" },
  { region: "아시아태평양", prod: prodOf("인도네시아", "베트남"), prodNote: "인도네시아 · 베트남", y25: 193454, chg25: "미표기", ytd26: 129695, chg26: "−9.1%" },
  { region: "중국", prod: null, prodNote: "연결 생산표에 없음", y25: 125726, chg25: "미표기", ytd26: 62515, chg26: "−30.1%" },
  { region: "기타", prod: null, y25: null, chg25: "미표기", ytd26: 31557, chg26: "−20.8%" },
  { region: "합계", prod: PLANTS.reduce((a, p) => a + p.actual, 0), prodNote: "생산 거점 14곳", y25: 4108605, chg25: "+2%", ytd26: 2879590, chg26: "−5.1%" },
];
export const REGION_SALES_NOTE = "생산은 현대차·기아 연결 공장 합계(2025 사업보고서), 판매는 현대차 소매 기준(북미는 제네시스 포함). 기준이 달라 생산에서 판매를 빼는 계산은 불가. 2025년 권역 합과 합계의 차이 66,626대는 발표문에 권역 구분 없음";
export const KIA_MARKETS: Fact[] = [
  { label: "글로벌 현지 판매", value: "309만 7천 대", note: "전년 대비 +3.6%", src: ["KIA_AR"] },
  { label: "미국", value: "85만 2천 대", note: "+7.0% · 점유율 5.2%", src: ["KIA_AR"], diff: "kia-us-sales" },
  { label: "한국", value: "54만 6천 대", note: "+1.1%", src: ["KIA_AR"] },
  { label: "서유럽", value: "50만 8천 대", note: "소매 · −4.1%", src: ["KIA_AR"] },
  { label: "인도", value: "28만 대", note: "소매 · +14% 이상", src: ["KIA_AR"] },
  { label: "중국", value: "8만 1천 대", note: "도매 · +4.2%", src: ["KIA_AR"] },
  { label: "2026년 목표", value: "335만 대", note: "도매 · 미국 92만, 한국 57만, 서유럽 56만, 인도 30만(2026-10에 33만으로 상향)", src: ["KIA_AR", "C_KIA3Q26"], diff: "kia-in-target" },
];

/* ---------------- 자료끼리 값이 다른 항목 (말풍선) ---------------- */
export type Diff = { title: string; rows: { v: string; from: string }[]; use: string; src: Src };
export const DIFFS: Record<string, Diff> = {
  "kia-stake": { title: "현대차의 기아 지분율", rows: [{ v: "35.17%", from: "현대차 사업보고서" }, { v: "34.53%", from: "기아 영문 감사보고서" }], use: "사업보고서 값 사용", src: ["HMC_AR", "KIA_AUDIT"] },
  "hmma-cap": { title: "HMMA 생산능력", rows: [{ v: "360,000대", from: "사업보고서 관리기준" }, { v: "390,000대", from: "회사 팩트시트" }], use: "사업보고서 값으로 가동률 계산", src: ["HMC_AR", "HMMA_FACT"] },
  "kiaga-cap": { title: "기아 조지아 생산능력", rows: [{ v: "347,000대", from: "사업보고서 관리기준" }, { v: "350,000대", from: "회사 보도자료" }], use: "사업보고서 값으로 가동률 계산", src: ["KIA_AR", "KIA_TELL"] },
  "hmgma-cap": { title: "메타플랜트 생산능력", rows: [{ v: "100,000대", from: "2025년 관리기준" }, { v: "300,000대", from: "1단계 설계능력" }], use: "정의가 다른 값. 가동률은 관리기준으로 계산", src: ["HMC_AR", "HMGMA_OPEN"] },
  "hmc-us-sales": { title: "현대차 2025년 미국 판매", rows: [{ v: "901,686대", from: "현대 미국법인 · 현대 브랜드 총판매" }, { v: "984,017대", from: "현대차 본사 · 제네시스 82,331대 포함" }], use: "집계 범위가 다른 값. 차종별 표는 현대 브랜드 기준", src: ["S_HMA25", "S_HMC25"] },
  "hmil-cap": { title: "현대 첸나이 공장 생산능력", rows: [{ v: "824,000대", from: "HMIL 이사회 보고서 (2026-07)" }, { v: "820,000대 · 가동률 94.2%", from: "현대차 2025 사업보고서 관리기준" }], use: "현지 법인의 최신 공시값 사용. 가동률 93.8%는 2025년 생산 772,830대를 824,000대로 나눈 계산값", src: ["C_BOARD", "HMC_AR"] },
  "kia-in-share": { title: "기아 2025년 인도 점유율", rows: [{ v: "6.1%", from: "2025년 4분기 실적 자료" }, { v: "6.3%", from: "2026 CEO 인베스터 데이" }], use: "집계 기준 차이. 원자료에 설명 없음. 실적 자료 값 사용", src: ["C_KIA4Q25", "C_KIACEO"] },
  "kia-in-target": { title: "기아 2026년 인도 판매 목표", rows: [{ v: "30만 2천 대", from: "연초 제시 (2026-01)" }, { v: "33만 대", from: "3분기 실적 발표 (2026-10)" }], use: "연중 상향. 최신 값 33만 대 사용", src: ["C_KIA4Q25", "C_KIA3Q26"] },
  "kia-us-sales": { title: "기아 2025년 미국 판매", rows: [{ v: "852,155대 (총판매)", from: "기아 아메리카 보도자료" }, { v: "85만 2천 대 (소매 기준 표기)", from: "기아 사업보고서" }], use: "같은 수치에 기준 표기가 다름. 보도자료의 총판매 표기 사용", src: ["S_KIA25", "KIA_AR"] },
};

/* ---------------- 미국 거점 전체 (거점 비교 > 미국) ---------------- */
export const US_SITE_IDS = ["SITE-US-01", "SITE-US-03", "SITE-US-02", "SITE-US-HQ1", "SITE-US-HQ2", "SITE-US-RD3", "SITE-US-RD2", "SITE-US-RD5", "SITE-US-RD1", "ours-opelika", "ours-jackson"];
export const US_SITE_KEY: Record<string, { k: string; v: string }> = {
  "SITE-US-01": { k: "2025년 생산", v: "362,000대 · 가동률 100.6%" },
  "SITE-US-03": { k: "2025년 생산", v: "355,000대 · 가동률 102.3%" },
  "SITE-US-02": { k: "2025년 생산", v: "65,320대 · 가동률 65.3%" },
  "SITE-US-HQ1": { k: "2025년 미국 판매", v: "984,017대 (현대·제네시스)" },
  "SITE-US-HQ2": { k: "2025년 미국 판매", v: "852,155대 (기아)" },
  "SITE-US-RD3": { k: "기능", v: "파워트레인 연구 · 북미 품질" },
  "SITE-US-RD2": { k: "부지", v: "4,500에이커 · 2005년 개장" },
  "SITE-US-RD5": { k: "기능", v: "신기술 발굴 · 세부 위치 미확인" },
  "SITE-US-RD1": { k: "시설 규모", v: "220,000제곱피트" },
  "ours-opelika": { k: "품목", v: "내장재 4종" },
  "ours-jackson": { k: "품목", v: "내장재 4종 · 위치 가정" },
};

/* ---------------- 시사점 ---------------- */
export type Insight = { n: number; group: "판매" | "생산" | "납품·운영"; title: string; body: string; check: string; src: Src };
export const INSIGHTS: Insight[] = [
  { n: 1, group: "판매", title: "미국 판매 3년 연속 최고, 2026년에도 증가", body: "2025년 현대 901,686대(+8%), 기아 852,155대(+7%), 제네시스 82,331대(+10%). 2026년 1~11월 현대 +2%, 기아 +6%. 내장재 수요는 차량 대수에 비례", check: "(주)용산 납품 차종의 월별 판매 추이를 수주 물량 계획과 대조", src: ["S_HMA25", "S_KIA25", "S_HMC25", "S_HMA26", "S_KIA26"] },
  { n: 2, group: "판매", title: "판매 상위 차종 다수가 미국 공장 생산 차종", body: "2025년 투싼 234,230대, 스포티지 182,823대, 싼타페 142,404대, 텔루라이드 123,281대는 미국 공장 생산 차종. 엘란트라 148,200대, K4 140,514대, 팰리세이드 123,929대는 이번에 확인한 미국 공장 생산 목록에 없음", check: "품목별 납품 차종을 판매 순위와 맞춰 보고, 미납품 상위 차종의 수주 가능성 검토", src: ["S_HMA25", "S_KIA25", "HMMA_FACT", "KIA_AR"] },
  { n: 3, group: "판매", title: "미국 판매 대비 미국 생산 42.6%", body: "2025년 미국 판매 1,836,172대(현대·제네시스·기아), 미국 3개 공장 생산 782,320대. 현대차는 2030년까지 미국 판매 차량의 약 80%를 미국에서 조립하는 것이 목표. 수입분이 현지 생산으로 넘어오면 현지 부품 수요 증가", check: "현지 생산으로 전환될 차종과 시점 파악, 해당 차종 내장재 견적 준비", src: ["S_HMC25", "S_KIA25", "HMC_AR", "KIA_AR", "HMNA"] },
  { n: 4, group: "판매", title: "전기차 전용 차종 감소, 하이브리드 증가", body: "2026년 1~11월 아이오닉 5 −22%, EV6 −37%, 아이오닉 6 −87%. 현대 하이브리드 +42%, 기아 11월 하이브리드 +56%. 메타플랜트는 가동률 65.3%에서 스포티지 하이브리드를 추가 투입", check: "전기차 전용 차종 물량 계획은 보수적으로, 하이브리드 파생 차종 물량은 별도 확인", src: ["S_HMA26", "S_KIA26", "HMC_AR", "KIA_SPORTAGE"] },
  { n: 5, group: "생산", title: "차종 교체 시점이 수주와 라인 전환 시점", body: "내장재는 차종별 전용 제작. 기아 조지아 신형 텔루라이드(2025-12~), 메타플랜트 스포티지 하이브리드(2026-06~), HMMA 차세대 투싼·신형 싼타페(2026-10 발표)가 최근 또는 예정된 교체", check: "차종별 수주 여부와 양산 일정을 품목별로 정리", src: ["KIA_AR", "KIA_SPORTAGE", "AL_GOV"] },
  { n: 6, group: "생산", title: "늘어나는 생산 물량은 메타플랜트에 집중", body: "메타플랜트는 2025년 6.5만 대에서 2028년 50만 대 목표. 기존 두 공장은 이미 가동률 100% 수준. (주)용산 두 공장에서 메타플랜트까지는 기존 공장보다 훨씬 먼 거리", check: "메타플랜트향 운송비와 납입 시간, 인근 거점 필요성 검토", src: ["HMC_AR", "KIA_AR", "CEO25"] },
  { n: 7, group: "생산", title: "메타플랜트 시트는 부지 안 현대트랜시스가 생산", body: "현대트랜시스가 메타플랜트 부지에서 연 42만 대분 시트 생산. 차량출고센터(VPC)는 현대글로비스가 부지 안에서 운영", check: "시트커버는 시트 업체 경유인지, 커스터마이징 제품은 라인 장착인지 VPC 장착인지 확인", src: ["HMGMA_STORY"] },
  { n: 8, group: "납품·운영", title: "현지 조달 80%와 관세 15%가 같은 방향", body: "현대차는 북미 현지 조달 비중 목표를 60%에서 80%로 상향. 한국산 부품에는 15% 관세. 한국에서 들여오는 원단·가죽·반제품 비중이 높을수록 부담 증가", check: "품목별 원자재 원산지와 한국 수입 비중 점검", src: ["CEO26", "TARIFF", "K_TRADE"] },
  { n: 9, group: "납품·운영", title: "봉제 인력의 임금 기준선 상승", body: "메타플랜트 생산직 24.18달러, 기아 조지아 20.52~30.40달러, 몽고메리 권역 조립원 평균 22.22달러. 리 카운티 제조업 평균 주급 1,304달러, 버츠 카운티 931달러. 제조업 인건비지수도 158에서 165로 상승", check: "(주)용산 두 공장의 시급을 인근 완성차·지역 평균과 비교", src: ["W_HMGMA", "W_KIA", "BLS_MGM", "BLS_QCEW", "K_LABOR"] },
  { n: 10, group: "납품·운영", title: "서열 공급과 데이터 역량이 평가 항목", body: "현대차그룹은 협력사를 차량별 생산정보를 해석해 정확한 순서로 공급하는 종합 역량으로 평가한다고 소개. 메타플랜트에서는 휴머노이드 로봇이 부품 서열 작업부터 훈련 중", check: "서열 납품 정확도와 포장·적재 방식이 자동화에 맞는지 점검", src: ["K_SUMMIT", "BD_RMAC"] },
  { n: 11, group: "납품·운영", title: "한국 인력 파견은 비자와 실제 업무 일치 필요", body: "메타플랜트 부지 단속 사례 이후 KOTRA는 출장·파견 인력의 활동 범위 재점검을 권고. 설비 설치와 시운전 인력이 특히 해당", check: "신차종 라인 셋업 때 한국 인력의 비자 종류와 업무 범위 확인", src: ["DOJ", "K_VISA"] },
  { n: 12, group: "납품·운영", title: "조지아 운영비 항목 재점검 시점", body: "조지아주는 2026-01-01부로 항만 관련 세제 혜택 폐지. 산업용 전기요금 통계도 2026년 8월 값이 전년보다 크게 상승(잠정치)", check: "잭슨 공장의 세제 혜택 적용 현황과 실제 전기요금 청구액 확인", src: ["K_SUMMIT", "EIA"] },
];
