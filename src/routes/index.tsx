export const WHATSAPP_COMMUNITY_LINK = "https://chat.whatsapp.com/GvFgmZBoS0E9OvmuqqROZU";

import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, Clock3, MapPin, MessageCircle, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { clinics } from "@/lib/clinics";
import { isCountedHost, readUtm, type EventType } from "@/lib/tracking";
import { recordEvent } from "@/lib/tracking.functions";
import kneeAsset from "@/assets/orthopaedic-knee.webp.asset.json";
import doctorPortraitAsset from "@/assets/dr-khaqan-adeel-portrait.jpeg.asset.json";
import symbolAsset from "@/assets/dr-khaqan-symbol-complete.webp.asset.json";
import jointCareAsset from "@/assets/supplied-card1-bone-joint-tips.jpg.asset.json";
import clinicUpdatesAsset from "@/assets/supplied-card2-opd-timings.jpg.asset.json";
import kneeAwarenessAsset from "@/assets/supplied-card3-fracture-knee-arthritis.jpg.asset.json";
import visitGuidanceAsset from "@/assets/supplied-card4-appointment-guidance.jpg.asset.json";

export const APPOINTMENT_WHATSAPP_LINK = "https://wa.me/923334545909?text=Assalamualaikum%2C%20mujhe%20Dr%20Khaqan%20Adeel%20se%20appointment%20ki%20maloomat%20chahiye";

const title = "Dr. Khaqan Adeel WhatsApp Community | Precision Orthopaedic Gujrat";
const description = "Dr. Khaqan Adeel ki WhatsApp Community join karein. Gujrat mein haddi, joron, knee pain aur fracture care ki useful maloomat, OPD timings aur clinic updates hasil karein.";
export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

// Counts one anonymous event; a failed count never blocks the page or the WhatsApp link.
function useCountEvent() {
  const record = useServerFn(recordEvent);
  return (event_type: EventType) => {
    if (!isCountedHost(window.location.hostname)) return;
    void record({ data: { event_type, ...readUtm(window.location.search) } }).catch(() => undefined);
  };
}

export function JoinButton({ small = false, className = "" }: { small?: boolean; className?: string }) {
  const countEvent = useCountEvent();
  return <Button asChild variant="whatsapp" size="touch" className={className}><a href={WHATSAPP_COMMUNITY_LINK} target="_blank" rel="noopener noreferrer" onClick={() => countEvent("join_click")}><MessageCircle aria-hidden="true" />{small ? "Join Karein" : "WhatsApp Community Join Karein"}{!small && <ArrowRight aria-hidden="true" />}</a></Button>;
}

const benefits = [
  { image: jointCareAsset.url, alt: "Haddi aur joron ki sehat ke liye bahar stretching karta shakhs", title: "Haddi aur joron ki sehat ke easy tips", detail: "Rozmarra zindagi mein behtar bone & joint care." },
  { image: clinicUpdatesAsset.url, alt: "Clinic desk par calendar aur ghari", title: "OPD timings aur clinic updates", detail: "Clinic ki zaroori maloomat, ek hi jagah." },
  { image: kneeAwarenessAsset.url, alt: "Fracture, knee pain aur arthritis ki awareness ke liye knee model aur X-ray", title: "Fracture, knee pain aur arthritis awareness", detail: "Simple alfaaz mein useful medical maloomat." },
  { image: visitGuidanceAsset.url, alt: "Appointment ki tayyari ke liye patient ko guidance deti doctor", title: "Appointment se pehle zaroori guidance", detail: "Apni clinic visit ke liye behtar tayyari." },
];
const focusAreas = ["Fracture Surgery", "Joint Replacement", "Knee & Sports Injuries", "Shoulder Pain", "Back & Neck Pain", "Paediatric Orthopaedics"];
const faqs = [
  { question: "Community kaise join karoon?", answer: "Upar diye gaye green button par click karein aur WhatsApp par community join kar lein." },
  { question: "Kya main appointment bhi le sakta/sakti hoon?", answer: "Ji haan, appointment ke liye WhatsApp number 03334545909 par message karein." },
  { question: "Emergency mein kya karoon?", answer: "Emergency ki surat mein WhatsApp reply ka intezar na karein, foran qareebi hospital/emergency se rabta karein." },
];

