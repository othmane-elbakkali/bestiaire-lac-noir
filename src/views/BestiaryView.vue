<script setup>
import CreaturesList from '@/components/CreaturesList.vue'
import FavoritesAside from '@/components/FavoritesAside.vue'
</script>

<template>
  <main class="mx-auto max-w-6xl px-4 py-10">
    <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
      <div class="lg:col-span-2">
        <div class="mb-8 flex items-end justify-between">
          <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
          <p class="font-display text-xl tracking-widest text-algue">6 créatures à l'affiche</p>
        </div>

        <CreaturesList />
      </div>

      <!-- Résumé des favoris -->
      <FavoritesAside />
    </section>
  </main>
</template>
