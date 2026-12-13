export const APPOINTMENT_WHATSAPP_URL = "https://wa.me/923334545909";
export const PHONE_DISPLAY = "03334545909";
export const PHONE_TEL_URL = "tel:+923334545909";
export const WHATSAPP_COMMUNITY_ROUTE = "/whatsapp-community";

export const primaryNavigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Clinics and Timings", href: "#clinics" },
  { label: "Health Blog", href: "/blogs" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerClinics = [
  {
    name: "Gujrat Hospital",
    address: "Bhimber Road, near Aziz Bhatti Shaheed Teaching Hospital, Gujrat",
    days: "Monday to Thursday and Saturday",
    hours: "10:30 AM – 3:00 PM",
    note: "Friday and Sunday off · Emergency on call 24/7",
  },
  {
    name: "Bukhari Surgical Hospital",
    address: "Opposite Khursheed Gate, Government Zamindar College, Bhimber Road, Gujrat",
    days: "Daily except Sunday",
    hours: "4:00 PM – 8:00 PM",
    note: "Sunday off",
  },
] as const;
