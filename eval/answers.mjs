import { readFileSync } from "node:fs";
import { pipeline } from "@huggingface/transformers";
import { corpus } from "../src/data/corpus.ts";
import { buildIndex, contextText, search } from "../src/lib/retrieval.ts";

const endpoint = readFileSync(".env", "utf8").match(/PUBLIC_CHAT_ENDPOINT=(\S+)/)[1];
const questions = JSON.parse(readFileSync(new URL("./links.json", import.meta.url), "utf8"));
const extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "q8" });
const embed = async (texts) => (await extractor(texts, { pooling: "mean", normalize: true })).tolist();
const index = await buildIndex(corpus, embed);

const results = await Promise.all(
  questions.map(async ({ q, link }) => {
    const found = await search(index, q, embed);
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: "http://localhost:4321" },
      body: JSON.stringify({ question: q, contexts: found.map((d) => ({ title: d.title, text: contextText(d) })) }),
    });
    const answer = await res.text();
    const known = found.flatMap((d) => d.links ?? []).map((l) => l.href);
    const urls = [...answer.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]);
    return { q, answer, ok: urls.includes(link), unknown: urls.filter((u) => !known.includes(u)) };
  })
);
for (const { q, answer, ok, unknown } of results) {
  console.log(`${ok ? "ok" : "NO LINK"} | ${q}\n${answer}${unknown.length ? `\nunknown: ${unknown}` : ""}\n`);
}
console.log(`answers with the right link: ${results.filter((r) => r.ok).length}/${results.length}`);
