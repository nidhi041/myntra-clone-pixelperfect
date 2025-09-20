import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FilterState } from "./FilterSidebar";

interface KidsFilterSidebarProps {
  categoryName: string;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const KidsFilterSidebar = ({ categoryName, filters, onFilterChange }: KidsFilterSidebarProps) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    age: true,
    brand: true,
    price: true,
    size: true,
    discount: true
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const handleBrandChange = (brand: string, checked: boolean) => {
    const newBrands = checked 
      ? [...filters.brands, brand]
      : filters.brands.filter(b => b !== brand);
    onFilterChange({ ...filters, brands: newBrands });
  };

  const handlePriceChange = (priceRange: string, checked: boolean) => {
    const newPriceRanges = checked
      ? [...filters.priceRanges, priceRange]
      : filters.priceRanges.filter(p => p !== priceRange);
    onFilterChange({ ...filters, priceRanges: newPriceRanges });
  };

  const handleSizeChange = (size: string, checked: boolean) => {
    const newSizes = checked
      ? [...filters.sizes, size]
      : filters.sizes.filter(s => s !== size);
    onFilterChange({ ...filters, sizes: newSizes });
  };

  const handleDiscountChange = (discount: string) => {
    onFilterChange({ ...filters, discount });
  };

  const brands = ["H&M Kids", "Mothercare", "Benetton Kids", "Max Kids", "Cherokee", "Bata Kids", "Fisher-Price", "Chicco"];
  const ageGroups = ["0-2 years", "2-5 years", "5-10 years", "10+ years"];
  const sizes = ["0-3M", "3-6M", "6-12M", "1-2Y", "2-3Y", "3-4Y", "4-5Y", "5-6Y", "6-7Y", "7-8Y", "8-9Y", "9-10Y"];

  return (
    <div className="w-64 bg-gradient-to-b from-orange-50 to-yellow-50 border-r border-orange-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-orange-200">
        <h3 className="font-semibold text-sm uppercase tracking-wide text-orange-700">FILTERS</h3>
      </div>

      {/* Categories */}
      <div className="border-b border-orange-200">
        <button
          onClick={() => toggleSection("categories")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-orange-700"
        >
          CATEGORIES
          {openSections.categories ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.categories && (
          <div className="px-4 pb-4">
            <div className="text-sm text-orange-600 font-medium mb-2">{categoryName}</div>
          </div>
        )}
      </div>

      {/* Age Group */}
      <div className="border-b border-orange-200">
        <button
          onClick={() => toggleSection("age")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-orange-700"
        >
          AGE GROUP
          {openSections.age ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.age && (
          <div className="px-4 pb-4 space-y-2">
            {ageGroups.map(age => (
              <label key={age} className="flex items-center space-x-2 text-sm">
                <input type="checkbox" className="rounded border-orange-300 text-orange-500" />
                <span>{age}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Brand */}
      <div className="border-b border-orange-200">
        <button
          onClick={() => toggleSection("brand")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-orange-700"
        >
          BRAND
          {openSections.brand ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.brand && (
          <div className="px-4 pb-4 space-y-2">
            {brands.map(brand => (
              <label key={brand} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-orange-300 text-orange-500" 
                  checked={filters.brands.includes(brand)}
                  onChange={(e) => handleBrandChange(brand, e.target.checked)}
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Price */}
      <div className="border-b border-orange-200">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-orange-700"
        >
          PRICE
          {openSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.price && (
          <div className="px-4 pb-4 space-y-2">
            {["Rs. 199 to Rs. 499", "Rs. 499 to Rs. 999", "Rs. 999 to Rs. 1999", "Rs. 1999 to Rs. 3999", "Rs. 3999 to Rs. 7999"].map(range => (
              <label key={range} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-orange-300 text-orange-500" 
                  checked={filters.priceRanges.includes(range)}
                  onChange={(e) => handlePriceChange(range, e.target.checked)}
                />
                <span>{range}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Size */}
      <div className="border-b border-orange-200">
        <button
          onClick={() => toggleSection("size")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-orange-700"
        >
          SIZE
          {openSections.size ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.size && (
          <div className="px-4 pb-4">
            <div className="grid grid-cols-3 gap-2">
              {sizes.map(size => (
                <label key={size} className={`flex items-center justify-center border border-orange-300 rounded p-2 text-sm cursor-pointer hover:border-orange-500 hover:bg-orange-100 ${
                  filters.sizes.includes(size) ? 'border-orange-500 bg-orange-100' : ''
                }`}>
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={filters.sizes.includes(size)}
                    onChange={(e) => handleSizeChange(size, e.target.checked)}
                  />
                  <span>{size}</span>
                </label>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Discount */}
      <div className="border-b border-orange-200">
        <button
          onClick={() => toggleSection("discount")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-orange-700"
        >
          DISCOUNT RANGE
          {openSections.discount ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.discount && (
          <div className="px-4 pb-4 space-y-2">
            {["10% and above", "20% and above", "30% and above", "40% and above", "50% and above"].map(discount => (
              <label key={discount} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="radio" 
                  name="discount" 
                  className="rounded border-orange-300 text-orange-500" 
                  checked={filters.discount === discount}
                  onChange={() => handleDiscountChange(discount)}
                />
                <span>{discount}</span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default KidsFilterSidebar;