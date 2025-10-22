import Hero from './components/hero';
import About from './components/about';
import Projects from './components/projects';
import Contact from './components/contact';
import Footer from './components/footer';
import Nav from './components/nav';
import Background from './components/background';

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Background />
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <Footer />

      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        .bg-300 {
          background-size: 300% 300%;
        }
      `}</style>
    </div>
  );
}