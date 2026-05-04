import HeroSection from "./HeroSection";
import Skills from "./skills";
import CurveGlowLine from "../../components/ui/curveGlowLine";
import Projects from "../project/Projects";
import About from "../about/About";
import Contact from "../contact/Contact";



const Home = () => {

  return (
    <>
    {/* Hero Section Content Here... */}
    <HeroSection />
<CurveGlowLine />
<About />
<CurveGlowLine />
    <Skills />
    <CurveGlowLine /> 
<Projects />
<CurveGlowLine />
<Contact />

<CurveGlowLine />

    </>
  );
};

export default Home;