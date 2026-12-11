import { Experience } from "@/components/cinematic/Experience";
import {
  Contact,
  Hero,
  Lab,
  Manifesto,
  Marquee,
  Nav,
  Process,
  Stats,
  Work,
} from "@/components/cinematic/Sections";

export default function Home() {
  return (
    <>
      <Experience />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <Marquee />
        <Work />
        <Stats />
        <Lab />
        <Process />
        <Contact />
      </main>
    </>
  );
}
