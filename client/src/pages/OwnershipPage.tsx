import { useMemo, useState } from "react";
import { CircleAlert } from "lucide-react";
import { ENTITIES, JV_LABEL, type Entity, type JvType } from "@/data/content";
import { Chip, Diff, HoverPop, PageHead, Panel, SrcLinks } from "@/components/bits";
import { ScopeSwitch, useScope, type Scope } from "@/lib/scope";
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

type Card = { t: string; v: string; d: string; src: string[]; diff?: string };
const CARDS: Record<Scope, Card[]> = {
  in: [
    { t: "인도 완성차 법인", v: "2곳 모두 그룹 단독 지배", d: "HMIL은 현대차 82.50%, Kia India는 기아 99.99%. 인도 기업과의 합작 아님", src: ["C_SHP", "KIA_AR"] },
    { t: "현지 상장 법인", v: "HMIL 82.50%", d: "인도 증시 상장사. 나머지 17.50%는 일반 주주(시장 유통)", src: ["C_SHP"] },
    { t: "전담 투자 법인", v: "설립 예정 · 구조 미공개", d: "2026~2032년 155억 달러 투자를 맡을 법인. 명칭과 지분은 회사가 아직 공개하지 않음", src: ["C_INV"] },
  ],
  us: [
    { t: "미국 완성차 생산법인", v: "3곳 모두 그룹 내부 지분", d: "HMMA는 HMA 100%, 기아 조지아는 Kia America 100%", src: ["HMC_AR", "KIA_AR"] },
    { t: "그룹 내 합작", v: "메타플랜트 60 : 40", d: "HMA 60%와 기아 측 40%. 현대캐피탈 아메리카는 HMA 80%와 기아 20%", src: ["HMC_AR", "KIA_AR"] },
    { t: "미국의 외부 합작", v: "배터리 · 철강 · 자율주행", d: "HL-GA는 LG에너지솔루션 50%, 루이지애나 제철소는 포스코 20%", src: ["LGES_AUDIT", "STEEL_KO"] },
  ],
  world: [
    { t: "현지 기업과 합작한 공장", v: "중국 · 베트남", d: "북경현대 50%, 강소열달기아 50%, 베트남 HTMV 50%", src: ["HMC_AR", "KIA_AR"] },
    { t: "현대차의 기아 지분", v: "35.17%", d: "현대차가 기아의 최대주주. 두 회사 모두 한국 상장사", src: ["HMC_AR"], diff: "kia-stake" },
    { t: "현지 상장 법인", v: "인도 HMIL 82.5%", d: "현대차 인도법인은 현지 증시 상장사. 나머지 지분은 시장 유통", src: ["C_SHP"] },
  ],
};
const NOTES: Record<Scope, string[]> = {
  in: [
    "HMIL 지분율은 인도 증시 주주 구성 공시(2026-03-31) 기준, Kia India는 기아 2025 사업보고서 기준",
    "HMIL은 상장사라 일반 주주가 있지만 인도 기업과 세운 합작 법인은 아님",
    "막대의 빗금은 공시에서 나머지 주주나 지분율을 확인하지 못한 부분",
    "계열 부품·서비스사(현대모비스, 현대트랜시스 등)의 인도 법인은 조사 범위 밖",
  ],
  us: [
    "지분율은 2025 사업보고서 기준. HL-GA는 2024-12-31 기준 감사보고서, 루이지애나 제철소는 2026년 1월 출자 개시 기준",
    "막대의 빗금은 공시에서 나머지 주주를 확인하지 못한 부분",
    "현대제철 등 다른 계열사 법인은 지분 구조 참고용. 거점 비교에는 현대차·기아 거점만 포함",
  ],
  world: [
    "지분율은 2025 사업보고서 기준",
    "지분이 50%여도 연결 실적에 들어가는 곳(베트남)과 들어가지 않는 곳(중국)이 있음. 생산량 합계를 볼 때 구분 필요",
    "막대의 빗금은 공시에서 나머지 주주를 확인하지 못한 부분",
  ],
};
const LEAD: Record<Scope, string> = {
  in: "인도 법인별 주주와 지분율, 합작 여부 정리. 완성차 법인 2곳은 모두 그룹이 단독 지배",
  us: "미국 법인별 주주와 지분율, 합작 여부 정리. 완성차 생산법인 3곳은 모두 그룹 내부 지분",
  world: "조사국 외 법인별 주주와 지분율, 현지 합작 여부 정리. 현지 기업과 합작한 완성차 공장은 중국과 베트남",
};

