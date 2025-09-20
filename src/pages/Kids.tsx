import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import KidsFilterSidebar from "@/components/KidsFilterSidebar";
import { FilterState } from "@/components/FilterSidebar";
import { kidsProducts } from "@/data/kidsData";
import { filterProducts } from "@/lib/filterUtils";

const Kids = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>("boys");
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    priceRanges: [],
    colors: [],
    sizes: [],
    discount: ""
  });

  useEffect(() => {
    const category = searchParams.get("category");
    if (category && kidsProducts[category as keyof typeof kidsProducts]) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchParams({ category: categoryId });
  };

  const getCategoryTitle = (categoryId: string) => {
    const titles: Record<string, string> = {
      boys: "Boys Clothing",
      girls: "Girls Clothing",
      footwear: "Footwear",
      toys: "Toys",
      babycare: "Baby Care"
    };
    return titles[categoryId] || "Kids Products";
  };

  const baseProducts = kidsProducts[selectedCategory as keyof typeof kidsProducts] || [];
  
  const filteredProducts = useMemo(() => {
    return filterProducts(baseProducts, filters);
  }, [baseProducts, filters]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-yellow-50">
      <Header selectedCategory="Kids" onCategorySelect={handleCategorySelect} />
      
      <main className="pt-4">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 mb-6">
          <div className="text-sm text-muted-foreground">
            Home / Kids / {getCategoryTitle(selectedCategory)}
          </div>
        </div>

        {/* Main Content with Filter */}
        <div className="flex">
          {/* Filter Sidebar */}
          <KidsFilterSidebar 
            categoryName={getCategoryTitle(selectedCategory)} 
            filters={filters}
            onFilterChange={handleFilterChange}
          />
          
          {/* Product Grid */}
          <div className="flex-1">
            <ProductGrid
              title={`Kids ${getCategoryTitle(selectedCategory)} (${filteredProducts.length} items)`}
              products={filteredProducts}
              showViewAll={false}
            />
          </div>
        </div>
      </main>
      
      <footer className="bg-orange-100 py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-orange-600 mb-4">Myntra</div>
          <p className="text-orange-700">
            Fashion at Your Fingertips - Shop the latest trends with style
          </p>
          <div className="mt-8 text-sm text-orange-600">
            © 2024 Myntra. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Kids;