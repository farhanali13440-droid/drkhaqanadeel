import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Clock3 } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { MobileContactBar } from "@/components/site/mobile-contact-bar";
import { blogPosts } from "@/lib/blog-posts";
import { APPOINTMENT_WHATSAPP_URL } from "@/lib/site-links";

export const Route = createFileRoute("/blog/$slug")({
  component: BlogArticlePage,
  head: ({ params }) => {
    const post = blogPosts.find((item) => item.slug === params.slug);
    return { meta: [
      { title: post ? post.title + " | Dr. Khaqan Adeel, Gujrat" : "Orthopaedic Health Blog | Dr. Khaqan Adeel" },
      { name: "description", content: post?.excerpt ?? "Orthopaedic health information from Dr. Khaqan Adeel in Gujrat." },
      { property: "og:title", content: post?.title ?? "Orthopaedic Health Blog | Dr. Khaqan Adeel" },
      { property: "og:description", content: post?.excerpt ?? "Orthopaedic health information from Dr. Khaqan Adeel in Gujrat." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ] };
  },
});

function BlogArticlePage() {
  const { slug } = Route.useParams();
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) throw notFound();
  return <div className="site-page site-blog-page">
    <SiteHeader />
    <main><article className="site-blog-article"><div className="site-container">
      <Link to="/blogs" className="site-blog-back"><ArrowLeft aria-hidden="true" /> تمام مضامین</Link>
      <p className="site-section-eyebrow">ORTHOPAEDIC HEALTH GUIDE · GUJRAT</p>
      <img className="site-blog-feature-image" src={post.image} alt={post.title} width="1200" height="675" fetchPriority="high" />
      <h1>{post.title}</h1>
      <p className="site-blog-article-intro">{post.excerpt}</p>
      <div className="site-blog-article-meta"><Clock3 aria-hidden="true" /> {post.readTime} مطالعہ · ڈاکٹر خاقان عدیل، Consultant Orthopaedic Surgeon</div>
      {post.sections.map((section) => <section className="site-blog-content-section" key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
      </section>)}
      <aside className="site-blog-disclaimer">نوٹ: یہ مضمون صرف عمومی آگاہی کے لیے ہے، تشخیص یا ذاتی علاج کا متبادل نہیں۔ شدید چوٹ یا ہنگامی علامات کی صورت میں فوری طبی مدد حاصل کریں۔</aside>
      <div className="site-blog-article-cta">
        <h2>کیا آپ کو آرتھوپیڈک مشورے کی ضرورت ہے؟</h2>
        <p>اپنی علامات اور دستیاب رپورٹس کے ساتھ ڈاکٹر خاقان عدیل سے appointment بک کریں۔</p>
        <a className="site-button-primary" href={APPOINTMENT_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">WhatsApp پر Appointment بک کریں <ArrowUpRight aria-hidden="true" /></a>
      </div>
      <Link to="/blogs" className="site-blog-back"><ArrowLeft aria-hidden="true" /> مزید صحت کے مضامین پڑھیں</Link>
    </div></article></main>
    <SiteFooter /><MobileContactBar />
  </div>;
}
