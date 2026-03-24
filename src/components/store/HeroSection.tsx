import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-fashion.jpg";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HeroSection() {
  return (
    <section id="hero" className="relative h-[90vh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="MAISON collection – premium fashion for men and women"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
      </div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-xl">
          <p className="text-xs tracking-[0.25em] uppercase text-background/60 mb-5 font-medium">
            Spring / Summer 2026
          </p>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-background leading-[1.05] mb-6">
            Elevate Your Style
          </h1>
          <p className="text-background/75 text-base lg:text-lg mb-10 leading-relaxed max-w-md">
            Discover curated collections designed to inspire confidence. Premium fabrics, timeless silhouettes, modern edge.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button
              onClick={() => scrollToSection("men")}
              size="lg"
              className="bg-background text-foreground hover:bg-background/90 font-medium text-sm tracking-wide px-8 py-6 rounded-full"
            >
              Shop Men <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              onClick={() => scrollToSection("women")}
              size="lg"
              variant="outline"
              className="border-background/40 text-background hover:bg-background/10 font-medium text-sm tracking-wide px-8 py-6 rounded-full"
            >
              Shop Women <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
