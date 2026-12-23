import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pipeline } from "@huggingface/transformers";
import { corpus } from "../src/data/corpus.ts";
import { buildIndex, search } from "../src/lib/retrieval.ts";

const BASELINE = "87d53f0";
const questions = JSON.parse(readFileSync(new URL("./questions.json", import.meta.url), "utf8"));
const extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "q8" });
const embed = async (texts) => (await extractor(texts, { pooling: "mean", normalize: true })).tolist();

const file = join(mkdtempSync(join(tmpdir(), "corpus-")), "corpus.ts");
writeFileSync(file, execSync(`git show ${BASELINE}:src/data/corpus.ts`));
const { corpus: oldCorpus } = await import(file);
const oldVectors = await embed(oldCorpus.map((d) => `${d.title}. ${d.text}`));
const before = async (q) => {
  const [v] = await embed([q]);
  return oldCorpus
    .map((d, i) => ({ id: d.id, score: oldVectors[i].reduce((s, x, j) => s + x * v[j], 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4);
};

const index = await buildIndex(corpus, embed);
const after = (q) => search(index, q, embed);

for (const [name, run] of [["before", before], ["after", after]]) {
  let found = 0, first = 0, rejected = 0, sources = 0;
  const relevant = questions.filter((x) => x.ids.length);
  for (const { q, ids } of questions) {
    const got = await run(q);
    if (!ids.length) {
      rejected += got.length === 0;
      if (got.length && name === "after") console.log("  off-topic:", q, got.map((d) => `${d.id} ${d.score.toFixed(2)}`));
      continue;
    }
    sources += got.length;
    const hit = got.some((d) => ids.includes(d.id));
    found += hit;
    first += ids.includes(got[0]?.id);
    if (!hit && name === "after") console.log("  missed:", q, got.map((d) => `${d.id} ${d.score.toFixed(2)}`));
  }
  const n = relevant.length;
  console.log(`${name}: found ${found}/${n}, first ${first}/${n}, off-topic rejected ${rejected}/${questions.length - n}, sources per question ${(sources / n).toFixed(1)}`);
}

const links = JSON.parse(readFileSync(new URL("./links.json", import.meta.url), "utf8"));
let right = 0;
for (const { q, ids, link } of links) {
  const got = await after(q);
  const ok = got.some((d) => ids.includes(d.id) && d.links?.some((l) => l.href === link));
  right += ok;
  if (!ok) console.log("  no link:", q, got.map((d) => `${d.id} ${d.score.toFixed(2)}`));
}
console.log(`links: right link available ${right}/${links.length}`);
