import { useRef, useState, type ReactNode } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import { BatteryCharging, Building2, CircleAlert, Factory, FlaskConical, Globe2, Star } from "lucide-react";
import { SOURCES } from "@/lib/sources";
import { DIFFS, type Bullet, type Fact, type PinKind, type Src } from "@/data/content";
import { G } from "@/components/glossary";
import { cn } from "@/lib/utils";

export const KIND_COLOR: Record<PinKind, string> = {
  plant: "var(--k-plant)",
  material: "var(--k-material)",
  hq: "var(--k-hq)",
  rd: "var(--k-rd)",
  ours: "var(--k-ours)",
  country: "var(--k-country)",
};
const ICONS = { plant: Factory, material: BatteryCharging, hq: Building2, rd: FlaskConical, ours: Star, country: Globe2 };

export function KindIcon({ kind, className }: { kind: PinKind; className?: string }) {
  const I = ICONS[kind];
  return <I className={className} aria-hidden />;
}

export function KindDot({ kind, size = 22 }: { kind: PinKind; size?: number }) {
  return (
    <span
      className={cn("grid shrink-0 place-items-center text-white", kind === "ours" ? "rounded-[5px]" : "rounded-full")}
      style={{ width: size, height: size, background: KIND_COLOR[kind] }}
    >
      <KindIcon kind={kind} className="h-3 w-3" />
    </span>
  );
}

/** 출처 링크 묶음 */
export function SrcLinks({ src, className }: { src?: Src; className?: string }) {
  if (!src?.length) return null;
  return (
    <span className={cn("inline-flex flex-wrap gap-x-2 gap-y-0.5 text-xs", className)}>
      {src.map((k) => {
        const s = SOURCES[k];
        if (!s) return null;
        return (
          <a
            key={k}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            title={s.title}
            data-testid={`link-source-${k}`}
            className="text-primary underline decoration-primary/30 underline-offset-2 hover:decoration-primary"
          >
            {s.short}
          </a>
        );
      })}
    </span>
  );
}

/** 마우스를 올리거나 누르면 열리는 말풍선. 포커스로도 열린다. */
export function HoverPop({ label, testid, children, icon, className, width = 288 }: { label: string; testid: string; children: ReactNode; icon?: ReactNode; className?: string; width?: number }) {
  const [open, setOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const show = () => {
    window.clearTimeout(timer.current);
    setOpen(true);
  };
  const hideSoon = () => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(false), 140);
  };
  return (
    <PopoverPrimitive.Root open={open} onOpenChange={setOpen}>
      <PopoverPrimitive.Anchor asChild>
        <button
          type="button"
          aria-label={label}
          aria-expanded={open}
          data-testid={testid}
          onMouseEnter={show}
          onMouseLeave={hideSoon}
          onFocus={show}
          onBlur={hideSoon}
          onClick={(e) => {
            e.stopPropagation();
            show();
          }}
          className={cn("inline-grid h-6 w-6 shrink-0 place-items-center rounded-full align-middle hover-elevate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring", className)}
          style={{ color: "var(--warn)" }}
        >
          {icon ?? <CircleAlert className="h-4 w-4" aria-hidden />}
        </button>
      </PopoverPrimitive.Anchor>
      <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
          side="top"
          align="center"
          sideOffset={6}
          collisionPadding={10}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onMouseEnter={show}
          onMouseLeave={hideSoon}
          data-testid={`${testid}-pop`}
          className="z-50 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-lg outline-none"
          style={{ width, maxWidth: "calc(100vw - 20px)" }}
        >
          {children}
          <PopoverPrimitive.Arrow className="fill-[hsl(var(--popover))]" />
        </PopoverPrimitive.Content>
      </PopoverPrimitive.Portal>
    </PopoverPrimitive.Root>
  );
}

