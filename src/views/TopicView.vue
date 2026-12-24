<template>
  <div class="page pb-[calc(env(safe-area-inset-bottom,0px)+110px)]">
    <template v-if="topic">
      <NavBar :title="topic.nameUz" :subtitle="topic.nameRu" :back="`/${type}`" :back-label="type === 'words' ? `So'zlar` : 'Gaplar'" />

      <div class="list-card">
        <div v-for="item in topic[type]" :key="item.id" class="list-row">
          <span v-if="item.digit" class="min-w-12 shrink-0 text-[17px] font-semibold tabular-nums text-accent">{{ item.digit }}</span>
          <div class="min-w-0 flex-1">
            <div class="text-[17px] font-semibold leading-snug">{{ ruText(item) }}</div>
            <div class="text-[15px] text-muted">{{ cap(item.uzbek) }}</div>
            <div v-if="item.note" class="mt-1.5 rounded-lg bg-warning-soft px-2.5 py-1.5 text-[13px] leading-snug">{{ item.note }}</div>
          </div>
          <span v-if="store.isLearned(item.id, type)" class="shrink-0 text-sm" title="O'rganilgan">⭐</span>
        </div>
      </div>

      <BottomBar>
        <router-link :to="`/test/${type}/${topic.id}`" class="btn btn-primary">Test boshlash</router-link>
      </BottomBar>
    </template>
  </div>
</template>

<script>
import NavBar from '../components/NavBar.vue'
import BottomBar from '../components/BottomBar.vue'
import { store } from '../store.js'
import { findTopic, cap, ruText } from '../utils/quiz.js'

export default {
  name: 'TopicView',
  components: { NavBar, BottomBar },
  data() {
    // Marshrut chiqish animatsiyasi paytida almashadi, shuning uchun parametrlar bir marta olinadi
    const { type, id } = this.$route.params
    return { store, type, topic: findTopic(type, id) }
  },
  created() {
    if (!this.topic) this.$router.replace('/')
  },
  methods: { cap, ruText },
}
</script>
