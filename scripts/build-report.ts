/**
 * 대시보드 데이터(content.ts, sources.json, glossary.json)에서 조사 보고서(Markdown)와 용어 사전(CSV)을 만든다.
 * 실행: npx tsx scripts/build-report.ts
 * 대시보드와 보고서의 수치가 어긋나지 않도록, 보고서는 손으로 고치지 말고 이 스크립트로 다시 만든다.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "../client/src/data/content";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const SOURCES: Record<string, { title: string; url: string; group: string; scope: string }> = JSON.parse(
  fs.readFileSync(path.join(root, "client/src/data/sources.json"), "utf-8"),
);
const GLOSSARY: { term: string; aliases: string[]; category: string; meaning: string; example?: string }[] = JSON.parse(
  fs.readFileSync(path.join(root, "client/src/data/glossary.json"), "utf-8"),
);

const used = new Set<string>();
const fmt = (n: number) => n.toLocaleString("en-US");
const num = (n: number | null | undefined) => (n === null || n === undefined ? "–" : fmt(n));
const pct = (n: number) => `${n.toFixed(1)}%`;
const signed = (n: number) => `${n > 0 ? "+" : n < 0 ? "−" : ""}${Math.abs(n).toFixed(1)}%`;
const esc = (s: string) => s.replace(/\|/g, "\\|");
/** 출처 링크. 제목 뒤 괄호(발행처·날짜)는 본문에서는 떼고 출처 목록에만 남긴다. */
const link = (k: string) => {
  const s = SOURCES[k];
  if (!s) throw new Error(`출처 키 없음: ${k}`);
  used.add(k);
  return `[${s.title.replace(/\s*\([^)]*\)\s*$/, "").replace(/[[\]]/g, "")}][${k}]`;
};
const src = (keys?: string[]) => (keys && keys.length ? ` (${keys.map(link).join(", ")})` : "");
const srcLine = (keys: string[]) => `출처: ${keys.map(link).join(", ")}`;
const table = (head: string[], rows: string[][], align?: ("l" | "r")[]) =>
  [
    `| ${head.join(" | ")} |`,
    `|${head.map((_, i) => (align?.[i] === "r" ? "---:" : "---")).join("|")}|`,
    ...rows.map((r) => `| ${r.map((c) => esc(c)).join(" | ")} |`),
  ].join("\n");
const bullets = (bs: C.Bullet[]) => bs.map((b) => `- ${b.interp ? "(해석) " : ""}${b.text}${src(b.src)}`).join("\n");
const facts = (fs_: C.Fact[]) => fs_.map((f) => `- ${f.label}: ${f.value}${f.note ? ` (${f.note})` : ""}${src(f.src)}`).join("\n");

const pin = (id: string) => {
  const p = C.ALL_PINS.find((x) => x.id === id);
  if (!p) throw new Error(`핀 없음: ${id}`);
  return p;
};
const region = (id?: string) => C.REGIONS.find((r) => r.id === id);
const sale = (id?: string) => C.SALES.find((s) => s.id === id);

const out: string[] = [];
const P = (...lines: string[]) => out.push(...lines, "");

/* ---------- 머리말 ---------- */
P("# HKMC 글로벌 거점 및 미국 사업환경 조사");
P(
  `- 조사 기준일: ${C.AS_OF} (자료 허용 범위: 2023-11-24 이후 발행·갱신분). 판매 실적과 지역 지표는 ${C.UPDATED} 추가 조사분`,
  "- 용도: (주)용산 실무자용 대시보드의 내용 원본. 대시보드와 같은 데이터에서 만들어 수치가 동일",
  "- 출처 원칙: KOTRA 우선, 그다음 회사 공시·공식 보도자료, 미국 정부·주정부 통계. 블로그·유튜브·SNS·위키·언론 기사 미사용",
  "- 구성 원칙: 세계 공통 자료(2~3장)와 조사국 미국(4~6장)을 구분. 인도 상세는 별도 문서(hkmc-india-research.md)",
  "- 표기 규칙",
  '  - "미공개"·"비공개": 회사나 기관이 공개하지 않은 값',
  '  - "미확인": 이번 조사에서 1차 자료로 확인하지 못한 값',
  '  - "(해석)": 자료의 사실이 아니라 사실을 바탕으로 정리한 판단',
  "- (주)용산: HKMC 1차 협력사. 품목은 시트커버, 선바이저, 헤드라이닝, 커스터마이징 제품. 미국 공장은 오펠리카와 잭슨",
);
P("---");