/** 자료끼리 값이 다른 항목 표시 */
export function Diff({ id, className }: { id?: string; className?: string }) {
  const d = id ? DIFFS[id] : undefined;
  if (!d) return null;
  return (
    <HoverPop label={`${d.title}: 자료마다 다른 값 보기`} testid={`diff-${id}`} className={className}>
      <div className="text-xs font-semibold text-muted-foreground">자료마다 값이 다른 항목</div>
      <div className="mt-0.5 text-[13px] font-semibold leading-snug">{d.title}</div>
      <dl className="mt-2 space-y-1.5">
        {d.rows.map((r) => (
          <div key={r.from} className="flex items-baseline justify-between gap-3 border-b border-border pb-1.5 text-[13px]">
            <dt className="text-xs text-muted-foreground">{r.from}</dt>
            <dd className="num shrink-0 text-right font-semibold">{r.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs leading-relaxed">{d.use}</p>
      <SrcLinks src={d.src} className="mt-1" />
    </HoverPop>
  );
}

export function Panel({ title, desc, children, className, right, id }: { title?: string; desc?: ReactNode; children: ReactNode; className?: string; right?: ReactNode; id?: string }) {
  return (
    <section id={id} className={cn("scroll-mt-4 rounded-lg border border-card-border bg-card p-4", className)}>
      {(title || right) && (
        <div className="mb-3 flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            {title && <h2 className="text-[15px] font-semibold leading-snug">{title}</h2>}
            {desc && <p className="mt-0.5 text-xs text-muted-foreground">{desc}</p>}
          </div>
          {right}
        </div>
      )}
      {children}
    </section>
  );
}

export function Kpi({ f, testid }: { f: Fact; testid?: string }) {
  return (
    <div className="rounded-md border border-border bg-background px-3 py-2.5" data-testid={testid}>
      <div className="text-xs text-muted-foreground">
        <G max={1}>{f.label}</G>
      </div>
      <div className="num mt-0.5 flex items-center gap-1 text-base font-semibold leading-tight">
        {f.value}
        <Diff id={f.diff} />
      </div>
      {f.note && <div className="mt-0.5 text-xs leading-snug text-muted-foreground">{f.note}</div>}
      <SrcLinks src={f.src} className="mt-1" />
    </div>
  );
}

export function InterpBadge() {
  return (
    <span className="mr-1.5 inline-block rounded border px-1 py-px align-[1px] text-[11px] font-semibold leading-tight" style={{ color: "var(--warn)", background: "var(--warn-bg)", borderColor: "color-mix(in srgb, var(--warn) 30%, transparent)" }}>
      해석
    </span>
  );
}

export function Bullets({ items }: { items: Bullet[] }) {
  return (
    <ul className="space-y-2">
      {items.map((b, i) => (
        <li key={i} className="relative pl-3.5 text-[13px] leading-relaxed before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-muted-foreground/60">
          {b.interp && <InterpBadge />}
          <G>{b.text}</G> <SrcLinks src={b.src} />
        </li>
      ))}
    </ul>
  );
}

export function Facts({ items }: { items: Fact[] }) {
  return (
    <dl className="divide-y divide-border">
      {items.map((f, i) => (
        <div key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-x-3 py-2 text-[13px]">
          <dt className="text-muted-foreground">{f.label}</dt>
          <dd>
            <span className="num font-medium">{f.value}</span>
            <Diff id={f.diff} className="ml-1" />
            {f.note && <span className="block text-xs text-muted-foreground">{f.note}</span>}
            <SrcLinks src={f.src} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** 가로 막대. value/max 비율로 그린다. */
export function HBar({ value, max, color = "hsl(var(--primary))", marker, label }: { value: number; max: number; color?: string; marker?: number; label?: string }) {
  return (
    <div className="relative h-2.5 w-full rounded-sm bg-muted" role="img" aria-label={label}>
      <div className="h-full rounded-sm" style={{ width: `${Math.min(100, (value / max) * 100)}%`, background: color }} />
      {marker !== undefined && (
        <div className="absolute -top-1 h-[18px] w-0.5 bg-foreground" style={{ left: `calc(${Math.min(100, (marker / max) * 100)}% - 1px)` }} />
      )}
    </div>
  );
}

export function PageHead({ title, lead, right }: { title: string; lead: string; right?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
      <div className="min-w-0 flex-1 basis-64">
        <h1 className="text-xl font-semibold leading-tight">{title}</h1>
        <p className="mt-1 max-w-3xl text-[13px] text-muted-foreground">{lead}</p>
      </div>
      {right}
    </div>
  );
}

/** 표 위에 놓는 작은 선택 칩 */
export function Chip({ children, on, onClick, testid, title }: { children: ReactNode; on: boolean; onClick: () => void; testid: string; title?: string }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} data-testid={testid} title={title} className={cn("flex h-10 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium", on ? "border-primary bg-accent text-accent-foreground" : "border-border hover-elevate")}>
      {children}
    </button>
  );
}
