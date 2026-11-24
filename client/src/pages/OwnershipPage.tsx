import { useMemo, useState } from "react";
import { ENTITIES, JV_LABEL, MISMATCH, type Entity, type JvType } from "@/data/content";
import { PageHead, Panel, SrcLinks } from "@/components/bits";
import { G } from "@/components/glossary";
import { cn } from "@/lib/utils";

const JV_COLOR: Record<JvType, string> = { solo: "#0B3A66", intra: "#3F78A8", external: "#C9400C", unknown: "#6B7280" };
const JV_DESC: Record<JvType, string> = {
  solo: "현대차 또는 기아 한쪽 계열이 사실상 전부 보유",
  intra: "현대차와 기아 등 그룹 회사끼리 나눠 보유",
  external: "그룹 밖 회사가 주주로 참여",
  unknown: "나머지 주주를 공시에서 확인하지 못함",
};
const INNER = ["#0B3A66", "#3F78A8", "#7FA6C9", "#A9C3DB"];

function OwnBar({ e }: { e: Entity }) {
  let inner = 0;
  const known = e.holders.filter((h) => h.pct !== null);
  return (
    <div>
      <div className="flex h-5 w-full overflow-hidden rounded-sm border border-border" role="img" aria-label={e.holders.map((h) => `${h.name} ${h.pct ?? "미확인"}%`).join(", ")}>
        {known.length === 0 && <div className="hatch h-full w-full" />}
        {known.map((h, i) => (
          <div
            key={i}
            className={cn("h-full border-r border-white last:border-r-0", h.unknown && "hatch")}
            style={{ width: `${h.pct}%`, background: h.unknown ? undefined : h.out ? "#C9400C" : INNER[Math.min(inner++, INNER.length - 1)] }}
          />
        ))}
      </div>
      <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-xs">
        {e.holders.map((h, i) => (
          <li key={i} className={cn(h.unknown ? "text-muted-foreground" : h.out ? "font-medium" : "")} style={h.out && !h.unknown ? { color: "var(--k-ours)" } : undefined}>
            {h.name}
            {h.pct !== null && <span className="num"> {h.pct}%</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function OwnershipPage() {
  const [scope, setScope] = useState<"us" | "world" | "all">("us");
  const [jv, setJv] = useState<JvType | "all">("all");
  const rows = useMemo(
    () => ENTITIES.filter((e) => (scope === "all" || (scope === "us") === e.us) && (jv === "all" || e.jv === jv)),
    [scope, jv],
  );
  const scoped = ENTITIES.filter((e) => scope === "all" || (scope === "us") === e.us);
  const counts = (Object.keys(JV_LABEL) as JvType[]).map((k) => ({ k, n: scoped.filter((e) => e.jv === k).length }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-24">
      <PageHead title="지분 구조" lead="법인마다 누가 얼마를 갖고 있는지, 현지 기업과 합작한 곳인지 정리했습니다. 미국 생산법인은 모두 그룹 내부 지분이고, 현지 기업과 합작한 완성차 공장은 중국과 베트남에 있습니다." />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {[
          { t: "미국 완성차 생산법인", v: "3곳 모두 그룹 내부 지분", d: "HMMA는 HMA 100%, 메타플랜트는 HMA 60%와 기아 측 40%, 기아 조지아는 Kia America 100%", src: ["HMC_AR", "KIA_AR"] },
          { t: "현지 기업과 합작한 공장", v: "중국 · 베트남", d: "북경현대 50%, 강소열달기아 50%, 베트남 HTMV 50%", src: ["HMC_AR", "KIA_AR"] },
          { t: "미국의 외부 합작", v: "배터리 · 철강 · 자율주행", d: "HL-GA는 LG에너지솔루션 50%, 루이지애나 제철소는 포스코 20%", src: ["LGES_AUDIT", "STEEL_KO"] },
        ].map((c) => (
          <div key={c.t} className="rounded-lg border border-card-border bg-card p-4">
            <div className="text-xs text-muted-foreground">
              <G max={1}>{c.t}</G>
            </div>
            <div className="mt-0.5 text-base font-semibold leading-snug">{c.v}</div>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.d}</p>
            <SrcLinks src={c.src} className="mt-1" />
          </div>
        ))}
      </div>

      <Panel
        title="법인별 지분"
        desc="막대 한 줄이 지분 100%입니다. 주황색은 그룹 밖 주주, 빗금은 공시에서 확인하지 못한 부분입니다."
        right={
          <div role="group" aria-label="지역 필터" className="flex rounded-md border border-border p-0.5">
            {([["us", "미국"], ["world", "미국 외"], ["all", "전체"]] as const).map(([k, l]) => (
              <button key={k} type="button" aria-pressed={scope === k} onClick={() => setScope(k)} data-testid={`button-scope-${k}`} className={cn("h-10 rounded px-3 text-[13px] font-medium", scope === k ? "bg-primary text-primary-foreground" : "hover-elevate")}>
                {l}
              </button>
            ))}
          </div>
        }
      >
        <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="합작 유형 필터">
          <FilterChip on={jv === "all"} onClick={() => setJv("all")} testid="button-jv-all">
            전체 <span className="num">{scoped.length}</span>
          </FilterChip>
          {counts.map(({ k, n }) => (
            <FilterChip key={k} on={jv === k} onClick={() => setJv(jv === k ? "all" : k)} testid={`button-jv-${k}`} title={JV_DESC[k]}>
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: JV_COLOR[k] }} aria-hidden />
              {JV_LABEL[k]} <span className="num">{n}</span>
            </FilterChip>
          ))}
        </div>
        {jv !== "all" && <p className="mb-3 text-xs text-muted-foreground">{JV_LABEL[jv]}: {JV_DESC[jv]}</p>}

        {rows.length === 0 ? (
          <p className="py-8 text-center text-[13px] text-muted-foreground">조건에 맞는 법인이 없습니다. 필터를 바꿔 보세요.</p>
        ) : (
          <ul className="divide-y divide-border" data-testid="list-entities">
            {rows.map((e) => (
              <li key={e.id} className="grid gap-x-5 gap-y-2 py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" data-testid={`row-entity-${e.id}`}>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="text-[13px] font-semibold leading-snug">{e.name}</h3>
                    <span className="rounded px-1.5 py-0.5 text-[11px] font-semibold leading-tight text-white" style={{ background: JV_COLOR[e.jv] }}>
                      {JV_LABEL[e.jv]}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {e.country} · {e.biz}
                    {e.note && ` · ${e.note}`}
                  </p>
                  <SrcLinks src={e.src} className="mt-0.5" />
                </div>
                <OwnBar e={e} />
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel title="읽을 때 주의할 점" className="mt-4">
        <ul className="space-y-2 text-[13px] leading-relaxed">
          <li>
            <G>지분율은 2025 사업보고서 기준이며, HL-GA는 2024-12-31 기준 감사보고서, 루이지애나 제철소는 2026년 1월 출자 개시 기준입니다.</G>
          </li>
          <li>
            현대차의 기아 지분율은 자료마다 다릅니다. {MISMATCH[0].a}, {MISMATCH[0].b}. 이 대시보드는 사업보고서 값을 씁니다. <SrcLinks src={MISMATCH[0].src} />
          </li>
          <li>
            <G>지분이 50%여도 연결 실적에 들어가는 곳(베트남)과 들어가지 않는 곳(중국)이 있습니다. 생산량 합계를 볼 때 구분해야 합니다.</G>
          </li>
        </ul>
      </Panel>
    </div>
  );
}

function FilterChip({ children, on, onClick, testid, title }: { children: React.ReactNode; on: boolean; onClick: () => void; testid: string; title?: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} data-testid={testid} title={title} className={cn("flex h-10 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium", on ? "border-primary bg-accent text-accent-foreground" : "border-border hover-elevate")}>
      {children}
    </button>
  );
}
