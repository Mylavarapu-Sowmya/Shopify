import type { Product } from "@/data/products";
import { useCartStore } from "@/stores/cartStore";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore(state => state.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success("Added to bag", {
      description: product.name,
      position: "top-center",
    });
  };

  return (
    <div className="group block">
      <div className="relative aspect-square overflow-hidden bg-card rounded-lg mb-3">
        {product.tags.includes("New") && (
          <span className="absolute top-3 left-3 z-10 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
            New
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-x-0 bottom-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            onClick={handleAddToCart}
            className="w-full bg-foreground text-background hover:bg-foreground/90 text-xs font-medium tracking-wide rounded-full"
          >
            <ShoppingBag className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
      <div className="space-y-1 px-1">
        <h3 className="text-sm font-semibold leading-tight line-clamp-2">{product.name}</h3>
        <span className="text-sm font-bold">${product.price.toFixed(2)}</span>
      </div>
    </div>
  );
}