function Index() {
  const countEvent = useCountEvent();
  const counted = useRef(false);
  useEffect(() => {
    if (counted.current) return;
    counted.current = true;
    countEvent("page_view");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return <>
    <div className="announcement-banner"><div className="page-container">Gujrat aur us ke aas paas ke shehron ke rehne walon ke liye khushkhabri!</div></div>
    <header className="topbar"><div className="page-container topbar-inner">
      <a href="#" className="brand" aria-label="Precision Orthopaedic home"><img className="brand-symbol" src={symbolAsset.url} alt="" width="64" height="64" /><span><span className="brand-name">Dr. Khaqan Adeel</span><span className="brand-subtitle">Precision Orthopaedic · Gujrat</span></span></a>
      <nav className="nav-links" aria-label="Page sections"><a href="#community">Community</a><a href="#doctor">Doctor</a><a href="#clinics">Clinic Timings</a></nav>
      <JoinButton small />
    </div></header>
    <main>
      <section className="hero">
        <img className="hero-image" src={kneeAsset.url} alt="Knee joint ki medical anatomy illustration" width="1672" height="940" fetchPriority="high" />
        <div className="page-container hero-inner"><div className="hero-copy">
          <div className="eyebrow"><MapPin aria-hidden="true" />Precision Orthopaedic — Gujrat</div>
          <h1>Haddi, Joron aur Fracture Care ki maloomat <span>seedha WhatsApp par</span></h1>
          <p className="hero-description">Dr. Khaqan Adeel ki WhatsApp Community join karein aur bone, joint, knee, shoulder, back pain aur fracture care se related useful updates hasil karein.</p>
          <div className="hero-actions"><div className="community-free"><CheckCircle2 aria-hidden="true" /><span>Ye WhatsApp Community bilkul FREE hai!</span></div><JoinButton /></div>
          <div className="hero-trust"><span><ShieldCheck />14 Years Experience</span><span><Users />5000+ Patients Treated</span><span><CheckCircle2 />Consultant Orthopaedic Surgeon</span></div>
        </div></div>
      </section>
      <section id="community" className="section"><div className="page-container">
        <div className="section-heading"><div className="section-label">Aapki sehat, hamari tawajjo</div><h2>Community mein kya milega?</h2><p>Useful maloomat. Simple guidance. Seedha aapke WhatsApp par.</p></div>
        <div className="benefits-grid">{benefits.map(({ image, alt, title: heading, detail }) => <article className="benefit" key={heading}><img className="benefit-image" src={image} alt={alt} width="1200" height="900" loading="lazy" /><div className="benefit-copy"><h3>{heading}</h3><p>{detail}</p></div></article>)}</div>
      </div></section>
      <section id="doctor" className="doctor-band"><div className="page-container doctor-inner">
        <img className="doctor-portrait" src={doctorPortraitAsset.url} alt="Dr. Khaqan Adeel — Consultant Orthopaedic Surgeon" width="420" height="534" loading="lazy" />
        <div className="doctor-info"><div className="section-label">Meet your doctor</div><h2>Dr. Khaqan Adeel</h2><p className="doctor-qualification">Consultant Orthopaedic Surgeon | MBBS, MS Orthopedic Surgery</p><p className="doctor-motto">Restoring Movement. Relieving Pain. Improving Lives.</p></div>
        <div className="focus-chips">{focusAreas.map(area => <span key={area}>{area}</span>)}</div>
      </div></section>
      <section id="clinics" className="section"><div className="page-container">
        <div className="section-heading"><div className="section-label">Bhimber Road, Gujrat</div><h2>Clinic timings aur locations</h2></div>
        <div className="clinic-grid">{clinics.map(clinic => <article className="clinic" key={clinic.name}><div className="icon-box"><MapPin aria-hidden="true" /></div><div className="flex-1"><h3>{clinic.name}</h3><p className="clinic-address">{clinic.address}</p><div className="clinic-schedule"><p className="flex items-center gap-2"><Clock3 className="size-3.5 text-primary" aria-hidden="true" />{clinic.dayLabel}</p><strong>{clinic.start} – {clinic.end}</strong><div className="clinic-note"><span>{clinic.closed}</span>{clinic.emergency24Hours && <span className="emergency-note">Emergency on call 24/7</span>}</div></div></div></article>)}</div>
      </div></section>
      <section className="steps-band"><div className="page-container"><div className="section-heading mb-0"><h2>Join karna bohat asaan hai</h2></div><div className="steps">{["Button par click karein", "WhatsApp Community join karein", "Updates aur guidance hasil karein"].map((step, index) => <div className="step" key={step}><span className="step-number">0{index + 1}</span><p>{step}</p>{index < 2 && <ArrowRight className="step-arrow" aria-hidden="true" />}</div>)}</div></div></section>
      <section className="section"><div className="page-container"><div className="faq-inner"><div className="section-heading"><div className="section-label">Aapke sawalat</div><h2>Aksar poochay janay walay sawal</h2></div><Accordion type="single" collapsible>{faqs.map((faq, i) => <AccordionItem value={`faq-${i}`} key={faq.question}><AccordionTrigger className="faq-trigger">{faq.question}</AccordionTrigger><AccordionContent className="faq-answer">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></div></div></section>
      <section className="final-cta"><div className="page-container"><h2>Aaj hi WhatsApp Community join karein</h2><p>Haddi aur joron ki sehat ke liye, maloomat se pehla qadam uthayein.</p><JoinButton /></div></section>
    </main>
    <footer className="footer"><div className="page-container"><div className="footer-top"><strong>Precision Orthopaedic — Dr. Khaqan Adeel</strong><div className="footer-details"><span><MapPin aria-hidden="true" />Bhimber Road, Gujrat</span><a href={APPOINTMENT_WHATSAPP_LINK} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" />WhatsApp: 03334545909</a></div></div><p className="disclaimer">Ye page general maloomat ke liye hai. Diagnosis aur treatment ke liye proper clinical examination zaroori hai.</p></div></footer>
    <div className="mobile-join"><JoinButton /></div>
  </>;
}
