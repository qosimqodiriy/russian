<template>
  <!-- iOS sarlavhasi: katta sarlavha skroll qilinganda yuqori panelga kichrayib o'tadi -->
  <div class="pt-safe">
    <header
      class="pt-safe fixed inset-x-0 top-0 z-30 border-b-[0.5px] transition-colors duration-200"
      :class="collapsed && back ? 'border-line bg-bar backdrop-blur-xl' : 'border-transparent'"
    >
      <div class="relative mx-auto flex h-11 max-w-[600px] items-center px-2">
        <router-link v-if="back" :to="back" class="flex items-center text-[17px] text-accent active:opacity-50">
          <AppIcon name="back" class="size-6 stroke-[2.4]" />{{ backLabel }}
        </router-link>
        <div
          class="pointer-events-none absolute inset-x-24 truncate text-center text-[17px] font-semibold transition-opacity duration-200"
          :class="collapsed && back ? 'opacity-100' : 'opacity-0'"
          aria-hidden="true"
        >{{ title }}</div>
      </div>
    </header>
    <div class="pb-4 pt-12">
      <h1 class="text-[34px] font-bold leading-[41px] tracking-tight">{{ title }}</h1>
      <p v-if="subtitle" class="mt-0.5 text-[15px] text-muted">{{ subtitle }}</p>
    </div>
  </div>
</template>

<script>
import AppIcon from './AppIcon.vue'

export default {
  name: 'NavBar',
  components: { AppIcon },
  props: {
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    back: { type: String, default: '' },
    backLabel: { type: String, default: 'Orqaga' },
  },
  data() {
    return { collapsed: false }
  },
  mounted() {
    window.addEventListener('scroll', this.onScroll, { passive: true })
    this.onScroll()
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.onScroll)
  },
  methods: {
    onScroll() { this.collapsed = window.scrollY > 40 },
  },
}
</script>
