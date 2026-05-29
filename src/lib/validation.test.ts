import {
  normalizePlayerTag,
  getPlayerTagError,
  isPlayerTagValid,
} from "@/lib/validation";

describe("normalizePlayerTag", () => {
  it("converts to uppercase", () => {
    expect(normalizePlayerTag("abc")).toBe("ABC");
  });

  it("strips non-alphanumeric characters", () => {
    expect(normalizePlayerTag("a!b@c#")).toBe("ABC");
  });

  it("truncates to max length", () => {
    expect(normalizePlayerTag("ABCDE")).toBe("ABCD");
  });
});

describe("getPlayerTagError", () => {
  it("returns error for empty string", () => {
    expect(getPlayerTagError("")).toBe("Name required (3-4 letters or numbers)");
  });

  it("returns error for string shorter than min length", () => {
    expect(getPlayerTagError("AB")).toBe("Name required (3-4 letters or numbers)");
  });

  it("returns undefined for valid length", () => {
    expect(getPlayerTagError("ABC")).toBeUndefined();
    expect(getPlayerTagError("ABCD")).toBeUndefined();
  });
});

describe("isPlayerTagValid", () => {
  it("returns true for valid 3-char tag", () => {
    expect(isPlayerTagValid("ABC")).toBe(true);
  });

  it("returns true for valid 4-char tag with numbers", () => {
    expect(isPlayerTagValid("AB1")).toBe(true);
  });

  it("returns false for too-short tag", () => {
    expect(isPlayerTagValid("AB")).toBe(false);
  });

  it("returns false for lowercase", () => {
    expect(isPlayerTagValid("abc")).toBe(false);
  });

  it("returns false for special characters", () => {
    expect(isPlayerTagValid("AB!")).toBe(false);
  });
});
