import { useState } from "react";
import { Heart, ShoppingBag, X } from "lucide-react";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { featuredProducts } from "@/data/mockData";

const Wishlist = () => {
  const { addItem } = useCart();
  const [wishlistItems, setWishlistItems] = useState(
    featuredProducts.filter(product => product.isWishlisted)
  );

  const removeFromWishlist = (productId: string) => {
    setWishlistItems(prev => prev.filter(item => item.id !== productId));
  };

  const moveToCart = (product: any) => {
    addItem({
      id: product.id,
      name: product.name,
      brand: product.brand,
      price: product.price,
      originalPrice: product.originalPrice,
      image: product.image
    });
    removeFromWishlist(product.id);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="h-6 w-6 text-primary" />
          <h1 className="text-2xl font-bold">My Wishlist</h1>
          <span className="text-muted-foreground">({wishlistItems.length} items)</span>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="text-center py-16">
            <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">
              Add items you love to your wishlist. Review them anytime and easily move them to the bag.
            </p>
            <Button onClick={() => window.location.href = "/"}>
              Continue Shopping
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((product) => (
              <div key={product.id} className="bg-card rounded-lg border border-border overflow-hidden group">
                <div className="relative aspect-[3/4]">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                  
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white p-2 rounded-full shadow-sm"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-4">
                      <Button 
                        onClick={() => moveToCart(product)}
                        className="w-full"
                      >
                        <ShoppingBag className="h-4 w-4 mr-2" />
                        Move to Bag
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="p-4 space-y-2">
                  <div className="text-sm font-medium text-muted-foreground uppercase">
                    {product.brand}
                  </div>
                  <h3 className="font-medium text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">₹{product.price.toLocaleString()}</span>
                    {product.originalPrice && (
                      <>
                        <span className="text-sm text-muted-foreground line-through">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                        <span className="text-sm text-primary font-medium">
                          ({product.discount}% OFF)
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Wishlist;