import { useCopyAttribution, useScrollReveal } from '../hooks/usePageEffects';
import { I18nProvider, useI18n } from '../i18n/I18nProvider';
import { CheckoutProvider } from '../components/checkout/CheckoutContext';
import { Hero } from '../components/hero/Hero';
import { IconSprite } from '../components/Icon';
import { MusicToggle, StickyBar } from '../components/layout/FloatingWidgets';
import { Footer } from '../components/layout/Footer';
import { TopBar } from '../components/layout/TopBar';
import { AboutSection } from '../components/sections/About';
import { FaqSection, FinalSection } from '../components/sections/FaqAndFinal';
import { HowSection, PerksSection } from '../components/sections/HowAndPerks';
import { OfferSection } from '../components/sections/Offer';
import { TrustStrip, WhoSection, WhySection } from '../components/sections/TrustAndWhy';

function SalesPageContent() {
  const { rich } = useI18n();
  useScrollReveal();
  useCopyAttribution();

  return (
    <>
      <IconSprite />
      <a className="skip-link" href="#offer">{rich('skip')}</a>
      <TopBar />
      <main id="main">
        <Hero />
        <TrustStrip />
        <WhySection />
        <WhoSection />
        <AboutSection />
        <HowSection />
        <PerksSection />
        <OfferSection />
        <FaqSection />
        <FinalSection />
      </main>
      <Footer />
      <MusicToggle />
      <StickyBar />
    </>
  );
}

/** The Christmas gift voucher sales page (index.html). */
export function SalesPage() {
  return (
    <I18nProvider titleKey="meta_title" descriptionKey="meta_desc">
      <CheckoutProvider>
        <SalesPageContent />
      </CheckoutProvider>
    </I18nProvider>
  );
}
