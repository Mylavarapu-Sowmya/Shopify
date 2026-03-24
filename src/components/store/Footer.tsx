import { Instagram, Facebook, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { toast } from "sonner";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const footerShopLinks = [
  { label: "Home", sectionId: "hero" },
  { label: "New Arrivals", sectionId: "new" },
  { label: "Best Sellers", sectionId: "best" },
  { label: "Men", sectionId: "men" },
  { label: "Women", sectionId: "women" },
];

const footerCategoryLinks = [
  { label: "Summer", sectionId: "summer" },
  { label: "Winter", sectionId: "winter" },
  { label: "Accessories", sectionId: "accessories" },
  { label: "Footwear", sectionId: "footwear" },
];

export function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Welcome to MAISON", { description: "You've been added to our mailing list." });
      setEmail("");
    }
  };

  return (
    <footer className="bg-foreground text-background">
      {/* Newsletter */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14 text-center">
        <h3 className="text-2xl lg:text-3xl font-bold mb-3">Stay in the Know</h3>
        <p className="text-background/60 text-sm mb-6 max-w-md mx-auto">
          Be the first to discover new collections, exclusive offers, and editorial content.
        </p>
        <form onSubmit={handleSubscribe} className="flex max-w-sm mx-auto gap-2">
          <Input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-background/10 border-background/20 text-background placeholder:text-background/40 rounded-full"
            required
          />
          <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-6 text-xs font-semibold tracking-wide uppercase whitespace-nowrap">
            Subscribe
          </Button>
        </form>
      </div>

      <Separator className="bg-background/10" />

      {/* Links */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-lg font-bold mb-4 tracking-wide">MAISON</h4>
            <p className="text-sm text-background/50 leading-relaxed">
              Timeless elegance for the modern wardrobe. Crafted with intention, designed to endure.
            </p>
            <div className="flex gap-2 mt-4">
              <Button variant="ghost" size="icon" className="h-8 w-8 text-background/50 hover:text-background hover:bg-background/10">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-background/50 hover:text-background hover:bg-background/10">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-background/50 hover:text-background hover:bg-background/10">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div>
            <h5 className="text-xs tracking-[0.15em] uppercase mb-4 text-background/70 font-semibold">Shop</h5>
            <ul className="space-y-2.5">
              {footerShopLinks.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.sectionId)}
                    className="text-sm text-background/50 hover:text-background transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs tracking-[0.15em] uppercase mb-4 text-background/70 font-semibold">Categories</h5>
            <ul className="space-y-2.5">
              {footerCategoryLinks.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.sectionId)}
                    className="text-sm text-background/50 hover:text-background transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-xs tracking-[0.15em] uppercase mb-4 text-background/70 font-semibold">Information</h5>
            <ul className="space-y-2.5">
              {["About Us", "Contact", "FAQ", "Shipping", "Returns"].map(label => (
                <li key={label}>
                  <span className="text-sm text-background/50 cursor-default">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Separator className="bg-background/10" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <p className="text-xs text-background/30 text-center">
          © {new Date().getFullYear()} MAISON. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
