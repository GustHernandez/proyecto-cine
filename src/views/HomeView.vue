<template>
  <v-app theme="dark">
    <v-main>
      <v-container class="pa-8">
        <v-row>
          <v-col cols="12" md="4">
            <movie-search 
              @search-movies="handleSearch" 
              @clear-results="handleClear" 
            />
            
            <loading-spinner :loading="loading" />
          </v-col>

          <v-col cols="12" md="8">
            <movie-details 
              v-if="selectedMovie"
              :movie="selectedMovie" 
              @close-details="handleCloseDetails" 
            />
            
            <movie-list 
              v-else-if="movies.length > 0" 
              :movies="movies" 
              @select-movie="handleMovieSelect"
            />
            
            <v-sheet v-else class="pa-12 text-center">
              Busca una película para comenzar
            </v-sheet>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>

import { useMovies } from '../composables/useMovies';
import MovieSearch from '../components/MovieSearch.vue';
import MovieList from '../components/MovieList.vue';
import MovieDetails from '../components/MovieDetails.vue';
import LoadingSpinner from '../components/LoadingSpinner.vue';
// Usa el composable 
const { 
  movies, 
  selectedMovie, 
  loading, 
  error, 
  searchMovies, 
  getMovieDetails 
} = useMovies();
// Maneja las busquedas
const handleSearch = (params) => {
  searchMovies(params); // Llama al composable con los datos del formulario
};
// Selecciona pelicula
const handleMovieSelect = (id) => {
  getMovieDetails(id); 
};
// Limpia resultados
const handleClear = () => {
  movies.value = [];
  selectedMovie.value = null;
};
// Cerrar detalles
const handleCloseDetails = () => {
  selectedMovie.value = null;
};
</script>