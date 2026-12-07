<script setup lang="ts">
import type { NuxtError } from '#app'
import { es } from '@nuxt/ui/locale'

defineOptions({
  name: 'AppErrorPage',
})

const { error } = defineProps<{
  error: NuxtError
}>()

const COPY = {
  unauthorized: {
    title: 'Necesitas iniciar sesión',
    description: 'Inicia sesión para ver esta página.',
  },
  forbidden: {
    title: 'No tienes acceso',
    description: 'Tu cuenta no tiene permiso para ver esta página.',
  },
  notFound: {
    title: 'Página no encontrada',
    description: 'La página que buscas no existe o se ha movido.',
  },
  server: {
    title: 'Ha ocurrido un error',
    description: 'Algo ha fallado de nuestro lado. Inténtalo de nuevo en unos minutos.',
  },
  unknown: {
    title: 'Ha ocurrido un error',
    description: 'No se ha podido completar la petición.',
  },
} as const

const STATUS_VARIANTS: Partial<Record<number, keyof typeof COPY>> = {
  401: 'unauthorized',
  403: 'forbidden',
  404: 'notFound',
}

const status = computed(() => error.statusCode ?? 500)
const variant = computed(
  () => STATUS_VARIANTS[status.value] ?? (status.value >= 500 ? 'server' : 'unknown')
)

/**
 * Only this page's own copy is shown. A page can give its own text through
 * `data.message` when it raises the error (`createError({ statusCode: 404,
 * data: { message: '…' } })`); `message` and `statusMessage` are never
 * rendered: they carry framework text in English on 4xx and the server-side
 * exception on 5xx, which has no business reaching a browser.
 */
const title = computed(() => COPY[variant.value].title)
const description = computed(() => {
  const data = error.data as { message?: unknown } | undefined
  return typeof data?.message === 'string' && data.message
    ? data.message
    : COPY[variant.value].description
})

useHead({
  htmlAttrs: {
    lang: 'es',
    dir: 'ltr',
  },
})

useSeoMeta({
  title: () => `${title.value} | CREUP`,
  robots: 'noindex',
})

const route = useRoute()
const router = useRouter()

watch(
  () => route.fullPath,
  async (newPath, oldPath) => {
    if (newPath !== oldPath) {
      await clearError()
    }
  }
)

const goHome = () => clearError({ redirect: '/' })

const goBack = async () => {
  if (router.options.history.state.back) {
    await clearError()
    router.back()
    return
  }

  await goHome()
}
</script>

<template>
  <UApp :locale="es">
    <div class="flex min-h-svh flex-col">
      <AppHeader />

      <UMain id="main-content" class="flex-1">
        <UContainer class="flex items-center justify-center px-4 py-16">
          <div class="max-w-prose text-center">
            <p class="text-primary text-7xl font-bold sm:text-8xl">
              {{ status }}
            </p>

            <h1 class="text-highlighted mt-4 text-2xl font-semibold">
              {{ title }}
            </h1>

            <p class="text-muted mt-3 text-base">
              {{ description }}
            </p>

            <div class="mt-8 flex flex-wrap justify-center gap-2">
              <UButton size="lg" icon="i-lucide-house" @click="goHome"> Ir al inicio </UButton>
              <UButton
                size="lg"
                variant="soft"
                color="neutral"
                icon="i-lucide-arrow-left"
                @click="goBack"
              >
                Volver
              </UButton>
            </div>
          </div>
        </UContainer>
      </UMain>

      <AppFooter />
    </div>
  </UApp>
</template>
