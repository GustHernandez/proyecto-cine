import { ref } from 'vue';
// API Key de OMDb
const API_KEY = '5f636ae1';
// URL base de la API 
const BASE_URL = 'https://www.omdbapi.com/';
// Composable que centraliza la logica 
export function useMovies() {
  const movies = ref([]); 
  const selectedMovie = ref(null);
  const loading = ref(false);
  const error = ref(null);

  const searchMovies = async (params) => {
    loading.value = true;
    error.value = null;
    try {
      const url = new URL(BASE_URL);
      url.searchParams.append('apikey', API_KEY);
      url.searchParams.append('s', params.query);
      if (params.type && params.type !== 'all') url.searchParams.append('type', params.type);
      if (params.year) url.searchParams.append('y', params.year);
      // Peticion HTTP con fetch
      const response = await fetch(url);
      
      const data = await response.json();
      // Si la API responde correctamente guarda los resultados
      if (data.Response === "True") {
        movies.value = data.Search;
      } else {
        movies.value = []; // Limpia resultados
        error.value = data.Error; // Guarda error de la API
      }
    } catch (err) {
      error.value = "Error de red o de servidor";
    } finally {
      loading.value = false;
    }
  };
  // Funcion para obtener informacion de una pelicula, serie o episodio
  const getMovieDetails = async (id) => {
    loading.value = true;
    try {
      const url = `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`;
      const response = await fetch(url);
      const data = await response.json();
      selectedMovie.value = data;
    } catch (err) {
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  return { movies, selectedMovie, loading, error, searchMovies, getMovieDetails };
}