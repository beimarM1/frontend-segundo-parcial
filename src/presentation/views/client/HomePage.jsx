import { HeroSection } from "../client/components/HeroSection";
import { ProductGrid } from "../client/components/ProductGrid";
import { FeaturedProducts } from "../client/components/FeaturedProducts";
import { DiscountProducts } from "../client/components/DiscountProducts";

export const HomePage = () => {
  return (
    <section className="bg-primary text-textMain">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <HeroSection />
      </div>

      <div className="container mx-auto px-6 py-16 md:py-20">
        <ProductGrid />
      </div>

      <div className="py-20 bg-gradient-to-r from-secondary to-primary">
        <FeaturedProducts />
      </div>

      <DiscountProducts />
    </section>
  );
};
