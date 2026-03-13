import React from 'react';
import { Heart } from 'lucide-react';
import { Photo } from '../types';
import { motion } from 'motion/react';

interface PhotoCardProps {
  photo: Photo;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo, isFavourite, onToggleFavourite }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="bg-white rounded-xl shadow-md overflow-hidden border border-black/5 hover:shadow-lg transition-shadow duration-300"
      id={`photo-card-${photo.id}`}
    >
      <div className="relative aspect-square overflow-hidden group">
        <img
          src={photo.download_url}
          alt={`Photo by ${photo.author}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <button
          onClick={() => onToggleFavourite(photo.id)}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all duration-300 ${
            isFavourite
              ? 'bg-red-500 text-white shadow-red-200 shadow-lg'
              : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500 backdrop-blur-sm'
          }`}
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
          id={`fav-btn-${photo.id}`}
        >
          <Heart className={`w-5 h-5 ${isFavourite ? 'fill-current' : ''}`} />
        </button>
      </div>
      <div className="p-4">
        <p className="text-sm font-medium text-gray-900 truncate" title={photo.author}>
          {photo.author}
        </p>
        <p className="text-xs text-gray-500 mt-1">ID: {photo.id}</p>
      </div>
    </motion.div>
  );
};

export default PhotoCard;
