import { describe, expect, it } from "vitest";
import { readUtm } from "@/lib/tracking";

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
});
