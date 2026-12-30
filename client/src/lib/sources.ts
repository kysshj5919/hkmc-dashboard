import raw from "@/data/sources.json";

export type SourceScope = "world" | "us" | "in" | "both";
export type Source = { key: string; title: string; url: string; group: string; scope: SourceScope; /** 다른 범위에서도 쓰는 출처 */ also?: string[]; short: string };

function shorten(title: string, group: string): string {
  if (group === "KOTRA") {
    const m = title.match(/\(([^,()]+?무역관)[^,]*,\s*(\d{4}-\d{2})/);
    return m ? `KOTRA ${m[1]} ${m[2]}` : "KOTRA";
  }
  return title.replace(/\s*\([^)]*\)\s*$/, "");
}

export const SOURCES: Record<string, Source> = Object.fromEntries(
  Object.entries(raw as Record<string, { title: string; url: string; group: string; scope: SourceScope; also?: string[]; short?: string }>).map(([key, v]) => [
    key,
    { key, ...v, short: v.short ?? shorten(v.title, v.group) },
  ]),
);
export const SOURCE_GROUPS = ["KOTRA", "회사 공시·공식 자료", "정부·공공기관"];
