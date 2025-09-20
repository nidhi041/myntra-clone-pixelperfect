import { Heart, Star, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/contexts/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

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
    id,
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
  
  const { addItem } = useCart();
  const navigate = useNavigate();
  const [isWishlistActive, setIsWishlistActive] = useState(isWishlisted);

  const handleAddToBag = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id,
      name,
      brand,
      price,
      originalPrice,
      image
    });
  };

  return (
    <div 
      className="product-card bg-card rounded-lg overflow-hidden border border-border group cursor-pointer"
      onClick={() => navigate(`/product/${id}`)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={image}
          alt={name}
          className="product-card-image w-full h-full object-cover"
        />
        
        {/* Action Buttons */}
        <div className="absolute top-2 right-2 flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="bg-white/80 hover:bg-white shadow-sm"
            onClick={(e) => {
              e.preventDefault();
              setIsWishlistActive(!isWishlistActive);
            }}
          >
            <Heart
              className={`h-4 w-4 ${
                isWishlistActive ? "fill-primary text-primary" : "text-muted-foreground"
              }`}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-white/80 hover:bg-white shadow-sm"
            onClick={handleAddToBag}
          >
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </Button>
        </div>

        {/* Discount Badge */}
        {discount && (
          <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
            {discount}% OFF
          </Badge>
        )}

        {/* Quick Actions on Hover */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-4">
            <Button className="w-full btn-myntra" onClick={handleAddToBag}>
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