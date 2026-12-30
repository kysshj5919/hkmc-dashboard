import { Fragment, useEffect } from "react";
import { MapPin } from "lucide-react";
import { IN_PINS, KIND_LABEL } from "@/data/content";
import {
  IN_COST_METRICS, IN_COST_NOTE, IN_HMC_MODELS, IN_HMC_TOTAL, IN_HMC_TREND, IN_KIA_MODELS, IN_KIA_TOTAL, IN_KIA_TREND, IN_NATION_NSDP, IN_PLANTS, IN_PROD, IN_PROD_NOTES, IN_SALES_BASIS, IN_SALES_NOTES,
  IN_STATES, IN_STATE_METRICS, IN_STATE_NOTE, IN_WAGES, IN_WAGE_BURDEN, IN_WAGE_NOTE, type InMetric,
} from "@/data/india";
import { Bullets, Diff, Facts, HBar, KindDot, Panel, SrcLinks } from "@/components/bits";
import { G } from "@/components/glossary";
import { useScope } from "@/lib/scope";
import { fmt } from "@/lib/geo";
import { cn } from "@/lib/utils";

const OURS_BG = "bg-[color:color-mix(in_srgb,var(--k-ours)_7%,transparent)]";
const SECTIONS = [
  { id: "sites", label: "거점 전체" },
  { id: "production", label: "생산" },
  { id: "sales", label: "판매" },
  { id: "regions", label: "주 단위 지표" },
  { id: "wages", label: "임금" },
  { id: "states", label: "주별 비용·제도" },
];
const chg = (now: number, prev: number | null) => (prev ? ((now - prev) / prev) * 100 : null);
const signed = (v: number | null) => (v === null ? "–" : `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(1)}%`);
const dim = (v: string) => v.startsWith("미확인") || v === "—";

