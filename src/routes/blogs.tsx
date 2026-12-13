import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Clock3 } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MobileContactBar } from "@/components/site/mobile-contact-bar";
import { blogPosts } from "@/lib/blog-posts";
import { APPOINTMENT_WHATSAPP_URL } from "@/lib/site-links";

export const Route = createFileRoute("/blogs")({
  component: BlogsPage,
  head: () => ({ meta: [
    { title: "Orthopaedic Health Blog | Dr. Khaqan Adeel, Gujrat" },
    { name: "description", content: "گھٹنوں کے درد، فریکچر، کمر درد، جوڑوں کی گھسائی اور کھیلوں کی چوٹوں کے بارے میں آرتھوپیڈک رہنمائی۔ ڈاکٹر خاقان عدیل، گجرات۔" },
    { property: "og:title", content: "Orthopaedic Health Blog | Dr. Khaqan Adeel" },
    { property: "og:description", content: "گھٹنوں کے درد، فریکچر، کمر درد اور کھیلوں کی چوٹوں کے بارے میں مفید طبی رہنمائی۔" },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
});

function BlogsPage() {
  return <div className="site-page site-blog-page">
    <SiteHeader />
    <main>
      <section className="site-blog-hero"><div className="site-container">
        <p className="site-section-eyebrow">ORTHOPAEDIC HEALTH GUIDE · GUJRAT</p>
        <h1>ہڈیوں، جوڑوں اور حرکت کی صحت کے بارے میں رہنمائی</h1>
        <p>گھٹنے کے درد، فریکچر، کمر درد اور کھیلوں کی چوٹوں سے متعلق آسان زبان میں معلومات۔ یہ مضامین عمومی آگاہی کے لیے ہیں اور ذاتی طبی معائنے کا متبادل نہیں۔</p>
      </div></section>
      <section className="site-section"><div className="site-container site-blog-grid">
        {blogPosts.map((post, index) => <article className="site-blog-card" key={post.slug}>
          <img className="site-blog-thumbnail" src={post.image} alt={post.title} loading="lazy" width="1200" height="675" />
          <div className="site-blog-card-top"><span>0{index + 1}</span><BookOpen aria-hidden="true" /></div>
          <p className="site-blog-keyword">{post.keyword}</p>
          <h2><Link to="/blog/$slug" params={{ slug: post.slug }}>{post.title}</Link></h2>
          <p className="site-blog-excerpt">{post.excerpt}</p>
          <div className="site-blog-meta"><span><Clock3 aria-hidden="true" /> {post.readTime} مطالعہ</span><Link to="/blog/$slug" params={{ slug: post.slug }}>مکمل مضمون پڑھیں <ArrowRight aria-hidden="true" /></Link></div>
        </article>)}
      </div>
      <div className="site-container site-blog-cta">
        <h2>اپنی ہڈیوں یا جوڑوں کے مسئلے پر ڈاکٹر سے مشورہ کریں</h2>
        <p>Appointment کے لیے ڈاکٹر خاقان عدیل سے WhatsApp پر رابطہ کریں۔</p>
        <a className="site-button-primary" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp پر Appointment بک کریں <ArrowRight aria-hidden="true" /></a>
      </div></section>
    </main>
    <SiteFooter /><MobileContactBar />
  </div>;
}
