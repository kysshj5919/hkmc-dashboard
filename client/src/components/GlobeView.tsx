import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Globe, { type GlobeInstance } from "globe.gl";
import { AmbientLight, DirectionalLight } from "three";
import { BatteryCharging, Building2, Factory, FlaskConical, Globe2, Star } from "lucide-react";
import geo from "@/data/geo.json";
import { ALL_PINS, HKMC_PLANT_IDS, IN_PINS, SITE_COUNTRIES, US_PINS, WORLD_PINS, WORLD_SITE_PINS, type Pin, type PinKind } from "@/data/content";
import { IN_PLANT_IDS, IN_STATES } from "@/data/india";
import { haversineKm } from "@/lib/geo";

export type Level = "world" | "us" | "in";
export type View = { lat: number; lng: number; altitude: number };
export type GlobeHandle = { fly: (v: Partial<View>, ms?: number) => void; zoom: (factor: number) => void };

export const VIEWS: Record<string, View> = {
  world: { lat: 24, lng: -96, altitude: 2.1 },
  usAll: { lat: 36.5, lng: -97, altitude: 0.78 },
  southeast: { lat: 32.3, lng: -84.6, altitude: 0.135 },
  california: { lat: 34.35, lng: -118.2, altitude: 0.075 },
  inAll: { lat: 21, lng: 79, altitude: 0.62 },
  inSouth: { lat: 16.1, lng: 77.2, altitude: 0.21 },
  chennai: { lat: 13.03, lng: 79.975, altitude: 0.016 },
  pune: { lat: 18.79, lng: 73.83, altitude: 0.045 },
};
/** 조사국 화면에 들어갈 때의 기본 시점 */
export const HOME_VIEW: Record<Level, View> = { world: VIEWS.world, us: VIEWS.southeast, in: VIEWS.inSouth };

const KIND_HEX: Record<PinKind, string> = { plant: "#0B3A66", material: "#0E7C7B", hq: "#475569", rd: "#55741C", ours: "#C9400C", country: "#0B3A66" };
const ICON = { plant: Factory, material: BatteryCharging, hq: Building2, rd: FlaskConical, ours: Star, country: Globe2 } as const;
const ICON_SVG = Object.fromEntries(
  (Object.keys(ICON) as PinKind[]).map((k) => {
    const I = ICON[k];
    return [k, renderToStaticMarkup(<I strokeWidth={2.2} fill={k === "ours" ? "currentColor" : "none"} />)];
  }),
) as Record<PinKind, string>;

// 국가 폴리곤(ISO 숫자 코드) → 국가 핀
const COUNTRY_PIN: Record<string, string> = {
  "410": "C-KR", "356": "C-IN", "156": "C-CN", "484": "C-MX", "703": "C-SK", "203": "C-CZ", "792": "C-TR",
  "076": "C-BR", "704": "C-VN", "360": "C-ID", "682": "C-SA", "398": "C-KZ",
};
// 국가 핀은 없지만 본부·연구개발 핀이 있는 국가
const SITE_COUNTRY = Object.fromEntries(SITE_COUNTRIES.map((c) => [c.iso, c]));
const siteCount = (name: string) => WORLD_SITE_PINS.filter((p) => p.country === name).length;
const STATE_KO: Record<string, string> = { "13": "조지아", "01": "앨라배마", "22": "루이지애나", "06": "캘리포니아", "26": "미시간" };
const COUNTY_INFO: Record<string, { label: string; kind: PinKind; region?: string }> = {
  "13029": { label: "브라이언 카운티 · 메타플랜트", kind: "plant", region: "bryan" },
  "13285": { label: "트룹 카운티 · 기아 조지아", kind: "plant", region: "troup" },
  "01101": { label: "몽고메리 카운티 · HMMA", kind: "plant", region: "mgm" },
  "01081": { label: "리 카운티 · (주)용산 오펠리카 공장", kind: "ours", region: "lee" },
  "13035": { label: "버츠 카운티 · (주)용산 잭슨 공장", kind: "ours", region: "butts" },
  "22005": { label: "어센션 패리시 · 루이지애나 제철소", kind: "material" },
};
const LABEL_SIDE: Record<string, string> = {
  "C-CZ": "side-top", "C-CN": "side-left", "C-VN": "side-left", "C-SG": "side-left", "C-TR": "side-bottom", "C-MX": "side-left",
  "HQ-KR-SEOUL": "side-top", "RD-KR-NAMYANG": "side-left",
  "HQ-DE-FRANKFURT": "side-top", "RD-DE-RUSSELSHEIM": "side-bottom", "RD-DE-NURBURG": "side-left",
  "HQ-CN-BEIJING": "side-bottom", "RD-CN-CHENGDU": "side-left", "RD-CN-SHANGHAI": "side-bottom", "RD-CN-YANTAI": "side-top",
  "HQ-ID-JAKARTA": "side-bottom", "HQ-MY-KL": "side-left",
  "SITE-US-01": "side-left", "ours-opelika": "side-left", "SITE-US-HQ1": "side-left", "SITE-US-RD3": "side-top",
  "ours-chennai": "side-left", "SITE-IN-03": "side-left", "RD-IN-ZAHEERABAD": "side-left",
};
/** 세계 화면에서 조사국으로 표시하는 국가 핀 */
const FOCUS_PIN_LABEL: Record<string, string> = { "C-US": "미국 · 조사국", "C-IN": "인도 · 조사국" };

