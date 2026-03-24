import { Star, Quote } from "lucide-react";

const reviews = [
  { name: "Sarah M.", text: "The quality of MAISON pieces is outstanding. Every item I've purchased feels premium and looks even better in person.", rating: 5 },
  { name: "James K.", text: "Finally found a brand that understands modern menswear. The fit, the fabric — everything is perfect.", rating: 5 },
  { name: "Elena R.", text: "Their seasonal collection is always on point. I've been a loyal customer for two years and the consistency is remarkable.", rating: 5 },
];

export function ReviewsSection() {
  return (
    <section className="bg-card py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-3 font-medium">Testimonials</p>
          <h2 className="text-3xl lg:text-4xl font-bold">What Our Customers Say</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {reviews.map((review) => (
            <div key={review.name} className="bg-background rounded-xl p-6 lg:p-8 relative">
              <Quote className="h-8 w-8 text-accent/20 mb-4" />
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6">"{review.text}"</p>
              <p className="text-sm font-semibold">{review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
