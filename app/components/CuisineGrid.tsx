'use client';

import React from 'react';

export interface Cuisine {
  id: string;
  name: string;
  image: string;
  type: 'veg' | 'non-veg' | 'mixed';
  allergens: string[];
}

interface CuisineGridProps {
  cuisines: Cuisine[];
  onCuisineSelect: (cuisine: Cuisine) => void;
  vegOnly: boolean;
  nonVegOnly: boolean;
  allergenFilter: string[];
}

export default function CuisineGrid({
  cuisines,
  onCuisineSelect,
  vegOnly,
  nonVegOnly,
  allergenFilter,
}: CuisineGridProps) {
  const filteredCuisines = cuisines.filter((cuisine) => {
    // Veg/Non-veg filter
    if (vegOnly && cuisine.type !== 'veg') return false;
    if (nonVegOnly && cuisine.type === 'veg') return false;

    // Allergen filter
    if (allergenFilter.length > 0) {
      const hasAllergen = allergenFilter.some((allergen) =>
        cuisine.allergens.includes(allergen)
      );
      if (hasAllergen) return false;
    }

    return true;
  });

  return (
    <div className="flex-1 overflow-y-auto p-4 w-full">
      {filteredCuisines.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 auto-rows-max">
          {filteredCuisines.map((cuisine) => (
            <div
              key={cuisine.id}
              onClick={() => onCuisineSelect(cuisine)}
              className="cursor-pointer rounded-lg overflow-hidden shadow-md hover:shadow-lg hover:scale-105 transition transform"
            >
              <img
                src={cuisine.image}
                alt={cuisine.name}
                className="w-full h-32 object-cover"
              />
              <div className="p-3 bg-white">
                <h4 className="font-bold text-gray-800">{cuisine.name}</h4>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    cuisine.type === 'veg'
                      ? 'bg-green-100 text-green-700'
                      : cuisine.type === 'non-veg'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {cuisine.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-8">No cuisines match your filters</p>
      )}
    </div>
  );
}
