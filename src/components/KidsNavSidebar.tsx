import { useState, useRef, useEffect } from "react";
import { X } from "lucide-react";
import { kidsCategories } from "@/data/kidsData";

interface KidsNavSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onCategorySelect: (categoryId: string) => void;
  isMobile?: boolean;
}

const KidsNavSidebar = ({ isOpen, onClose, onCategorySelect, isMobile = false }: KidsNavSidebarProps) => {
  const sidebarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen && !isMobile) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose, isMobile]);

  if (!isOpen) return null;

  const handleCategoryClick = (categoryId: string) => {
    onCategorySelect(categoryId);
    onClose();
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40" onClick={onClose} />
      )}
      
      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`
          ${isMobile 
            ? "fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-orange-50 to-yellow-50 z-50 transform transition-transform duration-300" 
            : "absolute top-full left-0 bg-gradient-to-b from-orange-50 to-yellow-50 border border-orange-200 shadow-lg z-50 min-w-64"
          }
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Mobile Header */}
        {isMobile && (
          <div className="flex items-center justify-between p-4 border-b border-orange-200">
            <h2 className="text-lg font-semibold text-orange-600">Kids</h2>
            <button onClick={onClose} className="p-2">
              <X className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Categories */}
        <div className={`${isMobile ? "p-4" : "py-4"}`}>
          {kidsCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="block w-full text-left px-4 py-3 hover:bg-orange-100 transition-colors text-sm font-medium text-gray-700 hover:text-orange-600 rounded-md"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default KidsNavSidebar;