// 수도 자리에 도시 단위 핀이 함께 있는 국가 핀. 확대하면 도시 핀에 자리를 내준다
const COLOCATED = new Set(["C-KR", "C-CN", "C-ID"]);
type GeoLabel = { type: "state" | "city" | "sitecountry"; name: string; lat: number; lng: number; minor?: boolean; side?: string };
const GEO_LABELS: GeoLabel[] = [
  { type: "state", name: "조지아", lat: 31.55, lng: -83.2 },
  { type: "state", name: "앨라배마", lat: 31.55, lng: -87.3 },
  { type: "state", name: "루이지애나", lat: 31.3, lng: -92.4 },
  { type: "state", name: "캘리포니아", lat: 36.6, lng: -119.6 },
  { type: "state", name: "미시간", lat: 43.6, lng: -84.7 },
  { type: "state", name: "플로리다", lat: 30.3, lng: -83.0, minor: true },
  { type: "state", name: "사우스캐롤라이나", lat: 33.7, lng: -80.9, minor: true },
  { type: "state", name: "테네시", lat: 35.6, lng: -86.4, minor: true },
  { type: "state", name: "미시시피", lat: 32.6, lng: -89.7, minor: true },
  { type: "city", name: "애틀랜타", lat: 33.749, lng: -84.388 },
  { type: "city", name: "서배너항", lat: 32.08, lng: -81.09 },
  { type: "city", name: "브런즈윅항", lat: 31.15, lng: -81.49 },
  { type: "city", name: "버밍햄", lat: 33.52, lng: -86.8 },
  { type: "city", name: "뉴올리언스", lat: 29.95, lng: -90.07 },
  { type: "city", name: "로스앤젤레스", lat: 34.05, lng: -118.24 },
  { type: "city", name: "디트로이트", lat: 42.33, lng: -83.05 },
];

const IN_GEO_LABELS: GeoLabel[] = [
  { type: "state", name: "타밀나두", lat: 10.9, lng: 78.3 },
  { type: "state", name: "마하라슈트라", lat: 19.9, lng: 76.6 },
  { type: "state", name: "안드라프라데시", lat: 15.6, lng: 79.3 },
  { type: "state", name: "텔랑가나", lat: 18.5, lng: 79.4 },
  { type: "state", name: "하리아나", lat: 29.3, lng: 76.1 },
  { type: "state", name: "카르나타카", lat: 14.6, lng: 75.9, minor: true },
  { type: "city", name: "첸나이", lat: 13.083, lng: 80.24 },
  { type: "city", name: "카마라자르항", lat: 13.27, lng: 80.335 },
  { type: "city", name: "푸네", lat: 18.52, lng: 73.856 },
  { type: "city", name: "뭄바이", lat: 19.076, lng: 72.877 },
  { type: "city", name: "벵갈루루", lat: 12.972, lng: 77.594 },
  { type: "city", name: "뉴델리", lat: 28.614, lng: 77.209 },
];

