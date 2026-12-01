import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import Brands from "@/components/Brands";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certifications from "@/components/Certifications";
import Faq from "@/components/Faq";
import LatestPosts from "@/components/LatestPosts";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PortfolioEffects from "@/components/PortfolioEffects";

export default function Home() {
  return (
    <>
      <div className="reading-progress" aria-hidden="true" />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Ticker />
        <Brands />
        <About />
        <Services />
        <Projects />
        <Experience />
        <Certifications />
        <Faq />
        <LatestPosts />
        <Contact />
      </main>
      <Footer />
      <PortfolioEffects />
    </>
  );
}
