import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BrandLogos from "./components/BrandLogos";
import Services from "./components/Services";
import CTASection from "./components/CTASection";
import CaseStudies from "./components/CaseStudies";
import WorkingProcess from "./components/WorkingProcess";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="w-full min-h-screen bg-white overflow-x-hidden">
      {/* Main Content */}
      <div
        className="
          w-full
          max-w-[1440px]
          mx-auto
          px-5
          sm:px-8
          md:px-10
          lg:px-14
          xl:px-[100px]
          pt-6
          md:pt-8
        "
      >
        <Navbar />
        <Hero />
        <BrandLogos />
        <Services />
        <CTASection />
        <CaseStudies />
        <WorkingProcess />
        <Team />
        <Testimonials />
        <ContactSection />
      </div>

      {/* Footer */}
      <div
        className="
          w-full
          max-w-[1440px]
          mx-auto
          px-5
          sm:px-8
          md:px-10
          lg:px-14
          xl:px-[100px]
        "
      >
        <Footer />
      </div>
    </main>
  );
}

export default App;