import { Header } from "@/components/store/Header";
import { HeroSection } from "@/components/store/HeroSection";
import { ShopByCategory } from "@/components/store/ShopByCategory";
import { ProductSection } from "@/components/store/ProductSection";
import { BenefitsSection } from "@/components/store/BenefitsSection";
import { ReviewsSection } from "@/components/store/ReviewsSection";
import { OurStoryInStyle } from "@/components/store/OurStoryInStyle";
import { SignatureLeatherJacket } from "@/components/store/SignatureLeatherJacket";
import { Footer } from "@/components/store/Footer";
import { getFilteredProducts } from "@/data/products";

const newArrivals = getFilteredProducts(p => p.tags.includes("New"), 8);
const bestSellers = getFilteredProducts(p => p.tags.includes("Best Seller"), 8);
const menProducts = getFilteredProducts(p => p.category === "Men", 8);
const womenProducts = getFilteredProducts(p => p.category === "Women", 8);
const summerProducts = getFilteredProducts(p => p.tags.includes("Summer"), 8);
const winterProducts = getFilteredProducts(p => p.tags.includes("Winter"), 8);
const accessoriesProducts = getFilteredProducts(p => p.category === "Accessories", 6);
const footwearProducts = getFilteredProducts(p => p.category === "Footwear", 6);

const Index = () => {
  return (
    <div className="min-h-screen bg-background scroll-smooth">
      <Header />
      <main>
        <HeroSection />
        <ShopByCategory />
        <ProductSection id="new" title="New Arrivals" subtitle="Just Dropped" products={newArrivals} />
        <ProductSection id="best" title="Best Sellers" subtitle="Most Wanted" products={bestSellers} />
        <ProductSection id="men" title="Men's Collection" subtitle="For Him" products={menProducts} />
        <ProductSection id="women" title="Women's Collection" subtitle="For Her" products={womenProducts} />
        <ProductSection id="summer" title="Summer Edit" subtitle="Warm Weather Essentials" products={summerProducts} />
        <ProductSection id="winter" title="Winter Edit" subtitle="Cold Weather Favorites" products={winterProducts} />
        <ProductSection id="accessories" title="Accessories" subtitle="Complete the Look" products={accessoriesProducts} />
        <ProductSection id="footwear" title="Footwear" subtitle="Step Out in Style" products={footwearProducts} />
        <OurStoryInStyle />
        <SignatureLeatherJacket />
        <BenefitsSection />
        <ReviewsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
