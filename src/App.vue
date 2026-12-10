<script setup>
import { useRoute } from 'vue-router'

// La route actuelle : sert à dorer le lien de l'écran affiché, comme dans le template
const route = useRoute()

const ACTIVE_LINK = 'border-ocre bg-ocre text-encre'
const INACTIVE_LINK = 'border-papier/70 hover:border-ocre hover:text-ocre'
</script>

<template>
  <div class="min-h-screen font-type text-lg text-papier">
    <!-- En-tête commun, en dehors des vues : il reste affiché quand on change d'écran -->
    <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
      <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
        <RouterLink to="/" class="block">
          <span class="block font-display text-sm tracking-[0.4em] text-algue">
            UNE SÉANCE DE MINUIT
          </span>
          <span class="poster-title block font-title text-4xl text-ocre sm:text-5xl">
            Le Bestiaire du Lac Noir
          </span>
        </RouterLink>

        <!-- RouterLink change d'écran sans recharger la page -->
        <nav class="flex gap-3 font-display text-xl tracking-widest">
          <RouterLink
            to="/"
            class="border-2 px-4 py-1"
            :class="route.name === 'bestiaire' ? ACTIVE_LINK : INACTIVE_LINK"
          >
            Bestiaire
          </RouterLink>
          <RouterLink
            to="/invoquer"
            class="border-2 px-4 py-1"
            :class="route.name === 'invocation' ? ACTIVE_LINK : INACTIVE_LINK"
          >
            Invoquer
          </RouterLink>
        </nav>
      </div>
    </header>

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
