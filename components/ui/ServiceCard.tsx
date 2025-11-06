import React from 'react';

interface ServiceCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  estimatedTime: number;
  icon?: string;
  onSelect: (id: string) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  id,
  name,
  description,
  price,
  estimatedTime,
  icon,
  onSelect
}) => {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-lg p-5 hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer"
         onClick={() => onSelect(id)}>
      <div className="flex items-start gap-4">
        {icon && (
          <div className="text-4xl flex-shrink-0">{icon}</div>
        )}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800 mb-1">{name}</h3>
          <p className="text-sm text-gray-600 mb-3">{description}</p>
          <div className="flex items-center justify-between">
            <div className="flex gap-4 text-sm">
              <span className="text-green-600 font-semibold">${price.toFixed(2)}</span>
              <span className="text-gray-500">⏱️ {estimatedTime}h</span>
            </div>
            <button className="bg-blue-600 text-white px-4 py-1 rounded-md text-sm font-medium hover:bg-blue-700">
              Select
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
