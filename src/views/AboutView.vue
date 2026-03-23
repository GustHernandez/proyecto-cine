<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card max-width="500" class="pa-8 text-center rounded-xl" elevation="10">
      <v-avatar size="150" class="mb-6 elevation-2">
        <v-img src="/logo.png" alt="Logo de la App">
          <template v-slot:placeholder>
            <v-row class="fill-height ma-0" align="center" justify="center">
              <v-progress-circular indeterminate color="grey-lighten-5"></v-progress-circular>
            </v-row>
          </template>
        </v-img>
      </v-avatar>

      <h1 class="text-h3 font-weight-black mb-2 text-blue-lighten-1">
        MovieSearch
      </h1>

      <v-chip color="teal-lighten-3" variant="flat" class="mb-6 px-4">
        v1.0.8 
      </v-chip>

      <v-divider class="mb-6"></v-divider>

      <p class="text-body-1 text-medium-emphasis mb-8" style="line-height: 1.7;">
        Meta 2.3 de Desarrollo Web utilizando Vue, Vuetify, Axios y la API de OMDb 
      </p>

      <v-btn 
        color="blue-lighten-1" 
        size="large" 
        variant="elevated" 
        prepend-icon="mdi-home" 
        to="/"
        block
      >
        Volver al Buscador
      </v-btn>
    </v-card>
  </v-container>
</template>

<script setup>
// No necesitas lógica compleja aquí, es una página informativa
</script>