import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Container from "./components/ui/Container";
import Brands from "./components/sections/Brands";
import Features from "./components/sections/Features";
import HowItWorks from "./components/sections/HowItWorks";
import Pricing from "./components/sections/Priceing";
function App() {
  return (
    <Container>
      <div className="hero-backgroud min-h-screen overflow-hidden rounded-t-4xl">
        <Navbar />
        <Hero />
        <Brands />
        <Features />
        <HowItWorks />
        <Pricing />
      </div>
    </Container>
  );
}

export default App;
