import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface FilterState {
  brands: string[];
  priceRanges: string[];
  colors: string[];
  sizes: string[];
  discount: string;
}

interface FilterSidebarProps {
  categoryName: string;
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
}

const FilterSidebar = ({ categoryName, filters, onFilterChange }: FilterSidebarProps) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    brand: true,
    price: true,
    color: true,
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

  const handleColorChange = (color: string, checked: boolean) => {
    const newColors = checked
      ? [...filters.colors, color]
      : filters.colors.filter(c => c !== color);
    onFilterChange({ ...filters, colors: newColors });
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

  const brands = ["Nike", "Adidas", "Levi's", "U.S. Polo Assn.", "HRX", "Roadster", "Puma", "Reebok"];
  const colors = ["Black", "White", "Blue", "Red", "Green", "Grey", "Navy", "Brown"];
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full overflow-y-auto">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-sm uppercase tracking-wide">FILTERS</h3>
      </div>

      {/* Categories */}
      <div className="border-b">
        <button
          onClick={() => toggleSection("categories")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm"
        >
          CATEGORIES
          {openSections.categories ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.categories && (
          <div className="px-4 pb-4">
            <div className="text-sm text-primary font-medium mb-2">{categoryName}</div>
          </div>
        )}
      </div>

      {/* Brand */}
      <div className="border-b">
        <button
          onClick={() => toggleSection("brand")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm"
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
                  className="rounded border-gray-300" 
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
      <div className="border-b">
        <button
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm"
        >
          PRICE
          {openSections.price ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.price && (
          <div className="px-4 pb-4 space-y-2">
            {["Rs. 149 to Rs. 599", "Rs. 599 to Rs. 999", "Rs. 999 to Rs. 1999", "Rs. 1999 to Rs. 4999", "Rs. 4999 to Rs. 9999"].map(range => (
              <label key={range} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300" 
                  checked={filters.priceRanges.includes(range)}
                  onChange={(e) => handlePriceChange(range, e.target.checked)}
                />
                <span>{range}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Color */}
      <div className="border-b">
        <button
          onClick={() => toggleSection("color")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm"
        >
          COLOR
          {openSections.color ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.color && (
          <div className="px-4 pb-4 space-y-2">
            {colors.map(color => (
              <label key={color} className="flex items-center space-x-2 text-sm cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded border-gray-300" 
                  checked={filters.colors.includes(color)}
                  onChange={(e) => handleColorChange(color, e.target.checked)}
                />
                <span>{color}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Size */}
      <div className="border-b">
        <button
          onClick={() => toggleSection("size")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm"
        >
          SIZE
          {openSections.size ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
        {openSections.size && (
          <div className="px-4 pb-4">
            <div className="grid grid-cols-3 gap-2">
              {sizes.map(size => (
                <label key={size} className={`flex items-center justify-center border rounded p-2 text-sm cursor-pointer hover:border-primary ${
                  filters.sizes.includes(size) ? 'border-primary bg-primary/10' : ''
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
      <div className="border-b">
        <button
          onClick={() => toggleSection("discount")}
          className="w-full flex items-center justify-between p-4 text-left font-medium text-sm"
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
                  className="rounded border-gray-300" 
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

export default FilterSidebar;