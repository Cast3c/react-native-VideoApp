import axios from 'axios';

export const TMBD_CONFIG = { 
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_TMDB_TOKEN,
}  

const api = axios.create({
    baseURL: TMBD_CONFIG.BASE_URL,
     headers: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_TMDB_TOKEN}`
    }
})

export const fetchMovies = async ({ query }: { query: string }) => {
    
    try {
      const endpoint = query
        ? `/search/movie?query=${encodeURIComponent(query)}&sort_by=popularity.desc`
        : '/discover/movie?sort_by=popularity.desc';

        const response = await api.get(endpoint);

        return response.data.results

    } catch (error: any) {
        throw new Error(
            `Failed to fetch movies: ${error.response?.data?.status_message || error.message}`
        );
    }
    
}