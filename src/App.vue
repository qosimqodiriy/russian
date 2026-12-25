<template>
  <!-- <router-view> -->
  <router-view v-slot="{ Component }">
    <transition name="fade" mode="out-in" @enter="restoreScroll">
      <component :is="Component" />
    </transition>
  </router-view>
  <TabBar v-if="$route.meta.tab" />
</template>

<script>
import TabBar from './components/TabBar.vue'

export default {
  name: 'App',
  components: { TabBar },
  created() {
    // Bo'limlarning ekrandagi joyi eslab qolinadi: testdan yoki mavzudan qaytganda
    // ro'yxat boshidan emas, o'sha joyidan ochiladi
    this.scrollPositions = {}
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    this.$router.beforeEach((to, from) => {
      if (from.meta.tab) this.scrollPositions[from.path] = window.scrollY
    })
  },
  methods: {
    restoreScroll() {
      const { meta, path } = this.$route
      window.scrollTo(0, (meta.tab && this.scrollPositions[path]) || 0)
    },
  },
}
</script>
