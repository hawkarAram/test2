const OMDB_API_KEY = 'edb5ffed';
const OMDB_BASE_URL = 'https://www.omdbapi.com/';

export interface OMDBMovie {
  Title: string;
  Year: string;
  imdbID: string;
  Type: string;
  Poster: string;
  Plot?: string;
  imdbRating?: string;
  Runtime?: string;
  Rated?: string;
  Genre?: string;
  Director?: string;
  Actors?: string;
  Released?: string;
}

export interface OMDBSearchResponse {
  Search: OMDBMovie[];
  totalResults: string;
  Response: string;
  Error?: string;
}

export interface OMDBDetailResponse extends OMDBMovie {
  Response: string;
  Error?: string;
}

class OMDBService {
  private apiKey: string;
  private baseUrl: string;

  constructor() {
    this.apiKey = OMDB_API_KEY;
    this.baseUrl = OMDB_BASE_URL;
  }

  private async makeRequest(params: Record<string, string>): Promise<any> {
    const url = new URL(this.baseUrl);
    url.searchParams.append('apikey', this.apiKey);
    
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    try {
      const response = await fetch(url.toString());
      const data = await response.json();
      
      if (data.Response === 'False') {
        throw new Error(data.Error || 'API request failed');
      }
      
      return data;
    } catch (error) {
      console.error('OMDB API Error:', error);
      throw error;
    }
  }

  async searchMovies(query: string, page: number = 1, type?: 'movie' | 'series'): Promise<OMDBSearchResponse> {
    const params: Record<string, string> = {
      s: query,
      page: page.toString(),
    };

    if (type) {
      params.type = type;
    }

    return this.makeRequest(params);
  }

  async getMovieDetails(imdbId: string): Promise<OMDBDetailResponse> {
    return this.makeRequest({
      i: imdbId,
      plot: 'full'
    });
  }

  async searchAnime(query: string = 'anime', page: number = 1): Promise<OMDBSearchResponse> {
    return this.searchMovies(query, page);
  }

  async getTrendingAnime(): Promise<OMDBMovie[]> {
    try {
      // Search for popular anime titles
      const animeQueries = [
        'Attack on Titan',
        'Demon Slayer',
        'One Piece',
        'Naruto',
        'Dragon Ball',
        'Studio Ghibli',
        'Akira',
        'Ghost in the Shell',
        'Cowboy Bebop',
        'Death Note'
      ];

      const results: OMDBMovie[] = [];
      
      for (const query of animeQueries.slice(0, 6)) {
        try {
          const response = await this.searchMovies(query, 1);
          if (response.Search && response.Search.length > 0) {
            // Get the first result for each query
            const movie = response.Search[0];
            if (movie.Poster !== 'N/A') {
              results.push(movie);
            }
          }
        } catch (error) {
          console.warn(`Failed to fetch data for ${query}:`, error);
        }
      }

      return results;
    } catch (error) {
      console.error('Error fetching trending anime:', error);
      return [];
    }
  }

  async getRecommendedMovies(): Promise<OMDBMovie[]> {
    try {
      const movieQueries = [
        'Spirited Away',
        'Your Name',
        'Princess Mononoke',
        'Akira',
        'Perfect Blue',
        'Weathering with You'
      ];

      const results: OMDBMovie[] = [];
      
      for (const query of movieQueries) {
        try {
          const response = await this.searchMovies(query, 1);
          if (response.Search && response.Search.length > 0) {
            const movie = response.Search[0];
            if (movie.Poster !== 'N/A') {
              results.push(movie);
            }
          }
        } catch (error) {
          console.warn(`Failed to fetch data for ${query}:`, error);
        }
      }

      return results;
    } catch (error) {
      console.error('Error fetching recommended movies:', error);
      return [];
    }
  }

  async getFeaturedAnime(): Promise<OMDBMovie[]> {
    try {
      const featuredQueries = [
        'Attack on Titan',
        'Demon Slayer',
        'Jujutsu Kaisen'
      ];

      const results: OMDBMovie[] = [];

      for (const query of featuredQueries) {
        try {
          const response = await this.searchMovies(query, 1);
          if (response.Search && response.Search.length > 0) {
            const movie = response.Search[0];
            if (movie.Poster !== 'N/A') {
              // Get detailed information
              const details = await this.getMovieDetails(movie.imdbID);
              results.push(details);
            }
          }
        } catch (error) {
          console.warn(`Failed to fetch data for ${query}:`, error);
        }
      }

      return results;
    } catch (error) {
      console.error('Error fetching featured anime:', error);
      return [];
    }
  }

