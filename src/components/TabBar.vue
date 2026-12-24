<template>
  <nav class="fixed inset-x-0 bottom-0 z-30 border-t-[0.5px] border-line bg-bar backdrop-blur-xl">
    <div class="mx-auto flex h-[var(--tabbar)] max-w-[600px] items-start pt-1.5">
      <router-link
        v-for="tab in tabs"
        :key="tab.to"
        :to="tab.to"
        replace
        class="flex flex-1 flex-col items-center gap-0.5 text-[11px] font-medium text-muted"
        active-class="!text-accent"
      >
        <AppIcon :name="tab.icon" class="size-6" />
        {{ tab.label }}
      </router-link>
    </div>
  </nav>
</template>

<script>
import AppIcon from './AppIcon.vue'

export default {
  name: 'TabBar',
  components: { AppIcon },
  created() {
    this.tabs = [
      { to: '/words', icon: 'words', label: "So'zlar" },
      { to: '/sentences', icon: 'sentences', label: 'Gaplar' },
      { to: '/learned', icon: 'learned', label: "O'rgangan" },
      { to: '/settings', icon: 'settings', label: 'Sozlamalar' },
    ]
  },
}
</script>
