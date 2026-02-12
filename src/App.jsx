import Header from './components/Header';
import Hero from './components/Hero';
import MomentoReal from './components/MomentoReal';
import ProductDetails from './components/ProductDetails';
import Collection from './components/Collection';
import Configurator from './components/Configurator';
import Process from './components/Process';
import Pricing from './components/Pricing';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

function App() {
  return (
    <>
      <CustomCursor />
      <Header />
      <main>
        <Hero />
        <MomentoReal />
        <ProductDetails />
        <Collection />
        <Configurator />
        <Process />
        <Pricing />
        <Reviews />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

export default App;
