import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import storyNewArrivals from "@/assets/story-newarrivals.jpg";
import storyTrending from "@/assets/story-trending.jpg";
import storyAutumnWinter from "@/assets/story-autumn-winter.jpg";
import storyAutumnModel from "@/assets/story-autumn-model.jpg";

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function OurStoryInStyle() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="text-center mb-12">
        <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 font-medium">
          Collections
        </p>
        <h2 className="text-3xl lg:text-4xl font-bold">Our Story in Style</h2>
      </div>

      {/* New Arrivals Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="rounded-xl overflow-hidden">
          <img
            src={storyNewArrivals}
            alt="New arrivals collection"
            loading="lazy"
            className="w-full h-full object-cover aspect-[4/3]"
          />
        </div>
        <div className="flex flex-col justify-center p-6 lg:p-12 bg-secondary/30 rounded-xl">
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 font-medium">
            Just Dropped
          </p>
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">New Arrivals</h3>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6 max-w-md">
            Be the first to wear the latest additions to our curated collection. Fresh styles, bold statements.
          </p>
          <div>
            <Button
              onClick={() => scrollToSection("new")}
              className="rounded-full px-6 text-xs font-semibold tracking-wide uppercase"
            >
              Shop Collection <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Trending Now Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="flex flex-col justify-center p-6 lg:p-12 bg-foreground text-background rounded-xl order-2 lg:order-1">
          <p className="text-xs tracking-[0.2em] uppercase text-background/50 mb-3 font-medium">
            Most Wanted
          </p>
          <h3 className="text-2xl lg:text-3xl font-bold mb-4">Trending Now</h3>
          <p className="text-background/60 text-sm leading-relaxed mb-6 max-w-md">
            Discover what everyone is wearing right now. The pieces our community can't get enough of.
          </p>
          <div>
            <Button
              onClick={() => scrollToSection("best")}
              variant="outline"
              className="rounded-full px-6 text-xs font-semibold tracking-wide uppercase border-background/30 text-background hover:bg-background/10"
            >
              Shop Collection <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="rounded-xl overflow-hidden order-1 lg:order-2">
          <img
            src={storyTrending}
            alt="Trending now collection"
            loading="lazy"
            className="w-full h-full object-cover aspect-[4/3]"
          />
        </div>
      </div>

      {/* Autumn / Winter Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl overflow-hidden">
          <img
            src={storyAutumnWinter}
            alt="Autumn winter collection"
            loading="lazy"
            className="w-full h-64 lg:h-80 object-cover"
          />
        </div>
        <div className="rounded-xl overflow-hidden relative group cursor-pointer" onClick={() => scrollToSection("winter")}>
          <img
            src={storyAutumnModel}
            alt="Autumn winter fashion"
            loading="lazy"
            className="w-full h-64 lg:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <p className="text-xs tracking-[0.2em] uppercase text-accent mb-2 font-medium">
              Autumn / Winter 2026
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
