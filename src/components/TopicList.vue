<template>
  <div class="page pb-[calc(var(--tabbar)+24px)]">
    <NavBar :title="title" :subtitle="`${topics.length} ta mavzu`" />

    <section v-for="group in groups" :key="group.number" class="mb-6">
      <h2 class="list-title">{{ group.number }}-guruh</h2>
      <p v-if="group.number === nextLocked" class="px-4 pb-2 text-[13px] leading-snug text-muted">
        Ochish uchun {{ group.number - 1 }}-guruhdagi barcha mavzularni kamida 1 marta test qiling
        ({{ groups[group.number - 2].done }}/{{ groups[group.number - 2].topics.length }})
      </p>

      <div class="list-card">
        <component
          :is="topic.unlocked ? 'router-link' : 'div'"
          v-for="topic in group.topics"
          :key="topic.id"
          :to="topic.unlocked ? `/topic/${type}/${topic.id}` : undefined"
          class="list-row"
          :class="topic.unlocked ? 'active:bg-fill' : 'opacity-45'"
        >
          <span class="flex size-10 shrink-0 items-center justify-center rounded-xl text-xl" :class="type === 'words' ? 'bg-accent-soft' : 'bg-success-soft'">{{ topic.icon }}</span>
          <span class="min-w-0 flex-1">
            <span class="block text-[17px] leading-snug">{{ topic.number }}. {{ topic.nameUz }}</span>
            <span class="block text-[13px] text-muted">{{ topic.nameRu }}</span>
          </span>
          <template v-if="topic.unlocked">
            <span
              v-if="topic.score !== null"
              class="shrink-0 text-[15px] font-semibold"
              :class="topic.score >= 70 ? 'text-success' : 'text-warning'"
            >{{ topic.score }}%</span>
            <span v-else class="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">Yangi</span>
            <AppIcon name="forward" class="size-4 shrink-0 text-muted" />
          </template>
          <AppIcon v-else name="lock" class="size-5 shrink-0 text-muted" />
        </component>
      </div>
    </section>
  </div>
</template>

<script>
import NavBar from './NavBar.vue'
import AppIcon from './AppIcon.vue'
import { store, GROUP_SIZE } from '../store.js'
import { topicsOf } from '../utils/quiz.js'

export default {
  name: 'TopicList',
  components: { NavBar, AppIcon },
  props: {
    type: { type: String, required: true }, // 'words' | 'sentences'
  },
  computed: {
    title() { return this.type === 'words' ? "So'zlar" : 'Gaplar' },
    topics() { return topicsOf(this.type) },
    nextLocked() { return store.unlockedGroups[this.type] + 1 },
    // Osondan qiyinga: 1-mavzu eng tepada
    groups() {
      const groups = []
      this.topics.forEach((t, index) => {
        const g = Math.floor(index / GROUP_SIZE)
        if (!groups[g]) groups[g] = { number: g + 1, topics: [], done: 0 }
        if (store.topicViewed[t.id]) groups[g].done++
        groups[g].topics.push({
          id: t.id,
          icon: t.icon,
          nameUz: t.nameUz,
          nameRu: t.nameRu,
          number: index + 1,
          unlocked: store.isTopicUnlocked(index, this.type, t.id),
          score: store.topicScores[t.id]?.percentage ?? null,
        })
      })
      return groups
    },
  },
  created() {
    store.checkGroupUnlock(this.type, this.topics)
  },
}
</script>
