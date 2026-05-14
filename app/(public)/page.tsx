import Hero from "@/components/public/Hero";
import Services from "@/components/public/Services";
import ServiceAreas from "@/components/public/ServiceAreas";
import Reviews from "@/components/public/Reviews";
import Process from "@/components/public/Process";
import FAQ from "@/components/public/FAQ";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <Reviews />
      <ServiceAreas />
      <FAQ />
    </>
  );
}
