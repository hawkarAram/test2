import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules';
import { Play, Star, Calendar, Clock, Loader2 } from 'lucide-react';
import { useFeaturedAnime } from '../hooks/useOMDB';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';

const HeroSwiper: React.FC = () => {
  const { featured, loading, error } = useFeaturedAnime();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="h-[70vh] flex items-center justify-center bg-gray-800">
        <div className="flex items-center space-x-3 text-white">
          <Loader2 className="w-8 h-8 animate-spin" />
          <span className="text-lg">Loading featured anime...</span>
        </div>
      </div>
    );
  }

  if (error || featured.length === 0) {
    return (
      <div className="h-[70vh] flex items-center justify-center bg-gray-800">
        <div className="text-center text-white">
          <p className="text-lg mb-4">Unable to load featured content</p>
          <p className="text-gray-400">Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[70vh] overflow-hidden">
      <Swiper
        modules={[Navigation, Pagination, Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        pagination={{
          clickable: true,
          bulletClass: 'swiper-pagination-bullet-custom',
          bulletActiveClass: 'swiper-pagination-bullet-active-custom',
        }}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        className="h-full"
      >
        {featured.map((anime) => (
          <SwiperSlide key={anime.imdbID}>
            <div 
              className="relative h-full bg-cover bg-center"
              style={{
                backgroundImage: `linear-gradient(45deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.6) 100%), url(${anime.Poster !== 'N/A' ? anime.Poster : 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop'})`
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
              
              <div className="relative z-10 h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 w-full">
                  <div className="max-w-2xl">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="flex items-center space-x-1">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="text-white font-semibold">
                          {anime.imdbRating || 'N/A'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-300">
                        <Calendar className="w-4 h-4" />
                        <span>{anime.Year}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-gray-300">
                        <Clock className="w-4 h-4" />
                        <span>{anime.Runtime || 'N/A'}</span>
                      </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
                      {anime.Title}
                    </h1>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {anime.Genre?.split(', ').slice(0, 3).map((g, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-sm text-white"
                        >
                          {g}
                        </span>
                      ))}
                    </div>

                    <p className="text-lg text-gray-200 mb-8 leading-relaxed max-w-xl">
                      {anime.Plot || 'An amazing anime experience awaits you.'}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => navigate(`/player/${anime.Type}/${anime.imdbID}`)}
                        className="flex items-center justify-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                        <Play className="w-5 h-5" />
                        <span>Watch Now</span>
                      </button>
                      
                      <button className="flex items-center justify-center space-x-2 bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300">
                        <span>Add to Watchlist</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation */}
      <button className="swiper-button-prev-custom absolute left-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      
      <button className="swiper-button-next-custom absolute right-4 top-1/2 transform -translate-y-1/2 z-20 w-12 h-12 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Custom Pagination */}
      <div className="swiper-pagination absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {featured.map((_, index) => (
          <div key={index} className="swiper-pagination-bullet-custom w-3 h-3 bg-white/40 rounded-full cursor-pointer transition-all duration-300 hover:bg-white/60" />
        ))}
      </div>

      <style>{`
        .swiper-pagination-bullet-active-custom {
          background-color: rgba(255, 255, 255, 0.9) !important;
          transform: scale(1.2);
        }
      `}</style>
    </div>
  );
};

export default HeroSwiper;