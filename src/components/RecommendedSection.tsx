import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, FreeMode } from 'swiper/modules';
import { Play, Star, Heart, Bookmark, Award, Loader2 } from 'lucide-react';
import { useRecommendedMovies } from '../hooks/useOMDB';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/free-mode';

const RecommendedSection: React.FC = () => {
  const { recommended, loading, error } = useRecommendedMovies();
  const navigate = useNavigate();

  if (loading) {
    return (
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <Award className="w-6 h-6 text-purple-500" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">Recommended For You</h2>
        </div>
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center space-x-3 text-white">
            <Loader2 className="w-6 h-6 animate-spin" />
            <span>Loading recommendations...</span>
          </div>
        </div>
      </section>
    );
  }

  if (error || recommended.length === 0) {
    return (
      <section className="space-y-6">
        <div className="flex items-center space-x-3">
          <Award className="w-6 h-6 text-purple-500" />
          <h2 className="text-2xl md:text-3xl font-bold text-white">Recommended For You</h2>
        </div>
        <div className="text-center py-12">
          <p className="text-gray-400">Unable to load recommendations</p>
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Award className="w-6 h-6 text-purple-500" />
            <h2 className="text-2xl md:text-3xl font-bold text-white">Recommended For You</h2>
          </div>
          <div className="hidden sm:flex items-center space-x-1 bg-purple-500/20 border border-purple-500/30 rounded-full px-3 py-1">
            <Heart className="w-3 h-3 text-purple-400" />
            <span className="text-purple-400 text-sm font-medium">Curated</span>
          </div>
        </div>
        
        <button className="text-purple-400 hover:text-purple-300 font-semibold transition-colors duration-200 flex flex-col items-center space-y-1">
          <span>View All</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Desktop Swiper */}
      <div className="hidden lg:block relative">
        <Swiper
          modules={[Navigation, FreeMode]}
          spaceBetween={24}
          slidesPerView="auto"
          freeMode={true}
          navigation={{
            nextEl: '.recommended-button-next',
            prevEl: '.recommended-button-prev',
          }}
          className="recommended-swiper"
        >
          {recommended.map((anime) => (
            <SwiperSlide key={anime.imdbID} className="!w-80">
              <div
                onClick={() => navigate(`/movie/${anime.imdbID}`)}
                className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden hover:from-gray-750 hover:to-gray-850 transition-all duration-300 transform hover:scale-105 cursor-pointer border border-gray-700/50">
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  
                  {/* Award Badge */}
                  <div className="absolute top-3 left-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    Recommended
                  </div>
                  
                  {/* Type Badge */}
                  <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm text-white text-xs font-medium px-2 py-1 rounded-full border border-white/20">
                    {anime.Type}
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center space-x-3">
                      <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-3 hover:bg-white/30 transition-all duration-300">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                      <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-3 hover:bg-white/30 transition-all duration-300">
                        <Bookmark className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-5">
                  <h3 className="font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-200 text-lg line-clamp-1">
                    {anime.Title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {anime.Genre?.split(', ').slice(0, 2).map((g, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white font-semibold">
                          {anime.imdbRating || 'N/A'}
                        </span>
                      </div>
                      <span className="text-gray-400">{anime.Year}</span>
                    </div>
                    <span className="text-gray-400">{anime.Runtime || 'N/A'}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <button className="recommended-button-prev absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button className="recommended-button-next absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-all duration-300">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Mobile/Tablet Grid */}
      <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6">
        {recommended.slice(0, 4).map((anime) => (
          <div
            key={anime.imdbID}
            onClick={() => navigate(`/movie/${anime.imdbID}`)}
            className="group relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl overflow-hidden hover:from-gray-750 hover:to-gray-850 transition-all duration-300 cursor-pointer border border-gray-700/50">
            <div className="flex">
              <div className="relative w-32 flex-shrink-0">
                <img 
                  src={anime.Poster !== 'N/A' ? anime.Poster : 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop'} 
                  alt={anime.Title}
                  className="w-full h-32 object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=400&h=600&fit=crop';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/20" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm border border-white/30 rounded-full p-2 hover:bg-white/30 transition-all duration-300">
                    <Play className="w-4 h-4 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="flex-1 p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-white group-hover:text-purple-400 transition-colors duration-200 text-base line-clamp-1">
                    {anime.Title}
                  </h3>
                  <span className="text-xs text-purple-400 font-medium">{anime.Type}</span>
                </div>
                
                <div className="flex flex-wrap gap-1 mb-2">
                  {anime.Genre?.split(', ').slice(0, 2).map((g, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full"
                    >
                      {g}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-3 h-3 text-yellow-400 fill-current" />
                      <span className="text-white font-medium">
                        {anime.imdbRating || 'N/A'}
                      </span>
                    </div>
                    <span className="text-gray-400">{anime.Year}</span>
                  </div>
                  <span className="text-gray-400 text-xs">{anime.Runtime || 'N/A'}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecommendedSection;