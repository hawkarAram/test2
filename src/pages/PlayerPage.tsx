import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { omdbService, OMDBMovie } from '../services/omdbApi';
import { Loader2, Play, Star, ChevronLeft, Search } from 'lucide-react';

const episodes = [
    { name: "New student from another..." },
    { name: "Cosplay group potential?" },
    { name: "Lili x miri" },
    { name: "Time for our first event!" },
    { name: "First event is over!!" },
    { name: "Senpai's secret special tra..." },
    { name: "We need an advisor!" },
    { name: "Do you love cosplay?" },
    { name: "You're not liliel!" },
    { name: "Mayura vs. nagomi!!" },
    { name: "My enchanted armor" },
    { name: "Five rising stars" },
    { name: "Can we be friends?" },
    { name: "Together with you" },
    { name: "I'll keep evolving" },
    { name: "Your way, my way" },
];

const PlayerPage = () => {
    const { type, imdbID } = useParams<{ type: string; imdbID: string }>();
    const navigate = useNavigate();
    const [movie, setMovie] = useState<OMDBMovie | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeEpisode, setActiveEpisode] = useState(1);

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

    const videoSrc = type === 'movie'
        ? `https://vidsrc.me/embed/${imdbID}`
        : `https://vidsrc.me/embed/${imdbID}/1-${activeEpisode}`;

    if (loading) {
        return (
            <div className="player-loading">
                <Loader2 className="w-12 h-12 text-purple-500 animate-spin" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-400 text-lg">{error}</p>
                </div>
            </div>
        );
    }

    if (!movie) {
        return (
            <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="text-red-400 text-lg">Movie not found.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-900 text-white min-h-screen p-4 md:p-8 font-inter">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-white hover:text-purple-400 transition-colors duration-200">
                        <ChevronLeft size={20} /> Back
                    </button>
                    <div className="text-gray-400 text-sm md:ml-8">
                        <Link to="/home" className="hover:text-white transition-colors">Home</Link> <span>•</span>
                        <span>{movie.Type === 'series' ? "TV" : "Movie"}</span> <span>•</span>
                        <span className="text-white">{movie.Title}</span>
                    </div>
                </div>
                <div className={`grid gap-4 md:gap-6 ${
                    movie.Type === 'movie'
                        ? 'lg:grid-cols-[7fr_3fr]' // Movie layout: larger video, smaller details
                        : 'grid-cols-1 lg:grid-cols-[2fr_5fr_2fr]' // Series layout: episodes, video, details
                }`}>
                    {/* Video player - first on mobile for better UX */}
                    <div className="order-1 lg:order-2">
                        <iframe
                            key={videoSrc}
                            className="w-full h-[40vh] md:h-[50vh] lg:h-[70vh] border-0 rounded-lg"
                            src={videoSrc}
                            title="Video player"
                            allowFullScreen
                        ></iframe>
                        <div className="mt-4">
                            {/* Controls can be added here */}
                        </div>
                    </div>

                    {/* Details sidebar - second on mobile */}
                    <div className="order-2 lg:order-3 bg-gray-800 rounded-lg p-4 md:p-6 max-h-none lg:max-h-[70vh] overflow-y-auto">
                        <img src={movie.Poster} alt={movie.Title} className="w-full max-w-xs mx-auto lg:max-w-full rounded-lg mb-4" />
                        <h2 className="text-xl md:text-2xl font-bold mb-2">{movie.Title}</h2>
                        <div className="flex flex-wrap gap-2 text-gray-400 text-xs md:text-sm mb-4">
                            <span className="bg-gray-700 px-2 py-1 rounded">{movie.Rated}</span>
                            <span className="bg-gray-700 px-2 py-1 rounded">HD</span>
                            <span className="bg-gray-700 px-2 py-1 rounded capitalize">{movie.Type}</span>
                            <span className="bg-gray-700 px-2 py-1 rounded">{movie.Runtime}</span>
                        </div>
                        <p className="text-gray-300 text-sm leading-relaxed mb-4">{movie.Plot}</p>
                        <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 px-4 rounded-lg transition-colors duration-200 mb-4">
                            View detail
                        </button>
                        <div className="flex flex-col md:flex-row md:items-center gap-2 bg-gray-700 p-3 md:p-4 rounded-lg">
                            <div className="flex items-center gap-2">
                                <Star size={20} className="text-yellow-400 fill-current" />
                                <span className="font-semibold">{movie.imdbRating}</span>
                            </div>
                            <button className="md:ml-auto bg-transparent border border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white py-1 px-3 rounded transition-colors duration-200">
                                Vote now
                            </button>
                        </div>
                        <div className="mt-4">
                            {/* Comments section can be added here */}
                        </div>
                    </div>

                    {/* Episode list - third on mobile, first on desktop for series */}
                    {movie.Type === 'series' && (
                        <div className="order-3 lg:order-1 bg-gray-800 rounded-lg p-4 md:p-6 max-h-[50vh] md:max-h-[60vh] lg:max-h-[70vh] overflow-y-auto">
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                                <h3 className="text-lg font-semibold">List of episodes:</h3>
                                <div className="flex items-center gap-2 bg-gray-700 rounded-lg px-3 py-2">
                                    <Search size={18} className="text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Number of Ep"
                                        className="bg-transparent border-none outline-none text-white placeholder-gray-400 w-full min-w-0"
                                    />
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {episodes.map((ep, index) => (
                                    <li
                                        key={index}
                                        className={`flex items-center p-3 md:p-4 cursor-pointer rounded-lg transition-colors duration-200 ${
                                            activeEpisode === index + 1
                                                ? 'bg-purple-600 text-white'
                                                : 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                                        }`}
                                        onClick={() => setActiveEpisode(index + 1)}
                                    >
                                        <span className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                                            {index + 1}
                                        </span>
                                        <span className="flex-1 font-medium">{ep.name}</span>
                                        <Play className="ml-2 opacity-70" size={20} />
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PlayerPage;