/* ---------- 1. 핵심 요약 ---------- */
const tot = C.SALES_VS_PROD.find((x) => x.label === "합계")!;
const worldProd = C.PLANTS.reduce((a, p) => a + p.actual, 0);
P("## 1. 핵심 요약");
P(
  `- 생산(세계): 현대차·기아 연결 생산 거점 ${C.PLANTS.length}곳의 2025년 생산 ${fmt(worldProd)}대. 한국 외 9개국에 공장 보유(중국 등 합작 공장은 연결 실적 밖)${src(["HMC_AR", "KIA_AR"])}`,
  `- 생산(미국): 3개 공장 2025년 ${fmt(tot.prod)}대(HMMA 362,000 + 기아 조지아 355,000 + 메타플랜트 65,320). 기존 두 공장은 가동률 100% 수준, 메타플랜트는 65.3%로 2028년 총 50만 대 목표${src(["HMC_AR", "KIA_AR", "CEO25"])}`,
  `- 판매(미국): 2025년 ${fmt(tot.sales)}대(현대 901,686 + 제네시스 82,331 + 기아 852,155). 2026년 1~11월 현대 837,142대(+2%), 기아 820,121대(+6%)${src(["S_HMA25", "S_KIA25", "S_HMC25", "S_HMA26", "S_KIA26"])}`,
  `- 판매 대비 생산(미국): 2025년 미국 판매 대비 미국 공장 생산 ${pct((tot.prod / tot.sales) * 100)}. 현대차는 2030년까지 미국 판매 차량의 약 80%를 미국에서 조립하는 것이 목표${src(["HMNA"])}`,
  `- 지분: 미국 완성차 생산법인 3곳은 현지 기업 합작이 아닌 그룹 내부 지분(HMMA는 HMA 100%, 기아 조지아는 Kia America 100%, 메타플랜트는 HMA 60%·기아 측 40%). 외부 합작은 배터리와 제철${src(["HMC_AR", "KIA_AR"])}`,
  `- 통상: 한국산 자동차·부품 관세 15%(2025-11-01 소급, 픽업트럭은 25% 유지). 현대차 북미 현지 부품 조달 목표 80%(2030년)${src(["TARIFF", "CEO26"])}`,
  `- 임금: 생산직 기본 시급은 메타플랜트 24.18달러(교대수당 1.50달러 별도), 기아 조지아 20.52~30.40달러. HMMA 생산직 기본 시급은 미확인${src(["W_HMGMA", "W_KIA"])}`,
);
P("---");

/* ---------- 2. 글로벌 ---------- */
P("## 2. 글로벌 거점 (세계 공통 자료)");
P("### 2.1 완성차 생산 거점 (2025년)");
P(
  table(
    ["국가", "법인", "소재지", "생산능력(대)", "생산실적(대)", "가동률"],
    C.PLANTS.map((p) => [p.country, p.entity, p.city ?? "", fmt(p.capacity), fmt(p.actual), pct(p.util)]),
    ["l", "l", "l", "r", "r", "r"],
  ),
);
P(
  `- 합계 ${fmt(worldProd)}대. 가동률은 생산실적을 관리기준 생산능력으로 나눈 값이라 100% 초과 가능`,
  "- 중국 합작 공장과 싱가포르는 연결 실적에 들어가지 않아 제외",
  `- ${srcLine(["HMC_AR", "KIA_AR"])}`,
);

