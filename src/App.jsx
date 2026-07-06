import Header from "./components/Header/Header";
import HeroSlider from "./components/Hero/HeroSlider";
import About from "./components/About/About";
import Services from "./components/Services/Services";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import WhatsApp from "./components/WhatsApp/WhatsApp";
import BackToTop from "./components/BackToTop/BackToTop";

function App() {
  return (
    <>
      <Header />
      <HeroSlider />
      <About />
      <Services />
      <Contact />
      <Footer />
      <WhatsApp />
      <BackToTop />
    </>
  );
}

export default App;