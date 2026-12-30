import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { IN_PINS, KIND_LABEL, US_PINS, WORLD_PINS, type Pin } from "@/data/content";
import type { Level } from "@/components/GlobeView";
import { KindDot } from "@/components/bits";
import { cn } from "@/lib/utils";

const US_ORDER = ["(주)용산", "조지아", "앨라배마", "루이지애나", "캘리포니아", "미시간"];
const WORLD_ORDER = ["북미", "아시아태평양", "인도·중동·아프리카", "유럽", "중국", "중남미"];
const IN_ORDER = ["(주)용산", "타밀나두", "마하라슈트라", "안드라프라데시", "하리아나", "텔랑가나"];
/** 조사국은 위 구역에 도시 단위로 나오므로 세계 목록에서는 국가 핀을 뺀다 */
const FOCUS_COUNTRY_PINS = ["C-US", "C-IN"];

export function SiteList({ level, selectedId, onSelect }: { level: Level; selectedId: string | null; onSelect: (id: string) => void }) {
  const [q, setQ] = useState("");
  const blocks = useMemo(() => {
    const k = q.trim().toLowerCase();
    const match = (p: Pin) => !k || [p.name, p.short, p.place, p.group, p.country ?? "", KIND_LABEL[p.kind]].some((s) => s.toLowerCase().includes(k));
    const build = (pins: Pin[], order: string[]) => order.map((g) => ({ title: g, pins: pins.filter((p) => p.group === g && match(p)) })).filter((g) => g.pins.length);
    const us = { id: "us", focus: true, title: "조사국 · 미국", desc: "도시 단위 상세 조사", groups: build(US_PINS, US_ORDER) };
    const ind = { id: "in", focus: true, title: "조사국 · 인도", desc: "주·도시 단위 상세 조사", groups: build(IN_PINS, IN_ORDER) };
    const world = { id: "world", focus: false, title: "세계 공통 자료", desc: "국가 단위 · 본부·연구개발 거점", groups: build(WORLD_PINS.filter((p) => !FOCUS_COUNTRY_PINS.includes(p.id)), WORLD_ORDER) };
    // 지금 보고 있는 조사국을 맨 위에 둔다
    return (level === "in" ? [ind, us, world] : [us, ind, world]).filter((b) => b.groups.length);
  }, [q, level]);

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b border-border p-3">
        <label htmlFor="site-search" className="sr-only">
          거점 검색
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            id="site-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="거점·도시·국가 검색"
            data-testid="input-site-search"
            className="h-11 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      </div>
      <nav aria-label="거점 목록" className="scroll-y min-h-0 flex-1 px-2 py-2">
        {blocks.length === 0 && <p className="px-2 py-6 text-center text-[13px] text-muted-foreground">검색 결과 없음. 도시나 주 이름으로 재검색</p>}
        {blocks.map((b, bi) => (
          <section key={b.id} data-testid={`list-block-${b.id}`} className={cn(bi > 0 && "mt-3 border-t-2 border-dashed border-muted-foreground/40 pt-3")}>
            <div className={cn("mb-2 rounded-md px-2 py-1.5", b.focus ? "bg-[color:color-mix(in_srgb,var(--k-ours)_10%,transparent)]" : "bg-muted")}>
              <h3 className="text-[13px] font-semibold leading-tight" style={b.focus ? { color: "var(--k-ours)" } : undefined}>
                {b.title}
              </h3>
              <p className="text-xs text-muted-foreground">{b.desc}</p>
            </div>
            {b.groups.map((g) => (
              <div key={g.title} className="mb-3">
                <h4 className="px-2 pb-1 text-xs font-semibold text-muted-foreground">{g.title}</h4>
                <ul>
                  {g.pins.map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => onSelect(p.id)}
                        aria-current={selectedId === p.id ? "true" : undefined}
                        data-testid={`button-site-${p.id}`}
                        className={cn(
                          "flex min-h-11 w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left hover-elevate",
                          selectedId === p.id && "bg-accent text-accent-foreground",
                        )}
                      >
                        <KindDot kind={p.kind} size={20} />
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium leading-tight">{p.level === "world" ? p.name : p.name.replace(/\s*\(.*\)$/, "")}</span>
                          <span className="block truncate text-xs text-muted-foreground">{p.kind === "country" ? p.summary : p.place.replace(/\s*\(.*\)$/, "")}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </nav>
    </div>
  );
}
