import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, BadgeCheck, Bone, CalendarDays, MessageCircle } from "lucide-react";
import doctorPortraitAsset from "@/assets/dr-khaqan-adeel-portrait.jpeg.asset.json";
import { MobileContactBar } from "@/components/site/mobile-contact-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { APPOINTMENT_WHATSAPP_URL, PHONE_TEL_URL } from "@/lib/site-links";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Dr. Khaqan Adeel | Consultant Orthopaedic Surgeon, Gujrat" },
      {
        name: "description",
        content:
          "Meet Dr. Khaqan Adeel, Consultant Orthopaedic Surgeon at Precision Orthopaedic, Gujrat. Explore orthopaedic care, clinic timings and appointment information.",
      },
    ],
  }),
});

function HomePage() {
  return (
    <div className="site-page">
      <div className="site-topline">
        <div className="site-container site-topline-inner">
          <span>Specialist Orthopaedic Care in Gujrat</span>
          <a href={PHONE_TEL_URL}>Appointments: 03334545909</a>
        </div>
      </div>

      <SiteHeader />

      <main>
        <section className="site-hero" id="home">
          <div className="site-container site-hero-grid">
            <div className="site-hero-copy" id="about">
              <span className="site-eyebrow"><span /> PRECISION ORTHOPAEDIC · GUJRAT</span>
              <p className="site-hero-kicker">Consultant Orthopaedic Surgeon</p>
              <h1>Move with confidence.<br /><em>Live with less pain.</em></h1>
              <p className="site-hero-description">
                Specialist orthopaedic consultation and surgical care focused on
                fractures, joint conditions and helping you take informed steps
                towards better mobility.
              </p>
              <div className="site-hero-credentials">
                <span><BadgeCheck aria-hidden="true" /> MBBS, MS Orthopedic Surgery</span>
                <span><CalendarDays aria-hidden="true" /> 14 Years of Experience</span>
              </div>
              <div className="site-hero-actions">
                <a className="site-button-primary" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" /> Book an Appointment <ArrowUpRight aria-hidden="true" />
                </a>
                <a className="site-button-secondary" href="#clinics">
                  View Clinic Timings <ArrowDown aria-hidden="true" />
                </a>
              </div>
              <p className="site-hero-note">For appointments and clinic information: <a href={PHONE_TEL_URL}>03334545909</a></p>
            </div>

            <div className="site-hero-visual">
              <div className="site-portrait-frame">
                <img
                  src={doctorPortraitAsset.url}
                  alt="Dr. Khaqan Adeel, Consultant Orthopaedic Surgeon"
                  width="420"
                  height="534"
                  fetchPriority="high"
                />
              </div>
              <div className="site-experience-card">
                <Bone aria-hidden="true" />
                <span><strong>14 Years</strong><small>Clinical experience</small></span>
              </div>
              <div className="site-patient-note"><strong>5,000+</strong><span>Patients & procedures</span></div>
            </div>
          </div>
          <div className="site-hero-bottom-line" />
        </section>

        <section className="site-intro-strip" id="services" aria-label="Practice overview">
          <div className="site-container site-intro-grid">
            <div><span className="site-intro-number">01</span><span><strong>Orthopaedic Consultation</strong><small>Assessment and care planning</small></span></div>
            <div><span className="site-intro-number">02</span><span><strong>Fracture Surgery</strong><small>Specialist fracture management</small></span></div>
            <div><span className="site-intro-number">03</span><span><strong>Arthroplasty</strong><small>Joint replacement care</small></span></div>
          </div>
        </section>

        <div className="site-container site-next-phase" id="faqs">
          <p>Precision Orthopaedic · Gujrat</p>
          <h2>Explore the practice</h2>
          <span>Detailed information about the doctor, services, clinics and frequently asked questions will be added in the next homepage build step.</span>
        </div>
      </main>

      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
