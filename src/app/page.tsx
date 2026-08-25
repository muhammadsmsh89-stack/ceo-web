import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Portfolio } from "@/components/sections/Portfolio";
import { Positioning } from "@/components/sections/Positioning";
import { Advantages } from "@/components/sections/Advantages";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Showreel } from "@/components/sections/Showreel";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Portfolio />
      <Positioning />
      <Advantages />
      <Services />
      <Process />
      <Showreel />
      <FAQ />
      <FinalCTA />
    </>
  );
}
