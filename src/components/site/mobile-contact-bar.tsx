import { MessageCircle, Phone } from "lucide-react";
import { APPOINTMENT_WHATSAPP_URL, PHONE_TEL_URL } from "@/lib/site-links";

export function MobileContactBar() {
  return (
    <div className="site-mobile-contact" aria-label="Quick contact actions">
      <a className="site-mobile-call" href={PHONE_TEL_URL}>
        <Phone aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a className="site-mobile-whatsapp" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <MessageCircle aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
