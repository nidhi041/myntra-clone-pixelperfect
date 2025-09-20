import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import RisingStarsCarousel from "@/components/RisingStarsCarousel";
import ProductGrid from "@/components/ProductGrid";
import { categories, featuredProducts, trendingProducts, newArrivals } from "@/data/mockData";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        <HeroSection />
        
        <CategorySection 
          title="Shop by Category"
          categories={categories}
        />
        
        <RisingStarsCarousel />
        
        <ProductGrid
          title="Featured Products"
          products={featuredProducts}
          viewAllLink="/featured"
        />
        
        <ProductGrid
          title="Trending Now"
          products={trendingProducts}
          viewAllLink="/trending"
        />
        
        <ProductGrid
          title="New Arrivals"
          products={newArrivals}
          viewAllLink="/new-arrivals"
        />
      </main>
      
      <footer className="bg-secondary py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-primary mb-4">Myntra</div>
          <p className="text-muted-foreground">
            Fashion at Your Fingertips - Shop the latest trends with style
          </p>
          <div className="mt-8 text-sm text-muted-foreground">
            © 2024 Myntra. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
