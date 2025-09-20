import ProductCard from "./ProductCard";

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

interface ProductGridProps {
  title: string;
  products: Product[];
  viewAllLink?: string;
  showViewAll?: boolean;
}

const ProductGrid = ({ title, products, viewAllLink, showViewAll = true }: ProductGridProps) => {
  return (
    <section className="py-12 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-foreground mb-2">{title}</h2>
            <div className="w-20 h-1 bg-primary rounded-full"></div>
          </div>
          {showViewAll && viewAllLink && (
            <button className="text-primary hover:text-primary-hover font-medium transition-colors">
              View All →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;