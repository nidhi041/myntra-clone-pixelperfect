import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const RisingStarsCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const celebrities = [
    {
      id: 1,
      name: "Virat Kohli",
      image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&h=700&fit=crop&crop=face",
      brand: "PUMA x Myntra",
      tagline: "Champion's Choice",
      discount: "Flat 40% Off",
      category: "Sports & Athleisure"
    },
    {
      id: 2,
      name: "Deepika Padukone",
      image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=500&h=700&fit=crop&crop=face",
      brand: "Ethnic Couture",
      tagline: "Elegance Redefined",
      discount: "Up to 60% Off",
      category: "Designer Wear"
    },
    {
      id: 3,
      name: "Ranveer Singh",
      image: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?w=500&h=700&fit=crop&crop=face",
      brand: "Street Style",
      tagline: "Bold & Vibrant",
      discount: "Min. 50% Off",
      category: "Casual Wear"
    },
    {
      id: 4,
      name: "Alia Bhatt",
      image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=500&h=700&fit=crop&crop=face",
      brand: "Contemporary Chic",
      tagline: "Modern Minimalism",
      discount: "Flat 45% Off",
      category: "Western Wear"
    },
    {
      id: 5,
      name: "Hrithik Roshan",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=700&fit=crop&crop=face",
      brand: "Premium Formals",
      tagline: "Sophistication Personified",
      discount: "Up to 55% Off",
      category: "Formal Wear"
    },
    {
      id: 6,
      name: "Priyanka Chopra",
      image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&h=700&fit=crop&crop=face",
      brand: "Global Fashion",
      tagline: "International Style",
      discount: "Mega Sale 65% Off",
      category: "Luxury Collection"
    }
  ];

  const totalSlides = 3;
  
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(nextSlide, 4000);
      return () => clearInterval(interval);
    }
  }, [isHovered]);

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-[4px] text-gray-900 mb-4">
            RISING STARS
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Your favorite celebrities choose Myntra for their style statements
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto rounded-full mt-6"></div>
        </div>

        <div 
          className="relative overflow-hidden"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div
            className="flex transition-transform duration-700 ease-in-out"
            style={{
              transform: `translateX(-${currentIndex * 33.333}%)`
            }}
          >
            {[0, 1, 2].map((slideIndex) => (
              <div key={slideIndex} className="flex-shrink-0 w-full flex gap-6 px-4">
                {celebrities.slice(slideIndex * 2, slideIndex * 2 + 2).map((celebrity) => (
                  <div key={celebrity.id} className="flex-1">
                    <div className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:scale-[1.05] group">
                      <div className="aspect-[3/4] overflow-hidden relative">
                        <img
                          src={celebrity.image}
                          alt={celebrity.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                          CELEBRITY PICK
                        </div>
                      </div>
                      
                      <div className="p-6 bg-white">
                        <div className="mb-3">
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{celebrity.name}</h3>
                          <p className="text-sm text-purple-600 font-semibold">{celebrity.category}</p>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-sm font-medium text-gray-700 mb-1">{celebrity.brand}</p>
                          <p className="text-sm text-gray-600">{celebrity.tagline}</p>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-xl font-black text-pink-600">
                            {celebrity.discount}
                          </div>
                          <button className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold hover:from-pink-600 hover:to-purple-700 transition-all">
                            Shop Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white shadow-xl z-10 rounded-full w-14 h-14 border-2 border-purple-200"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-6 w-6 text-purple-600" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/95 hover:bg-white shadow-xl z-10 rounded-full w-14 h-14 border-2 border-purple-200"
            onClick={nextSlide}
          >
            <ChevronRight className="h-6 w-6 text-purple-600" />
          </Button>
        </div>

        <div className="flex justify-center mt-10 gap-3">
          {[0, 1, 2].map((index) => (
            <button
              key={index}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? "bg-gradient-to-r from-pink-500 to-purple-600 scale-125 shadow-lg" 
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              onClick={() => setCurrentIndex(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RisingStarsCarousel;