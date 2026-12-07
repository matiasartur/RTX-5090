import { useReducedMotion } from "./hooks/useReducedMotion";
import { useSmoothScroll } from "./hooks/useSmoothScroll";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import PowerSection from "./components/PowerSection";
import VisualsSection from "./components/VisualsSection";
import PerformanceSection from "./components/PerformanceSection";
import EngineeringSection from "./components/EngineeringSection";
import FinaleSection from "./components/FinaleSection";
import Footer from "./components/Footer";

export default function App() {
  const reducedMotion = useReducedMotion();
  useSmoothScroll(reducedMotion);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Header />
      <main>
        <HeroSection reducedMotion={reducedMotion} />
        <PowerSection reducedMotion={reducedMotion} />
        <VisualsSection reducedMotion={reducedMotion} />
        <PerformanceSection reducedMotion={reducedMotion} />
        <EngineeringSection reducedMotion={reducedMotion} />
        <FinaleSection reducedMotion={reducedMotion} />
      </main>
      <Footer />
    </>
  );
}
