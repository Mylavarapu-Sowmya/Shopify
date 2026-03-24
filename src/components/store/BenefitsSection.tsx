import { Truck, Shield, Gem, Undo2 } from "lucide-react";

const benefits = [
  { icon: Truck, title: "Free Shipping", description: "Complimentary delivery on all orders over $150" },
  { icon: Undo2, title: "Easy Returns", description: "30-day hassle-free returns & exchanges" },
  { icon: Gem, title: "Premium Materials", description: "Only the finest fabrics and craftsmanship" },
  { icon: Shield, title: "Secure Payment", description: "SSL encrypted checkout you can trust" },
];

export function BenefitsSection() {
  return (
    <section className="border-y border-border py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {benefits.map(benefit => (
            <div key={benefit.title} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                <benefit.icon className="h-5 w-5 text-accent" />
              </div>
              <h3 className="text-sm font-semibold mb-1">{benefit.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
