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
    <footer class="mt-20 border-t-4 border-double border-papier/50 bg-abysse/70 py-8 text-center">
      <p class="font-title text-3xl text-ocre">— Fin ? —</p>
      <p class="mt-2 font-display text-lg tracking-widest text-papier/60">
        EAFC Charlemagne · Défi Framework côté client
      </p>
    </footer>
  </div>
</template>
