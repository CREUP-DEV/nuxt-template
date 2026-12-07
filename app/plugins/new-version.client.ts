/**
 * When a new version is deployed while a page is open, Nuxt notices it (it
 * compares its build id with `/_nuxt/builds/latest.json` every
 * `experimental.checkOutdatedBuildInterval`, one hour by default) and calls
 * `app:manifest:update`. This turns it into a notice that stays until it is
 * closed and offers to reload: never a reload on its own, so nobody loses
 * what they were writing.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let handled = false
  nuxtApp.hooks.hook('app:manifest:update', () => {
    if (handled) return
    handled = true
    useToast().add({
      id: 'new-version',
      title: 'Hay una versión nueva',
      description: 'Recarga la página para usarla.',
      icon: 'i-lucide-sparkles',
      color: 'info',
      duration: Number.POSITIVE_INFINITY,
      actions: [
        {
          label: 'Recargar',
          icon: 'i-lucide-refresh-cw',
          onClick: () => {
            reloadNuxtApp({ force: true })
          },
        },
      ],
    })
  })
})
