'use client';

import React from 'react';
import { Cuisine } from './CuisineGrid';

interface FoodSpot {
  id: string;
  name: string;
  rating: number;
  address: string;
}

interface CuisineCardProps {
  cuisine: Cuisine | null;
  foodSpots: FoodSpot[];
  onClose: () => void;
}

export default function CuisineCard({ cuisine, foodSpots, onClose }: CuisineCardProps) {
  if (!cuisine) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="relative">
          <img
            src={cuisine.image}
            alt={cuisine.name}
            className="w-full h-64 object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{cuisine.name}</h2>
          <span
            className={`inline-block text-sm font-semibold px-3 py-1 rounded-full mb-4 ${
              cuisine.type === 'veg'
                ? 'bg-green-100 text-green-700'
                : cuisine.type === 'non-veg'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-blue-100 text-blue-700'
            }`}
          >
            {cuisine.type.toUpperCase()}
          </span>

          {/* Allergens */}
          {cuisine.allergens.length > 0 && (
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                <strong>Allergens:</strong> {cuisine.allergens.join(', ')}
              </p>
            </div>
          )}

          {/* YouTube Videos Section */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-800 mb-3">Videos</h3>
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-video bg-gray-300 rounded-lg flex items-center justify-center hover:bg-gray-400 cursor-pointer transition"
                >
                  <span className="text-white text-2xl">▶</span>
                </div>
              ))}
            </div>
          </div>

          {/* Food Spots Section */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">Food Spots</h3>
            <div className="space-y-3">
              {foodSpots.length > 0 ? (
                foodSpots.map((spot) => (
                  <div
                    key={spot.id}
                    className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition"
                  >
                    <h4 className="font-semibold text-gray-800">{spot.name}</h4>
                    <p className="text-sm text-gray-600 mb-1">{spot.address}</p>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-500">★</span>
                      <span className="text-sm text-gray-700 font-semibold">
                        {spot.rating.toFixed(1)}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No food spots available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
