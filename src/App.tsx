import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import History from "./components/History";
import Services from "./components/Services";
import KeyProjects from "./components/KeyProjects";
import Cases from "./components/Cases";
// import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-dark text-white selection:bg-primary selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <History />
        <Services />
        <KeyProjects />
        <Cases />
      </main>
      <Footer />
    </div>
  );
}

export default App;
