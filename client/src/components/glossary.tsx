import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { BookOpenText, CornerDownLeft, X } from "lucide-react";
import { CATEGORIES, TERMS, lookup, markTerms, related, type Term } from "@/lib/glossary";
import { cn } from "@/lib/utils";

type Msg =
  | { id: number; role: "user"; text: string }
  | { id: number; role: "bot"; kind: "hit"; term: Term; via?: string }
  | { id: number; role: "bot"; kind: "many"; query: string; terms: Term[] }
  | { id: number; role: "bot"; kind: "none"; query: string };

type Ctx = { ask: (q: string) => void; showTerm: (t: Term) => void };
const GlossaryCtx = createContext<Ctx>({ ask: () => {}, showTerm: () => {} });
export const useGlossary = () => useContext(GlossaryCtx);

/** 본문 글자에서 사전에 있는 용어를 찾아 점선 밑줄을 긋는다. 누르면 용어 도우미에 뜻이 뜬다. */
export function G({ children, max = 3 }: { children: string; max?: number }) {
  const { showTerm } = useGlossary();
  const pieces = useMemo(() => markTerms(children, max), [children, max]);
  return (
    <>
      {pieces.map((p, i) =>
        typeof p === "string" ? (
          <span key={i}>{p}</span>
        ) : (
          <button
            key={i}
            type="button"
            className="gloss"
            title={`${p.term.term}: ${p.term.meaning}`}
            data-testid={`gloss-${p.term.term}`}
            onClick={(e) => {
              e.stopPropagation();
              showTerm(p.term);
            }}
          >
            {p.text}
          </button>
        ),
      )}
    </>
  );
}

const STARTERS = ["가동률", "관리기준 생산능력", "합작법인", "서열 공급", "VPC", "역내가치비율", "EREV", "헤드라이닝"];

