import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { AsSeenIn } from "@/components/landing/as-seen-in";
import { Features } from "@/components/landing/features";
import { GlobalSection } from "@/components/landing/global";
import { Testimonials } from "@/components/landing/testimonials";
import { CompareCards } from "@/components/landing/compare";
import { Faq } from "@/components/landing/faq";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";
import { BlogTeaser } from "@/components/landing/blog";

function VoltPayLanding() {
  return (
    <div className="relative">
      <Header />
      <main id="main" className="relative">
        <Hero />
        <AsSeenIn />
        <Features />
        <GlobalSection />
        <Testimonials />
        <CompareCards />
        <Faq />
        <BlogTeaser />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(900px_420px_at_20%_-10%,rgba(46,242,208,0.16),transparent_60%),radial-gradient(900px_420px_at_80%_-10%,rgba(138,92,255,0.14),transparent_60%)]"
      />
      <VoltPayLanding />
    </div>
  );
}