P("### 2.2 권역별 생산·판매");
P(
  table(
    ["권역", "2025년 생산(대)", "2025년 판매(대)", "전년 대비", "2026년 1~9월 판매(대)", "전년 동기 대비"],
    C.REGION_SALES.map((r) => [r.region, r.prod === null ? (r.prodNote ?? "–") : `${fmt(r.prod)}${r.prodNote ? ` (${r.prodNote})` : ""}`, num(r.y25), r.chg25, num(r.ytd26), r.chg26]),
    ["l", "r", "r", "r", "r", "r"],
  ),
);
P(`- ${C.REGION_SALES_NOTE}`, `- ${srcLine(["HMC_AR", "KIA_AR", "S_HMC25", "S_HMC26Q3"])}`);

P("### 2.3 기아 주요 시장 판매 (2025년)");
P(facts(C.KIA_MARKETS), "- 기아 사업보고서의 시장별 서술 기준. 시장마다 소매·도매 기준이 다름");

P("### 2.4 지역별 거점 수 (현대차 기준)");
P(
  table(
    ["지역", "지역본부", "생산", "판매", "연구개발", "기타"],
    C.REGION_COUNTS.map((r) => [r.region, r.hq, r.prod, r.sales, r.rd, r.etc]),
    ["l", "r", "r", "r", "r", "r"],
  ),
);
P(`- 기아의 지역별 집계는 미확인`, `- ${srcLine(["SR26"])}`);

const countries = C.WORLD_PINS.filter((p) => p.kind === "country");
const worldSites = C.WORLD_PINS.filter((p) => p.kind !== "country");
const pinBlock = (p: C.Pin, h = "####") => {
  const lines = [`${h} ${p.name}`, "", `- 위치: ${p.place}`, `- 개요: ${p.summary}`];
  if (p.kpis?.length) lines.push(facts(p.kpis));
  if (p.production?.length) {
    lines.push(
      `- 연도별 생산: ${p.production.map((y) => `${y.year}년 ${fmt(y.actual)}대${y.capacity ? `(능력 ${fmt(y.capacity)}대)` : ""}`).join(", ")}${src(p.prodSrc)}`,
    );
    if (p.prodNote) lines.push(`- ${p.prodNote}`);
  }
  if (p.models?.length) {
    lines.push(
      `- 생산 모델: ${p.models
        .map((m) => {
          const s = sale(m.sale);
          return `${m.name}(${m.brand}, ${m.power}, ${m.since}${s?.y25 ? `, 2025년 미국 판매 ${fmt(s.y25)}대` : ""})`;
        })
        .join(" / ")}${src(p.modelSrc)}`,
    );
  }
  for (const s of p.sections) {
    lines.push(`- ${s.title}`);
    if (s.facts) lines.push(...s.facts.map((f) => `  - ${f.label}: ${f.value}${f.note ? ` (${f.note})` : ""}${src(f.src)}`));
    if (s.bullets) lines.push(...s.bullets.map((b) => `  - ${b.interp ? "(해석) " : ""}${b.text}${src(b.src)}`));
  }
  const r = region(p.regionId);
  if (r) lines.push(`- 지역 지표: ${r.state} ${r.name} (4.4 참고)`);
  return lines.join("\n");
};

P("### 2.5 국가별 생산 거점 요약");
for (const g of [...new Set(countries.map((c) => c.group))]) {
  P(`#### ${g}`);
  for (const c of countries.filter((x) => x.group === g)) {
    P(
      `- ${c.name}: ${c.summary}`,
      ...(c.kpis ?? []).map((f) => `  - ${f.label}: ${f.value}${f.note ? ` (${f.note})` : ""}${src(f.src)}`),
      ...c.sections.flatMap((sec) => [
        ...(sec.facts ?? []).map((f) => `  - ${sec.title} · ${f.label}: ${f.value}${f.note ? ` (${f.note})` : ""}${src(f.src)}`),
        ...(sec.bullets ?? []).map((b) => `  - ${sec.title}: ${b.interp ? "(해석) " : ""}${b.text}${src(b.src)}`),
      ]),
    );
    out.pop();
  }
  out.push("");
}

