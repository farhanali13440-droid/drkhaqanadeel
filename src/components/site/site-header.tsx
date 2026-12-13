import { useState } from "react";
import { useLocation } from "@tanstack/react-router";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import symbolAsset from "@/assets/dr-khaqan-symbol-complete.webp.asset.json";
import { APPOINTMENT_WHATSAPP_URL, primaryNavigation } from "@/lib/site-links";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHome = useLocation({ select: (state) => state.location.pathname === "/" });
  const homeHref = (href: string) => href.startsWith("#") && !isHome ? `/${href}` : href;

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a className="site-brand" href={homeHref("#home")} aria-label="Dr. Khaqan Adeel — home" onClick={() => setMenuOpen(false)}>
          <img src={symbolAsset.url} alt="" className="site-brand-mark" width="54" height="54" />
          <span className="site-brand-copy">
            <strong>Dr. Khaqan Adeel</strong>
            <span>Precision Orthopaedic <i aria-hidden="true">·</i> Gujrat</span>
          </span>
        </a>

        <nav className="site-desktop-nav" aria-label="Main navigation">
          {primaryNavigation.map((item) => (
            <a href={homeHref(item.href)} key={item.href}>{item.label}</a>
          ))}
        </nav>

        <Button asChild className="site-header-cta" size="lg">
          <a href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircle aria-hidden="true" />
            <span>Book Appointment</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>

        <button
          type="button"
          className="site-menu-toggle"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="site-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav id="site-mobile-navigation" className="site-mobile-nav" aria-label="Mobile navigation">
          {primaryNavigation.map((item) => (
            <a href={homeHref(item.href)} key={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
          <a className="site-mobile-nav-cta" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>
            <MessageCircle aria-hidden="true" /> Book Appointment
          </a>
        </nav>
      )}
    </header>
  );
}
