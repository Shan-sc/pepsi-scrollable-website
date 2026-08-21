import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Flavors from './components/Flavors';
import Moments from './components/Moments';
import Footer from './components/Footer';
import { useScrollProgress } from './hooks/useScrollProgress';

export default function App() {
  const progress = useScrollProgress();

  return (
    <div className="min-h-screen bg-cola-950 text-white">
      {/* Scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Flavors />
        <Moments />
      </main>
      <Footer />
    </div>
  );
}
