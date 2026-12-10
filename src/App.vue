<script setup>
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <!-- Racine : ce qui est commun aux deux écrans (en-tête, zone de la vue, pied de page) -->
  <div class="min-h-screen font-type text-lg text-papier">
    <!-- En-tête commun, en dehors des vues : il reste affiché quand on change d'écran -->
    <AppHeader />

    <!-- Vue affichée par Vue Router -->
    <RouterView />

    <!-- Pied de page commun -->
    <footer class="mt-20 border-t-4 border-double border-papier/50 bg-abysse/70 py-8 text-center">
      <p class="font-title text-3xl text-ocre">— Fin ? —</p>
      <p class="mt-2 font-display text-lg tracking-widest text-papier/60">
        EAFC Charlemagne · Défi Framework côté client
      </p>
    </footer>
  </div>
</template>