P("### 2.6 본사·연구개발 거점 (미국 외)");
P(
  table(
    ["권역", "거점", "유형", "위치", "개요"],
    worldSites.map((p) => [p.group, p.name, C.KIND_LABEL[p.kind], p.place, p.summary]),
  ),
);
{
  const keys = [...new Set(worldSites.flatMap((p) => [...(p.kpis ?? []).flatMap((k) => k.src ?? []), ...p.sections.flatMap((s) => [...(s.facts ?? []), ...(s.bullets ?? [])].flatMap((x) => x.src ?? []))]))];
  if (keys.length) P(`- ${srcLine(keys)}`);
}
P("---");

/* ---------- 3. 지분 ---------- */
const holders = (e: C.Entity) => e.holders.map((h) => `${h.name} ${h.pct === null ? "미확인" : `${h.pct}%`}${h.out ? "(그룹 밖)" : ""}`).join(", ");
const entTable = (us: boolean) =>
  table(
    ["법인", "국가·사업", "합작 여부", "주주와 지분율", "비고", "출처"],
    C.ENTITIES.filter((e) => e.us === us && !e.only).map((e) => [`${e.name}${e.ko ? ` (${e.ko})` : ""}`, `${e.country} · ${e.biz}`, C.JV_LABEL[e.jv], holders(e), e.note ?? "", e.src.map(link).join(", ")]),
  );
P("## 3. 법인 지분 구조");
P("### 3.1 미국 법인");
P(entTable(true));
P(
  "- 지분율은 2025 사업보고서 기준. HL-GA는 2024-12-31 기준 감사보고서, 루이지애나 제철소는 2026년 1월 출자 개시 기준",
  "- 완성차 생산법인 3곳은 모두 그룹 내부 지분. 현지 기업과의 합작 아님",
  "- 현대제철 등 다른 계열사 법인은 지분 구조 참고용. 거점 비교에는 현대차·기아 거점만 포함",
);
P("### 3.2 미국 외 주요 법인");
P(entTable(false));
P(
  "- 현지 기업과 합작한 완성차 공장은 중국과 베트남",
  "- 지분이 50%여도 연결 실적에 들어가는 곳(베트남)과 들어가지 않는 곳(중국)이 있음. 생산량 합계를 볼 때 구분 필요",
);
P("---");

/* ---------- 4. 미국 ---------- */
P("## 4. 미국 상세 (조사국)");
P("### 4.1 미국 거점 전체");
P(
  table(
    ["거점", "유형", "위치", "지역 지표 단위", "핵심 수치"],
    C.US_SITE_IDS.map((id) => {
      const p = pin(id);
      const r = region(p.regionId);
      const k = C.US_SITE_KEY[id];
      return [p.name, C.KIND_LABEL[p.kind], p.place, r ? r.name : "미연결", k ? `${k.k}: ${k.v}` : ""];
    }),
  ),
);
P(
  "- 현대차·기아의 생산·본사·연구개발 거점과 (주)용산 공장. 현대제철 등 다른 계열사와 합작 배터리 공장은 제외",
  ...C.UNPINNED.map((u) => `- 지도 미표시: ${u.name}. ${u.note}`),
);

