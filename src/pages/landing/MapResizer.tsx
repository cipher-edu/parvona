import { useEffect } from 'react';
import { useMap } from 'react-leaflet';

// Leaflet map resizer for animated modals
export const MapResizer = () => {
  const map = useMap();
  useEffect(() => {
    // Wait for the modal animation to finish before invalidating size
    const timer = setTimeout(() => {
      map.invalidateSize();
    }, 400);
    return () => clearTimeout(timer);
  }, [map]);
  return null;
};
