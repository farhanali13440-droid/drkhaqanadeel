import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Bone,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";
import heroConsultationAsset from "@/assets/orthopaedic-surgeon-gujrat-dr-khaqan-adeel.jpg.asset.json";
import aboutDoctorAsset from "@/assets/dr-khaqan-adeel-orthopaedic-surgeon-gujrat.jpg.asset.json";
import consultationAsset from "@/assets/orthopaedic-consultation-gujrat.jpg.asset.json";
import fractureAsset from "@/assets/fracture-trauma-care-gujrat.jpg.asset.json";
import kneeSportsAsset from "@/assets/knee-sports-injuries-treatment-gujrat.jpg.asset.json";
import hipAsset from "@/assets/hip-joint-replacement-gujrat.jpg.asset.json";
import shoulderAsset from "@/assets/shoulder-upper-limb-care-gujrat.jpg.asset.json";
import footAnkleAsset from "@/assets/foot-ankle-care-gujrat.jpg.asset.json";
import spineAsset from "@/assets/spine-back-care-gujrat.jpg.asset.json";
import paediatricAsset from "@/assets/paediatric-orthopaedics-gujrat.jpg.asset.json";
import rehabilitationAsset from "@/assets/joint-injections-rehabilitation-gujrat.jpg.asset.json";
import { MobileContactBar } from "@/components/site/mobile-contact-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import {
  APPOINTMENT_WHATSAPP_URL,
  footerClinics,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
} from "@/lib/site-links";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () => ({
    meta: [
      { title: "Dr. Khaqan Adeel | Consultant Orthopaedic Surgeon in Gujrat" },
      {
        name: "description",
        content:
          "Consult Dr. Khaqan Adeel, MBBS, MS Orthopedic Surgery, Consultant Orthopaedic Surgeon in Gujrat. Explore orthopaedic services, clinic timings and appointment options.",
      },
      { property: "og:title", content: "Dr. Khaqan Adeel | Consultant Orthopaedic Surgeon in Gujrat" },
      { property: "og:description", content: "Consult Dr. Khaqan Adeel, MBBS, MS Orthopedic Surgery, Consultant Orthopaedic Surgeon in Gujrat. Explore orthopaedic services, clinic timings and appointment options." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const services = [
  { title: "Orthopaedic Consultation", description: "Clinical assessment and guidance for bone, joint and muscle concerns.", image: consultationAsset, alt: "Orthopaedic consultation with Dr Khaqan reviewing a knee X-ray with a patient in Gujrat" },
  { title: "Fracture and Trauma Care", description: "Assessment and treatment planning for fractures and orthopaedic injuries.", image: fractureAsset, alt: "Fracture and trauma care for a patient with a blue forearm splint in Gujrat" },
  { title: "Knee and Sports Injuries", description: "Evaluation of knee pain and injuries related to sports and activity.", image: kneeSportsAsset, alt: "Knee and sports injury examination for an athlete by an orthopaedic doctor in Gujrat" },
  { title: "Hip and Joint Replacement", description: "Consultation for hip and other joint conditions, including replacement options.", image: hipAsset, alt: "Hip replacement implant explained to a senior patient during joint replacement consultation in Gujrat" },
  { title: "Shoulder and Upper Limb", description: "Care for shoulder, arm, elbow and upper-limb conditions.", image: shoulderAsset, alt: "Shoulder and upper limb examination by an orthopaedic doctor in Gujrat" },
  { title: "Foot and Ankle", description: "Assessment of foot, ankle and related mobility concerns.", image: footAnkleAsset, alt: "Foot and ankle examination with an ankle X-ray at an orthopaedic clinic in Gujrat" },
  { title: "Spine and Back", description: "Orthopaedic assessment for back and spine-related concerns.", image: spineAsset, alt: "Spine and lower back examination with a spine model and scan in Gujrat" },
  { title: "Paediatric Orthopaedics", description: "Orthopaedic consultation for bone and joint concerns in children.", image: paediatricAsset, alt: "Paediatric orthopaedic knee examination for a child with a parent in Gujrat" },
  { title: "Injections and Rehabilitation", description: "Treatment planning that may include injections and rehabilitation guidance.", image: rehabilitationAsset, alt: "Knee joint injection and rehabilitation treatment at an orthopaedic clinic in Gujrat" },
];

const faqs = [
  {
    question: "How can I book an appointment with Dr. Khaqan Adeel?",
    answer: "You can request an appointment through WhatsApp using the Book an Appointment button, or call 03334545909 for appointment and clinic information.",
  },
  {
    question: "Where can I consult Dr. Khaqan Adeel in Gujrat?",
    answer: "Consultations are available at Gujrat Hospital on Bhimber Road and Bukhari Surgical Hospital, opposite Khursheed Gate near Government Zamindar College. Please check the clinic timings on this page before visiting.",
  },
  {
    question: "What are the clinic timings?",
    answer: "Gujrat Hospital: Monday to Thursday and Saturday, 10:30 AM to 3:00 PM. Bukhari Surgical Hospital: 4:00 PM to 8:00 PM daily except Sunday.",
  },
  {
    question: "Is emergency consultation available?",
    answer: "Emergency availability is on call 24/7 at Gujrat Hospital. For urgent medical emergencies, seek immediate emergency care and call the appointment number for clinic information.",
  },
  {
    question: "Which orthopaedic conditions can I discuss during a consultation?",
    answer: "You can discuss fractures and trauma, knee and sports injuries, hip and joint conditions, shoulder and upper-limb concerns, foot and ankle problems, spine and back concerns, and paediatric orthopaedic issues.",
  },
];

export function HomePage() {
  return (
    <div className="site-page">
      <div className="site-topline">
        <div className="site-container site-topline-inner">
          <span>Specialist Orthopaedic Care in Gujrat</span>
          <a href={PHONE_TEL_URL}>Appointments: {PHONE_DISPLAY}</a>
        </div>
      </div>

      <SiteHeader />

      <main>
        <section className="site-hero" id="home">
          <div className="site-container site-hero-grid">
            <div className="site-hero-copy">
              <span className="site-eyebrow"><span /> CONSULTANT ORTHOPAEDIC SURGEON · GUJRAT</span>
              <p className="site-hero-kicker">Dr. Khaqan Adeel · MBBS, MS Orthopedic Surgery</p>
              <h1>Orthopaedic Surgeon in Gujrat.<br /><em>Care that keeps you moving.</em></h1>
              <p className="site-hero-description">
                Expert orthopaedic OPD consultation and surgical care for fracture
                surgery, joint replacement, knee pain and sports injuries. Get a
                clear assessment and treatment plan from an experienced surgeon.
              </p>
              <div className="site-hero-credentials">
                <span><BadgeCheck aria-hidden="true" /> MBBS, MS Orthopedic Surgery</span>
                <span><CalendarCheck aria-hidden="true" /> 14 Years of Experience</span>
              </div>
              <div className="site-hero-actions">
                <a className="site-button-primary" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden="true" /> Book an Appointment <ArrowUpRight aria-hidden="true" />
                </a>
                <a className="site-button-secondary" href={PHONE_TEL_URL}>
                  <Phone aria-hidden="true" /> Call {PHONE_DISPLAY}
                </a>
              </div>
              <p className="site-hero-note">Two clinic locations in Gujrat · Emergency on call 24/7 at Gujrat Hospital</p>
            </div>

            <div className="site-hero-visual">
              <div className="site-portrait-frame">
                <img
                  src={heroConsultationAsset.url}
                  alt="Dr Khaqan Adeel orthopaedic surgeon consulting a patient in Gujrat"
                  width="1600"
                  height="900"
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

        <section className="site-trust-section" aria-label="Qualifications and experience">
          <div className="site-container site-trust-grid">
            <div className="site-trust-item"><BadgeCheck aria-hidden="true" /><span><strong>MBBS</strong><small>Medical qualification</small></span></div>
            <div className="site-trust-item"><ShieldCheck aria-hidden="true" /><span><strong>MS Orthopedic Surgery</strong><small>Postgraduate qualification</small></span></div>
            <div className="site-trust-item"><Clock3 aria-hidden="true" /><span><strong>14 Years</strong><small>Professional experience</small></span></div>
            <div className="site-trust-item"><Users aria-hidden="true" /><span><strong>5,000+</strong><small>Patients and procedures</small></span></div>
          </div>
        </section>

        <section className="site-section site-about-section" id="about">
          <div className="site-container site-about-grid">
            <div className="site-about-mark">
              <img src={aboutDoctorAsset.url} alt="Dr Khaqan Adeel consultant orthopaedic surgeon in Gujrat" width="1112" height="1415" loading="lazy" decoding="async" />
              <span>PRECISION<br />ORTHOPAEDIC</span>
            </div>
            <div className="site-section-copy">
              <p className="site-section-eyebrow">ABOUT THE DOCTOR</p>
              <h2>Meet Dr. Khaqan Adeel</h2>
              <p className="site-section-lead">Consultant Orthopaedic Surgeon · MBBS, MS Orthopedic Surgery</p>
              <p>
                Dr. Khaqan Adeel provides orthopaedic consultation and surgical
                care in Gujrat. With 14 years of experience and more than 5,000
                patients and procedures, his practice focuses on the assessment
                and management of fractures, joint conditions and orthopaedic
                concerns that affect everyday movement.
              </p>
              <p>
                Patients can consult at two locations in Gujrat for orthopaedic
                assessment, treatment guidance and care planning.
              </p>
              <a className="site-text-link" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Request an appointment <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="site-section site-services-section" id="services">
          <div className="site-container">
            <div className="site-section-heading">
              <p className="site-section-eyebrow">ORTHOPAEDIC SERVICES</p>
              <h2>Care for bones, joints and movement</h2>
              <p>Explore the orthopaedic concerns you can discuss during a consultation.</p>
            </div>
            <div className="site-services-grid">
              {services.map(({ title, description, image, alt }, index) => (
                <article className="site-service-card" key={title}>
                  <img className="site-service-image" src={image.url} alt={alt} width="1200" height="675" loading="lazy" decoding="async" />
                  <div className="site-service-copy">
                    <span className="site-service-index">{String(index + 1).padStart(2, "0")}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-clinic-section" id="clinics" aria-label="Clinic locations and timings">
          <div className="site-container">
            <div className="site-section-heading">
              <p className="site-section-eyebrow">VISIT THE CLINIC</p>
              <h2>Two clinic locations in Gujrat</h2>
              <p>Choose the clinic location that suits your visit and confirm details before travelling.</p>
            </div>
            <div className="site-clinic-cards">
              {footerClinics.map((clinic, index) => (
                <article className="site-clinic-card" key={clinic.name}>
                  <div className="site-clinic-card-top">
                    <span className="site-clinic-number">0{index + 1}</span>
                    <span className="site-clinic-icon"><MapPin aria-hidden="true" /></span>
                  </div>
                  <h3>{clinic.name}</h3>
                  <p className="site-clinic-address">{clinic.address}</p>
                  <div className="site-clinic-timing">
                    <Clock3 aria-hidden="true" />
                    <div><small>Clinic days</small><strong>{clinic.days}</strong></div>
                  </div>
                  <div className="site-clinic-hours">{clinic.hours}</div>
                  <p className="site-clinic-note">{clinic.note}</p>
                  {index === 0 && <p className="site-clinic-emergency"><CheckCircle2 aria-hidden="true" /> Emergency on call 24/7</p>}
                  <a className="site-clinic-contact" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Ask about an appointment <ArrowUpRight aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="site-section site-steps-section">
          <div className="site-container">
            <div className="site-section-heading">
              <p className="site-section-eyebrow">YOUR APPOINTMENT</p>
              <h2>Three simple steps to get started</h2>
              <p>Contact the clinic before your visit to confirm appointment details.</p>
            </div>
            <div className="site-appointment-steps">
              <article className="site-appointment-step"><span>01</span><MessageCircle aria-hidden="true" /><h3>Send a WhatsApp message</h3><p>Tell us you would like to request an orthopaedic appointment.</p></article>
              <article className="site-appointment-step"><span>02</span><CalendarCheck aria-hidden="true" /><h3>Confirm your visit</h3><p>Check the clinic location, day and available appointment details.</p></article>
              <article className="site-appointment-step"><span>03</span><Stethoscope aria-hidden="true" /><h3>Visit the clinic</h3><p>Attend your consultation at the confirmed clinic location.</p></article>
            </div>
            <div className="site-steps-action"><a className="site-button-primary" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Start on WhatsApp <ArrowUpRight aria-hidden="true" /></a></div>
          </div>
        </section>

        <section className="site-section site-faq-section" id="faqs">
          <div className="site-container site-faq-container">
            <div className="site-section-heading">
              <p className="site-section-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
              <h2>Helpful information before your visit</h2>
            </div>
            <div className="site-faq-list">
              {faqs.map((faq, index) => (
                <details className="site-faq-item" key={faq.question} open={index === 0}>
                  <summary><span>{faq.question}</span><span className="site-faq-toggle"><ArrowDown aria-hidden="true" /></span></summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="site-final-cta">
          <div className="site-container site-final-cta-inner">
            <p className="site-section-eyebrow">TAKE THE NEXT STEP</p>
            <h2>Ready to discuss your orthopaedic concern?</h2>
            <p>Request an appointment with Dr. Khaqan Adeel at one of the Gujrat clinic locations.</p>
            <div className="site-final-cta-actions">
              <a className="site-button-light" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> Book on WhatsApp <ArrowUpRight aria-hidden="true" /></a>
              <a className="site-button-outline-light" href={PHONE_TEL_URL}><Phone aria-hidden="true" /> Call {PHONE_DISPLAY}</a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <MobileContactBar />
    </div>
  );
}
