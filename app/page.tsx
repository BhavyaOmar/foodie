'use client';

import React from 'react';
import dynamic from 'next/dynamic'; // 1. Import dynamic
import TopNavBar from './components/TopNavBar';
import Sidebar from './components/Sidebar';
import CuisineCard from './components/CuisineCard';
import FloatingActionButton from './components/FloatingActionButton';
import { Cuisine } from './components/CuisineGrid';

// 2. Import Map dynamically with ssr: false
const Map = dynamic(() => import('./components/Map'), {
  ssr: false,
  loading: () => <p>Loading map...</p>,
});

// Mock data (kept same as your code)
const mockCities = ['Mumbai', 'Delhi', 'Bangalore', 'Kolkata', 'Chennai', 'Hyderabad', 'Pune', 'Jaipur'];

const cityCoordinates: Record<string, [number, number]> = {
  Mumbai: [19.076, 72.8777],
  Delhi: [28.6139, 77.209],
  Bangalore: [12.9716, 77.5946],
  Kolkata: [22.5726, 88.3639],
  Chennai: [13.0827, 80.2707],
  Hyderabad: [17.385, 78.4867],
  Pune: [18.5204, 73.8567],
  Jaipur: [26.9124, 75.7873],
};

const mockCuisines: Cuisine[] = [
  { id: '1', name: 'Biryani', image: 'https://via.placeholder.com/300x300?text=Biryani', type: 'non-veg', allergens: ['wheat'] },
  // ... rest of your data
];

const mockFoodSpots = [
  { id: '1', name: 'Spice Paradise', rating: 4.5, address: '123 Food Street, City Center' },
  // ... rest of your data
];

export default function Home() {
  const [selectedCity, setSelectedCity] = React.useState<string | null>(null);
  const [hoveredCity, setHoveredCity] = React.useState<string | null>(null);
  const [selectedCuisine, setSelectedCuisine] = React.useState<Cuisine | null>(null);
  const [showAddSpot, setShowAddSpot] = React.useState(false);

  const handleCuisineSelect = (cuisine: Cuisine) => {
    setSelectedCuisine(cuisine);
  };

  const handleAddFoodSpot = () => {
    setShowAddSpot(true);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <TopNavBar />

      <div className="flex flex-1 overflow-hidden">
        <div className="w-80 flex flex-col">
          <Sidebar
            cities={mockCities}
            cuisines={mockCuisines} // Make sure you pass mockCuisines here if your data variable is named differently
            onCitySelect={setSelectedCity}
            onCityHover={setHoveredCity}
            onCityLeave={() => setHoveredCity(null)}
            onCuisineSelect={handleCuisineSelect}
            selectedCity={selectedCity}
          />
        </div>

        <main className="flex-1 bg-gray-100 relative overflow-hidden">
          {/* Ensure this container has width/height so Map can fill it */}
          <div className="w-full h-full flex items-center justify-center">
            <Map selectedCity={selectedCity} hoveredCity={hoveredCity} cityCoordinates={cityCoordinates} />
          </div>

          <FloatingActionButton onClick={handleAddFoodSpot} />

          <CuisineCard
            cuisine={selectedCuisine}
            foodSpots={mockFoodSpots}
            onClose={() => setSelectedCuisine(null)}
          />
        </main>
      </div>
    </div>
  );
}