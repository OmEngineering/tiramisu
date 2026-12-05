import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { OrderProvider, inertAttr, useOrder } from './context/OrderContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandIntro } from './components/BrandIntro';
import { SignatureMenu } from './components/SignatureMenu';
import { WhyChooseUs } from './components/WhyChooseUs';
import { LocationSection } from './components/LocationSection';
import { InstagramGallery } from './components/InstagramGallery';
import { ContactOrdering } from './components/ContactOrdering';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { StickyOrderBar } from './components/StickyOrderBar';
import { OrderDrawer } from './components/OrderDrawer';

function PageContent() {
  const { anyModalOpen } = useOrder();
  const bgInert = inertAttr(anyModalOpen);

  return (
    <>
      <div {...bgInert}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
      </div>
      <Navbar />
      <main id="main" {...bgInert}>
        <Hero />
        <BrandIntro />
        <SignatureMenu />
        <WhyChooseUs />
        <LocationSection />
        <InstagramGallery />
        <ContactOrdering />
        <FaqSection />
      </main>
      <div {...bgInert}>
        <Footer />
        <StickyOrderBar />
      </div>
      <OrderDrawer />
    </>
  );
}

export default function App() {
  return (
    // LazyMotion + `m` components ship only the animation features we use (smaller JS)
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <OrderProvider>
          <PageContent />
        </OrderProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
