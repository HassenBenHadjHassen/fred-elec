import Hero from "./_home/Hero";
import ServiceTicker from "./_home/ServiceTicker";
import Stats from "./_home/Stats";
import About from "./_home/About";
import ServicesPreview from "./_home/ServicesPreview";
import ProjectsPreview from "./_home/ProjectsPreview";
import Testimonial from "./_home/Testimonial";
import ServiceArea from "./_home/ServiceArea";
import EmergencyCallout from "./_home/EmergencyCallout";
import StructuredData from "./_components/structured-data";
import structuredData from "./structured-data.json";

export { metadata } from "./metadata";

export default function HomePage() {
  return (
    <>
      <StructuredData data={structuredData} />
      <Hero />
      <ServiceTicker />
      <Stats />
      <About />
      <ServicesPreview />
      <ProjectsPreview />
      <Testimonial />
      <ServiceArea />
      <EmergencyCallout />
    </>
  );
}
