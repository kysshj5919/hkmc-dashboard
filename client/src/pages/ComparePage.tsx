import { PLANTS, POWER, REGIONS, REGION_COUNTS, REGION_NOTE, WAGES } from "@/data/content";
import { HBar, PageHead, Panel, SrcLinks } from "@/components/bits";
import { G } from "@/components/glossary";
import { fmt } from "@/lib/geo";
import { cn } from "@/lib/utils";

const WAGE_COLOR = { "회사 공고": "var(--k-plant)", "지역 통계": "var(--k-material)", "법정 최저": "var(--k-hq)" } as const;

export default function ComparePage() {
  const maxProd = Math.max(...PLANTS.map((p) => Math.max(p.capacity, p.actual)));
  const maxPower = Math.max(...POWER.map((p) => p.now));
  const cols: { k: string; get: (r: (typeof REGIONS)[number]) => string; best?: "high" | "low"; val: (r: (typeof REGIONS)[number]) => number }[] = [
    { k: "인구", get: (r) => `${fmt(r.pop)}명`, val: (r) => r.pop },
    { k: "인구 증감", get: (r) => r.popChg, val: (r) => parseFloat(r.popChg) },
    { k: "가구 중위소득", get: (r) => `${fmt(r.income)}달러`, val: (r) => r.income },
    { k: "중위 월세", get: (r) => `${fmt(r.rent)}달러`, val: (r) => r.rent },
    { k: "주택 중위가격", get: (r) => `${fmt(r.home)}달러`, val: (r) => r.home },
    { k: "빈곤율", get: (r) => r.poverty, val: (r) => parseFloat(r.poverty) },
    { k: "평균 통근", get: (r) => r.commute, val: (r) => parseFloat(r.commute) },
    { k: "대졸 이상", get: (r) => r.college, val: (r) => parseFloat(r.college) },
  ];
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-10">
      <PageHead title="거점 비교" lead="생산 규모, 임금, 지역 여건, 전기요금을 나란히 놓고 봅니다. 우리 공장이 있는 리 카운티와 버츠 카운티도 같은 기준으로 넣었습니다." />

      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="글로벌 생산 거점 14곳 (2025년)" desc="막대는 생산실적, 세로선은 관리기준 생산능력입니다. 주황색은 미국 공장입니다." className="lg:row-span-2">
          <ul className="space-y-2.5" data-testid="list-plants">
            {PLANTS.map((p) => (
              <li key={p.id}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                  <span className="min-w-0">
                    <span className="font-medium">{p.country}</span> <span className="text-muted-foreground">{p.entity}{p.city ? ` · ${p.city}` : ""}</span>
                  </span>
                  <span className="num shrink-0 text-right">
                    <span className="font-semibold">{fmt(p.actual)}</span>
                    <span className="text-xs text-muted-foreground"> / {fmt(p.capacity)}대</span>
                    <span className={cn("ml-2 inline-block w-14 text-xs font-semibold", p.util < 70 ? "text-[color:var(--warn)]" : "text-foreground")}>{p.util.toFixed(1)}%</span>
                  </span>
                </div>
                <HBar value={p.actual} max={maxProd} marker={p.capacity} color={p.us ? "var(--k-ours)" : "var(--k-plant)"} label={`${p.entity} ${fmt(p.actual)}대, 가동률 ${p.util}%`} />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            <G>가동률은 생산실적을 관리기준 생산능력으로 나눈 값이라 100%를 넘을 수 있습니다. 중국 합작 공장과 싱가포르는 연결 실적에 들어가지 않아 빠져 있습니다.</G> <SrcLinks src={["HMC_AR", "KIA_AR"]} />
          </p>
        </Panel>

        <Panel title="시급 비교 (달러)" desc="회사 공고, 지역 평균, 법정 최저를 한 눈금에 놓았습니다. 성격이 다른 값이니 구분해서 보세요.">
          <ul className="space-y-2.5" data-testid="list-wages">
            {WAGES.map((w) => (
              <li key={w.id}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                  <span className="min-w-0">
                    <span className="mr-1.5 rounded px-1 py-px text-[11px] font-semibold text-white" style={{ background: WAGE_COLOR[w.group] }}>
                      {w.group}
                    </span>
                    <span className="font-medium">{w.label}</span>
                  </span>
                  <span className="num shrink-0 font-semibold">
                    {w.low.toFixed(2)}
                    {w.high && `~${w.high.toFixed(2)}`}
                  </span>
                </div>
                <div className="relative h-2.5 rounded-sm bg-muted" role="img" aria-label={`${w.label} ${w.low}달러`}>
                  <div className="absolute inset-y-0 left-0 rounded-sm" style={{ width: `${(w.low / 32) * 100}%`, background: WAGE_COLOR[w.group] }} />
                  {w.high && <div className="absolute inset-y-0 rounded-r-sm opacity-45" style={{ left: `${(w.low / 32) * 100}%`, width: `${((w.high - w.low) / 32) * 100}%`, background: WAGE_COLOR[w.group] }} />}
                </div>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  <G max={1}>{w.note}</G> <SrcLinks src={w.src} />
                </p>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="산업용 전기요금 (kWh당 센트, 2026년 8월)" desc="세로선은 1년 전 같은 달 값입니다.">
          <ul className="space-y-2.5" data-testid="list-power">
            {POWER.map((p) => (
              <li key={p.state}>
                <div className="mb-1 flex items-baseline justify-between text-[13px]">
                  <span className={cn("font-medium", p.avg && "text-muted-foreground")}>{p.state}</span>
                  <span className="num">
                    <span className="font-semibold">{p.now.toFixed(2)}</span> <span className="text-xs text-muted-foreground">전년 {p.prev.toFixed(2)}</span>
                  </span>
                </div>
                <HBar value={p.now} max={maxPower} marker={p.prev} color={p.avg ? "var(--k-hq)" : p.flag ? "var(--warn)" : "var(--k-plant)"} label={`${p.state} ${p.now}센트`} />
                {p.flag && <p className="mt-1 text-xs" style={{ color: "var(--warn)" }}>{p.flag}</p>}
              </li>
            ))}
          </ul>
          <div className="mt-3">
            <SrcLinks src={["EIA"]} />
          </div>
        </Panel>
      </div>

      <Panel title="지역 지표 5곳" desc={REGION_NOTE} className="mt-4">
        <div className="scroll-y overflow-x-auto">
          <table className="w-full min-w-[760px] text-[13px]" data-testid="table-regions">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="py-2 pr-3 text-left font-medium">지역</th>
                {cols.map((c) => (
                  <th key={c.k} className="px-2 py-2 text-right font-medium">
                    {c.k}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {REGIONS.map((r) => (
                <tr key={r.id} className={cn("border-b border-border", r.ours && "bg-[color:color-mix(in_srgb,var(--k-ours)_6%,transparent)]")}>
                  <th className="py-2.5 pr-3 text-left">
                    <span className="block font-semibold">{r.name}</span>
                    <span className="block text-xs font-normal text-muted-foreground">{r.unit}</span>
                    <SrcLinks src={r.src} />
                  </th>
                  {cols.map((c) => {
                    const vals = REGIONS.map(c.val);
                    const isMax = c.val(r) === Math.max(...vals);
                    const isMin = c.val(r) === Math.min(...vals);
                    return (
                      <td key={c.k} className={cn("num px-2 py-2.5 text-right align-top", (isMax || isMin) && "font-semibold")}>
                        {c.get(r)}
                        {(isMax || isMin) && <span className="block text-[11px] font-normal text-muted-foreground">{isMax ? "최고" : "최저"}</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">옅은 주황색 줄은 우리 공장이 있는 지역입니다. 몽고메리는 카운티가 아니라 시 단위 통계입니다.</p>
      </Panel>

      <Panel title="지역별 거점 수 (현대차 기준)" desc="현대차 2026 지속가능성보고서의 글로벌 네트워크 집계입니다. 기아의 지역별 집계는 확인하지 못했습니다." className="mt-4">
        <div className="scroll-y overflow-x-auto">
          <table className="w-full min-w-[520px] text-[13px]" data-testid="table-region-counts">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                {["지역", "지역본부", "생산", "판매", "연구개발", "기타"].map((h, i) => (
                  <th key={h} className={cn("px-2 py-2 font-medium", i ? "text-right" : "text-left")}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {REGION_COUNTS.map((r) => (
                <tr key={r.region} className={cn("border-b border-border", r.region === "합계" && "font-semibold", r.region === "북미" && "bg-accent/60")}>
                  <th className="px-2 py-2 text-left font-medium">{r.region}</th>
                  {[r.hq, r.prod, r.sales, r.rd, r.etc].map((v, i) => (
                    <td key={i} className={cn("num px-2 py-2 text-right", v === "표기 없음" && "text-xs text-muted-foreground")}>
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
  );
}