export function GlossaryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [missing, setMissing] = useState<string[]>([]);
  const [text, setText] = useState("");
  const [cat, setCat] = useState<string | null>(null);
  const seq = useRef(1);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const push = useCallback((items: Msg[]) => setMsgs((m) => [...m, ...items].slice(-40)), []);

  const showTerm = useCallback(
    (t: Term) => {
      setOpen(true);
      push([
        { id: seq.current++, role: "user", text: t.term },
        { id: seq.current++, role: "bot", kind: "hit", term: t },
      ]);
    },
    [push],
  );

  const ask = useCallback(
    (q: string) => {
      const query = q.trim();
      if (!query) return;
      setOpen(true);
      const r = lookup(query);
      const user: Msg = { id: seq.current++, role: "user", text: query };
      if (r.kind === "hit") push([user, { id: seq.current++, role: "bot", kind: "hit", term: r.term, via: r.via }]);
      else if (r.kind === "many") push([user, { id: seq.current++, role: "bot", kind: "many", query, terms: r.terms }]);
      else {
        push([user, { id: seq.current++, role: "bot", kind: "none", query: r.query }]);
        setMissing((m) => (m.includes(r.query) ? m : [...m, r.query].slice(-12)));
      }
    },
    [push],
  );

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ctx = useMemo(() => ({ ask, showTerm }), [ask, showTerm]);
  const catTerms = cat ? TERMS.filter((t) => t.category === cat) : [];

  return (
    <GlossaryCtx.Provider value={ctx}>
      {children}
      {!open && (
        <button
          type="button"
          data-testid="button-open-glossary"
          onClick={() => {
            setOpen(true);
            setTimeout(() => inputRef.current?.focus(), 50);
          }}
          aria-label="용어 도우미 열기"
          className="fixed right-3 top-2 z-50 flex h-9 items-center gap-1.5 rounded-full bg-primary px-3 text-[13px] font-semibold text-primary-foreground shadow-sm transition-[filter] hover:brightness-125 lg:right-4 lg:top-[5px]"
        >
          <BookOpenText className="h-4 w-4" aria-hidden />
          <span>
            용어<span className="hidden sm:inline"> 도우미</span>
          </span>
        </button>
      )}
      {open && (
        <section
          role="dialog"
          aria-label="용어 도우미"
          data-testid="panel-glossary"
          className="fixed bottom-0 right-0 z-50 flex h-[min(620px,88dvh)] w-full flex-col border border-border bg-card shadow-2xl sm:bottom-auto sm:right-4 sm:top-12 sm:h-[min(620px,calc(100dvh-64px))] sm:w-[380px] sm:rounded-lg"
        >
          <header className="flex items-center gap-2 border-b border-border px-4 py-3">
            <BookOpenText className="h-4 w-4 text-primary" aria-hidden />
            <div className="min-w-0 flex-1">
              <h2 className="text-sm font-semibold leading-tight">용어 도우미</h2>
              <p className="text-xs text-muted-foreground">사전에 등록된 {TERMS.length}개 용어의 뜻을 찾아 줍니다</p>
            </div>
            <button
              type="button"
              aria-label="용어 도우미 닫기"
              data-testid="button-close-glossary"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-md text-muted-foreground hover-elevate"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </header>

          <div ref={listRef} className="scroll-y flex-1 space-y-3 px-4 py-3" aria-live="polite">
            <div className="rounded-md bg-muted px-3 py-2.5 text-[13px] leading-relaxed">
              모르는 단어를 입력하거나, 본문에서 점선 밑줄이 그어진 단어를 누르세요. 사전에 없는 단어는 뜻을 지어내지 않고 없다고 알려 드립니다.
              <div className="mt-2 flex flex-wrap gap-1.5">
                {STARTERS.map((s) => (
                  <Chip key={s} onClick={() => ask(s)} testid={`chip-starter-${s}`}>
                    {s}
                  </Chip>
                ))}
              </div>
            </div>

            {msgs.map((m) =>
              m.role === "user" ? (
                <div key={m.id} className="flex justify-end">
                  <p className="max-w-[85%] rounded-lg rounded-br-sm bg-primary px-3 py-2 text-[13px] text-primary-foreground">{m.text}</p>
                </div>
              ) : m.kind === "hit" ? (
                <article key={m.id} data-testid={`answer-${m.term.term}`} className="rounded-lg rounded-bl-sm border border-border bg-background px-3 py-2.5">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <h3 className="text-sm font-semibold">{m.term.term}</h3>
                    {m.term.aliases.length > 0 && <span className="text-xs text-muted-foreground">{m.term.aliases.join(" · ")}</span>}
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed">{m.term.meaning}</p>
                  {m.term.example && (
                    <p className="mt-1.5 border-l-2 border-border pl-2 text-xs leading-relaxed text-muted-foreground">
                      이 대시보드에서: {m.term.example}
                    </p>
                  )}
                  <div className="mt-2 flex flex-wrap items-center gap-1.5">
                    <span className="text-xs text-muted-foreground">{m.term.category}</span>
                    {related(m.term).map((t) => (
                      <Chip key={t.term} onClick={() => showTerm(t)}>
                        {t.term}
                      </Chip>
                    ))}
                  </div>
                </article>
              ) : m.kind === "many" ? (
                <div key={m.id} className="rounded-lg rounded-bl-sm border border-border bg-background px-3 py-2.5 text-[13px]">
                  "{m.query}"와 관련된 용어가 {m.terms.length}개 있습니다. 하나를 고르세요.
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.terms.map((t) => (
                      <Chip key={t.term} onClick={() => showTerm(t)} testid={`chip-candidate-${t.term}`}>
                        {t.term}
                      </Chip>
                    ))}
                  </div>
                </div>
              ) : (
                <div key={m.id} data-testid="answer-none" className="rounded-lg rounded-bl-sm border border-border bg-background px-3 py-2.5 text-[13px] leading-relaxed">
                  "{m.query}"는 사전에 등록되지 않은 용어입니다. 다른 표현이나 영문 약어로 다시 찾아보세요. 아래 목록에 적어 두었으니 담당자에게 추가를 요청할 수 있습니다.
                </div>
              ),
            )}

            {missing.length > 0 && (
              <div className="rounded-md border border-dashed border-border px-3 py-2 text-xs text-muted-foreground" data-testid="list-missing">
                <span className="font-semibold text-foreground">이번에 찾지 못한 단어</span> {missing.join(", ")}
                <div className="mt-0.5">이 목록은 화면을 닫으면 사라집니다.</div>
              </div>
            )}
          </div>

          <div className="border-t border-border px-3 pb-3 pt-2">
            <div className="scroll-y -mx-1 flex gap-1.5 overflow-x-auto px-1 pb-2" style={{ scrollbarWidth: "none" }}>
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  data-testid={`chip-category-${c}`}
                  aria-pressed={cat === c}
                  onClick={() => setCat(cat === c ? null : c)}
                  className={cn(
                    "h-8 shrink-0 rounded-full border px-3 text-xs font-medium",
                    cat === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-foreground hover-elevate",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
            {cat && (
              <div className="scroll-y mb-2 flex max-h-24 flex-wrap gap-1.5">
                {catTerms.map((t) => (
                  <Chip key={t.term} onClick={() => showTerm(t)}>
                    {t.term}
                  </Chip>
                ))}
              </div>
            )}
            <form
              className="flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                ask(text);
                setText("");
              }}
            >
              <label htmlFor="glossary-input" className="sr-only">
                찾을 용어
              </label>
              <input
                id="glossary-input"
                ref={inputRef}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="예: 가동률, JV, 232조"
                autoComplete="off"
                data-testid="input-glossary"
                className="h-11 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
              <button
                type="submit"
                data-testid="button-ask-glossary"
                disabled={!text.trim()}
                className="flex h-11 items-center gap-1 rounded-md bg-primary px-3 text-sm font-semibold text-primary-foreground disabled:opacity-40"
              >
                찾기 <CornerDownLeft className="h-3.5 w-3.5" aria-hidden />
              </button>
            </form>
          </div>
        </section>
      )}
    </GlossaryCtx.Provider>
  );
}

function Chip({ children, onClick, testid }: { children: ReactNode; onClick: () => void; testid?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testid}
      className="h-7 rounded-full border border-border bg-card px-2.5 text-xs font-medium text-foreground hover-elevate"
    >
      {children}
    </button>
  );
}
