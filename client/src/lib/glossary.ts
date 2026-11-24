import raw from "@/data/glossary.json";

export type Term = { term: string; aliases: string[]; category: string; meaning: string; example: string };
export const TERMS = raw as Term[];
export const CATEGORIES = Array.from(new Set(TERMS.map((t) => t.category)));

const norm = (s: string) => s.toLowerCase().replace(/[\s·\-_.,?!'"“”‘’()]/g, "");
const isAscii = (s: string) => /^[\x20-\x7e]+$/.test(s);

type Key = { key: string; raw: string; term: Term };
const KEYS: Key[] = TERMS.flatMap((t) => [t.term, ...t.aliases].map((raw) => ({ key: norm(raw), raw, term: t }))).filter(
  (k) => k.key.length > 0,
);
const BY_KEY = new Map<string, Term>();
for (const k of KEYS) if (!BY_KEY.has(k.key)) BY_KEY.set(k.key, k.term);

// 질문에서 뜻을 묻는 말꼬리를 떼어 낸다.
const TAIL =
  /(이|가|은|는|을|를|의|이란|란)?\s*(뜻|의미|정의)?\s*(이|가|은|는)?\s*(뭐야|뭐예요|뭐에요|뭔가요|뭐지|뭔지|무엇인가요|무엇|뭐임|알려줘|알려주세요|설명해줘|설명해 주세요|설명|찾아줘|검색)?\s*$/;

export type Lookup =
  | { kind: "hit"; term: Term; via?: string }
  | { kind: "many"; terms: Term[] }
  | { kind: "none"; query: string };

export function lookup(input: string): Lookup {
  const q0 = input.trim().replace(/[?？!]+$/g, "").trim();
  if (!q0) return { kind: "none", query: input };
  const candidates = [q0, q0.replace(TAIL, "").trim()].filter(Boolean);
  for (const c of candidates) {
    const hit = BY_KEY.get(norm(c));
    if (hit) return { kind: "hit", term: hit };
  }
  // 문장 안에 용어가 들어 있는 경우: 가장 긴 용어를 고른다.
  const nq = norm(q0);
  const inside = KEYS.filter((k) => k.key.length >= 2 && nq.includes(k.key) && (!isAscii(k.raw) || asciiBoundary(q0, k.raw))).sort(
    (a, b) => b.key.length - a.key.length,
  );
  if (inside.length) return { kind: "hit", term: inside[0].term, via: inside[0].raw };
  // 부분 일치
  const core = norm(candidates[candidates.length - 1] || q0);
  if (core.length >= 2 || (core.length === 1 && !isAscii(core))) {
    const seen = new Set<Term>();
    for (const k of KEYS) if (k.key.includes(core)) seen.add(k.term);
    if (core.length >= 2) for (const t of TERMS) if (norm(t.meaning).includes(core)) seen.add(t);
    const terms = Array.from(seen).slice(0, 8);
    if (terms.length === 1) return { kind: "hit", term: terms[0] };
    if (terms.length > 1) return { kind: "many", terms };
  }
  return { kind: "none", query: q0 };
}

function asciiBoundary(text: string, word: string): boolean {
  const lower = text.toLowerCase();
  const w = word.toLowerCase();
  let i = lower.indexOf(w);
  while (i !== -1) {
    const before = lower[i - 1];
    const after = lower[i + w.length];
    if (!(before && /[a-z0-9]/.test(before)) && !(after && /[a-z0-9]/.test(after))) return true;
    i = lower.indexOf(w, i + 1);
  }
  return false;
}

// 본문 자동 밑줄용. 너무 흔한 말은 제외한다.
const SKIP = new Set(["법인", "연결", "모듈", "지분", "생산", "투자", "관세", "협력사", "시급", "내장재", "미확인", "연식", "전기차", "하이브리드", "카운티", "증설", "메타플랜트", "HMMA", "HMGMA", "HATCI", "HKMC", "HPLS", "HL-GA", "HMA", "HMNA", "교대", "재단", "관세"].map(norm));
const MARK_KEYS = KEYS.filter((k) => k.key.length >= 2 && !SKIP.has(k.key) && k.raw.length >= 2).sort((a, b) => b.raw.length - a.raw.length);

export type Piece = string | { text: string; term: Term };

export function markTerms(text: string, max = 3): Piece[] {
  const found: { start: number; end: number; term: Term }[] = [];
  const used = new Set<Term>();
  const lower = text.toLowerCase();
  for (const k of MARK_KEYS) {
    if (found.length >= max) break;
    if (used.has(k.term)) continue;
    const w = k.raw.toLowerCase();
    let i = lower.indexOf(w);
    while (i !== -1) {
      const end = i + w.length;
      const ascii = isAscii(k.raw);
      const before = lower[i - 1];
      const after = lower[end];
      const okBoundary = !ascii || (!(before && /[a-z0-9]/.test(before)) && !(after && /[a-z0-9]/.test(after)));
      const overlaps = found.some((f) => i < f.end && end > f.start);
      if (okBoundary && !overlaps) {
        found.push({ start: i, end, term: k.term });
        used.add(k.term);
        break;
      }
      i = lower.indexOf(w, i + 1);
    }
  }
  if (!found.length) return [text];
  found.sort((a, b) => a.start - b.start);
  const out: Piece[] = [];
  let pos = 0;
  for (const f of found) {
    if (f.start > pos) out.push(text.slice(pos, f.start));
    out.push({ text: text.slice(f.start, f.end), term: f.term });
    pos = f.end;
  }
  if (pos < text.length) out.push(text.slice(pos));
  return out;
}

export function related(term: Term, n = 3): Term[] {
  const same = TERMS.filter((t) => t.category === term.category && t !== term);
  const idx = TERMS.indexOf(term);
  return same.sort((a, b) => Math.abs(TERMS.indexOf(a) - idx) - Math.abs(TERMS.indexOf(b) - idx)).slice(0, n);
}
