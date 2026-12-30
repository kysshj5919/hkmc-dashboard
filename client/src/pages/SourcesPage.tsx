import { ExternalLink } from "lucide-react";
import { SOURCES, SOURCE_GROUPS } from "@/lib/sources";
import { PageHead, Panel } from "@/components/bits";
import { COUNTRY_LABEL, ScopeSwitch, useScope } from "@/lib/scope";

export default function SourcesPage() {
  const { scope } = useScope();
  const all = Object.values(SOURCES).filter((s) => s.scope === "both" || s.scope === scope || s.also?.includes(scope));
  return (
    <div className="mx-auto max-w-6xl px-4 py-5 pb-10">
      <PageHead title="출처" lead={scope === "world" ? "세계 공통 자료에 쓴 출처 목록" : `${COUNTRY_LABEL[scope]} 조사에 쓴 출처 목록`} right={<ScopeSwitch />} />
      <Panel title={`출처 ${all.length}건`} desc="제목 클릭 시 원문이 새 창에서 열림">
        <div className="grid gap-x-8 gap-y-5 lg:grid-cols-3" data-testid="list-sources">
          {SOURCE_GROUPS.map((g) => {
            const items = all.filter((s) => s.group === g);
            if (!items.length) return null;
            return (
              <section key={g}>
                <h3 className="mb-1.5 text-[13px] font-semibold">
                  {g} <span className="num font-normal text-muted-foreground">{items.length}건</span>
                </h3>
                <ul className="space-y-1">
                  {items.map((s) => (
                    <li key={s.key}>
                      <a href={s.url} target="_blank" rel="noopener noreferrer" data-testid={`link-sourcelist-${s.key}`} className="group flex items-start gap-1.5 rounded py-1 text-[13px] leading-snug text-primary hover:underline">
                        <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden />
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Panel>
    </div>
  );
}
