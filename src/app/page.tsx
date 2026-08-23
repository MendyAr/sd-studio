import { NavBar } from "@/components/nav-bar";
import { Hero } from "@/components/hero";
import { GallerySection } from "@/components/gallery-section";
import { About } from "@/components/about";
import { ContactSection } from "@/components/contact-section";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <span id="top" />
      <main>
        <Hero />
        <GallerySection />
        <span id="services" />
        <About />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
