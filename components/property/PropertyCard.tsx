import React from 'react';
import { PropertyProps } from '@/interfaces';
import { Star, MapPin } from 'lucide-react';

interface PropertyCardProps {
  property: PropertyProps;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const discountedPrice = property.discount 
    ? property.price * (1 - parseInt(property.discount) / 100)
    : null;

  return (
    <div className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer">
      <div className="relative h-48 overflow-hidden">
        <img
          src={property.image}
          alt={property.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {property.discount && (
          <div className="absolute top-3 right-3 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
            -{property.discount}%
          </div>
        )}
        
        <div className="absolute bottom-3 left-3 bg-white/90 px-2 py-1 rounded flex items-center space-x-1">
          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          <span className="text-sm font-medium">{property.rating}</span>
        </div>
      </div>

      <div className="p-4">
        <div className="mb-2">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold text-gray-800">
              ${discountedPrice ? discountedPrice.toLocaleString() : property.price.toLocaleString()}
            </span>
            <span className="text-gray-500 text-sm">/month</span>
          </div>
          {discountedPrice && (
            <div className="text-gray-400 text-sm line-through">
              ${property.price.toLocaleString()}
            </div>
          )}
        </div>

        <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">
          {property.name}
        </h3>

        <div className="flex items-center text-gray-600 text-sm mb-3">
          <MapPin className="w-3 h-3 mr-1" />
          <span className="truncate">{property.address.city}</span>
        </div>

        <div className="flex flex-wrap gap-1">
          {property.category.slice(0, 2).map((category, index) => (
            <span
              key={index}
              className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded"
            >
              {category}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;