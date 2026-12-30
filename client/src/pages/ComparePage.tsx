import { useEffect, useMemo, useState } from "react";
import { MapPin } from "lucide-react";
import {
  ALL_PINS,
  BRAND_SALES,
  HKMC_PLANT_IDS,
  KIA_MARKETS,
  KIND_LABEL,
  PLANTS,
  POWER,
  REGIONS,
  REGION_COUNTS,
  REGION_GROUP_LABEL,
  REGION_NOTE,
  REGION_SALES,
  REGION_SALES_NOTE,
  REGION_SRC,
  SALES,
  SALES_MIX,
  SALES_NOTE,
  SALES_SRC,
  SALES_VS_PROD,
  STATES,
  STATE_NOTE,
  US_SITE_IDS,
  US_SITE_KEY,
  WAGES,
  type Brand,
  type Region,
} from "@/data/content";
import {
  Bullets,
  Chip,
  Diff,
  Facts,
  HBar,
  KindDot,
  PageHead,
  Panel,
  SrcLinks,
} from "@/components/bits";
import { G } from "@/components/glossary";
import { ScopeSwitch, useScope } from "@/lib/scope";
import { fmt } from "@/lib/geo";
import { cn } from "@/lib/utils";
import CompareIndia from "@/pages/CompareIndia";

const WAGE_COLOR = {
  "회사 공고": "var(--k-plant)",
  "지역 통계": "var(--k-material)",
  "법정 최저": "var(--k-hq)",
} as const;
const POWER_COLOR: Record<string, string> = {
  내연기관: "#475569",
  하이브리드: "#0E7C7B",
  전기차: "#0B3A66",
  혼합: "#8A5A00",
};
const OURS_BG = "bg-[color:color-mix(in_srgb,var(--k-ours)_7%,transparent)]";
const n = (v: number | null, unit = "") =>
  v === null ? "–" : `${fmt(v)}${unit}`;
const pct = (v: number) => `${v.toFixed(1)}%`;
const signed = (v: number, d = 1) =>
  `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(d)}%`;
const chg = (now: number | null, prev: number | null) =>
  now === null || !prev ? null : ((now - prev) / prev) * 100;