const BASE_POLYGONS = [...(geo as any).countries, ...(geo as any).states];
const US_POLYGONS = [...BASE_POLYGONS, ...(geo as any).counties];
const IN_POLYGONS = [...BASE_POLYGONS, ...(geo as any).inStates];
const IN_STATE_BY_ISO = Object.fromEntries(IN_STATES.map((s) => [s.iso, s]));

type Marker = { type: "pin"; pin: Pin; lat: number; lng: number } | GeoLabel;
const pinMarker = (pin: Pin): Marker => ({ type: "pin", pin, lat: pin.lat, lng: pin.lng });
// 국가 핀이 없는 나라는 멀리서 볼 때 점 옆에 나라 이름을 붙인다
const SITE_COUNTRY_LABELS: GeoLabel[] = SITE_COUNTRIES.map((c) => ({ type: "sitecountry", name: c.name, lat: c.label[0], lng: c.label[1], side: c.side }));
const WORLD_MARKERS: Marker[] = [...SITE_COUNTRY_LABELS, ...WORLD_PINS.map(pinMarker)];
const US_MARKERS: Marker[] = [...GEO_LABELS, ...US_PINS.map(pinMarker)];
const IN_MARKERS: Marker[] = [...IN_GEO_LABELS, ...IN_PINS.map(pinMarker)];
const MARKERS: Record<Level, Marker[]> = { world: WORLD_MARKERS, us: US_MARKERS, in: IN_MARKERS };
const POLYGONS: Record<Level, any[]> = { world: BASE_POLYGONS, us: US_POLYGONS, in: IN_POLYGONS };
/** 직선거리를 그리는 묶음: 같은 조사국 안의 (주)용산 거점과 HKMC 완성차 공장 */
const distanceSet = (level: Pin["level"]) => {
  const pool = level === "in" ? IN_PINS : level === "us" ? US_PINS : [];
  const ids = level === "in" ? IN_PLANT_IDS : HKMC_PLANT_IDS;
  return { ours: pool.filter((p) => p.kind === "ours"), plants: pool.filter((p) => ids.includes(p.id)), ids };
};

const inUS = (lat: number, lng: number) => lat > 24 && lat < 50 && lng > -126 && lng < -66;
const inIndia = (lat: number, lng: number) => lat > 6 && lat < 36 && lng > 68 && lng < 90;
const zoomClass = (level: Level, alt: number) => (level === "world" ? "zoom-near" : alt > 0.5 ? "zoom-far" : alt > 0.24 ? "zoom-mid" : "zoom-near");
// 세계 화면의 본부·연구개발 핀: 멀리서는 점, 가까이 가면 아이콘과 이름
const worldZoomClass = (alt: number) => (alt > 0.9 ? "wz-far" : alt > 0.5 ? "wz-mid" : "wz-near");
const ZOOM_CLASSES = ["zoom-far", "zoom-mid", "zoom-near"];
const WZ_CLASSES = ["wz-far", "wz-mid", "wz-near"];

type Props = {
  level: Level;
  selectedId: string | null;
  active: boolean;
  onSelect: (id: string) => void;
  onAutoLevel: (level: Level) => void;
  onRequestLevel: (level: Level) => void;
};

