import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { MobileContactBar } from "@/components/site/mobile-contact-bar";
import { HomePage } from "@/routes/index";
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


describe("completed homepage content", () => {
  it("renders the requested doctor profile, credentials and all orthopaedic services", () => {
    render(<HomePage />);
    expect(screen.getByRole("heading", { name: /expert orthopaedic care/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /meet dr\. khaqan adeel/i })).toBeInTheDocument();
    expect(screen.getByText("MBBS")).toBeInTheDocument();
    expect(screen.getByText("MS Orthopedic Surgery")).toBeInTheDocument();
    expect(screen.getAllByText(/14 Years/).length).toBeGreaterThan(0);
    expect(screen.getAllByText("5,000+").length).toBeGreaterThan(0);

    for (const service of [
      "Orthopaedic Consultation",
      "Fracture and Trauma Care",
      "Knee and Sports Injuries",
      "Hip and Joint Replacement",
      "Shoulder and Upper Limb",
      "Foot and Ankle",
      "Spine and Back",
      "Paediatric Orthopaedics",
      "Injections and Rehabilitation",
    ]) {
      expect(screen.getByRole("heading", { name: service })).toBeInTheDocument();
    }
  });

  it("renders both exact clinic schedules, appointment steps, FAQs and final contact actions", () => {
    render(<HomePage />);
    expect(screen.getAllByText("Bhimber Road, near Aziz Bhatti Shaheed Teaching Hospital, Gujrat").length).toBeGreaterThan(0);
    expect(screen.getByText("Monday to Thursday and Saturday")).toBeInTheDocument();
    expect(screen.getAllByText("10:30 AM – 3:00 PM").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Opposite Khursheed Gate, Government Zamindar College, Bhimber Road, Gujrat").length).toBeGreaterThan(0);
    expect(screen.getByText("Daily except Sunday")).toBeInTheDocument();
    expect(screen.getAllByText("4:00 PM – 8:00 PM").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Emergency on call 24\/7/).length).toBeGreaterThan(0);
    expect(screen.getByRole("heading", { name: /three simple steps/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /helpful information before your visit/i })).toBeInTheDocument();
    expect(screen.getByText(/How can I book an appointment with Dr\. Khaqan Adeel\?/)).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /book on whatsapp/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole("link", { name: /call 03334545909/i }).length).toBeGreaterThan(0);
  });
});
