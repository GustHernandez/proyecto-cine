<template>
  <div>
    <!-- Titulo con numero de resultados -->
    <h2 class="text-h6 mb-4">Resultados ({{ movies.length }})</h2>
    <v-row>
      <v-col v-for="movie in movies" :key="movie.imdbID" cols="12" sm="6" md="4">
        <v-card theme="dark" height="100%">
          <!-- Imagen del poster -->
          <v-img
            :src="isValidPoster(movie.Poster) ? movie.Poster : 'https://placehold.co/300x450?text=No+Poster'"
            height="300"
            cover
          >
            <!-- Loader mientras carga imagen -->
            <template v-slot:placeholder>
              <v-row class="fill-height ma-0" align="center" justify="center">
                <v-progress-circular indeterminate color="grey-lighten-5"></v-progress-circular>
              </v-row>
            </template>
            <!-- Imagen alternativa -->
            <template v-slot:error>
              <v-img src="https://placehold.co/300x450?text=Error+Poster" height="300" cover></v-img>
            </template>
          </v-img>
          <!-- Informacion basica -->
          <v-card-item>
            <v-card-title class="text-subtitle-1">{{ movie.Title }}</v-card-title>
            <v-card-subtitle>{{ movie.Year }} • {{ movie.Type }}</v-card-subtitle>
          </v-card-item>
          <!-- Boton para ver detalles -->
          <v-card-actions>
            <v-btn variant="text" color="blue-lighten-2" @click="$emit('select-movie', movie.imdbID)">
              VER DETALLES
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
defineProps({
  movies: { type: Array, required: true }
})
defineEmits(['select-movie'])

// Funcion para validar si el poster es valido 
const isValidPoster = (poster) => {
  return poster && poster !== 'N/A'
}
</script>