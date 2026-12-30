import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronDown, Minus, Plus, RotateCcw } from "lucide-react";
import { ALL_PINS, KIND_LABEL, type Fact, type PinKind } from "@/data/content";
import { GlobeView, HOME_VIEW, VIEWS, type GlobeHandle, type Level } from "@/components/GlobeView";
import { IN_HEADLINE } from "@/data/india";
import { DetailPanel } from "@/components/DetailPanel";
import { SiteList } from "@/components/SiteList";
import { Diff, KindDot, SrcLinks } from "@/components/bits";
import { ScopeSwitch, useScope } from "@/lib/scope";
import { G } from "@/components/glossary";
import { cn } from "@/lib/utils";

const HEADLINE: Record<Level, Fact[]> = {
  world: [
    { label: "2025년 생산 거점 14곳 생산", value: "6,698,833대", note: "현대차·기아 연결 공장 합계", src: ["HMC_AR", "KIA_AR"] },
    { label: "현대차 2025년 글로벌 판매", value: "4,108,605대", note: "소매 · 전년 대비 +2%", src: ["S_HMC25"] },
    { label: "기아 2025년 글로벌 판매", value: "309만 7천 대", note: "현지 판매 · 전년 대비 +3.6%", src: ["KIA_AR"] },
    { label: "현대차의 기아 지분", value: "35.17%", note: "현대차가 기아의 최대주주", src: ["HMC_AR"], diff: "kia-stake" },
  ],
  us: [
    { label: "2025년 미국 판매", value: "1,836,172대", note: "현대·제네시스 984,017 + 기아 852,155", src: ["S_HMC25", "S_KIA25"] },
    { label: "2025년 미국 3개 공장 생산", value: "782,320대", note: "미국 판매 대비 42.6%", src: ["HMC_AR", "KIA_AR"] },
    { label: "메타플랜트 가동률", value: "65.3%", note: "2028년 총 50만 대 목표", src: ["HMC_AR", "CEO25"], diff: "hmgma-cap" },
    { label: "한국산 자동차·부품 관세", value: "15%", note: "북미 현지 조달 목표 80%(2030년)", src: ["TARIFF", "CEO26"] },
  ],
  in: IN_HEADLINE,
};
const LEGEND: PinKind[] = ["ours", "plant", "material", "rd", "hq"];
const SHORTCUTS: Record<Level, { id: string; label: string }[]> = {
  world: [],
  us: [
    { id: "southeast", label: "동남부" },
    { id: "california", label: "캘리포니아" },
    { id: "usAll", label: "미국 전체" },
  ],
  in: [
    { id: "chennai", label: "첸나이 권역" },
    { id: "pune", label: "푸네 권역" },
    { id: "inSouth", label: "남부·서부" },
    { id: "inAll", label: "인도 전체" },
  ],
};
const FOOT: Record<Level, string> = {
  world: "조사국 외 공장은 국가 단위, 본부·연구개발은 도시 단위 · 확대하면 이름 표시",
  us: "핀 위치는 도시 단위 근사",
  in: "핀 위치는 마을·산업단지 단위 근사 · 색칠한 곳은 거점이 있는 5개 주",
};

