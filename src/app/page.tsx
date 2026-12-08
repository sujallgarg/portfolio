import { AboutSection } from "@/components/AboutSection";
import { BuildingInPublic } from "@/components/BuildingInPublic";
import { ContactFooter } from "@/components/ContactFooter";
import { ExperimentsSection } from "@/components/ExperimentsSection";
import { Hero } from "@/components/Hero";
import { HowIWork } from "@/components/HowIWork";
import { ScrollProgressBar } from "@/components/MotionPrimitives";
import { Navbar } from "@/components/Navbar";
import { SelectedWork } from "@/components/SelectedWork";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <SelectedWork />
        <ExperimentsSection />
        <BuildingInPublic />
        <AboutSection />
        <HowIWork />
      </main>
      <ContactFooter />
    </div>
  );
}
