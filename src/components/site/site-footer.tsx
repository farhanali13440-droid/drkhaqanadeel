import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import symbolAsset from "@/assets/dr-khaqan-symbol-complete.webp.asset.json";
import {
  APPOINTMENT_WHATSAPP_URL,
  footerClinics,
  PHONE_DISPLAY,
  PHONE_TEL_URL,
  primaryNavigation,
  WHATSAPP_COMMUNITY_ROUTE,
} from "@/lib/site-links";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <a className="site-footer-logo" href="#home" aria-label="Dr. Khaqan Adeel — back to top">
            <img src={symbolAsset.url} alt="" width="58" height="58" />
            <span>
              <strong>Dr. Khaqan Adeel</strong>
              <small>Precision Orthopaedic · Gujrat</small>
            </span>
          </a>
          <p>
            Consultant Orthopaedic Surgeon providing specialist care for fractures,
            joint conditions and orthopaedic concerns in Gujrat.
          </p>
          <a className="site-footer-community" href={WHATSAPP_COMMUNITY_ROUTE}>
            <MessageCircle aria-hidden="true" />
            Join the WhatsApp Community
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="site-footer-column">
          <h2>Explore</h2>
          <nav aria-label="Footer navigation">
            {primaryNavigation.map((item) => (
              <a href={item.href} key={item.href}>{item.label}</a>
            ))}
            <a href={WHATSAPP_COMMUNITY_ROUTE}>WhatsApp Community</a>
          </nav>
        </div>

        <div className="site-footer-clinics" id="clinics">
          <h2>Clinic Locations & Timings</h2>
          {footerClinics.map((clinic) => (
            <section className="site-footer-clinic" key={clinic.name}>
              <h3>{clinic.name}</h3>
              <p className="site-footer-address"><MapPin aria-hidden="true" />{clinic.address}</p>
              <p className="site-footer-hours"><Clock3 aria-hidden="true" /><span>{clinic.days}<br /><strong>{clinic.hours}</strong></span></p>
              <p className="site-footer-note">{clinic.note}</p>
            </section>
          ))}
        </div>

        <div className="site-footer-contact">
          <h2>Get in Touch</h2>
          <p>For appointments and clinic information, contact the appointment number.</p>
          <a className="site-footer-phone" href={PHONE_TEL_URL}>
            <Phone aria-hidden="true" />
            <span><small>Call or WhatsApp</small><strong>{PHONE_DISPLAY}</strong></span>
          </a>
          <a className="site-footer-appointment" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            Request an Appointment <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>© {new Date().getFullYear()} Dr. Khaqan Adeel · Precision Orthopaedic. All rights reserved.</p>
        <p className="site-footer-disclaimer">
          Website information is for general guidance and does not replace an in-person medical assessment.
          For emergencies, seek immediate medical care.
        </p>
      </div>
    </footer>
  );
}
