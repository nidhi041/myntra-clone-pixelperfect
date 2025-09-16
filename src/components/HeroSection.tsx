import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-accent/10 to-primary/5 py-16 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 border border-primary rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-48 h-48 border border-primary rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-primary rounded-full blur-xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            New Collection Available
          </div>

          {/* Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
              Fashion at Your
              <span className="text-primary block">Fingertips</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover the latest trends in fashion, beauty, and lifestyle. 
              Shop from over 5000+ brands with exciting offers and fast delivery.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="btn-myntra group">
              Explore Collection
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="btn-myntra-outline">
              Watch Lookbook
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border/50">
            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-bold text-foreground">5000+</div>
              <div className="text-sm text-muted-foreground">Brands</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-bold text-foreground">2M+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl md:text-3xl font-bold text-foreground">50K+</div>
              <div className="text-sm text-muted-foreground">Products</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;