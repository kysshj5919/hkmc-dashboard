import { ArrowRight, MapPinned, X } from "lucide-react";
import {
  ALL_PINS, BRAND_SALES, HKMC_PLANT_IDS, IN_PINS, KIND_LABEL, PLANTS, REGIONS, REGION_NOTE, REGION_SRC, SALES, SALES_NOTE, UNPINNED, US_PINS, WORLD_SITE_PINS, type Pin, type Region,
} from "@/data/content";
import {
  IN_COST_METRICS, IN_HMC_MODELS, IN_HMC_TOTAL, IN_KIA_MODELS, IN_KIA_TOTAL, IN_KIA_TREND, IN_NATION_NSDP, IN_PLANTS, IN_PLANT_IDS, IN_SALES_BASIS, IN_STATES, IN_STATE_METRICS, IN_STATE_NOTE,
} from "@/data/india";
import { Bullets, Diff, Facts, HBar, KIND_COLOR, KindDot, Kpi, SrcLinks } from "@/components/bits";
import { useScope } from "@/lib/scope";
import { G } from "@/components/glossary";
import { fmt, haversineKm } from "@/lib/geo";
import type { Level } from "@/components/GlobeView";

const POWER_COLOR: Record<string, string> = { 내연기관: "#475569", 하이브리드: "#0E7C7B", 전기차: "#0B3A66", 혼합: "#8A5A00" };
const COUNTRY_PIN: Record<string, string> = {
  한국: "C-KR", 인도: "C-IN", 멕시코: "C-MX", 슬로바키아: "C-SK", 체코: "C-CZ", 브라질: "C-BR", 튀르키예: "C-TR", 인도네시아: "C-ID", 베트남: "C-VN", 미국: "C-US",
};
const saleOf = (id?: string) => SALES.find((x) => x.id === id)?.y25 ?? null;
const OURS = US_PINS.filter((p) => p.kind === "ours");
const HKMC = HKMC_PLANT_IDS.map((id) => US_PINS.find((p) => p.id === id)!);
const IN_OURS = IN_PINS.filter((p) => p.kind === "ours");
const IN_HKMC = IN_PLANT_IDS.map((id) => IN_PINS.find((p) => p.id === id)!);
const OPEN_LABEL: Record<string, { level: Level; label: string }> = {
  "C-US": { level: "us", label: "미국 도시별 지도 열기" },
  "C-IN": { level: "in", label: "인도 주·도시별 지도 열기" },
};

function H({ children }: { children: string }) {
  return <h3 className="mb-2 text-[13px] font-semibold text-foreground">{children}</h3>;
}

