<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <main class="placeholder-view">
    <h1>{{ title }}</h1>
    <p>This destination is reserved for a later approved screen.</p>
  </main>
</template>
