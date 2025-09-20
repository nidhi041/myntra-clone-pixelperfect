import { beautyCategories } from "@/data/beautyData";

interface BeautyNavSidebarProps {
  onCategorySelect: (categoryId: string) => void;
  onClose: () => void;
}

const BeautyNavSidebar = ({ onCategorySelect, onClose }: BeautyNavSidebarProps) => {
  const handleCategoryClick = (categoryId: string) => {
    onCategorySelect(categoryId);
    onClose();
  };

  return (
    <div className="absolute top-full left-0 w-64 bg-white border border-gray-200 shadow-lg z-50 rounded-b-lg">
      <div className="p-4">
        <h3 className="font-semibold text-sm uppercase tracking-wide text-pink-600 mb-4">BEAUTY</h3>
        <div className="space-y-2">
          {beautyCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-600 rounded transition-colors"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BeautyNavSidebar;