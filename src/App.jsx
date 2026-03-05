import { lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero   from './components/Hero';

// Everything below the fold is lazy-loaded.
// This keeps the initial JS bundle tiny so the hero renders immediately,
// while Three.js and the rest of the page load in the background.
const MomentoReal    = lazy(() => import('./components/MomentoReal'));
const ProductDetails = lazy(() => import('./components/ProductDetails'));
const Collection     = lazy(() => import('./components/Collection'));
const Configurator   = lazy(() => import('./components/Configurator'));
const Process        = lazy(() => import('./components/Process'));
const Pricing        = lazy(() => import('./components/Pricing'));
const Reviews        = lazy(() => import('./components/Reviews'));
const FAQ            = lazy(() => import('./components/FAQ'));
const FinalCTA       = lazy(() => import('./components/FinalCTA'));
const Footer         = lazy(() => import('./components/Footer'));
const CustomCursor   = lazy(() => import('./components/CustomCursor'));

// Placeholder so sections don't cause layout shift while loading
const SectionFallback = () => (
  <div style={{ height: '400px', background: 'var(--carbon-900, #0A0A0B)' }} aria-hidden="true" />
);

function App() {
  return (
    <>
      {/* CustomCursor is non-critical — load it last */}
      <Suspense fallback={null}>
        <CustomCursor />
      </Suspense>

      <Header />

      <main>
        {/* Hero is critical path — always eager-loaded */}
        <Hero />

        {/* All below-fold sections share one Suspense boundary */}
        <Suspense fallback={<SectionFallback />}>
          <MomentoReal />
          <ProductDetails />
          <Collection />
          <Configurator />
          <Process />
          <Pricing />
          <Reviews />
          <FAQ />
          <FinalCTA />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
