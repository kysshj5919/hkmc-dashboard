import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";

/** 조사국 목록. 조사국이 늘면 여기에 추가한다. */
export const COUNTRIES = [
  { id: "us", label: "미국" },
  { id: "in", label: "인도" },
] as const;
export const COUNTRY_LABEL: Record<CountryId, string> = { us: "미국", in: "인도" };
export type CountryId = (typeof COUNTRIES)[number]["id"];
export type Scope = "world" | CountryId;

type Ctx = {
  scope: Scope;
  /** 마지막으로 고른 조사국. 세계 범위가 없는 탭에서 쓴다. */
  country: CountryId;
  setScope: (s: Scope) => void;
  pendingPin: string | null;
  clearPendingPin: () => void;
  /** 지도 탭으로 이동해 해당 핀을 연다 */
  openPin: (id: string) => void;
  pendingSection: string | null;
  clearPendingSection: () => void;
  /** 거점 비교 탭의 특정 구역으로 이동 */
  openCompare: (scope: Scope, section?: string) => void;
};
const ScopeCtx = createContext<Ctx | null>(null);

export function ScopeProvider({ children }: { children: ReactNode }) {
  const [scope, setScopeRaw] = useState<Scope>("world");
  const [country, setCountry] = useState<CountryId>("us");
  const [pendingPin, setPendingPin] = useState<string | null>(null);
  const [pendingSection, setPendingSection] = useState<string | null>(null);
  const [, navigate] = useLocation();

  const setScope = useCallback((s: Scope) => {
    setScopeRaw(s);
    if (s !== "world") setCountry(s);
  }, []);
  const openPin = useCallback(
    (id: string) => {
      setPendingPin(id);
      navigate("/");
    },
    [navigate],
  );
  const openCompare = useCallback(
    (s: Scope, section?: string) => {
      setScope(s);
      setPendingSection(section ?? null);
      navigate("/compare");
    },
    [navigate, setScope],
  );
  const value = useMemo(
    () => ({
      scope, country, setScope, pendingPin, clearPendingPin: () => setPendingPin(null), openPin,
      pendingSection, clearPendingSection: () => setPendingSection(null), openCompare,
    }),
    [scope, country, setScope, pendingPin, openPin, pendingSection, openCompare],
  );
  return <ScopeCtx.Provider value={value}>{children}</ScopeCtx.Provider>;
}

export function useScope() {
  const c = useContext(ScopeCtx);
  if (!c) throw new Error("ScopeProvider 없음");
  return c;
}

/** 범위 버튼. withWorld=false면 조사국 버튼만 보인다. */
export function ScopeSwitch({ withWorld = true, onChange, className }: { withWorld?: boolean; onChange?: (s: Scope) => void; className?: string }) {
  const { scope, country, setScope } = useScope();
  const current: Scope = withWorld ? scope : country;
  const items: { id: Scope; label: string }[] = [...(withWorld ? [{ id: "world" as Scope, label: "세계" }] : []), ...COUNTRIES];
  return (
    <div role="group" aria-label="자료 범위" className={cn("flex shrink-0 rounded-md border border-border bg-card p-0.5 shadow-sm", className)}>
      {items.map((it) => (
        <button
          key={it.id}
          type="button"
          aria-pressed={current === it.id}
          onClick={() => (onChange ? onChange(it.id) : setScope(it.id))}
          data-testid={`button-scope-${it.id}`}
          className={cn("h-10 rounded px-3.5 text-sm font-semibold", current === it.id ? "bg-primary text-primary-foreground" : "text-foreground hover-elevate")}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}
