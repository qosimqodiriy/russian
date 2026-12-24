<template>
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path v-for="d in paths" :key="d" :d="d" />
  </svg>
</template>

<script>
const ICONS = {
  back: ['M15 4.5 7.5 12l7.5 7.5'],
  forward: ['m9 5 7 7-7 7'],
  close: ['M6 6l12 12', 'M18 6 6 18'],
  check: ['m5 12.5 4.5 4.5L19 7.5'],
  lock: ['M6.5 11h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z', 'M8.5 11V8a3.5 3.5 0 0 1 7 0v3'],
  words: ['M12 6.5C10 5 7 4.5 3.5 4.7v13.6c3.500-.2 6.500.3 8.500 1.800 2-1.500 5-2 8.500-1.800V4.700C17 4.500 14 5 12 6.500z', 'M12 6.500v13.600'],
  sentences: ['M12 4c5 0 8.500 3.100 8.500 7.200s-3.500 7.200-8.500 7.200c-.9 0-1.800-.1-2.600-.3L5 20.300l.9-3.700c-1.500-1.300-2.400-3.200-2.400-5.400C3.500 7.100 7 4 12 4z'],
  learned: ['m12 3.800 2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z'],
  settings: ['M4 7h9', 'M17 7h3', 'M4 17h3', 'M11 17h9', 'M15 5a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', 'M9 15a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'],
}

export default {
  name: 'AppIcon',
  props: { name: { type: String, required: true } },
  computed: {
    paths() { return ICONS[this.name] },
  },
}
</script>