function SitesPanel() {
  const { openPin } = useScope();
  return (
    <Panel id="sec-sites" title={`인도 거점 전체 ${IN_PINS.length}곳`} desc="현대차·기아의 생산·본사·연구개발 거점과 (주)용산 거점. 계열 부품·서비스사는 제외">
      <div className="scroll-y overflow-x-auto">
        <table className="w-full min-w-[760px] text-[13px]" data-testid="table-in-sites">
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
            {IN_PINS.map((p) => {
              const k = p.kind === "ours" ? p.kpis?.[1] : p.kpis?.[0];
              return (
                <tr key={p.id} className={cn("border-b border-border align-top", p.kind === "ours" && OURS_BG)} data-testid={`row-site-${p.id}`}>
                  <th className="py-2 pr-3 text-left">
                    <span className="flex items-start gap-2">
                      <KindDot kind={p.kind} size={18} />
                      <span>
                        <span className="block font-semibold leading-snug">{p.name}</span>
                        <span className="block text-xs font-normal text-muted-foreground">{KIND_LABEL[p.kind]}</span>
                      </span>
                    </span>
                  </th>
                  <td className="px-2 py-2">{p.place}</td>
                  <td className="px-2 py-2">{p.state}주</td>
                  <td className="px-2 py-2">
                    <span className="block text-xs text-muted-foreground">{k?.label}</span>
                    <span className="num flex items-center gap-1 font-medium">
                      {k?.value}
                      <Diff id={k?.diff} />
                    </span>
                  </td>
                  <td className="py-1 pl-2 text-right">
                    <button type="button" onClick={() => openPin(p.id)} data-testid={`button-openpin-${p.id}`} className="inline-flex h-10 items-center gap-1 rounded-md border border-border px-2.5 text-xs font-medium hover-elevate">
                      <MapPin className="h-3.5 w-3.5" aria-hidden /> 지도에서 보기
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-muted-foreground">옅은 주황색 줄은 (주)용산 거점. 기아 제2공장(계획)과 기아 인디아 본사 사무소는 위치를 1차 자료로 확인하지 못해 제외</p>
    </Panel>
  );
}

function ProductionPanel() {
  const maxCap = Math.max(...IN_PLANTS.map((p) => p.cap));
  return (
    <Panel id="sec-production" title="생산" desc="제조 관점: 공장별 생산능력과 생산 차종, 최근 물량">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <section>
          <h3 className="mb-2 text-[13px] font-semibold">공장별 생산능력과 2026년 물량</h3>
          <ul className="space-y-3" data-testid="list-in-plants">
            {IN_PLANTS.map((p) => (
              <li key={p.id} className="rounded-md border border-border p-3">
                <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-3">
                  <span className="text-[13px] font-semibold">
                    {p.name} <span className="font-normal text-muted-foreground">· {p.state}</span>
                  </span>
                  <span className="num text-[13px] font-semibold">연 {fmt(p.cap)}대</span>
                </div>
                <HBar value={p.cap} max={maxCap} label={`${p.name} 생산능력 ${fmt(p.cap)}대`} />
                <dl className="mt-2 grid gap-x-4 gap-y-1 text-[13px] sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">2026년 물량 (출고 기준)</dt>
                    <dd className="num">
                      {p.ytd} · {p.util}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">증설 계획</dt>
                    <dd className="num">{p.plan}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-muted-foreground">생산 차종</dt>
                    <dd>{p.models}</dd>
                  </div>
                </dl>
                <SrcLinks src={p.src} className="mt-1" />
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="mb-2 text-[13px] font-semibold">생산 실적 추이</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]" data-testid="table-in-prod">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-1.5 pr-2 text-left font-medium">구분</th>
                  <th className="px-2 py-1.5 text-left font-medium">기간</th>
                  <th className="py-1.5 pl-2 text-right font-medium">대수</th>
                </tr>
              </thead>
              <tbody>
                {IN_PROD.map((r) => (
                  <tr key={r.who + r.period} className="border-b border-border align-top">
                    <th className="py-1.5 pr-2 text-left font-medium">{r.who}</th>
                    <td className="px-2 py-1.5">
                      {r.period}
                      {r.note !== "—" && <span className="block text-xs text-muted-foreground">{r.note}</span>}
                    </td>
                    <td className="num py-1.5 pl-2 text-right font-semibold">
                      <span className="block">{fmt(r.units)}</span>
                      <SrcLinks src={r.src} className="justify-end font-normal" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <Bullets items={IN_PROD_NOTES} />
          </div>
        </section>
      </div>
    </Panel>
  );
}

function SalesPanel() {
  const rows = [...IN_HMC_MODELS].sort((a, b) => b.d26 + b.e26 - (a.d26 + a.e26));
  const maxKia = Math.max(...IN_KIA_MODELS.map((m) => m.units));
  const maxTrend = Math.max(...IN_HMC_TREND.map((t) => t.dom + t.exp));
  const tot = IN_HMC_TOTAL;
  return (
    <Panel id="sec-sales" title="판매 상세 · 인도" desc="기획·전략 관점: 어떤 차가 내수와 수출로 얼마나 나가는가">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section>
          <h3 className="mb-2 text-[13px] font-semibold">현대 차종별 판매 (인도 공장 출고)</h3>
          <div className="scroll-y overflow-x-auto">
            <table className="w-full min-w-[620px] text-[13px]" data-testid="table-in-hmc-models">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-1.5 pr-2 text-left font-medium">차종</th>
                  <th className="px-2 py-1.5 text-left font-medium">공장</th>
                  <th className="px-2 py-1.5 text-right font-medium">2025년 내수</th>
                  <th className="px-2 py-1.5 text-right font-medium">2025년 수출</th>
                  <th className="px-2 py-1.5 text-right font-medium">2026년 1~11월 내수</th>
                  <th className="px-2 py-1.5 text-right font-medium">2026년 1~11월 수출</th>
                  <th className="py-1.5 pl-2 text-right font-medium">내수 비중</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((m) => (
                  <tr key={m.name} className={cn("border-b border-border", m.plant === "푸네" && OURS_BG)} data-testid={`row-inmodel-${m.name}`}>
                    <th className="py-1.5 pr-2 text-left font-medium">{m.name}</th>
                    <td className="px-2 py-1.5 text-xs text-muted-foreground">{m.plant}</td>
                    <td className="num px-2 py-1.5 text-right">{m.d25 === null ? "–" : fmt(m.d25)}</td>
                    <td className="num px-2 py-1.5 text-right">{m.e25 === null ? "–" : fmt(m.e25)}</td>
                    <td className="num px-2 py-1.5 text-right font-semibold">{fmt(m.d26)}</td>
                    <td className="num px-2 py-1.5 text-right font-semibold">{fmt(m.e26)}</td>
                    <td className="num py-1.5 pl-2 text-right">{((m.d26 / tot.d26) * 100).toFixed(1)}%</td>
                  </tr>
                ))}
                <tr className="border-t-2 border-border font-semibold">
                  <th className="py-1.5 pr-2 text-left">합계</th>
                  <td />
                  <td className="num px-2 py-1.5 text-right">{fmt(tot.d25)}</td>
                  <td className="num px-2 py-1.5 text-right">{fmt(tot.e25)}</td>
                  <td className="num px-2 py-1.5 text-right">{fmt(tot.d26)}</td>
                  <td className="num px-2 py-1.5 text-right">{fmt(tot.e26)}</td>
                  <td className="num py-1.5 pl-2 text-right">100%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            <G max={2}>{`단위 대. 2025년은 연간, 2026년은 1~11월이라 두 열을 그대로 비교할 수 없음. 옅은 주황색 줄은 푸네 공장 생산 차종. ${IN_SALES_BASIS}`}</G> <SrcLinks src={["X_HMC25", "X_HMC26"]} />
          </p>

          <h3 className="mb-2 mt-5 text-[13px] font-semibold">현대 인도 판매 추이</h3>
          <ul className="space-y-2" data-testid="list-in-hmc-trend">
            {IN_HMC_TREND.map((t, i) => {
              const prev = i > 0 && !t.period.includes("1~11월") && IN_HMC_TREND[i - 1].period.slice(0, 2) === t.period.slice(0, 2) ? IN_HMC_TREND[i - 1] : null;
              const sum = t.dom + t.exp;
              return (
                <li key={t.period}>
                  <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-3 text-[13px]">
                    <span className="font-medium">{t.period}</span>
                    <span className="num">
                      <span className="font-semibold">{fmt(sum)}대</span>{" "}
                      <span className="text-xs text-muted-foreground">
                        내수 {fmt(t.dom)} · 수출 {fmt(t.exp)}
                        {prev && ` · 전기 대비 ${signed(chg(sum, prev.dom + prev.exp))}`}
                      </span>
                    </span>
                  </div>
                  <div className="flex h-2.5 w-full overflow-hidden rounded-sm bg-muted" role="img" aria-label={`${t.period} 내수 ${fmt(t.dom)}대, 수출 ${fmt(t.exp)}대`}>
                    <div className="h-full" style={{ width: `${(t.dom / maxTrend) * 100}%`, background: "var(--k-hq)" }} />
                    <div className="h-full" style={{ width: `${(t.exp / maxTrend) * 100}%`, background: "var(--k-material)" }} />
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            진한 막대는 내수, 옅은 막대는 수출. FY는 4월~이듬해 3월 회계연도, 연도 표기는 1~12월 <SrcLinks src={["C_BOARD", "X_HMIL", "X_HMC25", "X_HMC26"]} />
          </p>
        </section>

        <section>
          <h3 className="mb-2 text-[13px] font-semibold">기아 인도 공장 출고 (2026년 1~10월)</h3>
          <ul className="space-y-2" data-testid="list-in-kia-models">
            {IN_KIA_MODELS.map((m) => (
              <li key={m.name}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                  <span className="font-medium">{m.name}</span>
                  <span className="num">
                    <span className="font-semibold">{fmt(m.units)}대</span> <span className="text-xs text-muted-foreground">{((m.units / IN_KIA_TOTAL) * 100).toFixed(1)}%</span>
                  </span>
                </div>
                <HBar value={m.units} max={maxKia} color="var(--k-plant)" label={`${m.name} ${fmt(m.units)}대`} />
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            합계 {fmt(IN_KIA_TOTAL)}대(내수+수출) <SrcLinks src={["X_KIA26"]} />
          </p>
          <h3 className="mb-1 mt-5 text-[13px] font-semibold">기아 인도 판매와 목표</h3>
          <Facts items={IN_KIA_TREND} />
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">소매는 대리점이 소비자에게 판 대수, 도매는 회사가 대리점에 넘긴 대수라 기준이 다름</p>
        </section>
      </div>
      <div className="mt-5 border-t border-border pt-4">
        <h3 className="mb-2 text-[13px] font-semibold">판매 흐름과 계획</h3>
        <Bullets items={IN_SALES_NOTES} />
      </div>
    </Panel>
  );
}

function MetricTable({ metrics, testid }: { metrics: InMetric[]; testid: string }) {
  const groups = Array.from(new Set(metrics.map((m) => m.group)));
  return (
    <div className="scroll-y overflow-x-auto">
      <table className="w-full min-w-[920px] table-fixed text-[13px]" data-testid={testid}>
        <colgroup>
          <col style={{ width: "15%" }} />
          {IN_STATES.map((s) => (
            <col key={s.id} style={{ width: "17%" }} />
          ))}
        </colgroup>
        <thead>
          <tr className="border-b border-border text-xs text-muted-foreground">
            <th className="py-2 pr-3 text-left font-medium">항목</th>
            {IN_STATES.map((s) => (
              <th key={s.id} className="px-2 py-2 text-left align-top">
                <span className="block text-[13px] font-semibold text-foreground">{s.name}</span>
                <span className="block font-normal leading-snug">{s.sites}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((g) => (
            <Fragment key={g}>
              <tr>
                <th colSpan={IN_STATES.length + 1} className="bg-muted px-2 py-1 text-left text-xs font-semibold">
                  {g}
                </th>
              </tr>
              {metrics
                .filter((m) => m.group === g)
                .map((m) => (
                  <tr key={m.label} className="border-b border-border align-top">
                    <th className="py-2 pr-3 text-left font-medium">
                      <G max={1}>{m.label}</G>
                      <SrcLinks src={m.src} />
                    </th>
                    {IN_STATES.map((s) => {
                      const v = m.v[s.id] ?? "미확인";
                      return (
                        <td key={s.id} className={cn("num break-words px-2 py-2 leading-snug", dim(v) && "text-muted-foreground")}>
                          {v}
                        </td>
                      );
                    })}
                  </tr>
                ))}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RegionsPanel() {
  const max = Math.max(...IN_STATES.map((s) => s.nsdp));
  return (
    <Panel id="sec-regions" title="주 단위 지표" desc={IN_STATE_NOTE}>
      <h3 className="mb-2 text-[13px] font-semibold">
        <G max={1}>1인당 순주내생산</G> (명목, 루피)
      </h3>
      <ul className="mb-5 grid gap-x-6 gap-y-2 md:grid-cols-2" data-testid="list-in-nsdp">
        {[...IN_STATES]
          .sort((a, b) => b.nsdp - a.nsdp)
          .map((s) => (
            <li key={s.id}>
              <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                <span className="font-medium">
                  {s.name} <span className="text-xs font-normal text-muted-foreground">{s.nsdpYear}</span>
                </span>
                <span className="num">
                  <span className="font-semibold">₹{fmt(s.nsdp)}</span> <span className="text-xs text-muted-foreground">{s.ratio ? `전국의 ${s.ratio.toFixed(2)}배` : "전국 대비 비교 불가"}</span>
                </span>
              </div>
              <HBar value={s.nsdp} max={max} marker={IN_NATION_NSDP} color={s.id === "TN" || s.id === "MH" ? "var(--k-ours)" : "var(--k-plant)"} label={`${s.name} 1인당 순주내생산 ${fmt(s.nsdp)}루피`} />
            </li>
          ))}
      </ul>
      <p className="-mt-3 mb-4 text-xs leading-relaxed text-muted-foreground">
        세로선은 전국 평균 ₹{fmt(IN_NATION_NSDP)}(2025-26). 주황색은 (주)용산 거점이 있는 주. 하리아나는 2025-26 값이 아직 없어 2024-25 값 <SrcLinks src={["G_RBI"]} />
      </p>
      <MetricTable metrics={IN_STATE_METRICS} testid="table-in-states" />
      <p className="mt-2 text-xs text-muted-foreground">회색 "미확인"은 3년 이내 1차 자료에서 값을 찾지 못한 칸</p>
    </Panel>
  );
}

function WagesPanel() {
  const groups = ["전국 통계", "법정 최저 (타밀나두)", "회사"] as const;
  return (
    <Panel id="sec-wages" title="임금" desc="인도는 주·업종·숙련도별로 최저임금이 다름. 회사가 공개하는 공장 임금 자료 없음">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section>
          <div className="overflow-x-auto">
            <table className="w-full text-[13px]" data-testid="table-in-wages">
              <tbody>
                {groups.map((g) => (
                  <Fragment key={g}>
                    <tr>
                      <th colSpan={2} className="bg-muted px-2 py-1 text-left text-xs font-semibold">
                        {g}
                      </th>
                    </tr>
                    {IN_WAGES.filter((w) => w.group === g).map((w) => (
                      <tr key={w.label} className="border-b border-border align-top">
                        <th className="py-2 pr-3 text-left font-medium">
                          <G max={1}>{w.label}</G>
                        </th>
                        <td className="py-2 pl-2">
                          <span className={cn("num block font-semibold", w.value === "미공개" && "font-normal text-muted-foreground")}>{w.value}</span>
                          <span className="block text-xs text-muted-foreground">{w.note}</span>
                          <SrcLinks src={w.src} />
                        </td>
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3">
            <Bullets items={IN_WAGE_NOTE} />
          </div>
        </section>
        <section>
          <h3 className="mb-1 text-[13px] font-semibold">임금 외 법정 부담과 근로 조건</h3>
          <Facts items={IN_WAGE_BURDEN} />
        </section>
      </div>
    </Panel>
  );
}

function StatesPanel() {
  return (
    <Panel id="sec-states" title="주별 비용·제도" desc={IN_COST_NOTE}>
      <MetricTable metrics={IN_COST_METRICS} testid="table-in-costs" />
      <p className="mt-2 text-xs text-muted-foreground">회색 "미확인"은 3년 이내 1차 자료에서 값을 찾지 못한 칸</p>
    </Panel>
  );
}

export default function CompareIndia() {
  const { pendingSection, clearPendingSection } = useScope();
  useEffect(() => {
    if (!pendingSection) return;
    const id = pendingSection;
    const t = window.setTimeout(() => {
      document.getElementById(`sec-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      clearPendingSection();
    }, 80);
    return () => window.clearTimeout(t);
  }, [pendingSection, clearPendingSection]);
  return (
    <div className="space-y-4" data-testid="compare-in">
      <nav aria-label="인도 비교 구역" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" style={{ scrollbarWidth: "none" }}>
        {SECTIONS.map((s) => (
          <button key={s.id} type="button" onClick={() => document.getElementById(`sec-${s.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" })} data-testid={`button-section-${s.id}`} className="h-10 shrink-0 rounded-md border border-border bg-card px-3 text-[13px] font-medium hover-elevate">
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
