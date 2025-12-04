import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Patents from "./components/Patents";
import Timeline from "./components/Timeline";
import Highlights from "./components/Highlights";
import Contact from "./components/Contact";

const App = () => {
  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Projects />
        <Patents />
        <Timeline />
        <Highlights />
        <Contact />
      </main>
    </div>
  );
};

export default App;


