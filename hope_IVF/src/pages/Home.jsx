import { lazy, Suspense } from "react";
import Hero from "../components/Hero";
import TrustBar from "../components/TrustBar";
import About from "../components/About";
import Services from "../components/Services";
import DoctorSpotlight from "../components/DoctorSpotlight";
import WhyChooseUs from "../components/WhyChooseUs";
import Journey from "../components/Journey";
import Testimonials from "../components/Testimonials";
import BookingSection from "../components/BookingSection";
import ClinicGallery from "../components/ClinicGallery";
import Values from "../components/Values";
import Faq from "../components/Faq";
import CtaBand from "../components/CtaBand";

const BlogPreview = lazy(() => import("../components/BlogPreview"));

// Order follows the visitor's decision path: promise → proof → specialist → process →
// stories → booking → reassurance (clinic, values, FAQ) → final call to action.
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <About />
      <Services />
      <DoctorSpotlight />
      <WhyChooseUs />
      <Journey />
      <Testimonials />
      <BookingSection />
      <ClinicGallery />
      <Values />
      <Faq />
      <Suspense fallback={null}>
        <BlogPreview />
      </Suspense>
      <CtaBand />
    </>
  );
}
