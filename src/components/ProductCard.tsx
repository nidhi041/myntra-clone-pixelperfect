import { Heart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: {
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
  };
}

const ProductCard = ({ product }: ProductCardProps) => {
  const {
    name,
    brand,
    price,
    originalPrice,
    discount,
    rating,
    ratingCount,
    image,
    isWishlisted = false
  } = product;

  return (
    <div className="product-card bg-card rounded-lg overflow-hidden border border-border group">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={image}
          alt={name}
          className="product-card-image w-full h-full object-cover"
        />
        
        {/* Wishlist Button */}
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 bg-white/80 hover:bg-white shadow-sm"
        >
          <Heart
            className={`h-4 w-4 ${
              isWishlisted ? "fill-primary text-primary" : "text-muted-foreground"
            }`}
          />
        </Button>

        {/* Discount Badge */}
        {discount && (
          <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
            {discount}% OFF
          </Badge>
        )}

        {/* Quick Actions on Hover */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-4">
            <Button className="w-full btn-myntra">
              Add to Bag
            </Button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-2">
        {/* Brand */}
        <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {brand}
        </div>

        {/* Product Name */}
        <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-tight">
          {name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <Star className="h-3 w-3 fill-primary text-primary" />
            <span className="text-xs font-medium">{rating}</span>
          </div>
          <span className="text-xs text-muted-foreground">
            ({ratingCount.toLocaleString()})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="price-discounted">₹{price.toLocaleString()}</span>
          {originalPrice && (
            <>
              <span className="price-original">₹{originalPrice.toLocaleString()}</span>
              <span className="price-discount">({discount}% OFF)</span>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;