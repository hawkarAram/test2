import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { omdbService, OMDBMovie } from '../services/omdbApi';
import { Loader2, Play, Plus } from 'lucide-react';
import Navbar from '../components/Navbar';
import LoginModal from '../components/LoginModal';

const MovieDetailPage = () => {
  const { imdbID } = useParams<{ imdbID: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<OMDBMovie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);


  useEffect(() => {
    if (imdbID) {
      const fetchDetails = async () => {
        try {
          setLoading(true);
          const details = await omdbService.getMovieDetails(imdbID);
          setMovie(details);
          setError(null);
        } catch (err) {
          setError('Failed to fetch movie details.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchDetails();
    }
  }, [imdbID]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-purple-500 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center text-gray-400">
        Movie not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
        <Navbar onOpenLogin={() => setIsLoginModalOpen(true)} />
      <div
        className="relative h-[60vh] bg-cover bg-center"
        style={{ backgroundImage: `url(${movie.Poster})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
      </div>

      <div className="relative -mt-32 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="md:flex md:space-x-8">
          <div className="md:w-1/3 flex-shrink-0">
            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-auto rounded-xl shadow-2xl"
            />
          </div>
          <div className="md:w-2/3 mt-8 md:mt-0">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{movie.Title}</h1>
            <div className="flex items-center space-x-4 text-gray-400 mb-6">
              <span>{movie.Year}</span>
              <span>•</span>
              <span>{movie.Runtime}</span>
              <span>•</span>
              <span className="border border-gray-500 px-2 py-0.5 rounded text-sm">
                {movie.imdbRating}
              </span>
            </div>
            <p className="text-lg text-gray-300 mb-8">{movie.Plot}</p>

            <div className="flex flex-wrap gap-4 items-center mb-8">
              <button
                onClick={() => navigate(`/player/${movie.Type}/${movie.imdbID}`)}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
                <Play className="w-5 h-5" />
                <span>Watch Now</span>
              </button>
              <button className="flex items-center justify-center gap-2 bg-white/10 backdrop-blur-lg border border-white/20 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300">
                <Plus className="w-5 h-5" />
                <span>Add to List</span>
              </button>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-3">Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-gray-300">
                <div><span className="font-semibold text-white">Genre:</span> {movie.Genre}</div>
                <div><span className="font-semibold text-white">Director:</span> {movie.Director}</div>
                <div><span className="font-semibold text-white">Actors:</span> {movie.Actors}</div>
                <div><span className="font-semibold text-white">Released:</span> {movie.Released}</div>
              </div>
            </div>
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

export default MovieDetailPage;