/* ---------------- 세계 ---------------- */
function WorldView() {
  const maxProd = Math.max(
    ...PLANTS.map((p) => Math.max(p.capacity, p.actual)),
  );
  return (
    <div data-testid="compare-world">
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel
          title="글로벌 생산 거점 14곳 (2025년)"
          desc="막대는 생산실적, 세로선은 관리기준 생산능력. 주황색은 조사국(미국·인도) 공장"
        >
          <ul className="space-y-2.5" data-testid="list-plants">
            {PLANTS.map((p) => (
              <li key={p.id}>
                <div className="mb-1 flex items-center justify-between gap-2 text-[13px]">
                  <span className="min-w-0">
                    <span className="font-medium">{p.country}</span>{" "}
                    <span className="text-muted-foreground">
                      {p.entity}
                      {p.city ? ` · ${p.city}` : ""}
                    </span>
                  </span>
                  <span className="num flex shrink-0 items-center text-right">
                    <span className="font-semibold">{fmt(p.actual)}</span>
                    <span className="text-xs text-muted-foreground">
                      &nbsp;/ {fmt(p.capacity)}대
                    </span>
                    <span
                      className={cn(
                        "ml-2 inline-block w-12 text-xs font-semibold",
                        p.util < 70
                          ? "text-[color:var(--warn)]"
                          : "text-foreground",
                      )}
                    >
                      {p.util.toFixed(1)}%
                    </span>
                    <span className="w-6">
                      <Diff id={p.diff} />
                    </span>
                  </span>
                </div>
                <HBar
                  value={p.actual}
                  max={maxProd}
                  marker={p.capacity}
                  color={p.us ? "var(--k-ours)" : "var(--k-plant)"}
                  label={`${p.entity} ${fmt(p.actual)}대, 가동률 ${p.util}%`}
                />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            <G>
              가동률은 생산실적을 관리기준 생산능력으로 나눈 값이라 100% 초과
              가능. 중국 합작 공장과 싱가포르는 연결 실적에 들어가지 않아 제외
            </G>{" "}
            <SrcLinks src={["HMC_AR", "KIA_AR"]} />
          </p>
        </Panel>

        <Panel
          title="권역별 생산·판매"
          desc="생산은 현대차·기아 공장 합계, 판매는 현대차 소매 기준"
        >
          <div className="scroll-y overflow-x-auto">
            <table
              className="w-full min-w-[520px] text-[13px]"
              data-testid="table-region-sales"
            >
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-2 text-left font-medium">권역</th>
                  <th className="px-2 py-2 text-right font-medium">
                    2025년 생산
                  </th>
                  <th className="px-2 py-2 text-right font-medium">
                    2025년 판매
                  </th>
                  <th className="px-2 py-2 text-right font-medium">
                    2026년 1~9월 판매
                  </th>
                </tr>
              </thead>
              <tbody>
                {REGION_SALES.map((r) => (
                  <tr
                    key={r.region}
                    className={cn(
                      "border-b border-border align-top",
                      r.region === "합계" && "font-semibold",
                      r.hl && "bg-accent/60",
                    )}
                  >
                    <th className="py-2 pr-2 text-left font-medium">
                      {r.region}
                    </th>
                    <td className="num px-2 py-2 text-right">
                      {n(r.prod)}
                      {r.prodNote && (
                        <span className="block text-[11px] font-normal text-muted-foreground">
                          {r.prodNote}
                        </span>
                      )}
                    </td>
                    <td className="num px-2 py-2 text-right">
                      {n(r.y25)}
                      <span className="block text-[11px] font-normal text-muted-foreground">
                        {r.y25 === null ? "" : r.chg25}
                      </span>
                    </td>
                    <td className="num px-2 py-2 text-right">
                      {n(r.ytd26)}
                      <span className="block text-[11px] font-normal text-muted-foreground">
                        {r.chg26}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            <G
              max={2}
            >{`단위 대. 판매 아래 작은 글씨는 전년(동기) 대비 증감. ${REGION_SALES_NOTE}`}</G>{" "}
            <SrcLinks src={["HMC_AR", "KIA_AR", "S_HMC25", "S_HMC26Q3"]} />
          </p>
        </Panel>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Panel
          title="기아 주요 시장 판매 (2025년)"
          desc="기아 사업보고서의 시장별 서술 기준. 시장마다 소매·도매 기준이 다름"
        >
          <div data-testid="list-kia-markets">
            <Facts items={KIA_MARKETS} />
          </div>
        </Panel>

        <Panel
          title="지역별 거점 수 (현대차 기준)"
          desc="현대차 2026 지속가능성보고서의 글로벌 네트워크 집계. 기아의 지역별 집계는 미확인"
        >
          <div className="scroll-y overflow-x-auto">
            <table
              className="w-full min-w-[520px] text-[13px]"
              data-testid="table-region-counts"
            >
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  {["지역", "지역본부", "생산", "판매", "연구개발", "기타"].map(
                    (h, i) => (
                      <th
                        key={h}
                        className={cn(
                          "px-2 py-2 font-medium",
                          i ? "text-right" : "text-left",
                        )}
                      >
                        {h}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {REGION_COUNTS.map((r) => (
                  <tr
                    key={r.region}
                    className={cn(
                      "border-b border-border",
                      r.region === "합계" && "font-semibold",
                      r.region === "북미" && "bg-accent/60",
                    )}
                  >
                    <th className="px-2 py-2 text-left font-medium">
                      {r.region}
                    </th>
                    {[r.hq, r.prod, r.sales, r.rd, r.etc].map((v, i) => (
                      <td
                        key={i}
                        className={cn(
                          "num px-2 py-2 text-right",
                          v === "표기 없음" && "text-xs text-muted-foreground",
                        )}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-2">
            <SrcLinks src={["SR26"]} />
          </div>
        </Panel>
      </div>
    </div>
  );
}

/* ---------------- 미국 ---------------- */
const SECTIONS = [
  { id: "sites", label: "거점 전체" },
  { id: "production", label: "생산" },
  { id: "sales", label: "판매" },
  { id: "regions", label: "지역 지표" },
  { id: "wages", label: "임금" },
  { id: "states", label: "주별 비용·제도" },
];

type Metric = {
  k: string;
  get: (r: Region) => string;
  val?: (r: Region) => number | null;
};
const METRICS: { group: string; rows: Metric[] }[] = [
  {
    group: "인구",
    rows: [
      { k: "인구", get: (r) => `${fmt(r.pop)}명`, val: (r) => r.pop },
      {
        k: "2020년 대비 인구 증감",
        get: (r) => signed(r.popChg),
        val: (r) => r.popChg,
      },
      {
        k: "중위연령",
        get: (r) => `${r.medAge.toFixed(1)}세`,
        val: (r) => r.medAge,
      },
      { k: "18세 미만", get: (r) => pct(r.u18), val: (r) => r.u18 },
      { k: "65세 이상", get: (r) => pct(r.o65), val: (r) => r.o65 },
    ],
  },
  {
    group: "고용",
    rows: [
      {
        k: "경제활동인구",
        get: (r) => `${fmt(r.laborForce)}명`,
        val: (r) => r.laborForce,
      },
      { k: "경제활동참가율", get: (r) => pct(r.lfpr), val: (r) => r.lfpr },
      { k: "실업률", get: (r) => pct(r.unemp), val: (r) => r.unemp },
      { k: "일자리", get: (r) => `${fmt(r.jobs)}개`, val: (r) => r.jobs },
      {
        k: "제조업 일자리",
        get: (r) => `${fmt(r.mfgJobs)}개`,
        val: (r) => r.mfgJobs,
      },
      {
        k: "제조업 일자리 비중",
        get: (r) => pct((r.mfgJobs / r.jobs) * 100),
        val: (r) => (r.mfgJobs / r.jobs) * 100,
      },
      {
        k: "자동차 제조 일자리",
        get: (r) => (r.autoJobs === null ? "비공개" : `${fmt(r.autoJobs)}개`),
        val: (r) => r.autoJobs,
      },
      {
        k: "자동차 부품 제조 일자리",
        get: (r) => (r.partsJobs === null ? "비공개" : `${fmt(r.partsJobs)}개`),
        val: (r) => r.partsJobs,
      },
    ],
  },
  {
    group: "임금·소득",
    rows: [
      {
        k: "평균 주급 (전 산업)",
        get: (r) => `${fmt(r.allWage)}달러`,
        val: (r) => r.allWage,
      },
      {
        k: "평균 주급 (제조업)",
        get: (r) => `${fmt(r.mfgWage)}달러`,
        val: (r) => r.mfgWage,
      },
      {
        k: "가구 중위소득",
        get: (r) => `${fmt(r.income)}달러`,
        val: (r) => r.income,
      },
      { k: "1인당 소득", get: (r) => `${fmt(r.pci)}달러`, val: (r) => r.pci },
      { k: "빈곤율", get: (r) => pct(r.poverty), val: (r) => r.poverty },
    ],
  },
  {
    group: "주거·생활",
    rows: [
      {
        k: "주택 중위가격",
        get: (r) => `${fmt(r.home)}달러`,
        val: (r) => r.home,
      },
      { k: "중위 월세", get: (r) => `${fmt(r.rent)}달러`, val: (r) => r.rent },
      {
        k: "평균 통근시간",
        get: (r) => `${r.commute.toFixed(1)}분`,
        val: (r) => r.commute,
      },
    ],
  },
  {
    group: "교육",
    rows: [
      { k: "고졸 이상", get: (r) => pct(r.hs), val: (r) => r.hs },
      { k: "대졸 이상", get: (r) => pct(r.college), val: (r) => r.college },
    ],
  },
  {
    group: "사업체",
    rows: [
      { k: "사업체 수", get: (r) => `${fmt(r.estab)}곳`, val: (r) => r.estab },
      {
        k: "제조업 사업체 수",
        get: (r) => `${fmt(r.mfgEstab)}곳`,
        val: (r) => r.mfgEstab,
      },
    ],
  },
];

function SitesPanel() {
  const { openPin } = useScope();
  const rows = US_SITE_IDS.map((id) =>
    ALL_PINS.find((p) => p.id === id)!,
  ).filter(Boolean);
  return (
    <Panel
      id="sec-sites"
      title={`미국 거점 전체 ${rows.length}곳`}
      desc="현대차·기아의 생산·본사·연구개발 거점과 (주)용산 공장. 다른 계열사와 합작 배터리 공장은 제외"
    >
      <div className="scroll-y overflow-x-auto">
        <table
          className="w-full min-w-[760px] text-[13px]"
          data-testid="table-us-sites"
        >
          <thead>
            <tr className="border-b border-border text-left text-xs text-muted-foreground">
              <th className="py-2 pr-3 font-medium">거점</th>
              <th className="px-2 py-2 font-medium">위치</th>
              <th className="px-2 py-2 font-medium">지역 지표 단위</th>
              <th className="px-2 py-2 font-medium">핵심 수치</th>
              <th className="py-2 pl-2 text-right font-medium">지도</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => {
              const r = REGIONS.find((x) => x.id === p.regionId);
              const key = US_SITE_KEY[p.id];
              const plant = PLANTS.find((x) => x.id === p.id);
              return (
                <tr
                  key={p.id}
                  className={cn(
                    "border-b border-border align-top",
                    p.kind === "ours" && OURS_BG,
                  )}
                  data-testid={`row-site-${p.id}`}
                >
                  <th className="py-2 pr-3 text-left">
                    <span className="flex items-start gap-2">
                      <KindDot kind={p.kind} size={18} />
                      <span>
                        <span className="block font-semibold leading-snug">
                          {p.name}
                        </span>
                        <span className="block text-xs font-normal text-muted-foreground">
                          {KIND_LABEL[p.kind]}
                        </span>
                      </span>
                    </span>
                  </th>
                  <td className="px-2 py-2">{p.place}</td>
                  <td className="px-2 py-2">
                    {r ? (
                      r.name
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        미연결 (세부 위치 미확인)
                      </span>
                    )}
                  </td>
                  <td className="px-2 py-2">
                    <span className="block text-xs text-muted-foreground">
                      {key?.k}
                    </span>
                    <span className="num flex items-center gap-1 font-medium">
                      {key?.v}
                      <Diff id={plant?.diff} />
                    </span>
                  </td>
                  <td className="py-1 pl-2 text-right">
                    <button
                      type="button"
                      onClick={() => openPin(p.id)}
                      data-testid={`button-openpin-${p.id}`}
                      className="inline-flex h-10 items-center gap-1 rounded-md border border-border px-2.5 text-xs font-medium hover-elevate"
                    >
                      <MapPin className="h-3.5 w-3.5" aria-hidden /> 지도에서
                      보기
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">
        옅은 주황색 줄은 (주)용산 공장. 지도에서 보기 클릭 시 지도 탭에서 해당
        거점 상세 표시
      </p>
    </Panel>
  );
}

function ProductionPanel() {
  const { openPin } = useScope();
  const plants = HKMC_PLANT_IDS.map((id) => ALL_PINS.find((p) => p.id === id)!);
  const max = Math.max(
    ...plants.flatMap((p) =>
      (p.production ?? []).flatMap((y) => [y.actual, y.capacity ?? 0]),
    ),
  );
  const total = PLANTS.filter((p) => p.us).reduce((a, p) => a + p.actual, 0);
  return (
    <Panel
      id="sec-production"
      title="생산 상세 · 완성차 공장 3곳"
      desc={`2025년 합계 ${fmt(total)}대. 막대는 생산실적, 세로선은 관리기준 생산능력`}
    >
      <div
        className="grid gap-4 lg:grid-cols-3"
        data-testid="list-us-production"
      >
        {plants.map((p) => {
          const row = PLANTS.find((x) => x.id === p.id)!;
          return (
            <article
              key={p.id}
              className="rounded-md border border-border bg-background p-3"
              data-testid={`card-production-${p.id}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <h3 className="text-[13px] font-semibold leading-snug">
                    {p.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{p.place}</p>
                </div>
                <button
                  type="button"
                  onClick={() => openPin(p.id)}
                  aria-label={`${p.short} 지도에서 보기`}
                  data-testid={`button-production-pin-${p.id}`}
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-border hover-elevate"
                >
                  <MapPin className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <div className="mt-2 flex items-center gap-1">
                <span className="num text-lg font-semibold leading-tight">
                  {fmt(row.actual)}대
                </span>
                <span
                  className={cn(
                    "num text-xs font-semibold",
                    row.util < 70
                      ? "text-[color:var(--warn)]"
                      : "text-muted-foreground",
                  )}
                >
                  가동률 {row.util.toFixed(1)}%
                </span>
                <Diff id={row.diff} />
              </div>
              <ul className="mt-2 space-y-1.5">
                {(p.production ?? []).map((y) => (
                  <li
                    key={y.year}
                    className="grid grid-cols-[36px_1fr] items-center gap-x-2 text-xs"
                  >
                    <span className="num text-muted-foreground">{y.year}</span>
                    <div>
                      <div className="num mb-0.5 flex justify-between gap-2">
                        <span className="font-medium text-foreground">
                          {fmt(y.actual)}
                        </span>
                        {y.capacity && (
                          <span className="text-muted-foreground">
                            능력 {fmt(y.capacity)}
                          </span>
                        )}
                      </div>
                      <HBar
                        value={y.actual}
                        max={max}
                        marker={y.capacity}
                        color="var(--k-ours)"
                        label={`${p.short} ${y.year}년 ${fmt(y.actual)}대`}
                      />
                    </div>
                  </li>
                ))}
              </ul>
              <h4 className="mb-1 mt-3 text-xs font-semibold text-muted-foreground">
                생산 차종 · 2025년 미국 판매
              </h4>
              <ul className="divide-y divide-border">
                {(p.models ?? []).map((m) => {
                  const s = SALES.find((x) => x.id === m.sale);
                  return (
                    <li
                      key={m.name}
                      className="flex items-baseline justify-between gap-2 py-1 text-xs"
                    >
                      <span className="flex min-w-0 items-baseline gap-1.5">
                        <span
                          className="h-2 w-2 shrink-0 translate-y-[-1px] rounded-full"
                          style={{ background: POWER_COLOR[m.power] }}
                          aria-hidden
                        />
                        <span className="text-[13px] font-medium">
                          {m.name}
                        </span>
                        <span className="text-muted-foreground">{m.since}</span>
                      </span>
                      <span className="num shrink-0">
                        {s?.y25 ? `${fmt(s.y25)}대` : "–"}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {p.prodNote && (
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  <G max={1}>{p.prodNote}</G>
                </p>
              )}
              <SrcLinks
                src={[...(p.prodSrc ?? []), ...(p.modelSrc ?? [])].filter(
                  (v, i, a) => a.indexOf(v) === i,
                )}
                className="mt-1.5"
              />
            </article>
          );
        })}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        <G max={2}>
          차종 옆 숫자는 그 차종의 미국 전체 판매(수입분·다른 공장 생산분
          포함)이며 공장별 생산 대수가 아님. 차종별 생산 대수는 공시에 없음
        </G>{" "}
        <SrcLinks src={["S_HMA25", "S_KIA25", "S_HMC25"]} />
      </p>
    </Panel>
  );
}

function SalesPanel() {
  const [brand, setBrand] = useState<Brand | "all">("all");
  const [localOnly, setLocalOnly] = useState(false);
  const rows = useMemo(
    () =>
      SALES.filter(
        (s) =>
          (brand === "all" || s.brand === brand) && (!localOnly || s.plant),
      ).sort((a, b) => (b.y25 ?? -1) - (a.y25 ?? -1)),
    [brand, localOnly],
  );
  const max = Math.max(...SALES.map((s) => s.y25 ?? 0));
  const vsMax = Math.max(...SALES_VS_PROD.map((v) => v.sales));
  return (
    <Panel
      id="sec-sales"
      title="판매 상세 · 미국"
      desc="브랜드별 연간 판매와 차종별 판매. 2026년은 1~11월 누계"
    >
      <div className="grid gap-3 md:grid-cols-3" data-testid="list-brand-sales">
        {BRAND_SALES.map((b) => {
          const c = chg(b.y25, b.y24)!;
          const y = chg(b.ytd26, b.ytd25);
          return (
            <div
              key={b.brand}
              className="rounded-md border border-border bg-background p-3"
              data-testid={`card-brand-${b.brand}`}
            >
              <div className="text-xs text-muted-foreground">
                {b.brand} · 2025년
              </div>
              <div className="flex items-center gap-1">
                <span className="num text-lg font-semibold leading-tight">
                  {fmt(b.y25)}대
                </span>
                <span
                  className="num text-xs font-semibold"
                  style={{
                    color: c >= 0 ? "var(--k-material)" : "var(--warn)",
                  }}
                >
                  {signed(c)}
                </span>
                <Diff id={b.diff} />
              </div>
              <dl className="num mt-1.5 grid grid-cols-3 gap-x-2 text-xs">
                {(
                  [
                    ["2023년", b.y23],
                    ["2024년", b.y24],
                    ["2026년 1~11월", b.ytd26],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="font-medium">
                      {v === null ? "미확인" : fmt(v)}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-1.5 text-xs leading-snug text-muted-foreground">
                {y !== null && `2026년 누계 전년 동기 대비 ${signed(y)} · `}
                <G max={1}>{b.note}</G>
              </p>
              <SrcLinks src={b.src} className="mt-1" />
            </div>
          );
        })}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <section>
          <h3 className="mb-2 text-[13px] font-semibold">
            미국 판매 대비 미국 공장 생산 (2025년)
          </h3>
          <ul className="space-y-2.5" data-testid="list-sales-vs-prod">
            {SALES_VS_PROD.map((v) => (
              <li key={v.label}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                  <span className="font-medium">{v.label}</span>
                  <span className="num">
                    <span className="font-semibold">
                      {pct((v.prod / v.sales) * 100)}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {" "}
                      · 생산 {fmt(v.prod)} / 판매 {fmt(v.sales)}
                    </span>
                  </span>
                </div>
                <div
                  className="relative h-2.5 rounded-sm bg-muted"
                  role="img"
                  aria-label={`${v.label} 판매 ${fmt(v.sales)}대, 미국 생산 ${fmt(v.prod)}대`}
                >
                  <div
                    className="absolute inset-y-0 left-0 rounded-sm opacity-30"
                    style={{
                      width: `${(v.sales / vsMax) * 100}%`,
                      background: "var(--k-hq)",
                    }}
                  />
                  <div
                    className="absolute inset-y-0 left-0 rounded-sm"
                    style={{
                      width: `${(v.prod / vsMax) * 100}%`,
                      background: "var(--k-ours)",
                    }}
                  />
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {v.prodNote}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            <G
              max={1}
            >{`진한 막대는 미국 공장 생산, 옅은 막대는 미국 판매. 단순 비율이며 ${SALES_NOTE}`}</G>{" "}
            <SrcLinks src={["S_HMC25", "S_KIA25", "HMC_AR", "KIA_AR"]} />
          </p>
        </section>
        <section>
          <h3 className="mb-2 text-[13px] font-semibold">동력원별 흐름</h3>
          <Bullets items={SALES_MIX} />
        </section>
      </div>

      <div className="mb-2 mt-5 flex flex-wrap items-center gap-2">
        <h3 className="mr-1 text-[13px] font-semibold">차종별 판매</h3>
        {(["all", "현대", "기아", "제네시스"] as const).map((b) => (
          <Chip
            key={b}
            on={brand === b}
            onClick={() => setBrand(b)}
            testid={`button-brand-${b}`}
          >
            {b === "all" ? "전체" : b}
          </Chip>
        ))}
        <Chip
          on={localOnly}
          onClick={() => setLocalOnly((v) => !v)}
          testid="button-local-only"
        >
          미국 공장 생산 차종만
        </Chip>
      </div>
      <div className="scroll-y overflow-x-auto">
        <table
          className="w-full min-w-[820px] text-[13px]"
          data-testid="table-sales"
        >
          <thead>
            <tr className="border-b border-border text-xs text-muted-foreground">
              <th className="py-2 pr-2 text-left font-medium">차종</th>
              <th className="px-2 py-2 text-right font-medium">2023년</th>
              <th className="px-2 py-2 text-right font-medium">2024년</th>
              <th className="w-[170px] px-2 py-2 text-right font-medium">
                2025년
              </th>
              <th className="px-2 py-2 text-right font-medium">
                2026년 1~11월
              </th>
              <th className="px-2 py-2 text-right font-medium">
                전년 동기 대비
              </th>
              <th className="py-2 pl-3 text-left font-medium">
                미국 생산 공장
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => {
              const y = chg(s.ytd26, s.ytd25);
              return (
                <tr
                  key={s.id}
                  className={cn(
                    "border-b border-border align-top",
                    s.plant && OURS_BG,
                  )}
                  data-testid={`row-sale-${s.id}`}
                >
                  <th className="py-2 pr-2 text-left">
                    <span className="font-semibold">{s.name}</span>{" "}
                    <span className="text-xs font-normal text-muted-foreground">
                      {s.brand}
                    </span>
                    {s.note && (
                      <span className="block text-[11px] font-normal text-muted-foreground">
                        {s.note}
                      </span>
                    )}
                  </th>
                  <td className="num px-2 py-2 text-right">{n(s.y23)}</td>
                  <td className="num px-2 py-2 text-right">{n(s.y24)}</td>
                  <td className="num px-2 py-2 text-right">
                    <span className="font-semibold">{n(s.y25)}</span>
                    {s.y25 !== null && (
                      <HBar
                        value={s.y25}
                        max={max}
                        color={s.plant ? "var(--k-ours)" : "var(--k-hq)"}
                        label={`${s.name} 2025년 ${fmt(s.y25)}대`}
                      />
                    )}
                  </td>
                  <td className="num px-2 py-2 text-right">{n(s.ytd26)}</td>
                  <td
                    className="num px-2 py-2 text-right font-medium"
                    style={
                      y === null
                        ? undefined
                        : {
                            color: y >= 0 ? "var(--k-material)" : "var(--warn)",
                          }
                    }
                  >
                    {y === null ? "–" : signed(y, 0)}
                  </td>
                  <td className="py-2 pl-3 text-xs">
                    {s.plant ?? (
                      <span className="text-muted-foreground">
                        확인한 미국 생산 목록에 없음
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        <G
          max={2}
        >{`단위 대, 총판매 기준. 옅은 주황색 줄은 미국 공장 생산 차종. ${SALES_NOTE}. 단종·출시 전 연도는 –`}</G>{" "}
        <SrcLinks src={[...SALES_SRC, "S_HMC25"]} />
      </p>
    </Panel>
  );
}

function RegionsPanel() {
  const [group, setGroup] = useState<Region["group"] | "all">("all");
  const cols = REGIONS.filter((r) => group === "all" || r.group === group);
  return (
    <Panel
      id="sec-regions"
      title={`지역 지표 · 카운티 ${REGIONS.length}곳`}
      desc={REGION_NOTE}
    >
      <div
        className="mb-3 flex flex-wrap gap-2"
        role="group"
        aria-label="지역 묶음"
      >
        <Chip
          on={group === "all"}
          onClick={() => setGroup("all")}
          testid="button-region-all"
        >
          전체 <span className="num">{REGIONS.length}</span>
        </Chip>
        {(Object.keys(REGION_GROUP_LABEL) as Region["group"][]).map((g) => (
          <Chip
            key={g}
            on={group === g}
            onClick={() => setGroup(g)}
            testid={`button-region-${g}`}
          >
            {REGION_GROUP_LABEL[g]}{" "}
            <span className="num">
              {REGIONS.filter((r) => r.group === g).length}
            </span>
          </Chip>
        ))}
      </div>
      <div className="scroll-y overflow-x-auto">
        <table
          className="w-full border-separate border-spacing-0 text-[13px]"
          style={{ minWidth: 136 + cols.length * 105 }}
          data-testid="table-regions"
        >
          <thead>
            <tr className="text-xs">
              <th className="sticky left-0 z-10 border-b border-border bg-card py-2 pr-3 text-left font-medium text-muted-foreground">
                지표
              </th>
              {cols.map((r) => (
                <th
                  key={r.id}
                  className={cn(
                    "border-b border-border px-2 py-2 text-right align-top font-medium",
                    r.group === "ours" && OURS_BG,
                  )}
                  data-testid={`col-region-${r.id}`}
                >
                  <span className="block text-[13px] font-semibold text-foreground">
                    {r.name}
                  </span>
                  <span className="block text-muted-foreground">{r.state}</span>
                  <span className="block max-w-[150px] text-[11px] font-normal leading-tight text-muted-foreground lg:ml-auto">
                    {r.sites}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {METRICS.map((m) => (
              <FragmentRows
                key={m.group}
                group={m.group}
                rows={m.rows}
                cols={cols}
              />
            ))}
            <tr>
              <th className="sticky left-0 z-10 bg-card py-2 pr-3 text-left text-xs font-medium text-muted-foreground">
                인구·소득 출처
              </th>
              {cols.map((r) => (
                <td
                  key={r.id}
                  className={cn(
                    "px-2 py-2 text-right",
                    r.group === "ours" && OURS_BG,
                  )}
                >
                  <SrcLinks src={r.src} className="justify-end text-right" />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        <G max={2}>
          옅은 주황색 열은 (주)용산 공장 지역. 굵은 값은 표시된 지역 중
          최고·최저. 일자리는 그 카운티에 있는 사업장 기준이라 거주자 수와 다름.
          비공개는 사업체 수가 적어 통계 당국이 공개하지 않은 값. CRADLE은 세부
          위치 미확인으로 미연결
        </G>{" "}
        <SrcLinks src={REGION_SRC} />
      </p>
    </Panel>
  );
}

function FragmentRows({
  group,
  rows,
  cols,
}: {
  group: string;
  rows: Metric[];
  cols: Region[];
}) {
  return (
    <>
      <tr>
        <th
          colSpan={cols.length + 1}
          className="sticky left-0 bg-muted px-2 py-1 text-left text-xs font-semibold text-muted-foreground"
        >
          {group}
        </th>
      </tr>
      {rows.map((m) => {
        const vals = cols
          .map((r) => m.val?.(r) ?? null)
          .filter((v): v is number => v !== null);
        const hi = Math.max(...vals);
        const lo = Math.min(...vals);
        return (
          <tr key={m.k}>
            <th className="sticky left-0 z-10 border-b border-border bg-card py-2 pr-3 text-left font-medium">
              <G max={1}>{m.k}</G>
            </th>
            {cols.map((r) => {
              const v = m.val?.(r) ?? null;
              const mark =
                cols.length > 2 && v !== null && hi !== lo
                  ? v === hi
                    ? "최고"
                    : v === lo
                      ? "최저"
                      : ""
                  : "";
              return (
                <td
                  key={r.id}
                  className={cn(
                    "num border-b border-border px-2 py-2 text-right",
                    r.group === "ours" && OURS_BG,
                    mark && "font-semibold",
                    v === null && "text-xs text-muted-foreground",
                  )}
                >
                  {m.get(r)}
                  {mark && (
                    <span className="ml-1 text-[11px] font-normal text-muted-foreground">
                      {mark}
                    </span>
                  )}
                </td>
              );
            })}
          </tr>
        );
      })}
    </>
  );
}

function WagesPanel() {
  return (
    <Panel
      id="sec-wages"
      title="시급 비교 (달러)"
      desc="회사 공고, 지역 평균, 법정 최저를 한 눈금에 표시. 성격이 다른 값이라 구분해서 볼 것"
    >
      <ul
        className="grid gap-x-8 gap-y-2.5 lg:grid-cols-2"
        data-testid="list-wages"
      >
        {WAGES.map((w) => (
          <li key={w.id}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
              <span className="min-w-0">
                <span
                  className="mr-1.5 rounded px-1 py-px text-[11px] font-semibold text-white"
                  style={{ background: WAGE_COLOR[w.group] }}
                >
                  {w.group}
                </span>
                <span className="font-medium">{w.label}</span>
              </span>
              <span className="num shrink-0 font-semibold">
                {w.low.toFixed(2)}
                {w.high && `~${w.high.toFixed(2)}`}
              </span>
            </div>
            <div
              className="relative h-2.5 rounded-sm bg-muted"
              role="img"
              aria-label={`${w.label} ${w.low}달러`}
            >
              <div
                className="absolute inset-y-0 left-0 rounded-sm"
                style={{
                  width: `${(w.low / 32) * 100}%`,
                  background: WAGE_COLOR[w.group],
                }}
              />
              {w.high && (
                <div
                  className="absolute inset-y-0 rounded-r-sm opacity-45"
                  style={{
                    left: `${(w.low / 32) * 100}%`,
                    width: `${((w.high - w.low) / 32) * 100}%`,
                    background: WAGE_COLOR[w.group],
                  }}
                />
              )}
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              <G max={1}>{w.note}</G> <SrcLinks src={w.src} />
            </p>
          </li>
        ))}
      </ul>
    </Panel>
  );
}

function StatesPanel() {
  const maxPower = Math.max(...POWER.map((p) => p.now));
  const rows: {
    k: string;
    get: (s: (typeof STATES)[number]) => { v: string; note?: string };
  }[] = [
    { k: "거점", get: (s) => ({ v: s.sites }) },
    { k: "법인세율", get: (s) => ({ v: s.corpTax }) },
    { k: "주 판매세율", get: (s) => ({ v: s.salesTax, note: s.salesNote }) },
    {
      k: "최저임금 (시급)",
      get: (s) => ({ v: s.minWage, note: s.minWageNote }),
    },
    {
      k: "산업용 전기요금",
      get: (s) => ({
        v: `${s.power.toFixed(2)}센트`,
        note: `전년 ${s.powerPrev.toFixed(2)}센트`,
      }),
    },
    {
      k: "노조 조직률",
      get: (s) => ({ v: pct(s.union), note: `전년 ${pct(s.unionPrev)}` }),
    },
    { k: "노조 가입 강제 금지법", get: (s) => ({ v: s.rtw, note: s.rtwNote }) },
  ];
  return (
    <Panel id="sec-states" title="주 단위 비용·제도" desc={STATE_NOTE}>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="scroll-y overflow-x-auto">
          <table
            className="w-full min-w-[640px] text-[13px]"
            data-testid="table-states"
          >
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="py-2 pr-3 text-left font-medium">항목</th>
                {STATES.map((s) => (
                  <th
                    key={s.id}
                    className="px-2 py-2 text-left text-[13px] font-semibold text-foreground"
                  >
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.k} className="border-b border-border align-top">
                  <th className="whitespace-nowrap py-2 pr-3 text-left font-medium">
                    <G max={1}>{row.k}</G>
                  </th>
                  {STATES.map((s) => {
                    const c = row.get(s);
                    return (
                      <td
                        key={s.id}
                        className={cn(
                          "px-2 py-2",
                          row.k === "거점"
                            ? "text-xs text-muted-foreground"
                            : "num",
                        )}
                      >
                        <span
                          className={cn(
                            row.k !== "거점" && "font-medium",
                            c.v === "미확인" && "text-muted-foreground",
                          )}
                        >
                          {c.v}
                        </span>
                        {c.note && (
                          <span className="block text-[11px] leading-tight text-muted-foreground">
                            {c.note}
                          </span>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="align-top">
                <th className="py-2 pr-3 text-left text-xs font-medium text-muted-foreground">
                  출처
                </th>
                {STATES.map((s) => (
                  <td key={s.id} className="px-2 py-2">
                    <SrcLinks src={s.src} />
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
        <section>
          <h3 className="mb-2 text-[13px] font-semibold">
            산업용 전기요금 (kWh당 센트, 2026년 8월)
          </h3>
          <ul className="space-y-2.5" data-testid="list-power">
            {POWER.map((p) => (
              <li key={p.state}>
                <div className="mb-1 flex items-baseline justify-between text-[13px]">
                  <span
                    className={cn(
                      "font-medium",
                      p.avg && "text-muted-foreground",
                    )}
                  >
                    {p.state}
                  </span>
                  <span className="num">
                    <span className="font-semibold">{p.now.toFixed(2)}</span>{" "}
                    <span className="text-xs text-muted-foreground">
                      전년 {p.prev.toFixed(2)}
                    </span>
                  </span>
                </div>
                <HBar
                  value={p.now}
                  max={maxPower}
                  marker={p.prev}
                  color={
                    p.avg
                      ? "var(--k-hq)"
                      : p.flag
                        ? "var(--warn)"
                        : "var(--k-plant)"
                  }
                  label={`${p.state} ${p.now}센트`}
                />
                {p.flag && (
                  <p className="mt-1 text-xs" style={{ color: "var(--warn)" }}>
                    {p.flag}
                  </p>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">
            세로선은 1년 전 같은 달 값 <SrcLinks src={["EIA"]} />
          </p>
        </section>
      </div>
    </Panel>
  );
}

function UsView() {
  const { pendingSection, clearPendingSection } = useScope();
  useEffect(() => {
    if (!pendingSection) return;
    const id = pendingSection;
    // 예약을 먼저 지우면 다시 그려지면서 타이머가 취소되므로, 이동한 뒤에 지운다
    const t = window.setTimeout(() => {
      document
        .getElementById(`sec-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
      clearPendingSection();
    }, 80);
    return () => window.clearTimeout(t);
  }, [pendingSection, clearPendingSection]);
  return (
    <div className="space-y-4" data-testid="compare-us">
      <nav
        aria-label="미국 비교 구역"
        className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1"
        style={{ scrollbarWidth: "none" }}
      >
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() =>
              document
                .getElementById(`sec-${s.id}`)
                ?.scrollIntoView({ behavior: "smooth", block: "start" })
            }
            data-testid={`button-section-${s.id}`}
            className="h-10 shrink-0 rounded-md border border-border bg-card px-3 text-[13px] font-medium hover-elevate"
          >
            {s.label}
          </button>
        ))}
      </nav>
      <SitesPanel />
      <ProductionPanel />
      <SalesPanel />
      <RegionsPanel />
      <WagesPanel />
      <StatesPanel />
    </div>
  );
}

const LEAD: Record<string, string> = {
  world:
    "세계 공통 자료. 전 세계 생산 거점의 생산 규모와 가동률, 권역별 생산·판매, 거점 수 비교",
  us: "조사국 미국. 거점 전체, 생산, 판매, 지역 지표, 임금, 주별 비용·제도 순으로 정리",
  in: "조사국 인도. 거점 전체, 생산, 판매, 주 단위 지표, 임금, 주별 비용·제도 순으로 정리",
};

export default function ComparePage() {
  const { scope } = useScope();
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-10">
      <PageHead title="거점 비교" lead={LEAD[scope]} right={<ScopeSwitch />} />
      {scope === "world" ? <WorldView /> : scope === "in" ? <CompareIndia /> : <UsView />}
    </div>
  );
}