export const GlobeView = forwardRef<GlobeHandle, Props>(function GlobeView({ level, selectedId, active, onSelect, onAutoLevel, onRequestLevel }, ref) {
  const hostRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<GlobeInstance | null>(null);
  const els = useRef(new Map<string, HTMLButtonElement>());
  const state = useRef({ level, selectedId, flyingUntil: 0, onSelect, onAutoLevel, onRequestLevel });
  state.current.level = level;
  state.current.selectedId = selectedId;
  state.current.onSelect = onSelect;
  state.current.onAutoLevel = onAutoLevel;
  state.current.onRequestLevel = onRequestLevel;

  // 확대 수준 클래스와 자동 레벨 전환을 현재 시점에 맞춘다
  const settle = () => {
    const g = globeRef.current;
    const host = hostRef.current;
    if (!g || !host) return;
    const s = state.current;
    const pov = g.pointOfView();
    const next = zoomClass(s.level, pov.altitude);
    if (!host.classList.contains(next)) {
      host.classList.remove(...ZOOM_CLASSES);
      host.classList.add(next);
    }
    const wz = worldZoomClass(pov.altitude);
    if (!host.classList.contains(wz)) {
      host.classList.remove(...WZ_CLASSES);
      host.classList.add(wz);
    }
    if (performance.now() < s.flyingUntil) return;
    if (s.level === "world" && pov.altitude < 0.62 && inUS(pov.lat, pov.lng)) s.onAutoLevel("us");
    else if (s.level === "world" && pov.altitude < 0.6 && inIndia(pov.lat, pov.lng)) s.onAutoLevel("in");
    else if (s.level !== "world" && pov.altitude > 1.3) s.onAutoLevel("world");
  };
  const settleRef = useRef(settle);
  settleRef.current = settle;
  const zoomTarget = useRef({ alt: 0, until: 0 });

  useImperativeHandle(ref, () => ({
    fly(v, ms = 900) {
      const g = globeRef.current;
      if (!g) return;
      state.current.flyingUntil = performance.now() + ms + 250;
      zoomTarget.current.until = 0;
      // 세로로 긴 화면(모바일)에서는 좌우가 잘리므로 조사국 화면의 시점을 그만큼 뒤로 뺌
      const el = hostRef.current;
      const aspect = el && el.clientHeight > 0 ? el.clientWidth / el.clientHeight : 1;
      const alt = v.altitude;
      const view = alt !== undefined && aspect < 1 && alt < 1.3 ? { ...v, altitude: Math.min(1.2, alt / aspect) } : v;
      g.pointOfView(view, ms);
      window.setTimeout(() => settleRef.current(), ms + 300);
    },
    zoom(factor) {
      const g = globeRef.current;
      if (!g) return;
      const pov = g.pointOfView();
      const now = performance.now();
      const base = now < zoomTarget.current.until ? zoomTarget.current.alt : pov.altitude;
      const altitude = Math.max(0.013, Math.min(2.6, base * factor));
      zoomTarget.current = { alt: altitude, until: now + 400 };
      g.pointOfView({ lat: pov.lat, lng: pov.lng, altitude }, 300);
      window.setTimeout(() => settleRef.current(), 380);
    },
  }));

  // 최초 1회 생성
  useEffect(() => {
    const host = hostRef.current!;
    const g = new Globe(host, { animateIn: false, waitForGlobeReady: false });
    globeRef.current = g;
    // 핀 요소는 한 번만 만들어 두고 레벨이 바뀌어도 다시 쓴다
    for (const pin of ALL_PINS) {
      const el = document.createElement("button");
      el.type = "button";
      const focus = FOCUS_PIN_LABEL[pin.id];
      el.className = `pin pin-${pin.kind}${focus ? " pin-focus" : ""}${COLOCATED.has(pin.id) ? " pin-colocated" : ""}`;
      el.style.setProperty("--pin-color", focus ? KIND_HEX.ours : KIND_HEX[pin.kind]);
      el.style.pointerEvents = "auto";
      el.dataset.testid = `pin-${pin.id}`;
      el.setAttribute("aria-label", `${pin.name}, ${pin.place}`);
      const label = focus ?? pin.short;
      el.innerHTML = `${ICON_SVG[pin.kind]}<span class="pin-label ${LABEL_SIDE[pin.id] ?? ""}"><span class="t">${label}</span><span class="dist"></span></span>`;
      // 지구본이 같은 클릭을 아래 폴리곤 클릭으로 처리하지 않도록 막는다
      for (const ev of ["pointerdown", "pointerup", "mousedown", "mouseup"]) el.addEventListener(ev, (e) => e.stopPropagation());
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        state.current.onSelect(pin.id);
      });
      els.current.set(pin.id, el);
    }
    const selRegionCounty = () => {
      const pin = ALL_PINS.find((p) => p.id === state.current.selectedId);
      if (!pin?.regionId) return pin?.id === "SITE-US-06" ? "22005" : null;
      return Object.entries(COUNTY_INFO).find(([, v]) => v.region === pin.regionId)?.[0] ?? null;
    };
    const capColor = (f: any) => {
      const { kind, id } = f.properties;
      if (kind === "country") return id === "356" && state.current.level === "in" ? "#DDE6EE" : COUNTRY_PIN[id] ? "#B9CCE0" : SITE_COUNTRY[id] ? "#D5E0EA" : "#F3F2EC";
      if (kind === "state") return STATE_KO[id] ? "#BCCEE1" : "#DDE6EE";
      if (kind === "instate") return "#BCCEE1";
      const c = COUNTY_INFO[id];
      const on = selRegionCounty() === id;
      const hex = KIND_HEX[c?.kind ?? "plant"];
      return hex + (on ? "D9" : "80");
    };
    g.backgroundColor("rgba(0,0,0,0)")
      .showAtmosphere(true)
      .atmosphereColor("#7FA6BF")
      .atmosphereAltitude(0.13)
      .polygonAltitude((f: any) => (f.properties.kind === "county" ? 0.0035 : f.properties.kind === "state" || f.properties.kind === "instate" ? 0.0025 : 0.002))
      .polygonCapColor(capColor)
      .polygonSideColor(() => "rgba(0,0,0,0)")
      .polygonStrokeColor((f: any) => {
        const { kind, id } = f.properties;
        if (kind === "country") return COUNTRY_PIN[id] ? "#6F8FB0" : SITE_COUNTRY[id] ? "#93A9BE" : "#BFC5BC";
        if (kind === "state" || kind === "instate") return "#8FA6BC";
        return KIND_HEX[COUNTY_INFO[id]?.kind ?? "plant"];
      })
      .polygonsTransitionDuration(0)
      .polygonLabel((f: any) => {
        const { kind, id } = f.properties;
        if (kind === "instate") {
          const st = IN_STATE_BY_ISO[id];
          return st ? `<b>${st.name}</b> · ${st.sites}` : "";
        }
        if (kind === "country") {
          if (id === "356" && state.current.level === "in") return "";
          const pin = WORLD_PINS.find((p) => p.id === COUNTRY_PIN[id]);
          if (pin) return `<b>${pin.name}</b> · 눌러서 상세 보기`;
          const c = SITE_COUNTRY[id];
          return c ? `<b>${c.name}</b> · 본부·연구개발 ${siteCount(c.name)}곳 · 눌러서 확대` : "";
        }
        if (kind === "state") return state.current.level === "world" ? "<b>미국</b> · 눌러서 도시별로 보기" : "";
        return COUNTY_INFO[id] ? `<b>${COUNTY_INFO[id].label}</b>` : "";
      })
      .onPolygonClick((f: any) => {
        const { kind, id } = f.properties;
        if (kind === "instate") return;
        if (kind === "country" && id === "356" && state.current.level !== "world") return;
        if (kind === "country" && COUNTRY_PIN[id]) state.current.onSelect(COUNTRY_PIN[id]);
        else if (kind === "country" && SITE_COUNTRY[id]) {
          const c = SITE_COUNTRY[id];
          state.current.flyingUntil = performance.now() + 1150;
          g.pointOfView({ lat: c.lat, lng: c.lng, altitude: c.alt }, 900);
          window.setTimeout(() => settleRef.current(), 1200);
        }
        else if (kind === "state" && state.current.level === "world") state.current.onRequestLevel("us");
        else if (kind === "county") {
          const region = COUNTY_INFO[id]?.region;
          const pin = region ? US_PINS.find((p) => p.regionId === region) : id === "22005" ? US_PINS.find((p) => p.id === "SITE-US-06") : undefined;
          if (pin) state.current.onSelect(pin.id);
        }
      })
      .showPointerCursor(((type: string, d: any) => {
        if (type !== "polygon") return false;
        const { kind, id } = d.properties;
        if (kind === "country" && id === "356" && state.current.level === "in") return false;
        return kind === "county" || (kind === "country" && (!!COUNTRY_PIN[id] || !!SITE_COUNTRY[id])) || (kind === "state" && state.current.level === "world");
      }) as any)
      .htmlLat("lat")
      .htmlLng("lng")
      .htmlAltitude((m: any) => (m.type === "pin" ? 0.006 : 0.004))
      .htmlTransitionDuration(0)
      .htmlElement((m: any) => {
        if (m.type !== "pin") {
          const el = document.createElement("div");
          el.className = `geo-label ${m.type}${m.minor ? " minor" : ""}`;
          if (m.type === "sitecountry") {
            const span = document.createElement("span");
            span.className = `side-${m.side}`;
            span.textContent = m.name;
            el.appendChild(span);
          } else el.textContent = m.name;
          return el;
        }
        return els.current.get(m.pin.id)!;
      })
      .pathPoints("pts")
      .pathPointLat((p: number[]) => p[0])
      .pathPointLng((p: number[]) => p[1])
      .pathPointAlt(0.0045)
      .pathResolution(0.5)
      .pathColor(() => "#C9400C")
      .pathStroke(2.5)
      .pathDashLength(0.04)
      .pathDashGap(0.025)
      .pathDashAnimateTime(0)
      .pathTransitionDuration(0)
      .onZoom(() => settleRef.current());

    const mat = g.globeMaterial() as any;
    mat.color.set("#D2DFE6");
    mat.shininess = 4;
    const sun = new DirectionalLight(0xffffff, 0.55);
    sun.position.set(-1, 1.2, 1);
    g.lights([new AmbientLight(0xffffff, Math.PI * 0.9), sun]);
    const controls = g.controls();
    controls.minDistance = 100 * 1.013;
    controls.maxDistance = 100 * 3.7;
    controls.enablePan = false;
    g.pointOfView(VIEWS.world, 0);

    const ro = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = host;
      if (w > 0 && h > 0) g.width(w).height(h);
    });
    ro.observe(host);
    (window as any).__globe = g;

    return () => {
      ro.disconnect();
      (g as any)._destructor?.();
      host.replaceChildren();
      els.current.clear();
      globeRef.current = null;
    };
  }, []);

  // 레벨에 따라 핀 묶음 교체
  useEffect(() => {
    const g = globeRef.current;
    const host = hostRef.current;
    if (!g || !host) return;
    g.htmlElementsData(MARKERS[level]);
    g.polygonsData(POLYGONS[level]);
    host.classList.toggle("level-world", level === "world");
    host.classList.toggle("level-us", level === "us");
    host.classList.toggle("level-in", level === "in");
    host.classList.remove(...ZOOM_CLASSES, ...WZ_CLASSES);
    host.classList.add(zoomClass(level, g.pointOfView().altitude), worldZoomClass(g.pointOfView().altitude));
  }, [level]);

  // 선택 상태: 핀 강조, 직선거리 아크, 카운티 강조
  useEffect(() => {
    const g = globeRef.current;
    if (!g) return;
    const sel = ALL_PINS.find((p) => p.id === selectedId);
    const { ours, plants, ids } = distanceSet(sel?.level ?? "world");
    const targets = !sel ? [] : sel.kind === "ours" ? plants : ids.includes(sel.id) ? ours : [];
    const dist = new Map<string, number>();
    for (const t of targets) dist.set(t.id, haversineKm(sel!, t));
    els.current.forEach((el, id) => {
      el.classList.toggle("is-selected", id === selectedId);
      el.setAttribute("aria-pressed", String(id === selectedId));
      const d = el.querySelector(".dist");
      if (d) d.textContent = dist.has(id) ? `${Math.round(dist.get(id)!)}km` : "";
    });
    g.pathsData(level !== "world" && sel ? targets.map((t) => ({ pts: [[sel.lat, sel.lng], [t.lat, t.lng]] })) : []);
    g.polygonCapColor(g.polygonCapColor());
  }, [selectedId, level]);

  // 다른 탭에 있을 때는 그리기를 멈춘다
  useEffect(() => {
    const g = globeRef.current;
    if (!g) return;
    if (active) {
      g.resumeAnimation();
      const host = hostRef.current!;
      if (host.clientWidth > 0) g.width(host.clientWidth).height(host.clientHeight);
    } else g.pauseAnimation();
  }, [active]);

  return <div ref={hostRef} className="globe-host absolute inset-0" data-testid="globe" />;
});
