import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { AmbientMarquee } from "@/components/AmbientMarquee";
import { FreshFromTheCart } from "@/components/FreshFromTheCart";
import { Why } from "@/components/Why";
import { Menu } from "@/components/Menu";
import { Waffles } from "@/components/Waffles";
import { Reviews } from "@/components/Reviews";
import { Visit } from "@/components/Visit";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingCart } from "@/components/cart/FloatingCart";
import { homeJsonLd, serializeJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <>
      {/* structured data for search: the business, its hours and the menu */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd()) }}
      />
      <Nav />
      <main>
        <Hero />
        <AmbientMarquee />
        <FreshFromTheCart />
        <Why />
        <Menu />
        <Waffles />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <FloatingCart />
      <CartDrawer />
    </>
  );
}