function Distances({ pin, onSelect }: { pin: Pin; onSelect: (id: string) => void }) {
  const [ours, plants, ids] = pin.level === "in" ? [IN_OURS, IN_HKMC, IN_PLANT_IDS] : [OURS, HKMC, HKMC_PLANT_IDS];
  const targets = pin.level === "world" ? [] : pin.kind === "ours" ? plants : ids.includes(pin.id) ? ours : [];
  if (!targets.length) return null;
  const rows = targets.map((t) => ({ t, km: haversineKm(pin, t) })).sort((a, b) => a.km - b.km);
  const max = Math.max(...rows.map((r) => r.km));
  return (
    <section>
      <H>{pin.kind === "ours" ? "HKMC 공장까지 직선거리" : pin.level === "in" ? "(주)용산 거점까지 직선거리" : "(주)용산 공장까지 직선거리"}</H>
      <ul className="space-y-2">
        {rows.map(({ t, km }) => (
          <li key={t.id}>
            <button type="button" onClick={() => onSelect(t.id)} data-testid={`button-distance-${t.id}`} className="-mx-1.5 block w-[calc(100%+12px)] rounded-md px-1.5 py-1 text-left hover-elevate">
              <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                <span className="flex items-center gap-1.5 font-medium">
                  <KindDot kind={t.kind} size={16} />
                  {t.short}
                </span>
                <span className="num font-semibold">약 {fmt(Math.round(km))}km</span>
              </div>
              <HBar value={km} max={max} color="var(--k-ours)" label={`${t.short}까지 약 ${Math.round(km)}km`} />
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-muted-foreground">
        <G max={1}>핀 좌표로 계산한 직선거리. 실제 도로 거리와 운송 시간은 더 길어 참고용</G>
      </p>
    </section>
  );
}

const SITE_COUNTRY_ORDER = ["한국", "독일", "중국", "인도", "일본", "인도네시아", "말레이시아", "아랍에미리트", "브라질"];

function SiteButton({ p, onSelect }: { p: Pin; onSelect: (id: string) => void }) {
  return (
    <button type="button" onClick={() => onSelect(p.id)} data-testid={`button-related-${p.id}`} className="-mx-1.5 flex min-h-11 w-[calc(100%+12px)] items-center gap-2.5 rounded-md px-1.5 py-1 text-left hover-elevate">
      <KindDot kind={p.kind} size={20} />
      <span className="min-w-0">
        <span className="block text-[13px] font-medium leading-tight">{p.name}</span>
        <span className="block text-xs text-muted-foreground">{p.place}</span>
      </span>
    </button>
  );
}

/** 세계 지도에서 같은 나라의 본부·연구개발 핀으로 이동하는 목록 */
function RelatedSites({ pin, onSelect }: { pin: Pin; onSelect: (id: string) => void }) {
  if (pin.level !== "world") return null;
  const country = pin.kind === "country" ? pin.name : pin.country;
  const rows = WORLD_SITE_PINS.filter((p) => p.country === country && p.id !== pin.id);
  if (!rows.length) return null;
  return (
    <section>
      <H>{pin.kind === "country" ? `${country}의 본부·연구개발 거점` : `${country}의 다른 본부·연구개발 거점`}</H>
      <ul>
        {rows.map((p) => (
          <li key={p.id}>
            <SiteButton p={p} onSelect={onSelect} />
          </li>
        ))}
      </ul>
    </section>
  );
}

const pct = (v: number) => `${v.toFixed(1)}%`;
const signed = (v: number) => `${v > 0 ? "+" : v < 0 ? "−" : ""}${Math.abs(v).toFixed(1)}%`;

function MoreLink({ onClick, testid, children }: { onClick: () => void; testid: string; children: string }) {
  return (
    <button type="button" onClick={onClick} data-testid={testid} className="mt-1 inline-flex min-h-8 items-center gap-1 text-xs font-medium text-primary underline underline-offset-2">
      {children} <ArrowRight className="h-3 w-3" aria-hidden />
    </button>
  );
}

function RegionBlock({ r }: { r: Region }) {
  const { openCompare } = useScope();
  const rows: [string, string, string?][] = [
    ["인구", `${fmt(r.pop)}명`, `2020년 대비 ${signed(r.popChg)}`],
    ["중위연령", `${r.medAge.toFixed(1)}세`, `65세 이상 ${pct(r.o65)}`],
    ["경제활동인구", `${fmt(r.laborForce)}명`, `참가율 ${pct(r.lfpr)}`],
    ["실업률", pct(r.unemp), "2025년 평균"],
    ["일자리", `${fmt(r.jobs)}개`, "사업장 소재지 기준"],
    ["제조업 일자리", `${fmt(r.mfgJobs)}개`, `전체의 ${pct((r.mfgJobs / r.jobs) * 100)}`],
    ["자동차 제조 일자리", r.autoJobs === null ? "비공개" : `${fmt(r.autoJobs)}개`, r.partsJobs === null ? undefined : `부품 ${fmt(r.partsJobs)}개`],
    ["제조업 사업체", `${fmt(r.mfgEstab)}곳`, `전체 ${fmt(r.estab)}곳`],
    ["평균 주급 (전 산업)", `${fmt(r.allWage)}달러`],
    ["평균 주급 (제조업)", `${fmt(r.mfgWage)}달러`],
    ["가구 중위소득", `${fmt(r.income)}달러`, `1인당 ${fmt(r.pci)}달러`],
    ["빈곤율", pct(r.poverty)],
    ["주택 중위가격", `${fmt(r.home)}달러`],
    ["중위 월세", `${fmt(r.rent)}달러`],
    ["대졸 이상 비율", pct(r.college), `고졸 이상 ${pct(r.hs)}`],
    ["평균 통근시간", `${r.commute.toFixed(1)}분`],
  ];
  return (
    <section data-testid={`region-${r.id}`}>
      <H>{`지역 지표 · ${r.state} ${r.name}`}</H>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
        {rows.map(([k, v, n]) => (
          <div key={k} className="border-b border-border pb-1.5">
            <dt className="text-xs text-muted-foreground">
              <G max={1}>{k}</G>
            </dt>
            <dd className="num text-[13px] font-medium">
              {v}
              {n && <span className="block text-xs font-normal text-muted-foreground">{n}</span>}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        {REGION_NOTE} <SrcLinks src={[...r.src, ...REGION_SRC]} />
      </p>
      <MoreLink onClick={() => openCompare("us", "regions")} testid="link-compare-regions">
        {`${REGIONS.length}개 지역 나란히 비교`}
      </MoreLink>
    </section>
  );
}

/** 판매 본부 핀: 해당 브랜드의 미국 판매 */
function SalesBlock({ brand }: { brand: "현대" | "기아" }) {
  const { openCompare } = useScope();
  const b = BRAND_SALES.find((x) => x.brand === brand)!;
  const rows = SALES.filter((x) => x.brand === brand && x.y25)
    .sort((a, c) => (c.y25 ?? 0) - (a.y25 ?? 0))
    .slice(0, 6);
  const max = rows[0]?.y25 ?? 1;
  return (
    <section data-testid={`sales-${brand}`}>
      <H>{`${brand} 미국 판매 상위 차종 (2025년)`}</H>
      <ul className="space-y-2">
        {rows.map((x) => (
          <li key={x.id}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
              <span className="min-w-0">
                <span className="font-medium">{x.name}</span>
                {x.plant && <span className="ml-1.5 rounded border border-border px-1 py-px text-[11px] text-muted-foreground">미국 생산 · {x.plant}</span>}
              </span>
              <span className="num shrink-0 font-semibold">{fmt(x.y25!)}대</span>
            </div>
            <HBar value={x.y25!} max={max} color={x.plant ? "var(--k-ours)" : "var(--k-hq)"} label={`${x.name} ${fmt(x.y25!)}대`} />
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        <G max={2}>{`연간 합계 2023년 ${fmt(b.y23)}대 → 2024년 ${fmt(b.y24)}대 → 2025년 ${fmt(b.y25)}대. 주황색은 미국 공장 생산 차종. ${SALES_NOTE}`}</G> <SrcLinks src={b.src} />
      </p>
      <MoreLink onClick={() => openCompare("us", "sales")} testid="link-compare-sales">
        차종별 판매 상세 보기
      </MoreLink>
    </section>
  );
}

/** 인도 핀: 주 단위 지표 */
function InStateBlock({ id }: { id: string }) {
  const { openCompare } = useScope();
  const st = IN_STATES.find((x) => x.id === id);
  if (!st) return null;
  const known = (v?: string) => !!v && !v.startsWith("미확인") && v !== "—";
  const rows = [...IN_STATE_METRICS, ...IN_COST_METRICS].filter((m) => known(m.v[id]) && m.label !== "1인당 순주내생산" && !m.label.startsWith("전국 평균"));
  return (
    <section data-testid={`instate-${id}`}>
      <H>{`주 단위 지표 · ${st.name}`}</H>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-2">
        <div className="border-b border-border pb-1.5">
          <dt className="text-xs text-muted-foreground">
            <G max={1}>1인당 순주내생산</G>
          </dt>
          <dd className="num text-[13px] font-medium">
            ₹{fmt(st.nsdp)}
            <span className="block text-xs font-normal text-muted-foreground">{st.nsdpYear}</span>
          </dd>
        </div>
        <div className="border-b border-border pb-1.5">
          <dt className="text-xs text-muted-foreground">전국 평균 대비</dt>
          <dd className="num text-[13px] font-medium">
            {st.ratio ? `${st.ratio.toFixed(2)}배` : "비교 불가"}
            <span className="block text-xs font-normal text-muted-foreground">{st.ratio ? `전국 ₹${fmt(IN_NATION_NSDP)}` : "2025-26 값 미발표"}</span>
          </dd>
        </div>
      </dl>
      <dl className="mt-2 divide-y divide-border">
        {rows.map((m) => (
          <div key={m.group + m.label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-x-3 py-1.5 text-[13px]">
            <dt className="text-muted-foreground">
              <G max={1}>{m.label}</G>
              <span className="block text-xs">{m.group}</span>
            </dt>
            <dd className="num">{m.v[id]}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        <G max={2}>{IN_STATE_NOTE}</G> <SrcLinks src={st.src} />
      </p>
      <MoreLink onClick={() => openCompare("in", "regions")} testid="link-compare-instates">
        {`${IN_STATES.length}개 주 나란히 비교`}
      </MoreLink>
    </section>
  );
}

/** 인도 본사 핀: 해당 브랜드의 인도 판매 */
function InSalesBlock({ brand }: { brand: "현대" | "기아" }) {
  const { openCompare } = useScope();
  const rows = (brand === "현대" ? IN_HMC_MODELS.map((m) => ({ name: m.name, units: m.d26 + m.e26, sub: `내수 ${fmt(m.d26)} · 수출 ${fmt(m.e26)}`, plant: m.plant })) : IN_KIA_MODELS.map((m) => ({ name: m.name, units: m.units, sub: "", plant: "" })))
    .sort((a, b) => b.units - a.units)
    .slice(0, 6);
  const max = rows[0].units;
  return (
    <section data-testid={`insales-${brand}`}>
      <H>{brand === "현대" ? "현대 인도 판매 상위 차종 (2026년 1~11월)" : "기아 인도 공장 출고 (2026년 1~10월)"}</H>
      <ul className="space-y-2">
        {rows.map((x) => (
          <li key={x.name}>
            <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
              <span className="min-w-0">
                <span className="font-medium">{x.name}</span>
                {x.plant && <span className="ml-1.5 rounded border border-border px-1 py-px text-[11px] text-muted-foreground">{x.plant}</span>}
              </span>
              <span className="num shrink-0 font-semibold">{fmt(x.units)}대</span>
            </div>
            <HBar value={x.units} max={max} color={x.plant === "푸네" ? "var(--k-ours)" : "var(--k-hq)"} label={`${x.name} ${fmt(x.units)}대`} />
            {x.sub && <div className="num mt-0.5 text-xs text-muted-foreground">{x.sub}</div>}
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
        <G max={2}>{brand === "현대" ? `합계 ${fmt(IN_HMC_TOTAL.d26 + IN_HMC_TOTAL.e26)}대(내수 ${fmt(IN_HMC_TOTAL.d26)} + 수출 ${fmt(IN_HMC_TOTAL.e26)}). 주황색은 푸네 공장 생산 차종. 인도 공장 출고 기준(원자료의 개발 코드명을 차종명으로 옮김)` : `합계 ${fmt(IN_KIA_TOTAL)}대. 인도 공장 출고(내수+수출) 기준`}</G> <SrcLinks src={brand === "현대" ? ["X_HMC26"] : ["X_KIA26"]} />
      </p>
      <MoreLink onClick={() => openCompare("in", "sales")} testid="link-compare-insales">
        차종별 판매 상세 보기
      </MoreLink>
    </section>
  );
}

function PinDetail({ pin, onSelect, onClose, onOpenLevel }: { pin: Pin; onSelect: (id: string) => void; onClose: () => void; onOpenLevel: (l: Level) => void }) {
  const region = REGIONS.find((r) => r.id === pin.regionId);
  const { openCompare } = useScope();
  const prodMax = pin.production ? Math.max(...pin.production.flatMap((p) => [p.actual, p.capacity ?? 0])) : 0;
  return (
    <article data-testid={`detail-${pin.id}`}>
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 pb-3 pt-3">
        <div className="flex items-start gap-3">
          <KindDot kind={pin.kind} size={30} />
          <div className="min-w-0 flex-1">
            <div className="text-xs font-medium" style={{ color: KIND_COLOR[pin.kind] }}>
              {KIND_LABEL[pin.kind]}
              <span className="text-muted-foreground"> · {pin.kind === "ours" && pin.state ? pin.state : pin.group}</span>
            </div>
            <h2 className="text-base font-semibold leading-snug">{pin.name}</h2>
            <p className="text-xs text-muted-foreground">{pin.place}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="상세 정보 닫기" data-testid="button-close-detail" className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-md text-muted-foreground hover-elevate">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </header>
      <div className="space-y-5 px-4 pb-8 pt-3">
        <p className="text-[13px] leading-relaxed">
          <G>{pin.summary}</G>
        </p>
        {OPEN_LABEL[pin.id] && (
          <button type="button" onClick={() => onOpenLevel(OPEN_LABEL[pin.id].level)} data-testid={`button-open-${OPEN_LABEL[pin.id].level}`} className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-primary text-sm font-semibold text-primary-foreground hover-elevate active-elevate-2">
            <MapPinned className="h-4 w-4" aria-hidden /> {OPEN_LABEL[pin.id].label}
          </button>
        )}
        {pin.kpis && (
          <div className="grid grid-cols-2 gap-2">
            {pin.kpis.map((k, i) => (
              <div key={i} className={pin.kpis!.length % 2 === 1 && i === pin.kpis!.length - 1 ? "col-span-2" : undefined}>
                <Kpi f={k} testid={`kpi-${pin.id}-${i}`} />
              </div>
            ))}
          </div>
        )}
        {pin.production && (
          <section>
            <H>연도별 생산</H>
            <ul className="space-y-2.5">
              {pin.production.map((p) => (
                <li key={p.year} className="grid grid-cols-[40px_1fr] items-center gap-x-2 text-[13px]">
                  <span className="num text-muted-foreground">{p.year}</span>
                  <div>
                    <div className="num mb-1 flex flex-wrap justify-between gap-x-2">
                      <span className="font-semibold">{fmt(p.actual)}대</span>
                      {p.capacity && (
                        <span className="text-xs text-muted-foreground">
                          능력 {fmt(p.capacity)}대 · 가동률 {((p.actual / p.capacity) * 100).toFixed(1)}%
                        </span>
                      )}
                    </div>
                    <HBar value={p.actual} max={prodMax} color={KIND_COLOR[pin.kind]} marker={p.capacity} label={`${p.year}년 생산 ${fmt(p.actual)}대`} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-muted-foreground">
              <G max={2}>막대는 생산실적, 세로선은 관리기준 생산능력</G>
            </p>
            {pin.prodNote && (
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                <G>{pin.prodNote}</G> <SrcLinks src={pin.prodSrc} />
              </p>
            )}
          </section>
        )}
        {pin.models && (
          <section>
            <H>생산 모델</H>
            <ul className="flex flex-wrap gap-1.5">
              {pin.models.map((m) => (
                <li key={m.name} className="rounded-md border border-border bg-background px-2.5 py-1.5">
                  <div className="text-[13px] font-medium leading-tight">{m.name}</div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <span className="h-2 w-2 rounded-full" style={{ background: POWER_COLOR[m.power] }} aria-hidden />
                    {m.brand} · {m.power} · {m.since}
                  </div>
                  {saleOf(m.sale) && <div className="num mt-0.5 text-xs">2025년 미국 판매 {fmt(saleOf(m.sale)!)}대</div>}
                </li>
              ))}
            </ul>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {pin.models.some((m) => saleOf(m.sale)) && <G max={1}>{"미국 판매는 차종 전체 기준(수입분·다른 공장 생산분 포함). "}</G>}
              <SrcLinks src={[...(pin.modelSrc ?? []), ...(pin.models.some((m) => saleOf(m.sale)) ? ["S_HMA25", "S_KIA25", "S_HMC25"] : [])]} />
            </p>
            {pin.models.some((m) => saleOf(m.sale)) && (
              <MoreLink onClick={() => openCompare("us", "sales")} testid="link-compare-sales">
                차종별 판매 상세 보기
              </MoreLink>
            )}
          </section>
        )}
        {pin.sales && <SalesBlock brand={pin.sales} />}
        {pin.inSales && <InSalesBlock brand={pin.inSales} />}
        <Distances pin={pin} onSelect={onSelect} />
        <RelatedSites pin={pin} onSelect={onSelect} />
        {region && <RegionBlock r={region} />}
        {pin.stateId && <InStateBlock id={pin.stateId} />}
        {pin.sections.map((s) => (
          <section key={s.title}>
            <H>{s.title}</H>
            {s.facts && <Facts items={s.facts} />}
            {s.bullets && <Bullets items={s.bullets} />}
          </section>
        ))}
      </div>
    </article>
  );
}

function Overview({ level, onSelect }: { level: Level; onSelect: (id: string) => void }) {
  const { openCompare } = useScope();
  if (level === "world") {
    const max = Math.max(...PLANTS.map((p) => Math.max(p.capacity, p.actual)));
    return (
      <div className="space-y-5 px-4 pb-8 pt-4" data-testid="overview-world">
        <div>
          <h2 className="text-base font-semibold">세계 거점 개요</h2>
          <p className="mt-1 text-[13px] text-muted-foreground">핀이나 아래 목록 클릭 시 국가별 생산·지분 정보와 본부·연구개발 거점 정보 표시. 조사국(미국·인도)은 도시 단위까지 조회 가능</p>
        </div>
        <section>
          <H>2025년 생산 거점 14곳</H>
          <ul className="space-y-1">
            {PLANTS.map((p) => (
              <li key={p.id} className="flex items-start gap-1">
                <button
                  type="button"
                  onClick={() => onSelect(ALL_PINS.some((x) => x.id === p.id) ? p.id : COUNTRY_PIN[p.country])}
                  data-testid={`button-plant-${p.id}`}
                  className="-ml-1.5 block min-w-0 flex-1 rounded-md px-1.5 py-1.5 text-left hover-elevate"
                >
                  <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                    <span className="min-w-0 truncate">
                      <span className="font-medium">{p.country}</span> <span className="text-muted-foreground">{p.entity}</span>
                    </span>
                    <span className="num shrink-0">
                      <span className="font-semibold">{fmt(p.actual)}대</span> <span className="text-xs text-muted-foreground">{p.util.toFixed(1)}%</span>
                    </span>
                  </div>
                  <HBar value={p.actual} max={max} color={p.us || p.country === "인도" ? "var(--k-ours)" : "var(--k-plant)"} marker={p.capacity} label={`${p.entity} 생산 ${fmt(p.actual)}대, 가동률 ${p.util}%`} />
                </button>
                <span className="mt-1 w-6 shrink-0">
                  <Diff id={p.diff} />
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            <G>막대는 생산실적, 세로선은 관리기준 생산능력, 오른쪽 숫자는 가동률. 주황색은 조사국(미국·인도) 공장. 중국 합작 공장과 싱가포르는 연결 생산실적에 들어가지 않아 목록에 없음</G>{" "}
            <SrcLinks src={["HMC_AR", "KIA_AR"]} />
          </p>
        </section>
        <section data-testid="overview-world-sites">
          <H>{`조사국 외 본부·연구개발 거점 ${WORLD_SITE_PINS.length}곳`}</H>
          <div className="space-y-3">
            {SITE_COUNTRY_ORDER.map((c) => {
              const rows = WORLD_SITE_PINS.filter((p) => p.country === c);
              if (!rows.length) return null;
              return (
                <div key={c}>
                  <h4 className="mb-0.5 text-xs font-semibold text-muted-foreground">{c}</h4>
                  <ul>
                    {rows.map((p) => (
                      <li key={p.id}>
                        <SiteButton p={p} onSelect={onSelect} />
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            도시 단위 위치. 멀리서는 작은 점, 확대하면 이름 표시. 미국·인도의 본부·연구개발 거점은 각 나라 지도에 표시 <SrcLinks src={["HMC_NET", "KIA_AR", "KIA_DESIGN", "KIA_NET"]} />
          </p>
        </section>
      </div>
    );
  }
  if (level === "in") return <OverviewIndia onSelect={onSelect} />;
  return (
    <div className="space-y-5 px-4 pb-8 pt-4" data-testid="overview-us">
      <div>
        <h2 className="text-base font-semibold">미국 거점 개요</h2>
        <p className="mt-1 text-[13px] text-muted-foreground">핀 클릭 시 해당 거점의 생산·판매, 임금, 지역 지표 표시. (주)용산 공장 클릭 시 HKMC 공장까지 직선거리를 지도에 표시</p>
      </div>
      <section>
        <H>(주)용산 공장 ↔ HKMC 공장 직선거리</H>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="py-1.5 pr-2 text-left font-medium">(주)용산 공장</th>
                {HKMC.map((h) => (
                  <th key={h.id} className="px-1 py-1.5 text-right font-medium">
                    {h.short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {OURS.map((o) => (
                <tr key={o.id} className="border-b border-border">
                  <th className="py-2 pr-2 text-left font-medium">
                    <button type="button" className="underline decoration-dotted underline-offset-2" onClick={() => onSelect(o.id)} data-testid={`button-matrix-${o.id}`}>
                      {o.short}
                    </button>
                  </th>
                  {HKMC.map((h) => (
                    <td key={h.id} className="num px-1 py-2 text-right">
                      약 {fmt(Math.round(haversineKm(o, h)))}km
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">핀 좌표로 계산한 값(도로 거리 아님)</p>
      </section>
      <section>
        <H>완성차 공장 3곳 (2025년)</H>
        <ul className="space-y-1">
          {HKMC.map((h) => {
            const p = PLANTS.find((x) => x.id === h.id)!;
            return (
              <li key={h.id} className="flex items-start gap-1">
                <button type="button" onClick={() => onSelect(h.id)} data-testid={`button-usplant-${h.id}`} className="-ml-1.5 block min-w-0 flex-1 rounded-md px-1.5 py-1.5 text-left hover-elevate">
                  <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                    <span className="font-medium">{h.short}</span>
                    <span className="num">
                      <span className="font-semibold">{fmt(p.actual)}대</span> <span className="text-xs text-muted-foreground">가동률 {p.util.toFixed(1)}%</span>
                    </span>
                  </div>
                  <HBar value={p.actual} max={370000} marker={p.capacity} label={`${h.short} 생산 ${fmt(p.actual)}대`} />
                </button>
                <span className="mt-1 w-6 shrink-0">
                  <Diff id={p.diff} />
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 text-xs text-muted-foreground">
          <G max={2}>세로선은 관리기준 생산능력</G> <SrcLinks src={["HMC_AR", "KIA_AR"]} />
        </p>
      </section>
      <section data-testid="overview-us-sales">
        <H>미국 판매 (2025년)</H>
        <ul className="space-y-1.5 text-[13px]">
          {BRAND_SALES.map((b) => (
            <li key={b.brand} className="flex items-baseline justify-between gap-2 border-b border-border pb-1.5">
              <span className="font-medium">{b.brand}</span>
              <span className="num flex items-center gap-1">
                <span className="font-semibold">{fmt(b.y25)}대</span>
                <span className="text-xs text-muted-foreground">전년 대비 {signed(((b.y25 - b.y24) / b.y24) * 100)}</span>
                <Diff id={b.diff} />
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          <G max={1}>합계 1,836,172대, 미국 3개 공장 생산은 그 42.6%. 판매량은 수입분 포함</G> <SrcLinks src={["S_HMA25", "S_KIA25", "S_HMC25"]} />
        </p>
        <MoreLink onClick={() => openCompare("us", "sales")} testid="link-overview-sales">
          차종별 판매 상세 보기
        </MoreLink>
      </section>
      <section>
        <H>핀이 없는 거점</H>
        <ul className="space-y-1.5 text-[13px]">
          {UNPINNED.map((u) => (
            <li key={u.name}>
              <span className="font-medium">{u.name}</span> <span className="text-muted-foreground">{u.note}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function OverviewIndia({ onSelect }: { onSelect: (id: string) => void }) {
  const { openCompare } = useScope();
  const maxCap = Math.max(...IN_PLANTS.map((p) => p.cap));
  return (
    <div className="space-y-5 px-4 pb-8 pt-4" data-testid="overview-in">
      <div>
        <h2 className="text-base font-semibold">인도 거점 개요</h2>
        <p className="mt-1 text-[13px] text-muted-foreground">핀 클릭 시 해당 거점의 생산·판매, 임금, 주 단위 지표 표시. (주)용산 거점 클릭 시 HKMC 공장까지 직선거리를 지도에 표시</p>
      </div>
      <section>
        <H>(주)용산 거점 ↔ HKMC 공장 직선거리</H>
        <div className="overflow-x-auto">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="border-b border-border text-xs text-muted-foreground">
                <th className="py-1.5 pr-2 text-left font-medium">(주)용산 거점</th>
                {IN_HKMC.map((h) => (
                  <th key={h.id} className="px-1 py-1.5 text-right font-medium">
                    {h.short}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {IN_OURS.map((o) => (
                <tr key={o.id} className="border-b border-border">
                  <th className="py-2 pr-2 text-left font-medium">
                    <button type="button" className="underline decoration-dotted underline-offset-2" onClick={() => onSelect(o.id)} data-testid={`button-matrix-${o.id}`}>
                      {o.short}
                    </button>
                  </th>
                  {IN_HKMC.map((h) => (
                    <td key={h.id} className="num px-1 py-2 text-right">
                      약 {fmt(Math.round(haversineKm(o, h)))}km
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">핀 좌표로 계산한 값(도로 거리 아님). 좌표는 주소의 마을·산업단지 단위</p>
      </section>
      <section>
        <H>완성차 공장 3곳 생산능력</H>
        <ul className="space-y-1">
          {IN_PLANTS.map((p) => (
            <li key={p.id}>
              <button type="button" onClick={() => onSelect(p.id)} data-testid={`button-inplant-${p.id}`} className="-ml-1.5 block w-[calc(100%+6px)] rounded-md px-1.5 py-1.5 text-left hover-elevate">
                <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                  <span className="font-medium">{p.name}</span>
                  <span className="num">
                    <span className="font-semibold">연 {fmt(p.cap)}대</span>
                  </span>
                </div>
                <HBar value={p.cap} max={maxCap} label={`${p.name} 생산능력 ${fmt(p.cap)}대`} />
                <div className="mt-1 text-xs text-muted-foreground">
                  {p.ytd} · {p.util} · 계획: {p.plan}
                </div>
              </button>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          <G max={2}>2026년 물량과 연환산 수준은 판매(출고) 대수로 계산한 참고값. 회사 발표 가동률 아님</G> <SrcLinks src={["C_BOARD", "C_PUNE", "KIA_AR", "X_HMC26", "X_KIA26"]} />
        </p>
        <MoreLink onClick={() => openCompare("in", "production")} testid="link-overview-inprod">
          생산 상세 보기
        </MoreLink>
      </section>
      <section data-testid="overview-in-sales">
        <H>인도 판매</H>
        <ul className="space-y-1.5 text-[13px]">
          <li className="flex items-baseline justify-between gap-2 border-b border-border pb-1.5">
            <span className="font-medium">현대 (2026년 1~11월)</span>
            <span className="num">
              <span className="font-semibold">{fmt(IN_HMC_TOTAL.d26 + IN_HMC_TOTAL.e26)}대</span> <span className="text-xs text-muted-foreground">전년 동기 대비 +8.3%</span>
            </span>
          </li>
          {IN_KIA_TREND.slice(2, 3).map((k) => (
            <li key={k.label} className="flex items-baseline justify-between gap-2 border-b border-border pb-1.5">
              <span className="font-medium">기아 (2026년 1~9월 도매)</span>
              <span className="num">
                <span className="font-semibold">{k.value}</span> <span className="text-xs text-muted-foreground">+22.5% · 점유율 6.3%</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          <G max={2}>현대는 내수 586,373대 + 수출 171,755대. 내수의 약 65%가 크레타·베뉴·엑스터, 기아 인도 공장 출고의 약 74%가 셀토스·쏘넷</G> <SrcLinks src={["X_HMC26", "C_KIA3Q26", "X_KIA26"]} />
        </p>
        <MoreLink onClick={() => openCompare("in", "sales")} testid="link-overview-insales">
          차종별 판매 상세 보기
        </MoreLink>
      </section>
      <section>
        <H>핀이 없는 거점</H>
        <ul className="space-y-1.5 text-[13px]">
          <li>
            <span className="font-medium">기아 인도 제2공장</span> <span className="text-muted-foreground">안드라프라데시 아난타푸르. 연 20만 대, 2030년 초 생산 계획. 부지 위치는 미확인</span>
          </li>
          <li>
            <span className="font-medium">기아 인디아 본사 사무소</span> <span className="text-muted-foreground">주소를 1차 자료로 확인 못함</span>
          </li>
          <li>
            <span className="font-medium">계열 부품·서비스사</span> <span className="text-muted-foreground">현대모비스, 현대트랜시스, 현대위아, 현대글로비스, 현대캐피탈. 조사 범위(완성차·연구개발·본사) 밖</span>
          </li>
        </ul>
      </section>
    </div>
  );
}

export function DetailPanel({ level, selectedId, onSelect, onClose, onOpenLevel }: { level: Level; selectedId: string | null; onSelect: (id: string) => void; onClose: () => void; onOpenLevel: (l: Level) => void }) {
  const pin = ALL_PINS.find((p) => p.id === selectedId);
  return pin ? <PinDetail key={pin.id} pin={pin} onSelect={onSelect} onClose={onClose} onOpenLevel={onOpenLevel} /> : <Overview level={level} onSelect={onSelect} />;
}
