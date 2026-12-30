import { AS_OF, LABOR, POLICIES, SOUTHEAST, TIMELINE } from "@/data/content";
import { IN_AS_OF, IN_MACRO, IN_PARTS, IN_POLICIES, IN_TIMELINE } from "@/data/india";
import { Bullets, PageHead, Panel, SrcLinks } from "@/components/bits";
import { G } from "@/components/glossary";
import { ScopeSwitch, useScope } from "@/lib/scope";
import { cn } from "@/lib/utils";

export default function EnvPage() {
  const { country } = useScope();
  const d = country === "in"
    ? { lead: "인도의 세제·노동·통상·규제 여건과 내장재 품목에 미치는 영향 정리", policies: IN_POLICIES, timeline: IN_TIMELINE as typeof TIMELINE, asOf: IN_AS_OF, a: { title: "부품 산업 여건", items: IN_PARTS }, b: { title: "거시 여건", items: IN_MACRO } }
    : { lead: "미국의 통상·규제·인력·지역 여건과 내장재 품목에 미치는 영향 정리", policies: POLICIES, timeline: TIMELINE, asOf: AS_OF, a: { title: "인력과 비자", items: LABOR }, b: { title: "미국 동남부 여건", items: SOUTHEAST } };
  const tl = [...d.timeline].sort((a, b) => a.sort.localeCompare(b.sort));
  const firstFuture = tl.findIndex((t) => t.future);
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-10">
      <PageHead title="사업환경" lead={d.lead} right={<ScopeSwitch withWorld={false} />} />

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {d.policies.map((p) => (
          <article key={p.title} className="flex flex-col rounded-lg border border-card-border bg-card p-4" data-testid={`card-policy-${p.title}`}>
            <div className="text-xs text-muted-foreground">
              <G max={1}>{p.title}</G>
            </div>
            <div className="num mt-0.5 text-lg font-semibold leading-tight">{p.headline}</div>
            <p className="mt-2 text-[13px] leading-relaxed">
              <G>{p.body}</G>
            </p>
            <p className="mt-2 rounded-md bg-muted px-2.5 py-2 text-[13px] leading-relaxed">
              <span className="font-semibold">(주)용산에는 </span>
              {p.impact}
            </p>
            <div className="mt-auto pt-2">
              <SrcLinks src={p.src} />
            </div>
          </article>
        ))}
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <Panel title={d.a.title}>
            <Bullets items={d.a.items} />
          </Panel>
          <Panel title={d.b.title}>
            <Bullets items={d.b.items} />
          </Panel>
        </div>
        <Panel title="주요 일정" desc={`기준일 ${d.asOf}. 점선 아래는 발표된 계획(미실현)`}>
          <ol className="relative ml-1.5 border-l border-border" data-testid="list-timeline">
            {tl.map((t, i) => (
              <li key={t.date + t.text} className={cn("relative pb-3 pl-4", i === firstFuture && "mt-2 border-t border-dashed border-muted-foreground/50 pt-3")}>
                <span className={cn("absolute -left-[5px] h-2.5 w-2.5 rounded-full border-2 border-card", t.future ? "bg-muted-foreground/50" : "bg-primary", i === firstFuture ? "top-[17px]" : "top-[5px]")} aria-hidden />
                {i === firstFuture && <div className="mb-1.5 text-xs font-semibold text-muted-foreground">앞으로의 계획</div>}
                <div className="num text-xs font-semibold text-muted-foreground">{t.date}</div>
                <div className={cn("text-[13px] leading-snug", t.future && "text-muted-foreground")}>
                  <G max={2}>{t.text}</G> <SrcLinks src={t.src} />
                </div>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
    </div>
  );
}
