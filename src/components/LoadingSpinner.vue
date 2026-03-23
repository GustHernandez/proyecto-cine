<template>
  <!-- Overlay que bloquea la pantalla mientras loading es true-->
  <v-overlay :model-value="loading" class="align-center justify-center" persistent>
    <!-- Spinner de carga -->
    <v-progress-circular
      color="blue-lighten-1"
      indeterminate
      size="64"
    ></v-progress-circular>
  </v-overlay>
</template>

<script setup>
defineProps({ loading: Boolean })
</script>