export default function MapPage({ active }: { active: boolean }) {
  const { scope, setScope, pendingPin, clearPendingPin } = useScope();
  const level: Level = scope;
  const setLevel = setScope;
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const globe = useRef<GlobeHandle>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const shown = useRef<Level>(level);

  const select = useCallback((id: string) => {
    const pin = ALL_PINS.find((p) => p.id === id);
    if (!pin) return;
    setSelectedId(id);
    shown.current = pin.level;
    setLevel(pin.level);
    setListOpen(false);
    globe.current?.fly({ lat: pin.lat, lng: pin.lng, altitude: pin.flyAlt ?? 0.3 }, 1000);
    if (detailRef.current) {
      detailRef.current.scrollTop = 0;
      if (window.matchMedia("(max-width: 1023px)").matches) setTimeout(() => detailRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 250);
    }
  }, [setLevel]);

  const changeLevel = useCallback((next: Level) => {
    shown.current = next;
    setLevel(next);
    setSelectedId((cur) => (ALL_PINS.find((p) => p.id === cur)?.level === next ? cur : null));
    globe.current?.fly(HOME_VIEW[next], 1200);
  }, [setLevel]);

  const autoLevel = useCallback((next: Level) => {
    shown.current = next;
    setLevel(next);
    setSelectedId((cur) => (ALL_PINS.find((p) => p.id === cur)?.level === next ? cur : null));
  }, [setLevel]);

  // 다른 탭에서 범위를 바꾸고 돌아오면 지구본 시점을 맞춘다
  useEffect(() => {
    if (!active) return;
    if (pendingPin) {
      const id = pendingPin;
      shown.current = ALL_PINS.find((p) => p.id === id)?.level ?? level;
      // 예약을 먼저 지우면 다시 그려지면서 타이머가 취소되므로, 핀을 연 뒤에 지운다
      const t = window.setTimeout(() => {
        select(id);
        clearPendingPin();
      }, 60);
      return () => window.clearTimeout(t);
    }
    if (shown.current !== level) {
      shown.current = level;
      setSelectedId((cur) => (ALL_PINS.find((p) => p.id === cur)?.level === level ? cur : null));
      const t = window.setTimeout(() => globe.current?.fly(HOME_VIEW[level], 900), 60);
      return () => window.clearTimeout(t);
    }
  }, [active, level, pendingPin, clearPendingPin, select]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && active) setSelectedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  return (
    <div className="flex min-h-full flex-col lg:h-full lg:min-h-0">
      {/* 핵심 숫자 */}
      <ul className="grid grid-cols-2 border-b border-border bg-card lg:grid-cols-4" aria-label="핵심 숫자">
        {HEADLINE[level].map((h, i) => (
          <li key={h.label} className={cn("border-border px-4 py-2.5", i % 2 === 0 ? "border-r" : "lg:border-r", i < 2 && "border-b lg:border-b-0", i === 3 && "lg:border-r-0")} data-testid={`headline-${i}`}>
            <div className="text-xs text-muted-foreground">
              <G max={1}>{h.label}</G>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="num flex items-center gap-1 text-lg font-semibold leading-tight">
                {h.value}
                <Diff id={h.diff} />
              </span>
              <span className="text-xs text-muted-foreground">{h.note}</span>
            </div>
            <SrcLinks src={h.src} />
          </li>
        ))}
      </ul>

      <div className="lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[240px_minmax(0,1fr)_360px] xl:grid-cols-[272px_minmax(0,1fr)_420px]">
        {/* 목록 */}
        <aside className="hidden min-h-0 border-r border-border bg-card lg:block">
          <SiteList level={level} selectedId={selectedId} onSelect={select} />
        </aside>

        {/* 지구본 */}
        <div className="relative h-[62dvh] min-h-[380px] overflow-hidden lg:h-auto lg:min-h-0" style={{ background: "radial-gradient(ellipse at 50% 45%, #F6F8F7 0%, #E6ECEC 70%, #DDE5E6 100%)" }}>
          <GlobeView ref={globe} level={level} selectedId={selectedId} active={active} onSelect={select} onAutoLevel={autoLevel} onRequestLevel={changeLevel} />

          <div className="pointer-events-none absolute left-3 right-3 top-3 flex flex-wrap items-start gap-2">
            <ScopeSwitch onChange={changeLevel} className="pointer-events-auto" />
            {SHORTCUTS[level].length > 0 && (
              <div role="group" aria-label="지도 바로가기" className="pointer-events-auto flex rounded-md border border-border bg-card p-0.5 shadow-sm">
                {SHORTCUTS[level].map((v) => (
                  <button key={v.id} type="button" onClick={() => globe.current?.fly(VIEWS[v.id], 1000)} data-testid={`button-view-${v.id}`} className="h-10 rounded px-3 text-[13px] font-medium hover-elevate">
                    {v.label}
                  </button>
                ))}
              </div>
            )}
            <div className="pointer-events-auto ml-auto flex flex-col rounded-md border border-border bg-card shadow-sm">
              <button type="button" aria-label="확대" onClick={() => globe.current?.zoom(0.6)} data-testid="button-zoom-in" className="grid h-10 w-10 place-items-center rounded-t-md hover-elevate">
                <Plus className="h-4 w-4" aria-hidden />
              </button>
              <button type="button" aria-label="축소" onClick={() => globe.current?.zoom(1.6)} data-testid="button-zoom-out" className="grid h-10 w-10 place-items-center border-y border-border hover-elevate">
                <Minus className="h-4 w-4" aria-hidden />
              </button>
              <button type="button" aria-label="처음 화면으로" onClick={() => changeLevel("world")} data-testid="button-reset-view" className="grid h-10 w-10 place-items-center rounded-b-md hover-elevate">
                <RotateCcw className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2">
            <ul className="pointer-events-auto flex flex-wrap gap-x-3 gap-y-1 rounded-md border border-border bg-card/95 px-2.5 py-1.5 text-xs shadow-sm" aria-label="범례">
              {level !== "world" ? (
                LEGEND.filter((k) => level === "us" || k !== "material").map((k) => (
                  <li key={k} className="flex items-center gap-1.5">
                    <KindDot kind={k} size={14} /> {KIND_LABEL[k]}
                  </li>
                ))
              ) : (
                <>
                  <li className="flex items-center gap-1.5">
                    <KindDot kind="country" size={14} /> 거점이 있는 국가
                  </li>
                  <li className="flex items-center gap-1.5">
                    <span className="h-3.5 w-3.5 rounded-full border-2" style={{ borderColor: "var(--k-ours)" }} /> 조사국
                  </li>
                  <li className="flex items-center gap-1.5">
                    <KindDot kind="hq" size={14} /> {KIND_LABEL.hq}
                  </li>
                  <li className="flex items-center gap-1.5">
                    <KindDot kind="rd" size={14} /> {KIND_LABEL.rd}
                  </li>
                </>
              )}
            </ul>
            <p className="rounded bg-card/85 px-2 py-1 text-xs text-muted-foreground">
              {FOOT[level]} · Boundaries: Natural Earth (world-atlas, admin-1), U.S. Census Bureau via us-atlas
            </p>
          </div>
        </div>

        {/* 모바일: 목록 접기 */}
        <div className="border-b border-border bg-card lg:hidden">
          <button type="button" onClick={() => setListOpen((o) => !o)} aria-expanded={listOpen} data-testid="button-toggle-list" className="flex h-12 w-full items-center justify-between px-4 text-sm font-semibold">
            거점 목록 ({ALL_PINS.length}곳)
            <ChevronDown className={cn("h-4 w-4 transition-transform", listOpen && "rotate-180")} aria-hidden />
          </button>
          {listOpen && (
            <div className="h-[55dvh] border-t border-border">
              <SiteList level={level} selectedId={selectedId} onSelect={select} />
            </div>
          )}
        </div>

        {/* 상세 */}
        <aside ref={detailRef} className="scroll-y min-h-0 scroll-mt-14 border-l border-border bg-card" aria-label="거점 상세 정보">
          <DetailPanel level={level} selectedId={selectedId} onSelect={select} onClose={() => setSelectedId(null)} onOpenLevel={changeLevel} />
        </aside>
      </div>
    </div>
  );
}
