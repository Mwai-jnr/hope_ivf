import Hero from "../components/Hero";
import Services from "../components/Services";
import WhyChooseUs from "../components/WhyChooseUs";
import Stats from "../components/Stats";
import SuccessStory from "../components/SuccessStory";
import Testimonials from "../components/Testimonials";
import Map from "../components/Map";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <WhyChooseUs />
      <Stats />
      <SuccessStory />
      <Map />
    </>
  );
}