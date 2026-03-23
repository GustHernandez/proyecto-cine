<template>
  <v-card class="pa-4" elevation="2">
    <v-card-title class="d-flex align-center">
      <v-icon start icon="mdi-magnify"></v-icon>
      Buscar Películas
    </v-card-title>

    <v-card-text>
      <v-text-field
        v-model="searchParams.query"
        label="Título de la película"
        variant="filled"
        @keyup.enter="search"
      ></v-text-field>

      <v-select
        v-model="searchParams.type"
        :items="['movie', 'series', 'episode']"
        label="Tipo"
        variant="filled"
      ></v-select>

      <v-text-field
        v-model="searchParams.year"
        label="Año"
        variant="filled"
      ></v-text-field>

      <v-btn block color="blue-lighten-1" class="mt-4" @click="search">
        <v-icon start icon="mdi-magnify"></v-icon> BUSCAR
      </v-btn>

      <v-btn block variant="outlined" color="teal-lighten-3" class="mt-2" @click="clear">
        <v-icon start icon="mdi-close"></v-icon> LIMPIAR
      </v-btn>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { reactive } from 'vue'
// Eventos hacia el padre
const emit = defineEmits(['search-movies', 'clear-results'])
// Objeto reactivo con parametros de busqueda
const searchParams = reactive({
  query: '',
  type: 'movie',
  year: ''
})
// Funcion de busqueda 
const search = () => {
  if (searchParams.query.trim()) {
    emit('search-movies', { ...searchParams })
  }
}
// Limpia el formulario 
const clear = () => {
  searchParams.query = ''
  searchParams.year = ''
  emit('clear-results')
}
</script>