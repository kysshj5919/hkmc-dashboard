import type { ReactNode } from "react";
import { BatteryCharging, Building2, Factory, FlaskConical, Globe2, Star } from "lucide-react";
import { SOURCES } from "@/lib/sources";
import type { Bullet, Fact, PinKind, Src } from "@/data/content";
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

export function Panel({ title, desc, children, className, right }: { title?: string; desc?: ReactNode; children: ReactNode; className?: string; right?: ReactNode }) {
  return (
    <section className={cn("rounded-lg border border-card-border bg-card p-4", className)}>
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
      <div className="num mt-0.5 text-base font-semibold leading-tight">{f.value}</div>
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

export function PageHead({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="mb-4">
      <h1 className="text-xl font-semibold leading-tight">{title}</h1>
      <p className="mt-1 max-w-3xl text-[13px] text-muted-foreground">{lead}</p>
    </div>
  );
}
