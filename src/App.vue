<template>
  <div class="min-h-screen font-type text-lg text-papier">
    <!-- En-tête commun -->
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

        <nav class="flex gap-3 font-display text-xl tracking-widest">
          <RouterLink to="/" class="border-2 border-ocre bg-ocre px-4 py-1 text-encre">
            Bestiaire
          </RouterLink>
          <a
            href="#/invocation"
            class="border-2 border-papier/70 px-4 py-1 hover:border-ocre hover:text-ocre"
          >
            Invoquer
          </a>
        </nav>
      </div>
    </header>

    <!-- Vue affichée par Vue Router -->
    <RouterView />

    <!-- Pied de page commun -->
    <footer class="py-10 text-center font-display text-xl tracking-widest text-algue">
      — Fin ? —
      <p class="mt-2 text-sm">EAFC Charlemagne · Défi Framework côté client</p>
    </footer>
  </div>
</template>
