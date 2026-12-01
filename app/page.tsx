import { BookingProvider } from "@/components/BookingProvider";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { Therapists } from "@/components/Therapists";
import { Services } from "@/components/Services";
import { Assessments } from "@/components/Assessments";
import { Trust } from "@/components/Trust";
import { Faq } from "@/components/Faq";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { StickyCta } from "@/components/StickyCta";

export default function Home() {
  return (
    <BookingProvider>
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Therapists />
        <Services />
        <Assessments />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
    </BookingProvider>
  );
}
