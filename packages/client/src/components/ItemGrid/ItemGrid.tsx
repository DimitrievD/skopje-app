import React from 'react';

interface Item {
  id: number;
  title: string;
  description?: string;
  image?: string;
  category?: string | { id: number; name: string };
  main_image_url?: string;
  category_name?: string;
}

interface ItemGridProps {
  items: Item[];
  onItemClick?: (item: Item) => void;
  className?: string;
}

// Helper function to safely render category
const renderCategory = (category: Item['category'], categoryName?: string): string => {
  if (categoryName) return categoryName;
  if (!category) return '';
  if (typeof category === 'string') return category;
  if (typeof category === 'object' && category !== null && 'name' in category) {
    return category.name;
  }
  return '';
};

const ItemGrid: React.FC<ItemGridProps> = ({ items, onItemClick, className = '' }) => {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${className}`}>
      {items.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => onItemClick?.(item)}
        >
          {(item.image || item.main_image_url) && (
            <img
              src={item.image || item.main_image_url}
              alt={item.title}
              className="w-full h-48 object-cover"
            />
          )}
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
            {item.description && (
              <p className="text-gray-600 text-sm mb-2">{item.description}</p>
            )}
            {(item.category || item.category_name) && (
              <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                {renderCategory(item.category, item.category_name)}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ItemGrid;
