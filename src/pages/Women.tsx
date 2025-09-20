import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import FilterSidebar, { FilterState } from "@/components/FilterSidebar";
import { womenProducts } from "@/data/womenData";
import { filterProducts } from "@/lib/filterUtils";

const Women = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>("indian");
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    priceRanges: [],
    colors: [],
    sizes: [],
    discount: ""
  });

  useEffect(() => {
    const category = searchParams.get("category");
    if (category && womenProducts[category as keyof typeof womenProducts]) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchParams({ category: categoryId });
  };

  const getCategoryTitle = (categoryId: string) => {
    const titles: Record<string, string> = {
      indian: "Indian & Fusion Wear",
      western: "Western Wear",
      footwear: "Footwear",
      sports: "Sports & Active Wear",
      beauty: "Beauty & Personal Care",
      gadgets: "Gadgets"
    };
    return titles[categoryId] || "Women's Products";
  };

  const baseProducts = womenProducts[selectedCategory as keyof typeof womenProducts] || [];
  
  const filteredProducts = useMemo(() => {
    return filterProducts(baseProducts, filters);
  }, [baseProducts, filters]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header selectedCategory="Women" onCategorySelect={handleCategorySelect} />
      
      <main className="pt-4">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 mb-6">
          <div className="text-sm text-muted-foreground">
            Home / Women / {getCategoryTitle(selectedCategory)}
          </div>
        </div>

        {/* Main Content with Filter */}
        <div className="flex">
          {/* Filter Sidebar */}
          <FilterSidebar 
            categoryName={getCategoryTitle(selectedCategory)} 
            filters={filters}
            onFilterChange={handleFilterChange}
          />
          
          {/* Product Grid */}
          <div className="flex-1">
            <ProductGrid
              title={`Women's ${getCategoryTitle(selectedCategory)} (${filteredProducts.length} items)`}
              products={filteredProducts}
              showViewAll={false}
            />
          </div>
        </div>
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

export default Women;