<template>
  <v-app theme="dark">
    <v-app-bar elevation="1">
      <v-app-bar-title>🎬 MovieSearch</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn to="/" variant="text">Inicio</v-btn>
      <v-btn to="/about" variant="text">Acerca de</v-btn>
    </v-app-bar>
    
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

