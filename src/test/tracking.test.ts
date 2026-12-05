import { describe, expect, it } from "vitest";
import { isCountedHost, readUtm } from "@/lib/tracking";

describe("Anonymous counting", () => {
  it("keeps only the three UTM values from the page address", () => {
    expect(readUtm("?utm_source=facebook&utm_medium=cpc&utm_campaign=gujrat&fbclid=abc&phone=03001234567&name=Ali")).toEqual({
      utm_source: "facebook",
      utm_medium: "cpc",
      utm_campaign: "gujrat",
    });
  });
  it("records empty UTM values when the address has none", () => {
    expect(readUtm("")).toEqual({ utm_source: "", utm_medium: "", utm_campaign: "" });
  });
  it("cuts UTM values to 100 characters", () => {
    expect(readUtm(`?utm_source=${"a".repeat(300)}`).utm_source).toHaveLength(100);
  });
  it("counts the published site but not editor previews or local runs", () => {
    expect(isCountedHost("drkhaqanadeel.lovable.app")).toBe(true);
    expect(isCountedHost("www.example.com")).toBe(true);
    expect(isCountedHost("id-preview--dad66321-2464-47ed-8e63-9abe30138582.lovable.app")).toBe(false);
    expect(isCountedHost("preview--drkhaqanadeel.lovable.app")).toBe(false);
    expect(isCountedHost("dad66321-2464-47ed-8e63-9abe30138582.lovableproject.com")).toBe(false);
    expect(isCountedHost("localhost")).toBe(false);
  });
});
