'use client';

import React from 'react';
import CityList from './CityList';
import CuisineGrid, { Cuisine } from './CuisineGrid';
import CuisineFilter from './CuisineFilter';

interface SidebarProps {
  cities: string[];
  cuisines: Cuisine[];
  onCitySelect: (city: string) => void;
  onCityHover?: (city: string) => void;
  onCityLeave?: () => void;
  onCuisineSelect: (cuisine: Cuisine) => void;
  selectedCity: string | null;
}

export default function Sidebar({
  cities,
  cuisines,
  onCitySelect,
  onCityHover,
  onCityLeave,
  onCuisineSelect,
  selectedCity,
}: SidebarProps) {
  const [dividerPosition, setDividerPosition] = React.useState(50);
  const [isDragging, setIsDragging] = React.useState(false);
  const [isCuisineMinimized, setIsCuisineMinimized] = React.useState(false);
  const sidebarRef = React.useRef<HTMLDivElement>(null);

  const [vegOnly, setVegOnly] = React.useState(false);
  const [nonVegOnly, setNonVegOnly] = React.useState(false);
  const [allergenFilter, setAllergenFilter] = React.useState<string[]>([]);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !sidebarRef.current) return;

      const sidebarRect = sidebarRef.current.getBoundingClientRect();
      const newPosition = ((e.clientY - sidebarRect.top) / sidebarRect.height) * 100;

      if (newPosition > 20 && newPosition < 80) {
        setDividerPosition(newPosition);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  const cuisinesForSelectedCity = selectedCity
    ? cuisines.filter((c) => c.name.toLowerCase().includes(selectedCity.toLowerCase()))
    : cuisines;

  return (
    <div
      ref={sidebarRef}
      className="h-full bg-white border-r border-gray-200 flex flex-col overflow-hidden"
    >
      {/* Cities Section */}
      <div style={{ height: `${dividerPosition}%` }} className="overflow-hidden flex flex-col">
        <CityList
          cities={cities}
          selectedCity={selectedCity}
          onCitySelect={onCitySelect}
          onCityHover={onCityHover}
          onCityLeave={onCityLeave}
        />
      </div>

      {/* Resizable Divider */}
      <div
        onMouseDown={handleMouseDown}
        className={`h-1 bg-gray-300 hover:bg-orange-600 cursor-row-resize transition ${
          isDragging ? 'bg-orange-600' : ''
        }`}
      />

      {/* Cuisines Section */}
      <div style={{ height: `${100 - dividerPosition}%` }} className="flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300">
          <h3 className="text-lg font-bold text-gray-800">Cuisines</h3>
          <button
            onClick={() => setIsCuisineMinimized(!isCuisineMinimized)}
            className="text-xl hover:bg-gray-200 rounded-full p-1 transition"
          >
            {isCuisineMinimized ? '▲' : '▼'}
          </button>
        </div>

        {!isCuisineMinimized && (
          <>
            <CuisineGrid
              cuisines={cuisinesForSelectedCity}
              onCuisineSelect={onCuisineSelect}
              vegOnly={vegOnly}
              nonVegOnly={nonVegOnly}
              allergenFilter={allergenFilter}
            />
            <CuisineFilter
              vegOnly={vegOnly}
              setVegOnly={setVegOnly}
              nonVegOnly={nonVegOnly}
              setNonVegOnly={setNonVegOnly}
              allergenFilter={allergenFilter}
              setAllergenFilter={setAllergenFilter}
            />
          </>
        )}
      </div>
    </div>
  );
}
