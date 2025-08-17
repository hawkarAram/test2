import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useSearch, useNewMovies, useNewestSeries } from '../hooks/useOMDB';
import Navbar from '../components/Navbar';
import LoginModal from '../components/LoginModal';
import { Loader2, Star, Play } from 'lucide-react';

const ListPage: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const queryParams = new URLSearchParams(location.search);
  const page = parseInt(queryParams.get('page') || '1', 10);
  // Create better search queries for each section
  const getSearchQuery = () => {
    if (type === 'series') return 'series';
    if (type === 'new') return 'movie'; // Will use newMoviesResults anyway

    // For regular Movies section, use broader search terms that rotate per page
    const movieSearchTerms = [
      'action', 'drama', 'comedy', 'thriller', 'adventure',
      'animation', 'sci-fi', 'horror', 'romance', 'fantasy',
      'crime', 'mystery', 'war', 'biography', 'documentary',
      'family', 'musical', 'western', 'sport', 'history'
    ];

    const searchIndex = (page - 1) % movieSearchTerms.length;
    return movieSearchTerms[searchIndex];
  };

  // Get the current search query (updates with page changes)
  const currentSearchQuery = getSearchQuery();

  // Use different hooks based on the type
  const searchResults = useSearch(currentSearchQuery, type === 'series' ? 'series' : 'movie', page);
  const newMoviesResults = useNewMovies(page);
  const newestSeriesResults = useNewestSeries(page);

  // Determine which data to use based on type
  const isNewMovies = type === 'new';
  const isSeries = type === 'series';

  const { results, loading, error } = isNewMovies ?
    { results: newMoviesResults.newMovies, loading: newMoviesResults.loading, error: newMoviesResults.error } :
    isSeries ?
    { results: newestSeriesResults.newestSeries, loading: newestSeriesResults.loading, error: newestSeriesResults.error } :
    searchResults;

  // Debug logging for special types
  if (isNewMovies || isSeries) {
    const debugType = isNewMovies ? 'ANIME MOVIES' : 'NEWEST SERIES';
    console.log(`=== ${debugType} DEBUG ===`);
    console.log('Page:', page);
    console.log('Loading:', loading);
    console.log('Error:', error);
    console.log('Results Count:', results.length, '/ 30 expected per page');
    console.log('Content:', results.map(r => ({
      title: r.Title,
      year: r.Year,
      type: r.Type,
      poster: r.Poster !== 'N/A' ? 'Has poster' : 'No poster'
    })));
    console.log('========================');
  }

  const handlePageChange = (newPage: number) => {
    // Allow pagination for all types including new movies
    navigate(`${location.pathname}?page=${newPage}`);
  };

  // Get the appropriate title
  const getPageTitle = () => {
    switch (type) {
      case 'new':
        return 'Anime Movies';
      case 'series':
        return 'Newest TV Series';
      case 'movie':
        return 'Movies (Newest First)';
      default:
        return 'Movies (Newest First)';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 sm:mb-8 text-center sm:text-left">{getPageTitle()}</h1>
        {loading && (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="w-12 h-12 animate-spin text-purple-500" />
          </div>
        )}
        {error && <div className="text-red-500 text-center">{error}</div>}
        {!loading && !error && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4">
              {results.map((movie) => (
                <div
                  key={movie.imdbID}
                  onClick={() => navigate(`/movie/${movie.imdbID}`)}
                  className="bg-gray-800 rounded-lg overflow-hidden cursor-pointer group touch-manipulation transform transition-transform duration-200 hover:scale-105 active:scale-95"
                >
                  <div className="relative">
                    <img
                      src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450'}
                      alt={movie.Title}
                      className="w-full h-auto object-cover aspect-[3/4]"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Play className="w-8 h-8 sm:w-12 sm:h-12 text-white" />
                    </div>
                  </div>
                  <div className="p-2 sm:p-4">
                    <h3 className="font-bold truncate text-sm sm:text-base">{movie.Title}</h3>
                    <div className="flex justify-between items-center mt-1 sm:mt-2 text-xs sm:text-sm text-gray-400">
                      <span>{movie.Year}</span>
                      <div className="flex items-center">
                        <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400 mr-1" />
                        <span>{movie.imdbRating || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Pagination - Mobile Optimized */}
            <div className="flex justify-center mt-6 sm:mt-8 px-4">
              <div className="flex items-center bg-gray-800 rounded-lg overflow-hidden">
                <button
                  onClick={() => handlePageChange(page - 1)}
                  disabled={page === 1}
                  className="bg-purple-600 px-3 sm:px-4 py-2 sm:py-3 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-purple-700 transition-colors text-sm sm:text-base touch-manipulation"
                >
                  <span className="hidden sm:inline">Previous</span>
                  <span className="sm:hidden">Prev</span>
                </button>
                <span className="bg-gray-700 px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base font-medium">
                  Page {page}
                </span>
                <button
                  onClick={() => handlePageChange(page + 1)}
                  className="bg-purple-600 px-3 sm:px-4 py-2 sm:py-3 hover:bg-purple-700 transition-colors text-sm sm:text-base touch-manipulation"
                >
                  <span className="hidden sm:inline">Next</span>
                  <span className="sm:hidden">Next</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
};

export default ListPage;