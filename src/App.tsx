import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { HomeFeed } from '@/components/HomeFeed';
import { HowItWorks } from '@/components/HowItWorks';
import { ShoppingListForm } from '@/components/ShoppingListForm';
import { ShopperSection } from '@/components/ShopperSection';
import { Services } from '@/components/Services';
import { Pricing } from '@/components/Pricing';
import { WhyChiFy } from '@/components/WhyChiFy';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { GreetingCard } from '@/components/GreetingCard';
import { TrafficBanner } from '@/components/TrafficBanner';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <GreetingCard />
      <main>
        <Hero />
        <HomeFeed />
        <HowItWorks />
        <Services />
        <ShoppingListForm />
        <ShopperSection />
        <Pricing />
        <WhyChiFy />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <TrafficBanner />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
