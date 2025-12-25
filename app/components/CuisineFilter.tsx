'use client';

import React from 'react';

interface CuisineFilterProps {
  vegOnly: boolean;
  setVegOnly: (value: boolean) => void;
  nonVegOnly: boolean;
  setNonVegOnly: (value: boolean) => void;
  allergenFilter: string[];
  setAllergenFilter: (value: string[]) => void;
}

const COMMON_ALLERGENS = [
  'Peanuts',
  'Tree Nuts',
  'Milk',
  'Eggs',
  'Fish',
  'Shellfish',
  'Soy',
  'Wheat',
];

export default function CuisineFilter({
  vegOnly,
  setVegOnly,
  nonVegOnly,
  setNonVegOnly,
  allergenFilter,
  setAllergenFilter,
}: CuisineFilterProps) {
  const toggleAllergen = (allergen: string) => {
    setAllergenFilter(
      allergenFilter.includes(allergen)
        ? allergenFilter.filter((a) => a !== allergen)
        : [...allergenFilter, allergen]
    );
  };

  return (
    <div className="p-4 border-t border-gray-300 bg-gray-50 rounded-t-lg">
      <h3 className="text-lg font-bold text-gray-800 mb-3">Filters</h3>

      {/* Veg/Non-Veg Filters */}
      <div className="mb-4 space-y-2">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => {
              setVegOnly(e.target.checked);
              if (e.target.checked) setNonVegOnly(false);
            }}
            className="w-4 h-4 rounded accent-green-600"
          />
          <span className="text-sm font-semibold text-gray-700">Veg Only</span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={nonVegOnly}
            onChange={(e) => {
              setNonVegOnly(e.target.checked);
              if (e.target.checked) setVegOnly(false);
            }}
            className="w-4 h-4 rounded accent-red-600"
          />
          <span className="text-sm font-semibold text-gray-700">Non-Veg Only</span>
        </label>
      </div>

      {/* Allergen Filter */}
      <div className="pt-4 border-t border-gray-300">
        <p className="text-sm font-semibold text-gray-700 mb-2">Exclude Allergens:</p>
        <div className="grid grid-cols-2 gap-2">
          {COMMON_ALLERGENS.map((allergen) => (
            <label key={allergen} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={allergenFilter.includes(allergen)}
                onChange={() => toggleAllergen(allergen)}
                className="w-4 h-4 rounded accent-orange-600"
              />
              <span className="text-xs text-gray-700">{allergen}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
