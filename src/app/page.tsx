import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import OffresBooking from "@/components/OffresBooking";
import Realisations from "@/components/Realisations";
import Univers from "@/components/Univers";
import { availableImages } from "@/lib/assets";

export default function Home() {
  const images = availableImages();
  return (
    <>
      <Header />
      <main>
        <Hero images={images} />
        <Univers images={images} />
        <Realisations images={images} />
        <OffresBooking />
      </main>
      <Footer />
    </>
  );
}