P("### 4.2 생산 (완성차 공장 3곳)");
for (const id of C.HKMC_PLANT_IDS) {
  const p = pin(id);
  P(`#### ${p.name}`);
  P(
    table(
      ["연도", "생산실적(대)", "생산능력(대)", "가동률"],
      (p.production ?? []).map((y) => [String(y.year), fmt(y.actual), y.capacity ? fmt(y.capacity) : "–", y.capacity ? pct((y.actual / y.capacity) * 100) : "–"]),
      ["l", "r", "r", "r"],
    ),
  );
  P(
    ...(p.models ?? []).map((m) => {
      const s = sale(m.sale);
      return `- ${m.name}: ${m.brand} · ${m.power} · ${m.since}${s?.y25 ? ` · 2025년 미국 판매 ${fmt(s.y25)}대` : ""}`;
    }),
    ...(p.prodNote ? [`- ${p.prodNote}`] : []),
    `- ${srcLine([...new Set([...(p.prodSrc ?? []), ...(p.modelSrc ?? [])])])}`,
  );
}
P("- 차종 옆 판매 대수는 그 차종의 미국 전체 판매(수입분·다른 공장 생산분 포함)이며 공장별 생산 대수가 아님. 차종별 생산 대수는 공시에 없음");

P("### 4.3 판매");
P("#### 브랜드별 미국 판매");
P(
  table(
    ["브랜드", "2023년", "2024년", "2025년", "전년 대비", "2026년 1~11월", "전년 동기 대비", "비고"],
    C.BRAND_SALES.map((b) => [
      b.brand,
      fmt(b.y23),
      fmt(b.y24),
      fmt(b.y25),
      signed((b.y25 / b.y24 - 1) * 100),
      num(b.ytd26),
      b.ytd26 && b.ytd25 ? signed((b.ytd26 / b.ytd25 - 1) * 100) : "–",
      b.note,
    ]),
    ["l", "r", "r", "r", "r", "r", "r", "l"],
  ),
);
P(`- 단위 대, 총판매 기준`, `- ${srcLine([...new Set(C.BRAND_SALES.flatMap((b) => b.src))])}`);

P("#### 미국 판매 대비 미국 공장 생산 (2025년)");
P(
  table(
    ["구분", "미국 판매(대)", "미국 공장 생산(대)", "비율", "생산 내역"],
    C.SALES_VS_PROD.map((x) => [x.label, fmt(x.sales), fmt(x.prod), pct((x.prod / x.sales) * 100), x.prodNote]),
    ["l", "r", "r", "r", "l"],
  ),
);
P(`- ${C.SALES_NOTE}`, `- ${srcLine(["S_HMC25", "S_KIA25", "HMC_AR", "KIA_AR"])}`);

P("#### 차종별 미국 판매");
P(
  table(
    ["차종", "브랜드", "2023년", "2024년", "2025년", "2026년 1~11월", "전년 동기 대비", "미국 생산 공장", "비고"],
    [...C.SALES]
      .sort((a, b) => (b.y25 ?? 0) - (a.y25 ?? 0))
      .map((s) => [s.name, s.brand, num(s.y23), num(s.y24), num(s.y25), num(s.ytd26), s.ytd26 && s.ytd25 ? signed((s.ytd26 / s.ytd25 - 1) * 100) : "–", s.plant ?? "–", s.note ?? ""]),
    ["l", "l", "r", "r", "r", "r", "r", "l", "l"],
  ),
);
P(
  "- 단위 대, 총판매 기준, 2025년 판매 순. 미국 생산 공장이 –인 차종은 이번에 확인한 미국 공장 생산 목록에 없는 차종",
  `- ${srcLine([...C.SALES_SRC, "S_HMC25"])}`,
);
P("#### 동력원별 흐름");
P(bullets(C.SALES_MIX));

