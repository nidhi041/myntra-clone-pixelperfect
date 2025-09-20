import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { FilterState } from "./FilterSidebar";

interface BeautyFilterSidebarProps {
  categoryName: string;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const BeautyFilterSidebar = ({ categoryName, filters, onFilterChange }: BeautyFilterSidebarProps) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    brand: true,
    price: true,
    skintype: true,
    shade: true,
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

  const brands = ["Maybelline", "L'Oreal Paris", "Lakme", "MAC", "Nykaa Cosmetics", "Urban Decay", "Revlon", "Fenty Beauty"];
  const skinTypes = ["Oily", "Dry", "Combination", "Sensitive", "Normal", "Mature"];
  const shades = ["Fair", "Light", "Medium", "Tan", "Deep", "All Skin Tones"];

  return (
    <div className="w-64 bg-gradient-to-b from-pink-50 to-purple-50 border-r border-pink-200 h-full overflow-y-auto">
      <div className="p-4 border-b border-pink-200">
        <h3 className="font-semibold text-sm uppercase tracking-wide text-pink-700">FILTERS</h3>
      </div>

      {/* Categories */}
      <div className="border-b border-pink-200">
        <button
          onClick={() => toggleSection("categories")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-pink-700"
        >
          CATEGORIES
          {openSections.categories ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.categories && (
          <div className="px-4 pb-4">
            <div className="text-sm text-pink-600 font-medium mb-2">{categoryName}</div>
          </div>
        )}
      </div>

      {/* Brand */}
      <div className="border-b border-pink-200">
        <button
          onClick={() => toggleSection("brand")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-pink-700"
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
                  className="rounded border-pink-300 text-pink-500" 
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
      <div className="border-b border-pink-200">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-pink-700"
        >
          PRICE
          {openSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.price && (
          <div className="px-4 pb-4 space-y-2">
            {["Rs. 199 to Rs. 599", "Rs. 599 to Rs. 1199", "Rs. 1199 to Rs. 2499", "Rs. 2499 to Rs. 4999", "Rs. 4999 to Rs. 9999"].map(range => (
              <label key={range} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-pink-300 text-pink-500" 
                  checked={filters.priceRanges.includes(range)}
                  onChange={(e) => handlePriceChange(range, e.target.checked)}
                />
                <span>{range}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Skin Type */}
      <div className="border-b border-pink-200">
        <button
          onClick={() => toggleSection("skintype")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-pink-700"
        >
          SKIN TYPE
          {openSections.skintype ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.skintype && (
          <div className="px-4 pb-4 space-y-2">
            {skinTypes.map(type => (
              <label key={type} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded border-pink-300 text-pink-500" />
                <span>{type}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Shade */}
      <div className="border-b border-pink-200">
        <button
          onClick={() => toggleSection("shade")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-pink-700"
        >
          SHADE
          {openSections.shade ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.shade && (
          <div className="px-4 pb-4 space-y-2">
            {shades.map(shade => (
              <label key={shade} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input type="checkbox" className="rounded border-pink-300 text-pink-500" />
                <span>{shade}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Discount */}
      <div className="border-b border-pink-200">
        <button
          onClick={() => toggleSection("discount")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm text-pink-700"
        >
          DISCOUNT RANGE
          {openSections.discount ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.discount && (
          <div className="px-4 pb-4 space-y-2">
            {["15% and above", "25% and above", "35% and above", "45% and above", "55% and above"].map(discount => (
              <label key={discount} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="radio" 
                  name="discount" 
                  className="rounded border-pink-300 text-pink-500" 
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

export default BeautyFilterSidebar;