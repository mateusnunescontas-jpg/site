import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Process from "@/components/sections/process";
import Cases from "@/components/sections/cases";
import Testimonials from "@/components/sections/testimonials";
import AboutFounder from "@/components/sections/about-founder";
import CtaSection from "@/components/sections/cta-section";
import ContactForm from "@/components/sections/contact-form";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <Process />
      <AboutFounder />
      {/* <Cases /> */}
      {/* <Testimonials /> */}
      <CtaSection />
      <ContactForm />
    </>
  );
}
