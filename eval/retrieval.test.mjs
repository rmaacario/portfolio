import assert from "node:assert/strict";
import test from "node:test";
import { corpus } from "../src/data/corpus.ts";
import { buildIndex, search, searchQuery } from "../src/lib/retrieval.ts";

test("a follow-up is searched together with the previous question", () => {
  assert.equal(searchQuery("Tell me more about that", "SEO tool"), "SEO tool Tell me more about that");
  assert.equal(searchQuery("Me conta mais sobre isso", "SEO"), "SEO Me conta mais sobre isso");
});

test("a new question is searched alone", () => {
  assert.equal(searchQuery("Which programming languages does Rafael use?", "SEO tool"), "Which programming languages does Rafael use?");
});

test("keyword search works when the model cannot load", async () => {
  const found = await search(await buildIndex(corpus), "Kubernetes");
  assert.ok(found.some((d) => d.id === "infrastructure"));
});
