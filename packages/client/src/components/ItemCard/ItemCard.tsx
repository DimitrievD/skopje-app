import React from 'react';

interface Item {
  id: number;
  title: string;
  description?: string;
  image?: string;
  category?: string;
  location?: string;
  price?: string;
}

interface ItemCardProps {
  item: Item;
  onClick?: (item: Item) => void;
  className?: string;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onClick, className = '' }) => {
  return (
    <div
      className={`bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow ${className}`}
      onClick={() => onClick?.(item)}
    >
      {item.image && (
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-48 object-cover"
        />
      )}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
        {item.description && (
          <p className="text-gray-600 text-sm mb-2 line-clamp-3">{item.description}</p>
        )}
        {item.location && (
          <p className="text-gray-500 text-sm mb-2">📍 {item.location}</p>
        )}
        <div className="flex justify-between items-center">
          {item.category && (
            <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
              {item.category}
            </span>
          )}
          {item.price && (
            <span className="text-green-600 font-semibold">{item.price}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemCard;
