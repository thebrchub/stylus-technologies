import Hero from "../components/home/Hero";
import AboutPreview from "../components/home/AboutPreview";
import CategoryGrid from "../components/home/CategoryGrid";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyStylus";
import ClientsSection from "../components/home/ClientsSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <AboutPreview />
      <CategoryGrid />
      <FeaturedProducts />
      <WhyChooseUs />
      <ClientsSection/>
    </main>
  );
}
