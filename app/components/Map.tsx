"use client";
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import React from 'react';

type CityCoords = Record<string, [number, number]>;

interface MapProps {
  selectedCity: string | null;
  hoveredCity: string | null;
  cityCoordinates: CityCoords;
}

function CityMarkers({ selectedCity, hoveredCity, cityCoordinates }: MapProps) {
  const map = useMap();

  React.useEffect(() => {
    if (!selectedCity) return;
    const coords = cityCoordinates[selectedCity];
    if (coords) {
      map.flyTo(coords, 12, { duration: 1.2 });
    }
  }, [selectedCity, cityCoordinates, map]);

  const selectedCoords = selectedCity ? cityCoordinates[selectedCity] : null;
  const hoveredCoords = hoveredCity ? cityCoordinates[hoveredCity] : null;

  return (
    <>
      {hoveredCoords && (
        <CircleMarker
          center={hoveredCoords}
          radius={10}
          pathOptions={{ color: '#f97316', fillColor: '#fb923c', fillOpacity: 0.5 }}
        />
      )}
      {selectedCoords && (
        <CircleMarker
          center={selectedCoords}
          radius={12}
          pathOptions={{ color: '#ea580c', fillColor: '#c2410c', fillOpacity: 0.7 }}
        />
      )}
    </>
  );
}

const Map = ({ selectedCity, hoveredCity, cityCoordinates }: MapProps) => {
  if (typeof window === 'undefined') return null;
  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      scrollWheelZoom
      className="h-full w-full"
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a>'
        url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
      />

      <CityMarkers
        selectedCity={selectedCity}
        hoveredCity={hoveredCity}
        cityCoordinates={cityCoordinates}
      />
    </MapContainer>
  );
};

export default Map;