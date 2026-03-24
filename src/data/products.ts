import cashmereSweater from "@/assets/products/cashmere-sweater.jpg";
import leatherBag from "@/assets/products/leather-bag.jpg";
import linenDress from "@/assets/products/linen-dress.jpg";
import silkBlouse from "@/assets/products/silk-blouse.jpg";
import tailoredTrousers from "@/assets/products/tailored-trousers.jpg";
import woolCoat from "@/assets/products/wool-coat.jpg";
import mensBlazer from "@/assets/products/mens-blazer.jpg";
import summerDress from "@/assets/products/summer-dress.jpg";
import crossbodyBag from "@/assets/products/crossbody-bag.jpg";
import whiteSneakers from "@/assets/products/white-sneakers.jpg";
import blackHeels from "@/assets/products/black-heels.jpg";
import mensChinos from "@/assets/products/mens-chinos.jpg";
import womensTurtleneck from "@/assets/products/womens-turtleneck.jpg";
import sunglasses from "@/assets/products/sunglasses.jpg";
import pufferJacket from "@/assets/products/puffer-jacket.jpg";
import leatherBelt from "@/assets/products/leather-belt.jpg";
import chelseaBoots from "@/assets/products/chelsea-boots.jpg";
import mensOxfordShirt from "@/assets/products/mens-oxford-shirt.jpg";
import mensLinenShirt from "@/assets/products/mens-linen-shirt.jpg";
import womensWrapSkirt from "@/assets/products/womens-wrap-skirt.jpg";
import womensTrenchCoat from "@/assets/products/womens-trench-coat.jpg";
import strawHat from "@/assets/products/straw-hat.jpg";
import leatherLoafers from "@/assets/products/leather-loafers.jpg";
import desertBoots from "@/assets/products/desert-boots.jpg";
import wideLegPants from "@/assets/products/wide-leg-pants.jpg";
import leatherWatch from "@/assets/products/leather-watch.jpg";
import pinkSneakers from "@/assets/products/pink-sneakers.jpg";
import mensVneckSweater from "@/assets/products/mens-vneck-sweater.jpg";

export type ProductCategory = "Men" | "Women" | "Accessories" | "Footwear";
export type ProductTag = "New" | "Best Seller" | "Summer" | "Winter";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: ProductCategory;
  tags: ProductTag[];
}

export const products: Product[] = [
  // Men — 8 products
  { id: "1", name: "Navy Tailored Blazer", price: 345, image: mensBlazer, category: "Men", tags: ["New", "Best Seller"] },
  { id: "2", name: "Charcoal Slim Chinos", price: 145, image: mensChinos, category: "Men", tags: ["Best Seller", "Summer"] },
  { id: "3", name: "Cashmere Crew Sweater", price: 275, image: cashmereSweater, category: "Men", tags: ["Winter", "Best Seller"] },
  { id: "4", name: "Tailored Wool Trousers", price: 195, image: tailoredTrousers, category: "Men", tags: ["New"] },
  { id: "5", name: "Olive Puffer Jacket", price: 420, image: pufferJacket, category: "Men", tags: ["Winter", "New"] },
  { id: "6", name: "Structured Wool Overcoat", price: 550, image: woolCoat, category: "Men", tags: ["Winter"] },
  { id: "18", name: "Classic Oxford Shirt", price: 125, image: mensOxfordShirt, category: "Men", tags: ["Best Seller", "Summer"] },
  { id: "19", name: "Linen Summer Shirt", price: 135, image: mensLinenShirt, category: "Men", tags: ["New", "Summer"] },
  { id: "28", name: "Merino V-Neck Sweater", price: 195, image: mensVneckSweater, category: "Men", tags: ["Winter", "New"] },

  // Women — 8 products
  { id: "7", name: "Floral Summer Midi Dress", price: 265, image: summerDress, category: "Women", tags: ["New", "Summer"] },
  { id: "8", name: "Ivory Silk Blouse", price: 185, image: silkBlouse, category: "Women", tags: ["Best Seller", "Summer"] },
  { id: "9", name: "Cream Cashmere Turtleneck", price: 295, image: womensTurtleneck, category: "Women", tags: ["Winter", "Best Seller"] },
  { id: "10", name: "Linen Wrap Dress", price: 225, image: linenDress, category: "Women", tags: ["Summer", "New"] },
  { id: "20", name: "Black Wrap Skirt", price: 175, image: womensWrapSkirt, category: "Women", tags: ["New", "Best Seller"] },
  { id: "21", name: "Camel Trench Coat", price: 485, image: womensTrenchCoat, category: "Women", tags: ["Winter", "Best Seller"] },
  { id: "25", name: "Wide-Leg Cotton Pants", price: 165, image: wideLegPants, category: "Women", tags: ["Summer", "New"] },

  // Accessories — 7 products
  { id: "11", name: "Italian Leather Tote", price: 385, image: leatherBag, category: "Accessories", tags: ["Best Seller"] },
  { id: "12", name: "Crossbody Leather Bag", price: 245, image: crossbodyBag, category: "Accessories", tags: ["New"] },
  { id: "13", name: "Aviator Sunglasses", price: 165, image: sunglasses, category: "Accessories", tags: ["Summer", "New"] },
  { id: "14", name: "Premium Leather Belt", price: 95, image: leatherBelt, category: "Accessories", tags: ["Best Seller"] },
  { id: "22", name: "Straw Sun Hat", price: 85, image: strawHat, category: "Accessories", tags: ["Summer", "New"] },
  { id: "26", name: "Classic Leather Watch", price: 295, image: leatherWatch, category: "Accessories", tags: ["Best Seller", "New"] },

  // Footwear — 7 products
  { id: "15", name: "White Leather Sneakers", price: 210, image: whiteSneakers, category: "Footwear", tags: ["New", "Summer"] },
  { id: "16", name: "Classic Black Pumps", price: 285, image: blackHeels, category: "Footwear", tags: ["Best Seller"] },
  { id: "17", name: "Tan Chelsea Boots", price: 320, image: chelseaBoots, category: "Footwear", tags: ["Winter", "Best Seller"] },
  { id: "23", name: "Nude Leather Loafers", price: 195, image: leatherLoafers, category: "Footwear", tags: ["Summer", "Best Seller"] },
  { id: "24", name: "Suede Desert Boots", price: 245, image: desertBoots, category: "Footwear", tags: ["New", "Winter"] },
  { id: "27", name: "Pink Sport Sneakers", price: 175, image: pinkSneakers, category: "Footwear", tags: ["New", "Summer"] },
];

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter(p => p.category === category);
}

export function getProductsByTag(tag: ProductTag): Product[] {
  return products.filter(p => p.tags.includes(tag));
}

/** Returns at least `min` products, reusing from the filtered set if needed */
export function getFilteredProducts(
  filterFn: (p: Product) => boolean,
  min = 6
): Product[] {
  const filtered = products.filter(filterFn);
  if (filtered.length === 0) return products.slice(0, min);
  if (filtered.length >= min) return filtered;
  const result = [...filtered];
  let i = 0;
  while (result.length < min) {
    result.push({ ...filtered[i % filtered.length], id: `${filtered[i % filtered.length].id}-dup-${i}` });
    i++;
  }
  return result;
}
