import { useState, useEffect } from 'react';
import { omdbService, OMDBMovie } from '../services/omdbApi';

export const useSearch = (query: string, type?: 'movie' | 'series', page: number = 1) => {
  const [results, setResults] = useState<OMDBMovie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const searchMovies = async () => {
      setLoading(true);
      setError(null);

      try {
        // Simple approach: Fetch multiple OMDB pages, concatenate, and sort by year
        console.log(`Searching "${query}" for ${type}s - page ${page}`);

        let allResults: OMDBMovie[] = [];

        // Fetch up to 5 pages of results (exactly like your example)
        for (let omdbPage = 1; omdbPage <= 5; omdbPage++) {
          try {
            const response = await omdbService.searchMovies(query, omdbPage, type);
            if (response.Search && response.Search.length > 0) {
              allResults = allResults.concat(response.Search);
              console.log(`OMDB page ${omdbPage}: Found ${response.Search.length} results`);
            } else {
              console.log(`OMDB page ${omdbPage}: No more results, stopping`);
              break; // No more results available
            }
          } catch (error) {
            console.warn(`Failed to fetch OMDB page ${omdbPage}:`, error);
          }
        }

        if (allResults.length > 0) {
          // Filter by type and remove invalid posters
          const filteredResults = allResults.filter(item =>
            (!type || item.Type === type) && item.Poster !== 'N/A'
          );

          // Remove duplicates
          const uniqueResults = filteredResults.filter((movie, index, self) =>
            index === self.findIndex(m => m.imdbID === movie.imdbID)
          );

          // Future-proof sorting (newest to oldest) - handles all year formats
          const sortedResults = uniqueResults.sort((a, b) => {
            const getYear = (str: string) => {
              const match = str.match(/\d{4}/); // find first 4-digit number
              return match ? parseInt(match[0]) : 0;
            };
            return getYear(b.Year) - getYear(a.Year);
          });

          console.log(`Found ${sortedResults.length} total results, sorted newest to oldest`);
          console.log('First 5 results:', sortedResults.slice(0, 5).map(item => ({
            title: item.Title,
            year: item.Year
          })));

          // Pagination: Take 30 results for the current page
          const startIndex = (page - 1) * 30;
          const endIndex = startIndex + 30;
          const pageResults = sortedResults.slice(startIndex, endIndex);

          console.log(`Showing ${pageResults.length} results for page ${page} (${startIndex + 1}-${startIndex + pageResults.length} of ${sortedResults.length})`);

          setResults(pageResults);
        } else {
          console.log('No results found');
          setResults([]);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Search failed');
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(searchMovies, 500);
    return () => clearTimeout(debounceTimer);
  }, [query, type, page]);

  return { results, loading, error };
};

export const useTrendingAnime = () => {
  const [trending, setTrending] = useState<OMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const data = await omdbService.getTrendingAnime();
        setTrending(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch trending anime');
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  return { trending, loading, error };
};

export const useRecommendedMovies = () => {
  const [recommended, setRecommended] = useState<OMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommended = async () => {
      try {
        const data = await omdbService.getRecommendedMovies();
        setRecommended(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch recommended movies');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommended();
  }, []);

  return { recommended, loading, error };
};

export const useFeaturedAnime = () => {
  const [featured, setFeatured] = useState<OMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await omdbService.getFeaturedAnime();
        setFeatured(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch featured anime');
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

  return { featured, loading, error };
};

export const useNewMovies = (page: number = 1) => {
  const [newMovies, setNewMovies] = useState<OMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState<string>('0');

  useEffect(() => {
    const fetchNewMovies = async () => {
      try {
        setLoading(true);
        const data = await omdbService.getNewMovies(page);
        setNewMovies(data.Search || []);
        setTotalResults(data.totalResults || '0');
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch new movies');
        setNewMovies([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNewMovies();
  }, [page]);

  return { newMovies, loading, error, totalResults };
};

export const useNewestSeries = (page: number = 1) => {
  const [newestSeries, setNewestSeries] = useState<OMDBMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState<string>('0');

  useEffect(() => {
    const fetchNewestSeries = async () => {
      try {
        setLoading(true);
        const data = await omdbService.getNewestSeries(page);
        setNewestSeries(data.Search || []);
        setTotalResults(data.totalResults || '0');
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch newest series');
        setNewestSeries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchNewestSeries();
  }, [page]);

  return { newestSeries, loading, error, totalResults };
};