import { Cache } from "./pokecache.js";
import { test, expect } from "vitest";

test.concurrent.each([
  {
    key: "https://example.com",
    val: "testdata",
    interval: 500,
  },
  {
    key: "https://example.com/path",
    val: "moretestdata",
    interval: 1000,
  },
])("Test Caching $interval ms", async ({ key, val, interval }) => {
  const cache = new Cache(interval);

  // add to cache and verify it's there
  cache.add(key, val);
  const cached = cache.get(key);
  expect(cached).toBe(val);

  // wait for cache to expire
  await new Promise((resolve) => setTimeout(resolve, interval * 3));

  // verify it's been reaped
  const reaped = cache.get(key);
  expect(reaped).toBe(undefined);

  cache.stopReapLoop();
});
