import ScrollProgress from "@/components/ScrollProgress";
import PreviewBanner from "@/components/PreviewBanner";
import Nav from "@/components/Nav";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Menu from "@/components/sections/Menu";
import Events from "@/components/sections/Events";
import Hours from "@/components/sections/Hours";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";
import BackToTop from "@/components/BackToTop";
import CookieBanner from "@/components/CookieBanner";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <PreviewBanner businessName="Abracadabra Pizzaria" />
      <main className="min-h-screen bg-background">
        <Nav />
        <Hero />
        <About />
        <Menu />
        <Events />
        <Hours />
        <Contact />
        <Footer />
      </main>
      <WhatsappFloat phone="21970188339" />
      <BackToTop />
      <CookieBanner />
    </>
  );
}
