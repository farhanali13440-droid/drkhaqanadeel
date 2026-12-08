import { describe, expect, it } from "vitest";
import { clinics } from "@/lib/clinics";
import { APPOINTMENT_WHATSAPP_LINK, WHATSAPP_COMMUNITY_LINK } from "@/routes/whatsapp-community";

describe("WhatsApp destinations", () => {
  it("uses the supplied WhatsApp community invite", () => {
    expect(WHATSAPP_COMMUNITY_LINK).toBe("https://chat.whatsapp.com/GvFgmZBoS0E9OvmuqqROZU");
  });
  it("directs appointments to the supplied number and message", () => {
    expect(APPOINTMENT_WHATSAPP_LINK).toBe("https://wa.me/923334545909?text=Assalamualaikum%2C%20mujhe%20Dr%20Khaqan%20Adeel%20se%20appointment%20ki%20maloomat%20chahiye");
  });
});
describe("Clinic schedules", () => {
  it("opens Gujrat Hospital Monday through Thursday and Saturday from 10:30 AM to 3 PM", () => {
    const clinic = clinics.find(item => item.name === "Gujrat Hospital");
    expect(clinic?.days).toEqual([1, 2, 3, 4, 6]);
    expect(clinic?.start).toBe("10:30 AM");
    expect(clinic?.end).toBe("3:00 PM");
  });
  it("offers 24-hour emergency on call at Gujrat Hospital", () => {
    expect(clinics.find(item => item.name === "Gujrat Hospital")?.emergency24Hours).toBe(true);
  });
  it("opens Bukhari Surgical Hospital every day except Sunday from 4 PM to 8 PM", () => {
    const clinic = clinics.find(item => item.name === "Bukhari Surgical Hospital");
    expect(clinic?.days).toEqual([1, 2, 3, 4, 5, 6]);
    expect(clinic?.start).toBe("4:00 PM");
    expect(clinic?.end).toBe("8:00 PM");
  });
});