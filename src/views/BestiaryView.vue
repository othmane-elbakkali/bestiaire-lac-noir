<script setup>
import CreaturesList from '@/components/CreaturesList.vue'
import FavoritesAside from '@/components/FavoritesAside.vue'
</script>

<template>
  <!-- Écran 1 : mise en page seulement. La vue ne parle pas au store, ses composants le font. -->
  <main class="mx-auto max-w-6xl px-4 py-10">
    <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <CreaturesList />
      </div>

      <!-- Résumé des favoris -->
      <FavoritesAside />
    </section>
  </main>
</template>
