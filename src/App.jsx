import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import IntroVideo from './components/IntroVideo';
import Projects from './components/Projects';
import Services from './components/Services';

export default function App() {
  return (
    <>
      <Hero />
      <About />
      <IntroVideo />
      <Services />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}
