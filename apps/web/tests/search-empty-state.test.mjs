import assert from "node:assert/strict";
import test from "node:test";
import { getEmptySearchMessage } from "../src/lib/search.ts";

test("empty and whitespace-only queries show the keyword prompt", () => {
  for (const query of ["", "   ", "\t\n", "\u3000", " \u3000\t "]) {
    assert.equal(getEmptySearchMessage(query, "en"), "Enter keywords to search");
    assert.equal(getEmptySearchMessage(query, "zh"), "输入关键词搜索");
  }
});

test("non-empty trimmed queries show the no-match message", () => {
  for (const query of ["missing", "  missing  ", "\u3000词\u3000"]) {
    assert.equal(getEmptySearchMessage(query, "en"), "No matching notes");
    assert.equal(getEmptySearchMessage(query, "zh"), "没有找到相关笔记");
  }
});
