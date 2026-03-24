import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import leatherJacket from "@/assets/signature-leather-jacket.jpg";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function SignatureLeatherJacket() {
  return (
    <section className="relative h-[80vh] min-h-[500px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={leatherJacket}
          alt="The Signature Leather Jacket"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
      </div>
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-lg">
          <p className="text-xs tracking-[0.25em] uppercase text-accent mb-4 font-medium">
            Editor's Pick
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-background leading-[1.1] mb-4">
            The Signature<br />Leather Jacket
          </h2>
          <p className="text-background/70 text-sm lg:text-base leading-relaxed mb-8 max-w-sm">
            Hand-stitched from Italian full-grain leather. A statement classic engineered to last a lifetime and age beautifully.
          </p>
          <Button
            onClick={() => scrollToSection("men")}
            className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8 py-6 text-xs font-semibold tracking-wide uppercase"
          >
            Shop Now <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
