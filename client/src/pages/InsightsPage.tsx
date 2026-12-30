import { ClipboardCheck } from "lucide-react";
import { INSIGHTS, type Insight } from "@/data/content";
import { IN_INSIGHTS } from "@/data/india";
import { PageHead, SrcLinks } from "@/components/bits";
import { G } from "@/components/glossary";
import { COUNTRY_LABEL, ScopeSwitch, useScope } from "@/lib/scope";

const GROUPS: { id: Insight["group"]; desc: string }[] = [
  { id: "판매", desc: "기획·전략 관점: 어떤 차가 얼마나 팔리는가" },
  { id: "생산", desc: "제조 관점: 어느 공장에서 무엇을 얼마나 만드는가" },
  { id: "납품·운영", desc: "조달·인력·비용 관점" },
];

export default function InsightsPage() {
  const { country } = useScope();
  const list: Insight[] = country === "in" ? IN_INSIGHTS : INSIGHTS;
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-10">
      <PageHead title="시사점" lead={`(주)용산 입장에서 ${COUNTRY_LABEL[country]} 조사 내용 정리. 본문은 출처가 있는 사실, 점검 항목은 그 사실에서 끌어낸 해석`} right={<ScopeSwitch withWorld={false} />} />
      <div className="space-y-6" data-testid="list-insights">
        {GROUPS.map((g) => (
          <section key={g.id} data-testid={`group-insight-${g.id}`}>
            <div className="mb-2 flex flex-wrap items-baseline gap-x-2 border-b border-border pb-1.5">
              <h2 className="text-[15px] font-semibold">{g.id}</h2>
              <p className="text-xs text-muted-foreground">{g.desc}</p>
            </div>
            <ol className="grid gap-3 md:grid-cols-2">
              {list.filter((it) => it.group === g.id).map((it) => (
                <li key={it.n} className="flex flex-col rounded-lg border border-card-border bg-card p-4" data-testid={`card-insight-${it.n}`}>
                  <div className="flex items-start gap-3">
                    <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-[13px] font-semibold text-primary-foreground">{it.n}</span>
                    <h3 className="text-[15px] font-semibold leading-snug">{it.title}</h3>
                  </div>
                  <p className="mt-2 text-[13px] leading-relaxed">
                    <G>{it.body}</G>
                  </p>
                  <div className="mt-1">
                    <SrcLinks src={it.src} />
                  </div>
                  <p className="mt-auto flex items-start gap-2 rounded-md px-2.5 py-2 text-[13px] leading-relaxed" style={{ background: "var(--warn-bg)", marginTop: 12 }}>
                    <ClipboardCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--warn)" }} aria-hidden />
                    <span>
                      <span className="font-semibold">점검 </span>
                      {it.check}
                    </span>
                  </p>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </div>
    </div>
  );
}
