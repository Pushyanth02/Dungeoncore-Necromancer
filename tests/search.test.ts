import { expect, test } from "bun:test";
import { CH } from "../src/lib/story-data";
import { buildSearchIndex, search } from "../src/lib/dungeoncore/search";

const index = buildSearchIndex();
test("all titles and chapter numbers rank the requested chapter first", () => {
  expect(CH).toHaveLength(63);
  for (const [i, chapter] of CH.entries()) {
    for (const query of [chapter.title, String(chapter.n), "Ch " + String(chapter.n).padStart(2, "0")]) {
      expect(search(query, index)[0]?.chapterIdx, query).toBe(i);
    }
  }
});