  async getNewestContent(page: number = 1, type: 'movie' | 'series' = 'movie'): Promise<OMDBSearchResponse> {
    try {
      const currentYear = new Date().getFullYear();

      const contentType = type === 'movie' ? 'anime movies' : `newest ${type}s`;
      console.log(`Searching for ${contentType} - Page ${page} (getting 30 results)`);

      // Create type-specific search terms for better results
      const searchTerms = type === 'movie' ? [
        // Anime-focused search terms
        `anime movie`,
        `anime film`,
        `japanese anime`,
        `studio ghibli`,
        `anime ${currentYear}`,
        `anime ${currentYear - 1}`,
        `anime ${currentYear - 2}`,
        `animated movie`,
        `japanese movie`,
        `manga movie`,
        `anime feature`,
        `japanese animation`,
        `anime cinema`,
        `otaku movie`,
        `japanese film`,
        `animation movie`
      ] : [
        // Better search terms for TV series
        `series ${currentYear}`,
        `series ${currentYear - 1}`,
        `series ${currentYear - 2}`,
        `tv ${currentYear}`,
        `tv ${currentYear - 1}`,
        `tv show`,
        `television`,
        `new series`,
        `latest series`,
        `popular series`,
        `best series`,
        `series`,
        `drama series`,
        `comedy series`,
        `action series`,
        `netflix series`,
        `streaming series`
      ];

      let allResults: OMDBMovie[] = [];

      // Simple approach: Use one good search term and fetch multiple pages
      const searchTerm = searchTerms[((page - 1) % searchTerms.length)];
      console.log(`Using search term: "${searchTerm}"`);

      // Fetch 5 pages like the example you provided
      for (let omdbPage = 1; omdbPage <= 5; omdbPage++) {
        try {
          const response = await this.searchMovies(searchTerm, omdbPage, type);
          if (response.Search && response.Search.length > 0) {
            allResults = allResults.concat(response.Search);
            console.log(`"${searchTerm}" page ${omdbPage}: Found ${response.Search.length} results`);
          } else {
            console.log(`"${searchTerm}" page ${omdbPage}: No more results, stopping`);
            break; // No more results available
          }
        } catch (error) {
          console.warn(`Failed to search "${searchTerm}" page ${omdbPage}:`, error);
        }
      }

      if (allResults.length > 0) {
        // Filter for correct type, valid posters, and recent years
        const filteredResults = allResults.filter(item => {
          const hasValidPoster = item.Poster !== 'N/A';
          const isCorrectType = item.Type === type;
          const itemYear = parseInt(item.Year) || 0;
          const isRecentYear = itemYear >= (currentYear - 10); // Last 10 years

          return hasValidPoster && isCorrectType && isRecentYear;
        });

        // Remove duplicates
        const uniqueResults = filteredResults.filter((item, index, self) =>
          index === self.findIndex(m => m.imdbID === item.imdbID)
        );

        // Future-proof sorting (newest to oldest) - handles all year formats
        const sortedResults = uniqueResults.sort((a, b) => {
          const getYear = (str: string) => {
            const match = str.match(/\d{4}/); // find first 4-digit number
            return match ? parseInt(match[0]) : 0;
          };
          return getYear(b.Year) - getYear(a.Year);
        });

        // Take first 30 results
        const paginatedResults = sortedResults.slice(0, 30);

        console.log(`Found ${sortedResults.length} total ${type}s, sorted newest to oldest`);
        console.log('First 5 results:', paginatedResults.slice(0, 5).map(item => ({
          title: item.Title,
          year: item.Year
        })));
        console.log(`Showing ${paginatedResults.length} ${type}s for page ${page}`);

        return {
          Search: paginatedResults,
          totalResults: Math.max(sortedResults.length, 1000).toString(),
          Response: 'True'
        };
      }

      console.log(`No ${type}s found`);
      return {
        Search: [],
        totalResults: '0',
        Response: 'True'
      };
    } catch (error) {
      console.error(`Error fetching newest ${type}s:`, error);
      return {
        Search: [],
        totalResults: '0',
        Response: 'False',
        Error: `Failed to fetch newest ${type}s`
      };
    }
  }

  // Wrapper method for backward compatibility
  async getNewMovies(page: number = 1): Promise<OMDBSearchResponse> {
    return this.getNewestContent(page, 'movie');
  }

  // New method for newest TV series
  async getNewestSeries(page: number = 1): Promise<OMDBSearchResponse> {
    return this.getNewestContent(page, 'series');
  }
}

export const omdbService = new OMDBService();