import { ref } from 'vue';
import api from '../api/axios';
// Composable que maneja estado y logica
export function useMovies() {
  const movies = ref([]); // Lista de peliculas
  const selectedMovie = ref(null); // Pelicula seleccionada
  const loading = ref(false); // Estado de carga
  const error = ref(null); // Errores 
  // Buscar peliculas
  const searchMovies = async (params) => {
    loading.value = true;
    error.value = null;
    try {
      const response = await api.get('', {
        params: {
          s: params.query,
          type: params.type !== 'all' ? params.type : null,
          y: params.year
        }
      });

      if (response.data.Response === "True") {
        movies.value = response.data.Search;
      } else {
        movies.value = [];
        error.value = response.data.Error;
      }
    } catch (err) {
      error.value = "Error de conexión";
    } finally {
      loading.value = false;
    }
  };
  // Obtener detalles de una pelicula, serie o episodio
  const getMovieDetails = async (id) => {
    loading.value = true;
    try {
      const response = await api.get('', { params: { i: id, plot: 'full' } });
      selectedMovie.value = response.data;
    } catch (err) {
      console.error(err);
    } finally {
      loading.value = false;
    }
  };

  return { movies, selectedMovie, loading, error, searchMovies, getMovieDetails };
}