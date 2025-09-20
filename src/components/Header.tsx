import { Search, Heart, ShoppingBag, User, Menu } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MenNavSidebar from "./MenNavSidebar";
import WomenNavSidebar from "./WomenNavSidebar";
import KidsNavSidebar from "./KidsNavSidebar";
import BeautyNavSidebar from "./BeautyNavSidebar";
import StudioNavSidebar from "./StudioNavSidebar";
import AuthModal from "./AuthModal";
import CartSidebar from "./CartSidebar";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useIsMobile } from "@/hooks/use-mobile";

interface HeaderProps {
  selectedCategory?: string;
  onCategorySelect?: (categoryId: string) => void;
}

const Header = ({ selectedCategory, onCategorySelect }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMenSidebarOpen, setIsMenSidebarOpen] = useState(false);
  const [isWomenSidebarOpen, setIsWomenSidebarOpen] = useState(false);
  const [isKidsSidebarOpen, setIsKidsSidebarOpen] = useState(false);
  const [isBeautySidebarOpen, setIsBeautySidebarOpen] = useState(false);
  const [isStudioSidebarOpen, setIsStudioSidebarOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { user, isLoggedIn, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const categories = [
    "Men", "Women", "Kids", "Home & Living", "Beauty", "Studio"
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container mx-auto px-4">
        {/* Top Bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
            <div 
              className="text-2xl font-bold text-primary cursor-pointer"
              onClick={() => navigate("/")}
            >
              Myntra
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {categories.map((category) => (
              <div key={category} className="relative">
                <button
                  className={`nav-link py-2 ${selectedCategory === category ? 'text-primary' : ''}`}
                  onMouseEnter={() => {
                    if (category === "Men") setIsMenSidebarOpen(true);
                    if (category === "Women") setIsWomenSidebarOpen(true);
                    if (category === "Kids") setIsKidsSidebarOpen(true);
                    if (category === "Beauty") setIsBeautySidebarOpen(true);
                    if (category === "Studio") setIsStudioSidebarOpen(true);
                  }}
                  onMouseLeave={() => {
                    if (category === "Men") setIsMenSidebarOpen(false);
                    if (category === "Women") setIsWomenSidebarOpen(false);
                    if (category === "Kids") setIsKidsSidebarOpen(false);
                    if (category === "Beauty") setIsBeautySidebarOpen(false);
                    if (category === "Studio") setIsStudioSidebarOpen(false);
                  }}
                  onClick={() => {
                    if (category === "Men") {
                      navigate("/men");
                    } else if (category === "Women") {
                      navigate("/women");
                    } else if (category === "Kids") {
                      navigate("/kids");
                    } else if (category === "Beauty") {
                      navigate("/beauty");
                    } else if (category === "Studio") {
                      navigate("/studio");
                    } else {
                      navigate("/");
                    }
                  }}
                >
                  {category}
                </button>
                {category === "Men" && (
                  <div
                    onMouseEnter={() => setIsMenSidebarOpen(true)}
                    onMouseLeave={() => setIsMenSidebarOpen(false)}
                  >
                    <MenNavSidebar
                      isOpen={isMenSidebarOpen}
                      onClose={() => setIsMenSidebarOpen(false)}
                      onCategorySelect={(categoryId) => {
                        if (onCategorySelect) {
                          onCategorySelect(categoryId);
                        } else {
                          navigate(`/men?category=${categoryId}`);
                        }
                      }}
                      isMobile={false}
                    />
                  </div>
                )}
                {category === "Women" && (
                  <div
                    onMouseEnter={() => setIsWomenSidebarOpen(true)}
                    onMouseLeave={() => setIsWomenSidebarOpen(false)}
                  >
                    <WomenNavSidebar
                      isOpen={isWomenSidebarOpen}
                      onClose={() => setIsWomenSidebarOpen(false)}
                      onCategorySelect={(categoryId) => {
                        if (onCategorySelect) {
                          onCategorySelect(categoryId);
                        } else {
                          navigate(`/women?category=${categoryId}`);
                        }
                      }}
                      isMobile={false}
                    />
                  </div>
                )}
                {category === "Kids" && (
                  <div
                    onMouseEnter={() => setIsKidsSidebarOpen(true)}
                    onMouseLeave={() => setIsKidsSidebarOpen(false)}
                  >
                    <KidsNavSidebar
                      isOpen={isKidsSidebarOpen}
                      onClose={() => setIsKidsSidebarOpen(false)}
                      onCategorySelect={(categoryId) => {
                        if (onCategorySelect) {
                          onCategorySelect(categoryId);
                        } else {
                          navigate(`/kids?category=${categoryId}`);
                        }
                      }}
                      isMobile={false}
                    />
                  </div>
                )}
                {category === "Beauty" && isBeautySidebarOpen && (
                  <div
                    onMouseEnter={() => setIsBeautySidebarOpen(true)}
                    onMouseLeave={() => setIsBeautySidebarOpen(false)}
                  >
                    <BeautyNavSidebar
                      onCategorySelect={(categoryId) => {
                        if (onCategorySelect) {
                          onCategorySelect(categoryId);
                        } else {
                          navigate(`/beauty?category=${categoryId}`);
                        }
                      }}
                      onClose={() => setIsBeautySidebarOpen(false)}
                    />
                  </div>
                )}
                {category === "Studio" && isStudioSidebarOpen && (
                  <div
                    onMouseEnter={() => setIsStudioSidebarOpen(true)}
                    onMouseLeave={() => setIsStudioSidebarOpen(false)}
                  >
                    <StudioNavSidebar
                      onCategorySelect={(categoryId) => {
                        if (onCategorySelect) {
                          onCategorySelect(categoryId);
                        } else {
                          navigate(`/studio?category=${categoryId}`);
                        }
                      }}
                      onClose={() => setIsStudioSidebarOpen(false)}
                    />
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search for products, brands and more"
                className="search-input pl-10"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-6">
            <div className="relative hidden sm:block">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => isLoggedIn ? setShowUserMenu(!showUserMenu) : setIsAuthModalOpen(true)}
                className="relative"
              >
                <User className="h-5 w-5" />
                {isLoggedIn && (
                  <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full h-3 w-3"></span>
                )}
              </Button>
              
              {isLoggedIn && showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="p-3 border-b border-gray-100">
                    <p className="font-medium text-gray-900">{user?.name}</p>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                  </div>
                  <div className="py-1">
                    <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      My Profile
                    </button>
                    <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      My Orders
                    </button>
                    <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      Wishlist
                    </button>
                    <button className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      Settings
                    </button>
                    <hr className="my-1" />
                    <button 
                      onClick={() => {
                        logout();
                        setShowUserMenu(false);
                      }}
                      className="block w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={() => navigate("/wishlist")}
            >
              <Heart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center">
                2
              </span>
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="h-5 w-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <nav className="grid grid-cols-2 gap-4">
              {categories.map((category) => (
                <button
                  key={category}
                  className="text-left py-2 px-4 rounded-md hover:bg-secondary transition-colors"
                  onClick={() => {
                    if (category === "Men") {
                      setIsMenSidebarOpen(true);
                    } else if (category === "Women") {
                      setIsWomenSidebarOpen(true);
                    } else if (category === "Kids") {
                      setIsKidsSidebarOpen(true);
                    } else if (category === "Beauty") {
                      navigate("/beauty");
                    } else if (category === "Studio") {
                      navigate("/studio");
                    } else {
                      navigate("/");
                    }
                    setIsMenuOpen(false);
                  }}
                >
                  {category}
                </button>
              ))}
            </nav>
          </div>
        )}
        
        {/* Mobile Sidebars */}
        <MenNavSidebar
          isOpen={isMenSidebarOpen && isMobile}
          onClose={() => setIsMenSidebarOpen(false)}
          onCategorySelect={(categoryId) => {
            if (onCategorySelect) {
              onCategorySelect(categoryId);
            } else {
              navigate(`/men?category=${categoryId}`);
            }
          }}
          isMobile={true}
        />
        <WomenNavSidebar
          isOpen={isWomenSidebarOpen && isMobile}
          onClose={() => setIsWomenSidebarOpen(false)}
          onCategorySelect={(categoryId) => {
            if (onCategorySelect) {
              onCategorySelect(categoryId);
            } else {
              navigate(`/women?category=${categoryId}`);
            }
          }}
          isMobile={true}
        />
        <KidsNavSidebar
          isOpen={isKidsSidebarOpen && isMobile}
          onClose={() => setIsKidsSidebarOpen(false)}
          onCategorySelect={(categoryId) => {
            if (onCategorySelect) {
              onCategorySelect(categoryId);
            } else {
              navigate(`/kids?category=${categoryId}`);
            }
          }}
          isMobile={true}
        />
        
        {/* Authentication Modal */}
        <AuthModal 
          isOpen={isAuthModalOpen} 
          onClose={() => setIsAuthModalOpen(false)} 
        />
        
        {/* Cart Sidebar */}
        <CartSidebar 
          isOpen={isCartOpen} 
          onClose={() => setIsCartOpen(false)} 
        />
        
        {/* Click outside to close user menu */}
        {showUserMenu && (
          <div 
            className="fixed inset-0 z-40" 
            onClick={() => setShowUserMenu(false)}
          />
        )}
      </div>
    </header>
  );
};

export default Header;