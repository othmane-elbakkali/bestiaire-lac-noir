import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  // Mode hash (adresses avec #) : le serveur renvoie toujours index.html,
  // donc recharger directement sur /#/invoquer fonctionne sur Vercel
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'bestiaire',
      // Chargement à la demande : la vue a son propre fichier après le build
      component: () => import('@/views/BestiaryView.vue'),
    },
    {
      path: '/invoquer',
      name: 'invocation',
      // Téléchargée seulement à la première visite de l'écran 2
      component: () => import('@/views/InvocationView.vue'),
    },
  ],
})

export default router
