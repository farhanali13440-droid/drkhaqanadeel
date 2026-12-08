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
          "Dr. Khaqan Adeel, MBBS, MS Orthopedic Surgery, is a consultant orthopaedic surgeon in Gujrat. See services, clinic timings and how to book an appointment.",
      },
      { property: "og:title", content: "Dr. Khaqan Adeel | Consultant Orthopaedic Surgeon in Gujrat" },
      { property: "og:description", content: "Dr. Khaqan Adeel, MBBS, MS Orthopedic Surgery, is a consultant orthopaedic surgeon in Gujrat. See services, clinic timings and how to book an appointment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

const services = [
  { title: "Orthopaedic Consultation", description: "A clinical examination and clear advice for bone, joint and muscle problems.", image: consultationAsset, alt: "Orthopaedic consultation with Dr Khaqan reviewing a knee X-ray with a patient in Gujrat" },
  { title: "Fracture and Trauma Care", description: "Assessment and treatment planning for broken bones and other orthopaedic injuries.", image: fractureAsset, alt: "Fracture and trauma care for a patient with a blue forearm splint in Gujrat" },
  { title: "Knee and Sports Injuries", description: "Evaluation of knee pain and of injuries from sport or daily activity.", image: kneeSportsAsset, alt: "Knee and sports injury examination for an athlete by an orthopaedic doctor in Gujrat" },
  { title: "Hip and Joint Replacement", description: "Consultation for hip and other joint conditions, including when replacement may be an option.", image: hipAsset, alt: "Hip replacement implant explained to a senior patient during joint replacement consultation in Gujrat" },
  { title: "Shoulder and Upper Limb", description: "Care for shoulder, arm, elbow and other upper-limb conditions.", image: shoulderAsset, alt: "Shoulder and upper limb examination by an orthopaedic doctor in Gujrat" },
  { title: "Foot and Ankle", description: "Assessment of foot and ankle problems that affect walking and mobility.", image: footAnkleAsset, alt: "Foot and ankle examination with an ankle X-ray at an orthopaedic clinic in Gujrat" },
  { title: "Spine and Back", description: "Orthopaedic assessment of back and spine concerns.", image: spineAsset, alt: "Spine and lower back examination with a spine model and scan in Gujrat" },
  { title: "Paediatric Orthopaedics", description: "Consultation for bone and joint concerns in children.", image: paediatricAsset, alt: "Paediatric orthopaedic knee examination for a child with a parent in Gujrat" },
  { title: "Injections and Rehabilitation", description: "Treatment plans that may include injections and guidance on rehabilitation.", image: rehabilitationAsset, alt: "Knee joint injection and rehabilitation treatment at an orthopaedic clinic in Gujrat" },
];

const faqs = [
  {
    question: "How can I book an appointment with Dr. Khaqan Adeel?",
    answer: "Tap any Book an Appointment button to send a WhatsApp message, or call 03334545909. Please confirm the clinic, day and time before you travel.",
  },
  {
    question: "Where can I consult Dr. Khaqan Adeel in Gujrat?",
    answer: "Dr. Khaqan Adeel consults at two locations: Gujrat Hospital, Bhimber Road, near Aziz Bhatti Shaheed Teaching Hospital, and Bukhari Surgical Hospital, opposite Khursheed Gate, Government Zamindar College, Bhimber Road, Gujrat.",
  },
  {
    question: "What are the clinic timings?",
    answer: "Gujrat Hospital: Monday to Thursday and Saturday, 10:30 AM – 3:00 PM (Friday and Sunday off). Bukhari Surgical Hospital: daily except Sunday, 4:00 PM – 8:00 PM.",
  },
  {
    question: "Is emergency care available?",
    answer: "Emergency cover is on call 24/7 at Gujrat Hospital. In an urgent medical emergency, go to the nearest emergency department straight away rather than waiting for a reply on WhatsApp.",
  },
  {
    question: "Which problems can I discuss at a consultation?",
    answer: "Fractures and trauma, knee and sports injuries, hip and joint conditions, shoulder and upper-limb problems, foot and ankle problems, spine and back concerns, and bone and joint concerns in children.",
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
              <h1>Orthopaedic Surgeon in Gujrat <em>Clear answers for bone and joint problems.</em></h1>
              <p className="site-hero-description">
                Dr. Khaqan Adeel sees patients with fractures, knee and joint
                pain, sports injuries and back problems at two clinics in
                Gujrat. Each consultation starts with a proper examination,
                followed by a treatment plan explained in plain language.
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
              <div className="site-hero-badges">
                <div className="site-experience-card">
                  <Bone aria-hidden="true" />
                  <span><strong>14 Years</strong><small>Of experience</small></span>
                </div>
                <div className="site-patient-note"><strong>5,000+</strong><span>Patients and procedures</span></div>
              </div>
            </div>
          </div>
          <div className="site-hero-bottom-line" />
        </section>

        <section className="site-trust-section" aria-label="Qualifications and experience">
          <div className="site-container site-trust-grid">
            <div className="site-trust-item"><BadgeCheck aria-hidden="true" /><span><strong>MBBS</strong><small>Medical degree</small></span></div>
            <div className="site-trust-item"><ShieldCheck aria-hidden="true" /><span><strong>MS Orthopedic Surgery</strong><small>Postgraduate qualification</small></span></div>
            <div className="site-trust-item"><Clock3 aria-hidden="true" /><span><strong>14 Years</strong><small>Of experience</small></span></div>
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
                Dr. Khaqan Adeel is a consultant orthopaedic surgeon in Gujrat
                with 14 years of experience and more than 5,000 patients and
                procedures. He assesses and treats fractures, joint conditions
                and other bone and muscle problems that make everyday movement
                difficult.
              </p>
              <p>
                He consults at two clinics in Gujrat. At your visit he will
                listen to your concern, examine you and explain the options, so
                you know what to do next.
              </p>
              <a className="site-text-link" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Request an appointment on WhatsApp <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="site-section site-services-section" id="services">
          <div className="site-container">
            <div className="site-section-heading">
              <p className="site-section-eyebrow">ORTHOPAEDIC SERVICES</p>
              <h2>Care for bones, joints and movement</h2>
              <p>Nine areas of orthopaedic care you can discuss with Dr. Khaqan Adeel at either Gujrat clinic.</p>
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
            <div className="site-section-action">
              <p>Not sure which of these applies to you? A consultation is the place to start.</p>
              <a className="site-button-primary" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" /> Book a Consultation <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="site-section site-clinic-section" id="clinics" aria-label="Clinic locations and timings">
          <div className="site-container">
            <div className="site-section-heading">
              <p className="site-section-eyebrow">CLINICS AND TIMINGS</p>
              <h2>Two clinic locations in Gujrat</h2>
              <p>Choose the clinic and time that suit you, then confirm your appointment before you travel.</p>
            </div>
            <div className="site-clinic-cards">
              {footerClinics.map((clinic, index) => {
                const [closed, extra] = clinic.note.split(" · ");
                return (
                  <article className="site-clinic-card" key={clinic.name}>
                    <div className="site-clinic-card-top">
                      <span className="site-clinic-number">CLINIC 0{index + 1}</span>
                      <span className="site-clinic-icon"><MapPin aria-hidden="true" /></span>
                    </div>
                    <h3>{clinic.name}</h3>
                    <p className="site-clinic-address">{clinic.address}</p>
                    <dl className="site-clinic-schedule">
                      <div><dt>Days</dt><dd>{clinic.days}</dd></div>
                      <div><dt>Hours</dt><dd className="site-clinic-hours">{clinic.hours}</dd></div>
                      <div><dt>Closed</dt><dd>{closed}</dd></div>
                    </dl>
                    {extra && <p className="site-clinic-emergency"><CheckCircle2 aria-hidden="true" /> {extra}</p>}
                    <a className="site-clinic-contact" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      <MessageCircle aria-hidden="true" /> Request an appointment <ArrowUpRight aria-hidden="true" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="site-section site-steps-section">
          <div className="site-container">
            <div className="site-section-heading">
              <p className="site-section-eyebrow">HOW TO BOOK</p>
              <h2>Three simple steps to your appointment</h2>
              <p>Booking takes a few minutes by WhatsApp or phone.</p>
            </div>
            <div className="site-appointment-steps">
              <article className="site-appointment-step"><span>01</span><MessageCircle aria-hidden="true" /><h3>Message or call</h3><p>Send a WhatsApp message or call {PHONE_DISPLAY} and say you would like an appointment.</p></article>
              <article className="site-appointment-step"><span>02</span><CalendarCheck aria-hidden="true" /><h3>Confirm the details</h3><p>Agree the clinic, day and time for your visit.</p></article>
              <article className="site-appointment-step"><span>03</span><Stethoscope aria-hidden="true" /><h3>Come to the clinic</h3><p>Attend your consultation at the clinic you confirmed.</p></article>
            </div>
            <div className="site-steps-action"><a className="site-button-primary" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> Start on WhatsApp <ArrowUpRight aria-hidden="true" /></a><a className="site-button-secondary" href={PHONE_TEL_URL}><Phone aria-hidden="true" /> Call {PHONE_DISPLAY}</a></div>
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
            <p className="site-section-eyebrow">BOOK YOUR VISIT</p>
            <h2>Ready to see an orthopaedic surgeon in Gujrat?</h2>
            <p>Message or call to request an appointment with Dr. Khaqan Adeel at either clinic.</p>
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
