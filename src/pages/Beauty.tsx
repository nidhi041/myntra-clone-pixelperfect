import { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import Header from "@/components/Header";
import ProductGrid from "@/components/ProductGrid";
import BeautyFilterSidebar from "@/components/BeautyFilterSidebar";
import { FilterState } from "@/components/FilterSidebar";
import { beautyProducts } from "@/data/beautyData";
import { filterProducts } from "@/lib/filterUtils";

const Beauty = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>("makeup");
  const [filters, setFilters] = useState<FilterState>({
    brands: [],
    priceRanges: [],
    colors: [],
    sizes: [],
    discount: ""
  });

  useEffect(() => {
    const category = searchParams.get("category");
    if (category && beautyProducts[category as keyof typeof beautyProducts]) {
      setSelectedCategory(category);
    }
  }, [searchParams]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSearchParams({ category: categoryId });
  };

  const getCategoryTitle = (categoryId: string) => {
    const titles: Record<string, string> = {
      makeup: "Makeup",
      skincare: "Skincare",
      premium: "Premium Beauty",
      lipsticks: "Lipsticks",
      eyemakeup: "Eye Makeup",
      face: "Face"
    };
    return titles[categoryId] || "Beauty Products";
  };

  const baseProducts = beautyProducts[selectedCategory as keyof typeof beautyProducts] || [];
  
  const filteredProducts = useMemo(() => {
    return filterProducts(baseProducts, filters);
  }, [baseProducts, filters]);

  const handleFilterChange = (newFilters: FilterState) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50">
      <Header selectedCategory="Beauty" onCategorySelect={handleCategorySelect} />
      
      <main className="pt-4">
        {/* Breadcrumb */}
        <div className="container mx-auto px-4 mb-6">
          <div className="text-sm text-muted-foreground">
            Home / Beauty / {getCategoryTitle(selectedCategory)}
          </div>
        </div>

        {/* Main Content with Filter */}
        <div className="flex">
          {/* Filter Sidebar */}
          <BeautyFilterSidebar 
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
      
      <footer className="bg-gradient-to-r from-pink-100 to-purple-100 py-12 mt-16">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold text-pink-600 mb-4">Myntra Beauty</div>
          <p className="text-pink-700">
            Discover Your Beauty - Shop premium cosmetics and skincare
          </p>
          <div className="mt-8 text-sm text-pink-600">
            © 2024 Myntra. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Beauty;