import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { MobileContactBar } from "@/components/site/mobile-contact-bar";
import {
  APPOINTMENT_WHATSAPP_URL,
  footerClinics,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  WHATSAPP_COMMUNITY_ROUTE,
} from "@/lib/site-links";

describe("homepage shared components", () => {
  it("shows the requested main navigation", () => {
    render(<SiteHeader />);
    for (const label of ["Home", "About", "Services", "Clinics and Timings", "FAQs", "Contact"]) {
      expect(screen.getAllByText(label).length).toBeGreaterThan(0);
    }
    expect(screen.getByRole("link", { name: /book appointment/i })).toHaveAttribute("href", APPOINTMENT_WHATSAPP_URL);
  });

  it("shows both clinic schedules, phone and Community link in the complete footer", () => {
    render(<SiteFooter />);
    expect(screen.getByText("Gujrat Hospital")).toBeInTheDocument();
    expect(screen.getByText("Bukhari Surgical Hospital")).toBeInTheDocument();
    expect(screen.getByText(footerClinics[0].hours)).toBeInTheDocument();
    expect(screen.getByText(footerClinics[1].hours)).toBeInTheDocument();
    expect(screen.getByText(PHONE_DISPLAY)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /join the whatsapp community/i })).toHaveAttribute("href", WHATSAPP_COMMUNITY_ROUTE);
  });

  it("provides sticky mobile Call and WhatsApp destinations", () => {
    render(<MobileContactBar />);
    expect(screen.getByRole("link", { name: /call now/i })).toHaveAttribute("href", PHONE_TEL_URL);
    expect(screen.getByRole("link", { name: /whatsapp/i })).toHaveAttribute("href", APPOINTMENT_WHATSAPP_URL);
  });
});
