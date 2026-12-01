import { describe, expect, test } from "bun:test";
import { isRedirectSource } from "./redirects";

describe("redirect source matching", () => {
  test.each([
    ["/journal/:slug*", "/journal", true],
    ["/journal/:slug*", "/journal/archive/entry", true],
    ["/journal/:slug+", "/journal", false],
    ["/journal/:slug+", "/journal/archive/entry", true],
    ["/journal/:year(\\d{4})", "/journal/2026", true],
    ["/journal/:year(\\d{4})", "/journal/archive", false],
    ["/old-page", "/OLD-PAGE/", true],
    ["/old(", "/old(", true],
  ])("%s against %s returns %j", (source, pathname, expected) => {
    expect(isRedirectSource(pathname, [source])).toBe(expected);
  });
});
