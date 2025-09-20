import { studioCategories } from "@/data/studioData";

interface StudioNavSidebarProps {
  onCategorySelect: (categoryId: string) => void;
  onClose: () => void;
}

const StudioNavSidebar = ({ onCategorySelect, onClose }: StudioNavSidebarProps) => {
  const handleCategoryClick = (categoryId: string) => {
    onCategorySelect(categoryId);
    onClose();
  };

  return (
    <div className="absolute top-full left-0 w-64 bg-white border border-gray-200 shadow-lg z-50 rounded-b-lg">
      <div className="p-4">
        <h3 className="font-semibold text-sm uppercase tracking-wide text-purple-600 mb-4">STUDIO</h3>
        <div className="space-y-2">
          {studioCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryClick(category.id)}
              className="block w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-purple-50 hover:text-purple-600 rounded transition-colors"
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudioNavSidebar;