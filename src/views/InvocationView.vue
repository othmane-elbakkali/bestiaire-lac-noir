<script setup>
import InvocationForm from '@/components/InvocationForm.vue'
</script>

<template>
  <!-- Écran 2 : mise en page seulement. Le formulaire est dans InvocationForm. -->
  <main class="mx-auto max-w-6xl px-4 py-10">
    <section id="invocation" class="mx-auto max-w-xl">
      <h1 class="poster-title mb-8 font-title text-4xl text-ocre">Invoquer une créature</h1>

      <InvocationForm />
    </section>
  </main>
</template>
