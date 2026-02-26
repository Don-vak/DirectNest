import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Problem } from '@/components/Problem';
import { Solution } from '@/components/Solution';
import { Portfolio } from '@/components/Portfolio';
import { HowItWorks } from '@/components/HowItWorks';
import { Pricing } from '@/components/Pricing';
import { Testimonials } from '@/components/Testimonials';
import { FAQ } from '@/components/FAQ';
import { CTA } from '@/components/CTA';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />

      {/* Background Grid */}
      <div className="fixed grid-lines w-full h-[100vh] top-0 right-0 left-0 pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col min-h-screen pt-16 lg:pt-20">
        <main className="flex-1 w-full">
          <Hero />

          {/* WHITE BACKGROUND SECTION */}
          <div className="bg-white dark:bg-neutral-950 w-full z-20 rounded-t-[40px] pt-20 pb-12 relative shadow-[0_-20px_40px_rgba(0,0,0,0.02)] dark:shadow-[0_-20px_40px_rgba(0,0,0,0.2)]">
            <Problem />
            <Solution />
            <Portfolio />
            <HowItWorks />
            <Pricing />
            <Testimonials />
            <FAQ />
            <CTA />
            <Footer />
          </div>
        </main>
      </div>
    </>
  );
}
