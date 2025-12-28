import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { WhySection } from '@/components/sections/WhySection';
import { CaseStudiesSection } from '@/components/sections/CaseStudiesSection';
import { FinalCTASection } from '@/components/sections/FinalCTASection';

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <HeroSection />
      
      <section id="services">
        <ServicesSection />
      </section>
      
      <section id="process">
        <ProcessSection />
      </section>
      
      <WhySection />
      
      <section id="work">
        <CaseStudiesSection />
      </section>
      
      <section id="contact">
        <FinalCTASection />
      </section>
      
      <Footer />
    </main>
  );
};

export default Index;
