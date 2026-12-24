import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import Container from "./components/ui/Container";
import Brands from "./components/sections/Brands";

function App() {
  return (
    <Container>
      <div className="hero-backgroud min-h-screen overflow-hidden rounded-4xl">
        <Navbar />
        <Hero />
        <Brands />
      </div>
    </Container>
  );
}

export default App;