P("### 4.4 지역 지표 (카운티 9곳)");
const R = C.REGIONS;
const metric: [string, (r: C.Region) => string][] = [
  ["거점", (r) => r.sites],
  ["인구", (r) => `${fmt(r.pop)}명`],
  ["2020년 대비 인구 증감", (r) => signed(r.popChg)],
  ["중위연령", (r) => `${r.medAge.toFixed(1)}세`],
  ["18세 미만", (r) => pct(r.u18)],
  ["65세 이상", (r) => pct(r.o65)],
  ["경제활동인구", (r) => `${fmt(r.laborForce)}명`],
  ["경제활동참가율", (r) => pct(r.lfpr)],
  ["실업률", (r) => pct(r.unemp)],
  ["일자리", (r) => `${fmt(r.jobs)}개`],
  ["제조업 일자리", (r) => `${fmt(r.mfgJobs)}개`],
  ["제조업 일자리 비중", (r) => pct((r.mfgJobs / r.jobs) * 100)],
  ["자동차 제조 일자리", (r) => (r.autoJobs === null ? "비공개" : `${fmt(r.autoJobs)}개`)],
  ["자동차 부품 제조 일자리", (r) => (r.partsJobs === null ? "비공개" : `${fmt(r.partsJobs)}개`)],
  ["평균 주급 (전 산업)", (r) => `${fmt(r.allWage)}달러`],
  ["평균 주급 (제조업)", (r) => `${fmt(r.mfgWage)}달러`],
  ["가구 중위소득", (r) => `${fmt(r.income)}달러`],
  ["1인당 소득", (r) => `${fmt(r.pci)}달러`],
  ["빈곤율", (r) => pct(r.poverty)],
  ["주택 중위가격", (r) => `${fmt(r.home)}달러`],
  ["중위 월세", (r) => `${fmt(r.rent)}달러`],
  ["고졸 이상 비율", (r) => pct(r.hs)],
  ["대졸 이상 비율", (r) => pct(r.college)],
  ["평균 통근시간", (r) => `${r.commute.toFixed(1)}분`],
  ["사업체 수", (r) => `${fmt(r.estab)}곳`],
  ["제조업 사업체 수", (r) => `${fmt(r.mfgEstab)}곳`],
];
for (const g of Object.keys(C.REGION_GROUP_LABEL) as C.Region["group"][]) {
  const cols = R.filter((r) => r.group === g);
  P(`#### ${C.REGION_GROUP_LABEL[g]}`);
  P(
    table(
      ["지표", ...cols.map((r) => `${r.name} (${r.state})`)],
      metric.map(([k, get]) => [k, ...cols.map(get)]),
      ["l", ...cols.map(() => "r" as const)],
    ),
  );
  P(`- 인구·소득 ${srcLine([...new Set(cols.flatMap((r) => r.src))])}`);
}
P(
  `- ${C.REGION_NOTE}`,
  "- 일자리는 그 카운티에 있는 사업장 기준이라 거주자 수와 다름. 비공개는 사업체 수가 적어 통계 당국이 공개하지 않은 값",
  "- CRADLE은 세부 위치 미확인이라 지역 지표 미연결",
  `- 공통 ${srcLine(C.REGION_SRC)}`,
);

P("### 4.5 임금 (시급, 달러)");
P(
  table(
    ["구분", "항목", "시급", "비고", "출처"],
    C.WAGES.map((w) => [w.group, w.label, w.high ? `${w.low.toFixed(2)}~${w.high.toFixed(2)}` : w.low.toFixed(2), w.note, w.src.map(link).join(", ")]),
    ["l", "l", "r", "l", "l"],
  ),
);
P("- 회사 공고(실제 기본 시급), 지역 통계(같은 직군 평균), 법정 최저(하한선)는 성격이 다른 값이라 구분해서 볼 것");

