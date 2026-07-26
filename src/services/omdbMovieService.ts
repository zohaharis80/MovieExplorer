import type { Movie, OmdbSearchResponse } from '../types/movie';

export type Moviel = Movie[];


/**
 * Searches movies using the OMDb API.
 * 
 * @param query The movie title to search for
 * @returns A promise that resolves to an array of Movie objects (Search array as Moviel)
 */
export async function searchMovies(query: string): Promise<Moviel> {
    console.log('[searchMovies] Called with query:', query);

    const apiKey = import.meta.env.VITE_OMDB_AP_KEY || import.meta.env.VITE_OMDB_API_KEY;
    if (!apiKey) {
        console.error('[searchMovies] Missing OMDb API Key!');
        throw new Error('OMDb API key is missing. Please set VITE_OMDB_AP_KEY in your env.');
    }

    const encodedQuery = encodeURIComponent(query.trim());
    const baseUrl = import.meta.env.VITE_API_URL || 'https://w.ondbapi.com/';
    const url = `${baseUrl.replace(/\/$/, '')}/?apikey=${apiKey}&s=${encodedQuery}`;
    console.log('[searchMovies] Fetching from URL:', url.replace(apiKey, '***'));


    let response: Response;
    try {
        response = await fetch(url);
    } catch (error) {
        console.error('[searchMovies] Network error occurred:', error);
        throw new Error(`Network request failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    console.log('[searchMovies] Fetch response status:', response.status);

    if (!response.ok) {
        console.error('[searchMovies] HTTP error response status:', response.status);
        throw new Error(`HTTP error! Status: ${response.status}`);
    }

    const data: OmdbSearchResponse = await response.json();
    console.log('[searchMovies] API response data:', data);

    if (data.Response === 'False') {
        console.error('[searchMovies] API returned error:', data.Error);
        throw new Error(data.Error || 'Failed to retrieve search results from OMDb.');
    }

    console.log('[searchMovies] Found movies count:', data.Search?.length || 0);
    return data.Search || [];
}

