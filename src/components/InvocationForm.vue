<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useBestiaryStore } from '@/stores/bestiary'

// Le geste « invoquer » du store, et le routeur pour changer d'écran depuis le code
const { add } = useBestiaryStore()
const router = useRouter()

// Formulaire d'invocation : la saisie reste locale au formulaire (pas dans le store)
// tant qu'elle n'a pas été vérifiée.
// v-model relie chaque champ à sa valeur ; sur un champ type="number",
// Vue convertit automatiquement la saisie en nombre.
const nom = ref('')
const type = ref('Lac')
const pv = ref('')
const atk = ref('')
const def = ref('')
const legende = ref('')

// Un message d'erreur par champ invalide (pas de message = pas d'erreur)
const errors = ref({})

// Vrai si la valeur est un nombre compris entre min et max.
// Un champ nombre laissé vide vaut '' : ce n'est pas un nombre, donc il est refusé.
function isBetween(value, min, max) {
  return typeof value === 'number' && value >= min && value <= max
}

// Applique les règles du README. Renvoie true si tout est valide.
function validate() {
  const newErrors = {}
  const cleanNom = nom.value.trim() // un nom fait uniquement d'espaces est refusé

  if (cleanNom === '') {
    newErrors.nom = 'Le nom est obligatoire.'
  } else if (cleanNom.length < 2 || cleanNom.length > 30) {
    newErrors.nom = 'Le nom doit faire entre 2 et 30 caractères.'
  }
  if (!isBetween(pv.value, 1, 200)) {
    newErrors.pv = 'Entre 1 et 200.'
  }
  if (!isBetween(atk.value, 0, 50)) {
    newErrors.atk = 'Entre 0 et 50.'
  }
  if (!isBetween(def.value, 0, 50)) {
    newErrors.def = 'Entre 0 et 50.'
  }
  if (legende.value.length > 80) {
    newErrors.legende = '80 caractères maximum.'
  }

  errors.value = newErrors
  return Object.keys(newErrors).length === 0
}

// Envoi du formulaire
function invoke() {
  if (!validate()) return // formulaire invalide : rien n'entre dans le store

  // Le formulaire n'envoie que la saisie : le store donne l'identifiant et isFavorite
  add({
    nom: nom.value.trim(),
    type: type.value,
    pv: pv.value,
    atk: atk.value,
    def: def.value,
    legende: legende.value.trim(),
  })

  // README : une fois le monstre créé, on revient automatiquement à l'écran 1
  router.push({ name: 'bestiaire' })
}
</script>

<template>
  <!-- .prevent empêche l'envoi classique du formulaire, qui rechargerait la page -->
  <form
    @submit.prevent="invoke"
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
  >
    <span
      class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
      >DOSSIER CONFIDENTIEL</span
    >

    <div>
      <label for="nom" class="block font-display text-xl tracking-widest">Nom</label>
      <input
        id="nom"
        v-model="nom"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
      <!-- Chaque message d'erreur ne s'affiche que s'il existe (v-if) -->
      <p v-if="errors.nom" class="mt-1 text-base text-sang">⚠ {{ errors.nom }}</p>
    </div>

    <div>
      <label for="type" class="block font-display text-xl tracking-widest">Type</label>
      <select
        id="type"
        v-model="type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option>Lac</option>
        <option>Marais</option>
        <option>Spectre</option>
        <option>Bête</option>
        <option>Savant</option>
      </select>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="pv" class="block font-display text-xl tracking-widest">♥ PV</label>
        <input
          id="pv"
          v-model="pv"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.pv" class="mt-1 text-base text-sang">⚠ {{ errors.pv }}</p>
      </div>
      <div>
        <label for="atk" class="block font-display text-xl tracking-widest">♠ Attaque</label>
        <input
          id="atk"
          v-model="atk"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.atk" class="mt-1 text-base text-sang">⚠ {{ errors.atk }}</p>
      </div>
      <div>
        <label for="def" class="block font-display text-xl tracking-widest">♦ Défense</label>
        <input
          id="def"
          v-model="def"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.def" class="mt-1 text-base text-sang">⚠ {{ errors.def }}</p>
      </div>
    </div>

    <div>
      <label for="legende" class="block font-display text-xl tracking-widest"
        >Légende (facultatif)</label
      >
      <textarea
        id="legende"
        v-model="legende"
        rows="3"
        placeholder="Une phrase qui fait frissonner…"
        class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      ></textarea>
      <p v-if="errors.legende" class="mt-1 text-base text-sang">⚠ {{ errors.legende }}</p>
    </div>

    <div class="flex flex-wrap items-center gap-5">
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <RouterLink to="/" class="text-encre/70 hover:text-sang"> ← Retour au bestiaire </RouterLink>
    </div>
  </form>
</template>
