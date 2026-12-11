import { About, Marquee, Skills, Statement } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Hero } from "@/components/site/Hero";
import { Motion } from "@/components/site/Motion";
import { Nav } from "@/components/site/Nav";
import { FeaturedWork, MoreProjects } from "@/components/site/Work";
import { FEATURED, LIVE_SOCIALS, SITE, SKILLS } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  jobTitle: SITE.role,
  email: `mailto:${SITE.email}`,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: LIVE_SOCIALS.map((s) => s.href),
  knowsAbout: SKILLS.flatMap((g) => g.items),
  owns: FEATURED.map((p) => ({ "@type": "SoftwareApplication", name: p.name, url: p.liveUrl, description: p.description })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Motion />
      <Nav />
      <main id="main">
        <Hero />
        <Statement />
        <FeaturedWork />
        <MoreProjects />
        <Marquee />
        <About />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
