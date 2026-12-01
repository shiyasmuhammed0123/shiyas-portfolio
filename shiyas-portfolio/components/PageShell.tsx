import Header from "@/components/Header";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import PortfolioEffects from "@/components/PortfolioEffects";

// Shared frame for inner pages (services, case studies): header, contact
// section, footer and the same scroll/motion effects as the homepage.
export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="reading-progress" aria-hidden="true" />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="subpage">
        {children}
        <Contact />
      </main>
      <Footer />
      <PortfolioEffects />
    </>
  );
}
