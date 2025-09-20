import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import StudioFilterSidebar from "@/components/StudioFilterSidebar";
import { FilterState } from "@/components/FilterSidebar";
import { studioProducts } from "@/data/studioData";
import { filterProducts } from "@/lib/filterUtils";

const Studio = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>("trending");
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    priceRanges: [],
    colors: [],
    sizes: [],
    discount: ""
  });

  useEffect(() => {
    const category = searchParams.get("category");
    if (category && studioProducts[category as keyof typeof studioProducts]) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchParams({ category: categoryId });
  };

  const getCategoryTitle = (categoryId: string) => {
    const titles: Record<string, string> = {
      trending: "Trending Now",
      celebrity: "Celebrity Style",
      seasonal: "Seasonal Collections",
      designer: "Designer Wear",
      ethnic: "Ethnic Fusion",
      streetstyle: "Street Style"
    };
    return titles[categoryId] || "Studio Collection";
  };

  const baseProducts = studioProducts[selectedCategory as keyof typeof studioProducts] || [];
  
  const filteredProducts = useMemo(() => {
    return filterProducts(baseProducts, filters);
  }, [baseProducts, filters]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-indigo-50">
      <Header selectedCategory="Studio" onCategorySelect={handleCategorySelect} />
      
      <main className="pt-4">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-12 mb-8">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl font-bold mb-4">Myntra Studio</h1>
            <p className="text-xl opacity-90">Curated Fashion • Trending Styles • Designer Collections</p>
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="container mx-auto px-4 mb-6">
          <div className="text-sm text-muted-foreground">
            Home / Studio / {getCategoryTitle(selectedCategory)}
          </div>
        </div>

        {/* Main Content with Filter */}
        <div className="flex">
          {/* Filter Sidebar */}
          <StudioFilterSidebar 
            categoryName={getCategoryTitle(selectedCategory)} 
            filters={filters}
            onFilterChange={handleFilterChange}
          />
          
          {/* Product Grid */}
          <div className="flex-1">
            <ProductGrid
              title={`${getCategoryTitle(selectedCategory)} (${filteredProducts.length} items)`}
              products={filteredProducts}
              showViewAll={false}
            />
          </div>
        </div>
      </main>
      
      <footer className="bg-gradient-to-r from-purple-100 to-indigo-100 py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-purple-600 mb-4">Myntra Studio</div>
          <p className="text-purple-700">
            Fashion Forward - Discover curated collections and trending styles
          </p>
          <div className="mt-8 text-sm text-purple-600">
            © 2024 Myntra. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Studio;