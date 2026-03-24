import { useState } from "react";
import { Menu, Search, User, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { CartDrawer } from "@/components/store/CartDrawer";

const navLinks = [
  { label: "Men", sectionId: "men" },
  { label: "Women", sectionId: "women" },
  { label: "New Arrivals", sectionId: "new" },
  { label: "Best Sellers", sectionId: "best" },
  { label: "Accessories", sectionId: "accessories" },
  { label: "Footwear", sectionId: "footwear" },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <div className="text-center py-2.5 px-4 text-xs tracking-wide font-medium" style={{ backgroundColor: 'hsl(4, 55%, 28%)', color: 'hsl(36, 33%, 96%)' }}>
        <button onClick={() => scrollToSection("new")} className="inline-flex items-center gap-1.5 hover:underline">
          Complimentary Shipping on Orders Over $300
          <ChevronRight className="h-3 w-3" />
        </button>
      </div>

      <header className="sticky top-0 z-50 bg-background/98 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 lg:h-16">
            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" className="h-9 w-9">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle className="font-body text-xl font-bold tracking-wide">MAISON</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-1 mt-6">
                  {navLinks.map(link => (
                    <button
                      key={link.label}
                      onClick={() => { scrollToSection(link.sectionId); setMobileOpen(false); }}
                      className="text-left text-base font-medium py-3 px-2 text-foreground/80 hover:text-foreground hover:bg-secondary rounded-md transition-colors"
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <button onClick={() => scrollToSection("hero")} className="flex items-center">
              <span className="font-body text-xl lg:text-2xl font-bold tracking-[0.15em]">MAISON</span>
            </button>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
              {navLinks.map(link => (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.sectionId)}
                  className="text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="h-9 w-9 hidden sm:flex">
                <Search className="h-[18px] w-[18px]" />
              </Button>
              <Button variant="ghost" size="icon" className="h-9 w-9 hidden sm:flex">
                <User className="h-[18px] w-[18px]" />
              </Button>
              <CartDrawer />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
