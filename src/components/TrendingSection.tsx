import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, FreeMode } from 'swiper/modules';
import { Play, Star, TrendingUp, Eye, Loader2 } from 'lucide-react';
import { useTrendingAnime } from '../hooks/useOMDB';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';

const TrendingSection: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const { trending, loading, error } = useTrendingAnime();
  const navigate = useNavigate();

  const displayedAnime = showAll ? trending : trending.slice(0, 6);

  if (loading) {
    return (
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <TrendingUp className="w-6 h-6 text-red-500" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">Trending Now</h2>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center space-x-3 text-white">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Loading trending anime...</span>
          </div>
        </div>
      </section>
    );
  }

  if (error || trending.length === 0) {
    return (
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <TrendingUp className="w-6 h-6 text-red-500" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">Trending Now</h2>
        </div>
        <div className="text-center py-12">
          <p className="text-gray-400">Unable to load trending content</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <TrendingUp className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl md:text-3xl font-bold text-white">Trending Now</h2>
          </div>
          <div className="hidden sm:flex items-center space-x-1 bg-red-500/20 border border-red-500/30 rounded-full px-3 py-1">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-red-400 text-sm font-medium">Hot</span>
          </div>
        </div>
        
        {trending.length > 6 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-purple-400 hover:text-purple-300 font-semibold transition-colors duration-200 flex flex-col items-center space-y-1"
          >
            <span>{showAll ? 'Show Less' : 'View All'}</span>
            <svg className={`w-4 h-4 transform transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        )}
      </div>

      {/* Desktop Swiper */}
      <div className="hidden lg:block relative">
        <Swiper
          modules={[Navigation, FreeMode]}
          spaceBetween={24}
          slidesPerView="auto"
          freeMode={true}
          navigation={{
            nextEl: '.trending-button-next',
            prevEl: '.trending-button-prev',
          }}
          className="trending-swiper"
        >
          {displayedAnime.map((anime, index) => (
            <SwiperSlide key={anime.imdbID} className="!w-80">
              <div
                onClick={() => navigate(`/movie/${anime.imdbID}`)}
                className="group relative bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-750 transition-all duration-300 transform hover:scale-105 cursor-pointer">
                <div className="relative">
                  <img 
                    src={anime.Poster !== 'N/A' ? anime.Poster : 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop'} 
                    alt={anime.Title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Trending Badge */}
                  <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    #{index + 1}
                  </div>
                  
                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-4 hover:bg-white/30 transition-all duration-300">
                      <Play className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-white mb-2 group-hover:text-purple-400 transition-colors duration-200 line-clamp-2">
                    {anime.Title}
                  </h3>
                  <p className="text-sm text-gray-400 mb-3">{anime.Type} • {anime.Year}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-white font-medium">
                          {anime.imdbRating || 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-400">
                          {Math.floor(Math.random() * 2000 + 500)}K
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons - positioned relative to the swiper container */}
        <button className="trending-button-prev absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="trending-button-next absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Mobile/Tablet Grid */}
      <div className="lg:hidden grid grid-cols-2 md:grid-cols-3 gap-4">
        {displayedAnime.map((anime, index) => (
          <div
            key={anime.imdbID}
            onClick={() => navigate(`/movie/${anime.imdbID}`)}
            className="group relative bg-gray-800 rounded-xl overflow-hidden hover:bg-gray-750 transition-all duration-300 cursor-pointer">
            <div className="relative">
              <img 
                src={anime.Poster !== 'N/A' ? anime.Poster : 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop'} 
                alt={anime.Title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                #{index + 1}
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-3 hover:bg-white/30 transition-all duration-300">
                  <Play className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
            
            <div className="p-3">
              <h3 className="font-semibold text-white mb-1 group-hover:text-purple-400 transition-colors duration-200 text-sm line-clamp-2">
                {anime.Title}
              </h3>
              <div className="flex items-center space-x-2 text-xs">
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-yellow-400 fill-current" />
                  <span className="text-white">{anime.imdbRating || 'N/A'}</span>
                </div>
                <span className="text-gray-400">{anime.Year}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingSection;