import type { Source } from "../lib/retrieval";

const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)\]]+)|\*\*([^*]+)\*\*/g;

const key = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/[/.,;:]+$/, "");

export default function AnswerText({ text, sources = [] }: { text: string; sources?: Source[] }) {
  const known = new Map(
    sources
      .flatMap((s) => [...(s.links ?? []), ...(s.href ? [{ label: s.title, href: s.href }] : [])])
      .map((l) => [key(l.href), l.href])
  );
  const parts: React.ReactNode[] = [];
  let end = 0;
  for (const m of text.matchAll(TOKEN)) {
    const [raw, label, target, url, bold] = m;
    parts.push(text.slice(end, m.index));
    end = m.index + raw.length;
    if (bold) {
      parts.push(<strong key={m.index}>{bold}</strong>);
      continue;
    }
    const href = known.get(key(target ?? url));
    const trailing = url?.match(/[.,;:]+$/)?.[0] ?? "";
    const shown = label ?? key(url);
    parts.push(
      href ? (
        <a key={m.index} href={href} target="_blank" rel="noopener">{shown}</a>
      ) : (
        shown
      ),
      trailing
    );
  }
  parts.push(text.slice(end).replace(/\[([^\]]*)(\]\([^)]*)?$/, "$1"));
  return <>{parts}</>;
}