P("### 4.6 주 단위 비용·제도");
P(
  table(
    ["항목", ...C.STATES.map((s) => s.name)],
    [
      ["거점", ...C.STATES.map((s) => s.sites)],
      ["법인세율", ...C.STATES.map((s) => s.corpTax)],
      ["주 판매세율", ...C.STATES.map((s) => `${s.salesTax} (${s.salesNote})`)],
      ["최저임금(시급)", ...C.STATES.map((s) => `${s.minWage}${s.minWageNote ? ` (${s.minWageNote})` : ""}`)],
      ["산업용 전기요금(kWh당 센트)", ...C.STATES.map((s) => `${s.power.toFixed(2)} (전년 ${s.powerPrev.toFixed(2)})`)],
      ["노조 조직률", ...C.STATES.map((s) => `${pct(s.union)} (전년 ${pct(s.unionPrev)})`)],
      ["노조 가입 강제 금지법", ...C.STATES.map((s) => `${s.rtw}${s.rtwNote ? ` (${s.rtwNote})` : ""}`)],
      ["출처", ...C.STATES.map((s) => s.src.map(link).join(", "))],
    ],
  ),
);
P(
  `- ${C.STATE_NOTE}`,
  `- 산업용 전기요금 미국 평균 ${C.POWER.find((p) => (p as { avg?: boolean }).avg)?.now.toFixed(2)}센트. ${C.POWER.filter((p) => (p as { flag?: string }).flag)
    .map((p) => `${p.state}: ${(p as { flag?: string }).flag}`)
    .join(". ")}`,
);

P("### 4.7 거점별 상세");
for (const p of C.US_PINS) P(pinBlock(p));
P("---");

/* ---------- 5. 사업환경 ---------- */
P("## 5. 미국 사업환경");
P("### 5.1 통상·규제");
for (const p of C.POLICIES) P(`- ${p.title}: ${p.headline}`, `  - ${p.body}${src(p.src)}`, `  - (주)용산에는: ${p.impact}`), out.pop();
out.push("");
P("### 5.2 인력과 비자");
P(bullets(C.LABOR));
P("### 5.3 동남부 지역 여건");
P(bullets(C.SOUTHEAST));
P("### 5.4 주요 일정");
P(...[...C.TIMELINE].sort((a, b) => a.sort.localeCompare(b.sort)).map((t) => `- ${t.date}${t.future ? " (계획)" : ""}: ${t.text}${src(t.src)}`));
P("---");

/* ---------- 6. 시사점 ---------- */
P("## 6. (주)용산 입장에서 본 시사점");
P("- 본문은 출처가 있는 사실, 점검 항목은 그 사실에서 끌어낸 해석");
for (const g of ["판매", "생산", "납품·운영"] as const) {
  P(`### ${g}`);
  for (const i of C.INSIGHTS.filter((x) => x.group === g)) P(`${i.n}. ${i.title}`, `   - ${i.body}${src(i.src)}`, `   - 점검: ${i.check}`), out.pop();
  out.push("");
}
P("---");

/* ---------- 7. 값이 다른 항목 ---------- */
P("## 7. 자료 해석 시 유의사항");
P("### 7.1 자료마다 값이 다른 항목");
P(
  table(
    ["항목", "값과 출처", "이 자료에서 쓴 값", "출처"],
    Object.values(C.DIFFS).map((d) => [d.title, d.rows.map((r) => `${r.v} (${r.from})`).join(" / "), d.use, d.src.map(link).join(", ")]),
  ),
);
P("- 대시보드에서는 해당 수치 옆 느낌표에 마우스를 올리면 같은 내용이 말풍선으로 표시됨");
P("### 7.2 가정과 미확인 항목");
P(
  "- (주)용산 잭슨 공장: 조지아주 버츠 카운티 잭슨으로 가정해 표시. 실제 주소 확인 필요",
  "- (주)용산 두 공장 사이의 품목 분담: 받은 정보에 없어 구분하지 않음",
  "- 제네시스 2026년 누계 판매: 회사 1차 자료로 미확인. 2023·2024년 차종별 수치도 미확인",
  "- 차종별 현지 생산 비중: 공시에 없음. 판매량은 수입분 포함이라 미국 공장 생산량으로 읽으면 안 됨",
  "- 현대차 2025년 권역별 판매: 권역 합과 총계의 차이 66,626대는 발표문에 권역 구분 없음",
  "- 현대 2023년 차종별 판매: 차종 합과 발표 합계가 37대 차이. 발표 합계 사용",
  "- 현대 미국법인 2026년 11월 실적: 회사가 배포한 보도자료 원문 사용",
  "- 실업률: 2025년 평균이며 10월 통계가 없어 11개월 평균",
  "- 브라이언 카운티 제조업 일자리 1,790개: 2025년 연평균 통계 기준. 메타플랜트 발표 고용(약 2,000명, 2026-06)과 시점·기준이 다름",
  "- 조지아 산업용 전기요금 13.05센트: 한 달 치 잠정 통계로 전년 대비 급등. 재확인 필요",
  "- 캘리포니아의 노조 가입 강제 금지법 여부: 주정부 자료로 미확인",
  "- CRADLE: 세부 위치 미확인이라 지역 지표 미연결",
  "- HMMA 생산직 기본 시급: 공식 공고에서 미확인. 30.03달러는 증설로 생기는 53개 직무의 평균",
  "- USMCA 2026년 7월 공동검토 결과: 이번 조사에서 미확인",
);
P("---");

