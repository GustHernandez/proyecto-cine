<template>
  <!-- Dialog que se abre si existe una pelicula -->
  <v-dialog :model-value="!!movie" max-width="800" persistent @click:outside="$emit('close-details')">
    <!-- Tarjeta con informacion de la pelicula -->
    <v-card v-if="movie" theme="dark" class="rounded-lg">
      <!-- Barra superior con titulo -->
      <v-toolbar flat color="transparent">
        <v-toolbar-title class="text-h6 font-weight-bold">
          {{ movie.Title }}
        </v-toolbar-title>
        <!-- Boton para cerrar -->
        <v-spacer></v-spacer>
        <v-btn icon="mdi-close" variant="text" @click="$emit('close-details')"></v-btn>
      </v-toolbar>

      <v-card-text class="pa-6">
        <v-row>
          <v-col cols="12" md="5">
            <!-- Imagen del poster -->
            <v-img 
              :src="movie.Poster" 
              class="rounded-lg elevation-4"
              cover
            ></v-img>
          </v-col>
          <!-- Informacion de la pelicula, serie o episodio -->
          <v-col cols="12" md="7">
            <v-list bg-color="transparent" density="compact">
              <v-list-item prepend-icon="mdi-calendar">
                <strong>Año:</strong> {{ movie.Year }}
              </v-list-item>
              <v-list-item prepend-icon="mdi-clock-outline">
                <strong>Duración:</strong> {{ movie.Runtime }}
              </v-list-item>
              <v-list-item prepend-icon="mdi-star" color="yellow">
                <strong>Calificación:</strong> {{ movie.imdbRating }}/10
              </v-list-item>
              <v-list-item prepend-icon="mdi-movie-open-outline">
                <strong>Género:</strong> {{ movie.Genre }}
              </v-list-item>
              <v-list-item prepend-icon="mdi-account-tie">
                <strong>Director:</strong> {{ movie.Director }}
              </v-list-item>
              <v-list-item prepend-icon="mdi-account-group">
                <strong>Actores:</strong> {{ movie.Actors }}
              </v-list-item>
            </v-list>

            <v-divider class="my-4"></v-divider>
            
            <h3 class="text-subtitle-1 font-weight-bold mb-2">Sinopsis:</h3>
            <p class="text-body-2 text-medium-emphasis" style="line-height: 1.6;">
              {{ movie.Plot }}
            </p>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-dialog>
</template>

<script setup>
defineProps({
  movie: { type: Object, default: null }
})
defineEmits(['close-details'])

</script>