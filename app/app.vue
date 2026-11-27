<template>
  <NuxtRouteAnnouncer />
  <NuxtLoadingIndicator color="repeating-linear-gradient(to right,#ff0047 0%,#ffffff 50%,#00ffc7 100%)" />
  <NuxtLayout :key="route => route.fullPath">
    <VueLenis ref="lenisRef" :auto-raf="false" root>
      <Html lang="en" dir="ltr" />
      <NuxtPage :page-key="route => route.fullPath" />
    </VueLenis>
  </NuxtLayout>
  <PageTransitionOverlay />
</template>

<script setup>
  import { VueLenis, useLenis } from 'lenis/vue';
  import gsap from "gsap";

  const route = useRoute();
  const canonicalPath = computed(() => {
    const path = route.path === '/music' ? '/works' : route.path;
    return path === '/' ? '' : path.replace(/\/+$/, '');
  });

  useHead({
    link: [
      {
        rel: 'canonical',
        href: () => `https://4bin.vercel.app${canonicalPath.value}`,
      },
    ],
  });

  const lenisRef = ref()

  function updateLenis(time) {
    lenisRef.value?.lenis?.raf(time * 1000)
  }

  onMounted(() => {
    gsap.ticker.add(updateLenis)
  })

  onUnmounted(() => {
    gsap.ticker.remove(updateLenis)
  })
</script>
