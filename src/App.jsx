import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Accomplishments from "./components/Accomplishments";
import Footer from "./components/Footer";
import ScrollProgress from "./components/FX/ScrollProgress";
import "./App.css";

const App = () => {
  return (
    <div className="app-wrapper">
      <div className="app-bg-grid" />
      <div className="app-bg-orb orb-1" />
      <div className="app-bg-orb orb-2" />
      <div className="app-bg-orb orb-3" />

      <ScrollProgress />

      <div className="App">
        <Header />
        <main>
          <Home />
          <div className="divider" />
          <About />
          <div className="divider" />
          <Experience />
          <div className="divider" />
          <Skills />
          <div className="divider" />
          <Projects />
          <div className="divider" />
          <Accomplishments />
          <div className="divider" />
          <Footer />
        </main>
      </div>
    </div>
  );
};

export default App;