/* ---------- 8. 용어 ---------- */
P("## 8. 용어 사전 (대시보드 용어 도우미 데이터)");
P(`- ${GLOSSARY.length}개 용어. 대시보드 용어 도우미는 이 사전에 있는 뜻만 보여 주고, 없는 단어는 없다고 안내`);
for (const cat of [...new Set(GLOSSARY.map((g) => g.category))]) {
  P(`### ${cat}`);
  P(
    table(
      ["용어", "다른 이름", "쉬운 뜻", "이 자료에서의 예"],
      GLOSSARY.filter((g) => g.category === cat).map((g) => [g.term, g.aliases.join(", "), g.meaning, g.example ?? ""]),
    ),
  );
}
P("---");

/* ---------- 9. 출처 ---------- */
P("## 9. 출처 목록");
const SCOPE_LABEL: Record<string, string> = { world: "세계", us: "미국", in: "인도", both: "세계·미국" };
// 인도 조사 전용 출처는 이 문서에서 실제로 인용한 것만 싣는다
const listed = Object.entries(SOURCES).filter(([k, s]) => s.scope !== "in" || used.has(k));
for (const g of ["KOTRA", "회사 공시·공식 자료", "정부·공공기관"]) {
  const items = listed.map(([, s]) => s).filter((s) => s.group === g);
  P(`### ${g} (${items.length}건)`);
  P(...items.map((s) => `- [${s.title.replace(/[[\]]/g, "")}](${s.url}) · ${SCOPE_LABEL[s.scope] ?? s.scope}`));
}

P(...listed.map(([k, s]) => `[${k}]: ${s.url}`));

const md = out.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd() + "\n";
fs.mkdirSync(path.join(root, "docs"), { recursive: true });
fs.writeFileSync(path.join(root, "docs/hkmc-global-us-research.md"), md);

/* ---------- CSV ---------- */
const q = (s: string) => (/[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s);
const csv =
  "\uFEFF" +
  [["용어", "다른 이름", "분류", "쉬운 뜻", "이 자료에서의 예"], ...GLOSSARY.map((g) => [g.term, g.aliases.join(", "), g.category, g.meaning, g.example ?? ""])]
    .map((r) => r.map(q).join(","))
    .join("\r\n") +
  "\r\n";
fs.writeFileSync(path.join(root, "docs/hkmc-glossary.csv"), csv);

const unused = listed.map(([k]) => k).filter((k) => !used.has(k));
console.log(`보고서 ${md.split("\n").length}줄, 용어 ${GLOSSARY.length}개, 출처 ${listed.length}건 (본문 인용 ${used.size}건)`);
if (unused.length) console.log("본문에서 인용하지 않은 출처:", unused.join(", "));
