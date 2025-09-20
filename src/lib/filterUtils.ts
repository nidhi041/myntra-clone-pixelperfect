import { FilterState } from "@/components/FilterSidebar";

interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  ratingCount: number;
  image: string;
  isWishlisted?: boolean;
}

export const filterProducts = (products: Product[], filters: FilterState): Product[] => {
  return products.filter(product => {
    // Brand filter
    if (filters.brands.length > 0 && !filters.brands.includes(product.brand)) {
      return false;
    }

    // Price range filter
    if (filters.priceRanges.length > 0) {
      const matchesPriceRange = filters.priceRanges.some(range => {
        const [min, max] = getPriceRange(range);
        return product.price >= min && product.price <= max;
      });
      if (!matchesPriceRange) return false;
    }

    // Discount filter
    if (filters.discount) {
      const minDiscount = parseInt(filters.discount.split('%')[0]);
      if (!product.discount || product.discount < minDiscount) {
        return false;
      }
    }

    return true;
  });
};

const getPriceRange = (range: string): [number, number] => {
  switch (range) {
    case "Rs. 149 to Rs. 599":
      return [149, 599];
    case "Rs. 599 to Rs. 999":
      return [599, 999];
    case "Rs. 999 to Rs. 1999":
      return [999, 1999];
    case "Rs. 1999 to Rs. 4999":
      return [1999, 4999];
    case "Rs. 4999 to Rs. 9999":
      return [4999, 9999];
    // Beauty-specific price ranges
    case "Rs. 199 to Rs. 599":
      return [199, 599];
    case "Rs. 599 to Rs. 1199":
      return [599, 1199];
    case "Rs. 1199 to Rs. 2499":
      return [1199, 2499];
    case "Rs. 2499 to Rs. 4999":
      return [2499, 4999];
    case "Rs. 4999 to Rs. 9999":
      return [4999, 9999];
    // Kids-specific price ranges
    case "Rs. 199 to Rs. 499":
      return [199, 499];
    case "Rs. 499 to Rs. 999":
      return [499, 999];
    case "Rs. 1999 to Rs. 3999":
      return [1999, 3999];
    case "Rs. 3999 to Rs. 7999":
      return [3999, 7999];
    // Studio-specific price ranges
    case "Rs. 999 to Rs. 2999":
      return [999, 2999];
    case "Rs. 2999 to Rs. 6999":
      return [2999, 6999];
    case "Rs. 6999 to Rs. 14999":
      return [6999, 14999];
    case "Rs. 14999 to Rs. 29999":
      return [14999, 29999];
    case "Rs. 29999 to Rs. 59999":
      return [29999, 59999];
    default:
      return [0, Infinity];
  }
};