import { Helmet } from 'react-helmet-async';
import Navbar from '../components/layout/Navbar';
import HeroSection from '../components/landing/HeroSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import AIFeaturesDemo from '../components/landing/AIFeaturesDemo';
import FAQSection from '../components/landing/FAQSection';
import ContactSection from '../components/landing/ContactSection';
import Footer from '../components/landing/Footer';
import FloatingParticles from '../components/3d/FloatingParticles';

export default function LandingPage() {
  return (
    <>
      <Helmet>
        <title>PlaceAI - AI Placement Preparation Platform</title>
        <meta name="description" content="Master placements with AI-powered resume analysis, mock interviews, DSA tracking, and career coaching." />
        <meta property="og:title" content="PlaceAI - AI Placement Preparation Platform" />
        <meta property="og:description" content="The most advanced AI platform for placement preparation." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://placeai.app" />
      </Helmet>

      <div className="relative overflow-hidden">
        <FloatingParticles count={20} />
        <Navbar />
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <AIFeaturesDemo />
        <FAQSection />
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}
