import { Route, Router, Switch, Link, useLocation } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { GlossaryProvider } from "@/components/glossary";
import { AS_OF, ISSUE, UPDATED } from "@/data/content";
import MapPage from "@/pages/MapPage";
import OwnershipPage from "@/pages/OwnershipPage";
import ComparePage from "@/pages/ComparePage";
import EnvPage from "@/pages/EnvPage";
import InsightsPage from "@/pages/InsightsPage";
import SourcesPage from "@/pages/SourcesPage";
import { ScopeProvider } from "@/lib/scope";
import { cn } from "@/lib/utils";

const TABS = [
  { href: "/", label: "지도" },
  { href: "/ownership", label: "지분 구조" },
  { href: "/compare", label: "거점 비교" },
  { href: "/environment", label: "사업환경" },
  { href: "/insights", label: "시사점" },
  { href: "/sources", label: "출처" },
];

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="h-7 w-7 shrink-0" role="img" aria-label="HKMC 글로벌 거점 대시보드">
      <rect width="32" height="32" rx="7" fill="#0B3A66" />
      <circle cx="16" cy="16" r="9" fill="none" stroke="#fff" strokeWidth="1.8" />
      <path d="M7 16h18M16 7c-4 3-4 15 0 18M16 7c4 3 4 15 0 18" fill="none" stroke="#fff" strokeWidth="1.4" />
      <circle cx="21" cy="12" r="3.2" fill="#E8590C" stroke="#fff" strokeWidth="1.2" />
    </svg>
  );
}

function Shell() {
  const [loc] = useLocation();
  const onMap = loc === "/";
  return (
    <div className="flex h-dvh flex-col">
      <header className="z-30 shrink-0 border-b border-border bg-card">
        <div className="flex flex-wrap items-center gap-x-4 px-4 pt-2.5 lg:flex-nowrap lg:pr-36 lg:pt-0">
          <Link href="/" className="flex items-center gap-2.5 py-1 lg:py-3" data-testid="link-home">
            <Logo />
            <span className="whitespace-nowrap text-[15px] font-semibold leading-tight">HKMC 글로벌 거점 대시보드</span>
          </Link>
          <span className="hidden whitespace-nowrap rounded border border-border px-1.5 py-0.5 text-xs font-medium text-muted-foreground min-[480px]:inline-block">{ISSUE}</span>
          <span className="num ml-auto hidden whitespace-nowrap text-xs text-muted-foreground xl:order-last xl:block" title={`조사 기준일 ${AS_OF}. 판매 실적과 지역 지표는 ${UPDATED} 추가 조사`} data-testid="text-asof">기준일 {AS_OF} · 판매·지역 지표 {UPDATED}</span>
          <nav aria-label="주요 메뉴" className="-mx-4 flex w-[calc(100%+2rem)] gap-1 overflow-x-auto px-3 lg:mx-0 lg:ml-2 lg:w-auto lg:px-0" style={{ scrollbarWidth: "none" }}>
            {TABS.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                aria-current={loc === t.href ? "page" : undefined}
                data-testid={`tab-${t.href === "/" ? "map" : t.href.slice(1)}`}
                className={cn(
                  "flex h-11 shrink-0 items-center border-b-2 px-3 text-sm font-medium lg:h-[52px]",
                  loc === t.href ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {t.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="relative min-h-0 flex-1">
        {/* 지도는 다른 탭에 가도 상태가 유지되도록 항상 그려 둔다 */}
        <div className={cn("scroll-y absolute inset-0 lg:overflow-hidden", !onMap && "hidden")}>
          <MapPage active={onMap} />
        </div>
        {!onMap && (
          <div className="scroll-y absolute inset-0">
            <Switch>
              <Route path="/ownership" component={OwnershipPage} />
              <Route path="/compare" component={ComparePage} />
              <Route path="/environment" component={EnvPage} />
              <Route path="/insights" component={InsightsPage} />
              <Route path="/sources" component={SourcesPage} />
              <Route>
                <div className="mx-auto max-w-xl px-4 py-16 text-center">
                  <h1 className="text-xl font-semibold">페이지를 찾을 수 없음</h1>
                  <p className="mt-2 text-[13px] text-muted-foreground">주소가 바뀌었거나 없는 화면임</p>
                  <Link href="/" className="mt-4 inline-flex h-11 items-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground">
                    지도로 돌아가기
                  </Link>
                </div>
              </Route>
            </Switch>
          </div>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router hook={useHashLocation}>
      <ScopeProvider>
        <GlossaryProvider>
          <Shell />
        </GlossaryProvider>
      </ScopeProvider>
    </Router>
  );
}
