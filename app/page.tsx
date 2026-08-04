import Hero from "@/components/home/Hero";
import ExperienceList from "@/components/home/ExperienceList";
import SkillsList from "@/components/home/SkillsList";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ExperienceList />
      <SkillsList />
      {/* The site's only contact section — the Nav CTA routes here via /#contact. */}
      <ContactSection />
    </>
  );
}
