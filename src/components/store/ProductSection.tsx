import { ProductCard } from "@/components/store/ProductCard";
import type { Product } from "@/data/products";

interface ProductSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  products: Product[];
}

export function ProductSection({ id, title, subtitle, products }: ProductSectionProps) {
  return (
    <section id={id} className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="text-center mb-12">
        {subtitle && (
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 font-medium">
            {subtitle}
          </p>
        )}
        <h2 className="text-3xl lg:text-4xl font-bold">{title}</h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
