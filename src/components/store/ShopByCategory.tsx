import { ArrowRight } from "lucide-react";
import categoryMen from "@/assets/category-men-card.jpg";
import categoryWomen from "@/assets/category-women-card.jpg";
import categoryNew from "@/assets/category-newarrivals-card.jpg";
import categoryBest from "@/assets/category-bestsellers-card.jpg";

const categories = [
  { label: "Men", image: categoryMen, sectionId: "men" },
  { label: "Women", image: categoryWomen, sectionId: "women" },
  { label: "New Arrivals", image: categoryNew, sectionId: "new" },
  { label: "Best Sellers", image: categoryBest, sectionId: "best" },
];

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function ShopByCategory() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 font-medium">
          Browse
        </p>
        <h2 className="text-3xl lg:text-4xl font-bold">Shop by Category</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {categories.map((cat) => (
          <button
            key={cat.label}
            onClick={() => scrollToSection(cat.sectionId)}
            className="group relative rounded-xl overflow-hidden aspect-[3/4] cursor-pointer"
          >
            <img
              src={cat.image}
              alt={cat.label}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 p-4 flex items-center gap-2">
              <span className="text-background font-bold text-lg">{cat.label}</span>
              <ArrowRight className="h-4 w-4 text-background opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