export default function OwnershipPage() {
  const { scope } = useScope();
  const [jv, setJv] = useState<JvType | "all">("all");
  const scoped = useMemo(() => ENTITIES.filter((e) => (scope === "us" ? e.us : scope === "in" ? e.country === "인도" : !e.us && !e.only)), [scope]);
  const rows = useMemo(() => scoped.filter((e) => jv === "all" || e.jv === jv), [scoped, jv]);
  const counts = (Object.keys(JV_LABEL) as JvType[]).map((k) => ({ k, n: scoped.filter((e) => e.jv === k).length }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-10">
      <PageHead title="지분 구조" lead={LEAD[scope]} right={<ScopeSwitch />} />

      <div className="mb-4 grid gap-3 sm:grid-cols-3">
        {CARDS[scope].map((c) => (
          <div key={c.t} className="rounded-lg border border-card-border bg-card p-4" data-testid={`card-own-${c.t}`}>
            <div className="text-xs text-muted-foreground">
              <G max={1}>{c.t}</G>
            </div>
            <div className="mt-0.5 flex items-center gap-1 text-base font-semibold leading-snug">
              {c.v}
              <Diff id={c.diff} />
            </div>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.d}</p>
            <SrcLinks src={c.src} className="mt-1" />
          </div>
        ))}
      </div>

      <Panel
        title="법인별 지분"
        desc="막대 한 줄이 지분 100%. 주황색은 그룹 밖 주주, 빗금은 공시에서 확인하지 못한 부분"
        right={
          <HoverPop label="읽을 때 주의할 점" testid="button-ownership-notes" width={320} className="h-10 w-10 border border-border" icon={<CircleAlert className="h-5 w-5" aria-hidden />}>
            <div className="text-[13px] font-semibold">읽을 때 주의할 점</div>
            <ul className="mt-1.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed">
              {NOTES[scope].map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </HoverPop>
        }
      >
        <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="합작 유형 필터">
          <Chip on={jv === "all"} onClick={() => setJv("all")} testid="button-jv-all">
            전체 <span className="num">{scoped.length}</span>
          </Chip>
          {counts.map(({ k, n }) => (
            <Chip key={k} on={jv === k} onClick={() => setJv(jv === k ? "all" : k)} testid={`button-jv-${k}`} title={JV_DESC[k]}>
              <span className="h-2.5 w-2.5 rounded-sm" style={{ background: JV_COLOR[k] }} aria-hidden />
              {JV_LABEL[k]} <span className="num">{n}</span>
            </Chip>
          ))}
        </div>
        {jv !== "all" && <p className="mb-3 text-xs text-muted-foreground">{JV_LABEL[jv]}: {JV_DESC[jv]}</p>}

        {rows.length === 0 ? (
          <p className="py-8 text-center text-[13px] text-muted-foreground">조건에 맞는 법인 없음. 필터 변경 필요</p>
        ) : (
          <ul className="divide-y divide-border" data-testid="list-entities">
            {rows.map((e) => (
              <li key={e.id} className="grid gap-x-5 gap-y-2 py-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]" data-testid={`row-entity-${e.id}`}>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="text-[13px] font-semibold leading-snug">{e.name}</h3>
                    <Diff id={e.diff} />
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

    </div>
  );
}
