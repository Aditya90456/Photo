import React, { useReducer, useEffect, useMemo, useCallback, useState } from 'react';
import { Search, Loader2, AlertCircle, Heart } from 'lucide-react';
import { useFetchPhotos } from '../hooks/useFetchPhotos';
import PhotoCard from './PhotoCard';
import { FavouritesAction, FavouritesState } from '../types';
import { motion, AnimatePresence } from 'motion/react';

const LOCAL_STORAGE_KEY = 'photo_gallery_favourites';

const favouritesReducer = (state: FavouritesState, action: FavouritesAction): FavouritesState => {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const isFav = state.favourites.includes(action.payload);
      const newFavs = isFav
        ? state.favourites.filter(id => id !== action.payload)
        : [...state.favourites, action.payload];
      
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newFavs));
      return { ...state, favourites: newFavs };
    }
    case 'INITIALIZE':
      return { ...state, favourites: action.payload };
    default:
      return state;
  }
};

const Gallery: React.FC = () => {
  const { photos, loading, error } = useFetchPhotos();
  const [searchTerm, setSearchTerm] = useState('');
  const [state, dispatch] = useReducer(favouritesReducer, { favourites: [] });

  useEffect(() => {
    const savedFavs = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (savedFavs) {
      try {
        const parsed = JSON.parse(savedFavs);
        if (Array.isArray(parsed)) {
          dispatch({ type: 'INITIALIZE', payload: parsed });
        }
      } catch (e) {
        console.error('Failed to parse favourites from localStorage', e);
      }
    }
  }, []);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    if (!searchTerm.trim()) return photos;
    const term = searchTerm.toLowerCase();
    return photos.filter(photo => 
      photo.author.toLowerCase().includes(term)
    );
  }, [photos, searchTerm]);

  const toggleFavourite = useCallback((id: string) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: id });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]" id="loading-state">
        <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
        <p className="text-gray-600 font-medium">Fetching beautiful photos...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-6 text-center" id="error-state">
        <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
        <h2 className="text-xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h2>
        <p className="text-gray-600 max-w-md">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="gallery-container">
      <header className="mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 tracking-tight">Photo Gallery</h1>
            <p className="text-gray-500 mt-2">Discover and save your favorite shots from talented authors.</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search by author name..."
              className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-2xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all shadow-sm"
              id="search-input"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-sm text-gray-600">
          <Heart className="w-4 h-4 text-red-500 fill-current" />
          <span>{state.favourites.length} Favourites</span>
        </div>
      </header>

      {filteredPhotos.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200" id="no-results">
          <p className="text-gray-500 text-lg">No photos found matching "{searchTerm}"</p>
          <button 
            onClick={() => setSearchTerm('')}
            className="mt-4 text-indigo-600 font-medium hover:underline"
          >
            Clear search
          </button>
        </div>
      ) : (
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8"
          id="photo-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo) => (
              <PhotoCard
                key={photo.id}
                photo={photo}
                isFavourite={state.favourites.includes(photo.id)}
                onToggleFavourite={toggleFavourite}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default Gallery;
