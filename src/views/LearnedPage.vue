<template>
  <div class="page pb-[calc(var(--tabbar)+110px)]">
    <NavBar title="O'rgangan" :subtitle="`${words.length} ta so'z · ${sentences.length} ta gap`" />

    <div v-if="isEmpty" class="px-4 py-10 text-center">
      <div class="mb-4 text-5xl">📖</div>
      <div class="mb-2 text-xl font-bold">Hali so'z o'rganilmagan</div>
      <p class="text-[15px] leading-normal text-muted">
        So'z "o'rgangan" bo'lishi uchun uni kamida 5 marta to'g'ri topishingiz va bu kamida 3 xil kunda bo'lishi kerak.
      </p>
      <p v-if="inProgress" class="mt-2 text-[15px] text-muted">Hozir {{ inProgress }} ta so'z/gap o'rganish jarayonida.</p>
    </div>

    <template v-else>
      <template v-for="section in sections" :key="section.title">
        <section v-if="section.items.length" class="mb-6">
          <h2 class="list-title">{{ section.title }}</h2>
          <div class="list-card">
            <div v-for="item in section.items" :key="item.id" class="list-row">
              <div class="min-w-0 flex-1">
                <div class="text-[17px] font-semibold leading-snug">{{ ruText(item) }}</div>
                <div class="text-[15px] text-muted">{{ cap(item.uzbek) }}</div>
              </div>
            </div>
          </div>
        </section>
      </template>
      <p class="px-4 text-[13px] leading-snug text-muted">
        Testda xato qilingan so'z ro'yxatdan olib tashlanadi va qaytadan o'rganiladi.
      </p>
    </template>

    <BottomBar above-tabs>
      <router-link v-if="isEmpty" to="/words" class="btn btn-primary">So'zlarga o'tish</router-link>
      <router-link v-else to="/test/learned" class="btn btn-primary">Test boshlash</router-link>
    </BottomBar>
  </div>
</template>

<script>
import NavBar from '../components/NavBar.vue'
import BottomBar from '../components/BottomBar.vue'
import { store } from '../store.js'
import { learnedItems, cap, ruText } from '../utils/quiz.js'

export default {
  name: 'LearnedPage',
  components: { NavBar, BottomBar },
  computed: {
    words() { return learnedItems('words') },
    sentences() { return learnedItems('sentences') },
    isEmpty() { return !this.words.length && !this.sentences.length },
    sections() {
      return [
        { title: "So'zlar", items: this.words },
        { title: 'Gaplar', items: this.sentences },
      ]
    },
    inProgress() {
      return [...Object.values(store.wordProgress), ...Object.values(store.sentenceProgress)]
        .filter(p => !p.isLearned && p.correctCount > 0).length
    },
  },
  methods: { cap, ruText },
}
</script>
