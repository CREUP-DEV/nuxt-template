<template>
  <div class="flex min-h-svh flex-col">
    <a
      href="#main-navigation"
      class="bg-primary text-inverted sr-only rounded-md px-4 py-2 focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-60"
    >
      Saltar a la navegación
    </a>
    <a
      href="#main-content"
      class="bg-primary text-inverted sr-only rounded-md px-4 py-2 focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-60"
    >
      Saltar al contenido
    </a>

    <AppHeader />

    <UMain id="main-content" class="flex-1">
      <slot />
    </UMain>

    <AppFooter />
  </div>
</template>
