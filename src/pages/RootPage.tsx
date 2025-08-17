import React, { useState, useEffect } from 'react';
import { Search, Play, ArrowRight, Loader2 } from 'lucide-react';
import { useSearch, useTrendingAnime } from '../hooks/useOMDB';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoginModal from '../components/LoginModal';

const RootPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const { results, loading } = useSearch(searchQuery);
  const { trending: popularAnime, loading: popularLoading } = useTrendingAnime();

  // Handle search from navbar
  useEffect(() => {
    if (location.state?.searchQuery) {
      setSearchQuery(location.state.searchQuery);
      setShowResults(true);
      // Clear the state to prevent re-triggering
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const navItems = [
    { name: 'Home', path: '/home', active: true },
    { name: 'Movies', path: '/list/movie' },
    { name: 'TV Series', path: '/list/series' },
    { name: 'Anime Movies', path: '/list/new' },
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowResults(true);
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 relative overflow-hidden">
      {/* Navbar */}
      <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />

      {/* Background Animation */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
      </div>

      {/* Navigation - Mobile Optimized */}
      <nav className="relative z-10 flex justify-center pt-6 sm:pt-8 mb-12 sm:mb-16 px-4">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 lg:space-x-8 lg:gap-0 bg-white/10 backdrop-blur-lg rounded-full px-3 sm:px-6 lg:px-8 py-3 sm:py-4 border border-white/20 max-w-full">
          {navItems.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                if (item.path) {
                  navigate(item.path)
                } else if (item.name === 'Home') {
                  navigate('/home');
                }
              }}
              className={`px-3 sm:px-4 lg:px-6 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 touch-manipulation whitespace-nowrap ${
                item.active
                  ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-6">
            AnimeStream
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto">
            Discover and watch your favorite anime series and movies in high quality
          </p>
        </div>


        {/* Search Section - Enhanced Mobile */}
        <div className="w-full max-w-4xl mx-auto mb-8 px-4 sm:px-6 animate-slide-up">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 sm:left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
              <input
                type="text"
                placeholder="Search anime, movies, series..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 sm:pl-12 pr-3 sm:pr-4 py-3 sm:py-4 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl sm:rounded-2xl text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-300 text-sm sm:text-base"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={loading}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-semibold flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base w-full sm:w-auto"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
              ) : (
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
              <span>Search</span>
            </button>
          </div>

          {/* Search Results - Mobile Optimized */}
          {showResults && (
            <div className="mt-4 sm:mt-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 animate-slide-up">
              <h3 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4">Search Results</h3>
              {loading ? (
                <div className="flex items-center justify-center py-6 sm:py-8">
                  <div className="flex items-center space-x-3 text-white">
                    <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin" />
                    <span className="text-sm sm:text-base">Searching...</span>
                  </div>
                </div>
              ) : results.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {results.slice(0, 6).map((result) => (
                    <Link
                      to={`/movie/${result.imdbID}`}
                      key={result.imdbID}
                      className="flex items-center space-x-3 bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-all duration-200 cursor-pointer touch-manipulation"
                    >
                      <img
                        src={result.Poster !== 'N/A' ? result.Poster : 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=100&h=150&fit=crop'}
                        alt={result.Title}
                        className="w-10 h-14 sm:w-12 sm:h-16 object-cover rounded flex-shrink-0"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.pexels.com/photos/7991479/pexels-photo-7991479.jpeg?auto=compress&cs=tinysrgb&w=100&h=150&fit=crop';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-medium truncate text-sm sm:text-base">{result.Title}</h4>
                        <p className="text-gray-400 text-sm">{result.Year} • {result.Type}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : searchQuery ? (
                <div className="text-center py-8">
                  <p className="text-gray-400">No results found for "{searchQuery}"</p>
                  <p className="text-gray-500 text-sm mt-2">Try searching for different keywords</p>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Watch Anime Section - Mobile Optimized */}
        <div className="text-center animate-slide-up delay-200 px-4">
          <button
            onClick={() => navigate('/home')}
            className="inline-flex items-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full px-6 sm:px-8 py-3 sm:py-4 hover:bg-white/15 transition-all duration-300 cursor-pointer group touch-manipulation"
          >
            <Play className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
            <span className="text-base sm:text-lg font-medium text-white">Watch Anime</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 group-hover:translate-x-1 transition-all duration-300" />
          </button>
        </div>
      </div>

      {/* Popular Anime Preview - Mobile Optimized */}
      <div className="relative z-10 mt-12 sm:mt-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 text-center">Popular This Week</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
            {popularLoading ? (
              Array.from({ length: 6 }).map((_, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-lg rounded-xl p-4 animate-pulse">
                  <div className="aspect-[3/4] bg-purple-500/20 rounded-lg mb-3"></div>
                  <div className="h-4 bg-purple-500/20 rounded w-3/4"></div>
                  <div className="h-3 bg-purple-500/20 rounded w-1/2 mt-2"></div>
                </div>
              ))
            ) : (
              popularAnime.slice(0, 6).map((anime) => (
                <Link
                  to={`/movie/${anime.imdbID}`}
                  key={anime.imdbID}
                  className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl p-4 hover:bg-white/15 transition-all duration-300 cursor-pointer transform hover:scale-105"
                >
                  <div className="aspect-[3/4] bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-lg mb-3 flex items-center justify-center">
                    <img src={anime.Poster} alt={anime.Title} className="w-full h-full object-cover rounded-lg" />
                  </div>
                  <h3 className="text-sm font-medium text-white truncate">{anime.Title}</h3>
                  <p className="text-xs text-gray-400">{anime.Year}</p>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
};

export default RootPage;