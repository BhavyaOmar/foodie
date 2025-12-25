'use client';

import React from 'react';

interface CityListProps {
  cities: string[];
  selectedCity: string | null;
  onCitySelect: (city: string) => void;
  onCityHover?: (city: string) => void;
  onCityLeave?: () => void;
}

export default function CityList({
  cities,
  selectedCity,
  onCitySelect,
  onCityHover,
  onCityLeave,
}: CityListProps) {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: 'up' | 'down') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 100;
      scrollContainerRef.current.scrollBy({
        top: direction === 'up' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="p-4 border-b border-gray-300 h-full flex flex-col overflow-hidden">
      <h3 className="text-lg font-bold text-gray-800 mb-3">Cities</h3>
      <div className="flex flex-col items-center gap-2 h-full">
        {/* Up Scroll Button */}
        <button
          onClick={() => scroll('up')}
          className="flex-shrink-0 p-2 hover:bg-gray-200 rounded-full transition"
        >
          ▲
        </button>

        {/* Cities Vertical List */}
        <div
          ref={scrollContainerRef}
          className="flex flex-col overflow-y-auto flex-1 scroll-smooth w-full border border-gray-200 rounded-lg"
          style={{ scrollBehavior: 'smooth' }}
        >
          {cities.map((city, index) => (
            <div
              key={city}
              onClick={() => onCitySelect(city)}
              onMouseEnter={() => onCityHover?.(city)}
              onMouseLeave={() => onCityLeave?.()}
              className={`flex items-center justify-between px-4 py-3 cursor-pointer transition-colors border-b last:border-b-0 ${
                selectedCity === city
                  ? 'bg-orange-50 text-orange-700 font-semibold'
                  : 'bg-white text-gray-800 hover:bg-gray-100'
              }`}
            >
              <span>{city}</span>
              <span className="text-sm text-gray-400">{index + 1}</span>
            </div>
          ))}
        </div>

        {/* Down Scroll Button */}
        <button
          onClick={() => scroll('down')}
          className="flex-shrink-0 p-2 hover:bg-gray-200 rounded-full transition"
        >
          ▼
        </button>
      </div>
    </div>
  );
}
