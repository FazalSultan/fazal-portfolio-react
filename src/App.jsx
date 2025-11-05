import "./App.css";
import About from "./conponents/about/about";
import Footer from "./conponents/footer/footer";
import Hero from "./conponents/hero/hero";
import Navbar from "./conponents/navbar/navbar";
import Services from "./conponents/services/services";
import Skills from "./conponents/skills/skills";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Services />
      <Footer />
    </>
  );
}

export default App;
