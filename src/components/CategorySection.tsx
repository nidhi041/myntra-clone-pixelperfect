import { useNavigate } from "react-router-dom";

interface CategorySectionProps {
  title: string;
  categories: Array<{
    id: string;
    name: string;
    image: string;
    itemCount?: number;
  }>;
}

const CategorySection = ({ title, categories }: CategorySectionProps) => {
  const navigate = useNavigate();
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">{title}</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group cursor-pointer"
              onClick={() => navigate(`/${category.id}`)}
            >
              <div className="relative overflow-hidden rounded-full aspect-square mb-3 border-4 border-border group-hover:border-primary transition-colors duration-300">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="text-center">
                <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                {category.itemCount && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {category.itemCount.toLocaleString()}+ items
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;