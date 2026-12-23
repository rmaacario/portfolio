import type { Doc } from "../data/corpus";

export type Source = Doc & { score: number };
export type Embed = (texts: string[]) => Promise<number[][]>;
export type Index = { docs: Doc[]; vectors: number[][]; owner: number[]; terms: string[][] };

const MAX_SOURCES = 6;
const MAX_ARTICLES = 3;
const MIN_COSINE = 0.2;
const MAX_GAP = 0.25;
const RRF_K = 10;

const STOPWORDS = new Set(
  `a an and are as at be by can did do does for from has have he her his how i in is it me my of on or rafael she that the their them they this to was what when where which who why with you your
  ao aos as com como da das de do dos e ela ele em eh essa esse eu foi isso ja la mais me na nas no nos o os para por qual quais que quem se sem seu sua tem um uma voce
  al con cual cuales cuando del donde el ella en es esta este fue ha hay las le lo los mas mi para quien se si son su sus tiene un una usted y`.split(/\s+/)
);

const FOLLOW_UP =
  /\b(it|its|that|this|those|these|them|more|isso|esse|essa|disso|dele|dela|deles|mais|eso|ese|esa|esto|ellos)\b/;

const normalize = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export const tokenize = (s: string) =>
  (normalize(s).match(/[a-z0-9]+/g) ?? [])
    .filter((t) => t.length > 1 && !STOPWORDS.has(t))
    .map((t) => (t.length > 4 ? t.replace(/(es|s)$/, "") : t));

const isArticle = (d: Doc) => d.tag === "Tutorial" || d.tag === "Article";

export const contextText = ({ text, links = [] }: Doc) =>
  links.length
    ? `${text}\nLinks to give the visitor: ${links.map((l) => `[${l.label}](${l.href})`).join(", ")}`
    : text;

const dot = (a: number[], b: number[]) => a.reduce((sum, x, i) => sum + x * b[i], 0);

export async function buildIndex(docs: Doc[], embed?: Embed): Promise<Index> {
  const texts: string[] = [];
  const owner: number[] = [];
  docs.forEach((d, i) => {
    for (const t of [`${d.title}. ${d.text}`, ...d.asks]) {
      texts.push(t);
      owner.push(i);
    }
  });
  return {
    docs,
    owner,
    vectors: embed ? await embed(texts) : [],
    terms: docs.map((d) => tokenize([d.title, d.text, ...d.asks].join(" "))),
  };
}

function bm25(query: string[], terms: string[][]): number[] {
  const avg = terms.reduce((n, t) => n + t.length, 0) / terms.length;
  const scores = terms.map(() => 0);
  for (const q of new Set(query)) {
    const counts = terms.map((t) => t.filter((x) => x === q).length);
    const df = counts.filter(Boolean).length;
    if (!df) continue;
    const idf = Math.log(1 + (terms.length - df + 0.5) / (df + 0.5));
    counts.forEach((tf, i) => {
      scores[i] += (idf * tf * 2.2) / (tf + 1.2 * (0.25 + (0.75 * terms[i].length) / avg));
    });
  }
  return scores;
}

const ranks = (scores: number[]) => {
  const order = scores.map((_, i) => i).sort((a, b) => scores[b] - scores[a]);
  const out: number[] = [];
  order.forEach((doc, rank) => (out[doc] = rank));
  return out;
};

export function searchQuery(question: string, previous?: string): string {
  if (!previous) return question;
  const isFollowUp = tokenize(question).length <= 1 || FOLLOW_UP.test(normalize(question));
  return isFollowUp ? `${previous} ${question}` : question;
}

export async function search(index: Index, query: string, embed?: Embed): Promise<Source[]> {
  const keyword = bm25(tokenize(query), index.terms);
  const cosine = index.docs.map(() => 0);
  if (embed && index.vectors.length) {
    const [q] = await embed([query]);
    index.vectors.forEach((v, i) => {
      cosine[index.owner[i]] = Math.max(cosine[index.owner[i]], dot(q, v));
    });
  }

  const semantic = index.vectors.length > 0;
  const best = Math.max(...cosine);
  const byCosine = ranks(cosine);
  const byKeyword = ranks(keyword);

  let articles = 0;
  return index.docs
    .map((doc, i) => ({
      doc,
      i,
      fused:
        (semantic ? 1 / (RRF_K + byCosine[i]) : 0) +
        (keyword[i] > 0 ? 1 / (RRF_K + byKeyword[i]) : 0),
    }))
    .filter(({ i }) =>
      semantic ? cosine[i] >= MIN_COSINE && cosine[i] >= best - MAX_GAP : keyword[i] > 0
    )
    .sort((a, b) => b.fused - a.fused)
    .filter(({ doc }) => !isArticle(doc) || ++articles <= MAX_ARTICLES)
    .slice(0, MAX_SOURCES)
    .map(({ doc, i }) => ({ ...doc, score: cosine[i] }));
}
