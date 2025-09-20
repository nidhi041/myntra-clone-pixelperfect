import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FilterState } from "./FilterSidebar";

interface StudioFilterSidebarProps {
  categoryName: string;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const StudioFilterSidebar = ({ categoryName, filters, onFilterChange }: StudioFilterSidebarProps) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    brand: true,
    price: true,
    style: true,
    occasion: true,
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

  const handleDiscountChange = (discount: string) => {
    onFilterChange({ ...filters, discount });
  };

  const brands = ["H&M Studio", "Zara Studio", "COS Studio", "Versace Studio", "Tom Ford Studio", "Sabyasachi Studio", "Supreme Studio", "Fear of God Studio"];
  const styles = ["Minimalist", "Maximalist", "Vintage", "Contemporary", "Avant-garde", "Classic", "Bohemian", "Edgy"];
  const occasions = ["Casual", "Formal", "Party", "Wedding", "Date Night", "Work", "Weekend", "Vacation"];

  return (
    <div className="w-64 bg-gradient-to-b from-purple-50 to-indigo-50 border-r border-purple-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-purple-200">
        <h3 className="font-semibold text-sm uppercase tracking-wide text-purple-700">FILTERS</h3>
      </div>

      {/* Categories */}
      <div className="border-b border-purple-200">
        <button
          onClick={() => toggleSection("categories")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-purple-700"
        >
          CATEGORIES
          {openSections.categories ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.categories && (
          <div className="px-4 pb-4">
            <div className="text-sm text-purple-600 font-medium mb-2">{categoryName}</div>
          </div>
        )}
      </div>

      {/* Brand */}
      <div className="border-b border-purple-200">
        <button
          onClick={() => toggleSection("brand")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-purple-700"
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
                  className="rounded border-purple-300 text-purple-500" 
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
      <div className="border-b border-purple-200">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-purple-700"
        >
          PRICE
          {openSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.price && (
          <div className="px-4 pb-4 space-y-2">
            {["Rs. 999 to Rs. 2999", "Rs. 2999 to Rs. 6999", "Rs. 6999 to Rs. 14999", "Rs. 14999 to Rs. 29999", "Rs. 29999 to Rs. 59999"].map(range => (
              <label key={range} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-purple-300 text-purple-500" 
                  checked={filters.priceRanges.includes(range)}
                  onChange={(e) => handlePriceChange(range, e.target.checked)}
                />
                <span>{range}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Style */}
      <div className="border-b border-purple-200">
        <button
          onClick={() => toggleSection("style")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-purple-700"
        >
          STYLE
          {openSections.style ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.style && (
          <div className="px-4 pb-4 space-y-2">
            {styles.map(style => (
              <label key={style} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded border-purple-300 text-purple-500" />
                <span>{style}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Occasion */}
      <div className="border-b border-purple-200">
        <button
          onClick={() => toggleSection("occasion")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-purple-700"
        >
          OCCASION
          {openSections.occasion ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.occasion && (
          <div className="px-4 pb-4 space-y-2">
            {occasions.map(occasion => (
              <label key={occasion} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded border-purple-300 text-purple-500" />
                <span>{occasion}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Discount */}
      <div className="border-b border-purple-200">
        <button
          onClick={() => toggleSection("discount")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-purple-700"
        >
          DISCOUNT RANGE
          {openSections.discount ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.discount && (
          <div className="px-4 pb-4 space-y-2">
            {["25% and above", "30% and above", "35% and above", "40% and above", "50% and above"].map(discount => (
              <label key={discount} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="radio" 
                  name="discount" 
                  className="rounded border-purple-300 text-purple-500" 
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

export default StudioFilterSidebar;