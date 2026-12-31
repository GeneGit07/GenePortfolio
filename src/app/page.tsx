import HeroSection from "@/components/hero/HeroSection";
import SocialSection from "@/components/social/SocialSection";
import AboutSection from "@/components/about/AboutSection";
import ExperienceSection from "@/components/experience/ExperienceSection";
import WorkLibrarySection from "@/components/work/WorkLibrarySection";
import SkillsSection from "@/components/work/SkillsSection";
import TestimonialsSection from "@/components/features/TestimonialsSection";
import ContactSection from "@/components/contact/ContactSection";
import ScrollProgress from "@/components/layout/ScrollProgress";
import BackToTopButton from "@/components/layout/BackToTopButton";

export default function HomePage() {
  return (
    <main id="main-content">
      <ScrollProgress />

      <section id="hero" className="hero-section">
        <HeroSection />
      </section>

      {/* 01 — Case studies */}
      <section id="work">
        <SocialSection />
      </section>

      {/* 02 — Work by category */}
      <section id="gallery">
        <WorkLibrarySection />
      </section>

      {/* 03 — Skills */}
      <section id="skills">
        <SkillsSection />
      </section>

      {/* 04 — Experience */}
      <section id="experience">
        <ExperienceSection />
      </section>

      {/* Renders only once approved testimonials are added. */}
      <TestimonialsSection />

      {/* 05 — About */}
      <section id="about">
        <AboutSection />
      </section>

      {/* 06 — Contact */}
      <section id="contact">
        <ContactSection />
      </section>

      <BackToTopButton />
    </main>
  );
}
