import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/site/site-header";

const currentLocation = vi.hoisted(() => ({ pathname: "/" }));

vi.mock("@tanstack/react-router", () => ({
  useLocation: ({ select }: { select: (location: { pathname: string }) => unknown }) => select(currentLocation),
}));

afterEach(cleanup);

describe("header location selection", () => {
  it("reads pathname directly from the location and keeps homepage anchors local", () => {
    currentLocation.pathname = "/";
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "#about");
  });

  it("returns article visitors to the homepage section", () => {
    currentLocation.pathname = "/blog/ghutnon-ka-dard-wajuhat-ilaj-gujrat";
    render(<SiteHeader />);
    expect(screen.getByRole("link", { name: "About" })).toHaveAttribute("href", "/#about");
  });
});