<template>
  <div class="page" :class="showResult && !isLearnedTest ? 'pb-[calc(env(safe-area-inset-bottom,0px)+170px)]' : 'pb-[calc(env(safe-area-inset-bottom,0px)+110px)]'">
    <!-- Test -->
    <template v-if="current && !showResult">
      <div class="pt-safe">
        <div class="flex h-14 items-center gap-3">
          <router-link :to="listPath" class="-ml-1 text-muted active:opacity-50" aria-label="Testdan chiqish">
            <AppIcon name="close" class="size-7" />
          </router-link>
          <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-fill">
            <div class="h-full rounded-full bg-accent transition-[width] duration-300" :style="{ width: progressPercent + '%' }"></div>
          </div>
          <span class="text-[15px] tabular-nums text-muted">{{ index + 1 }}/{{ questions.length }}</span>
        </div>
      </div>

      <h1 class="flex min-h-36 items-center justify-center py-6 text-center text-[28px] font-bold leading-tight">{{ current.question }}</h1>

      <div class="flex flex-col gap-2.5">
        <button
          v-for="opt in current.options"
          :key="index + opt"
          class="flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-left text-[17px] font-medium transition-colors"
          :class="optionClass(opt)"
          :disabled="answered"
          @click="selectAnswer(opt)"
        >{{ opt }}</button>
      </div>

      <BottomBar>
        <button class="btn btn-primary" :disabled="!answered" @click="next">
          {{ index < questions.length - 1 ? 'Keyingisi' : "Natijani ko'rish" }}
        </button>
      </BottomBar>
    </template>

    <!-- Natija -->
    <template v-else-if="showResult">
      <div class="pt-safe">
        <div class="mx-auto mb-6 mt-8 flex size-36 flex-col items-center justify-center rounded-full" :class="scoreClass">
          <div class="text-[44px] font-bold leading-none">{{ scorePercent }}%</div>
          <div class="mt-1 text-[15px] font-medium">{{ correctCount }}/{{ questions.length }}</div>
        </div>
      </div>

      <div v-if="unlockedNow" class="mb-4 rounded-2xl bg-success-soft px-4 py-3 text-center text-[15px] font-semibold text-success">
        🔓 Yangi mavzular ochildi!
      </div>

      <div v-if="wrongItems.length" class="list-card">
        <div v-for="item in wrongItems" :key="item.id" class="list-row">
          <div class="min-w-0 flex-1">
            <div class="text-[17px] font-semibold leading-snug">{{ ruText(item) }}</div>
            <div class="text-[15px] text-muted">{{ uzText(item) }}</div>
          </div>
        </div>
      </div>

      <BottomBar>
        <button v-if="canRetry" class="btn btn-primary" @click="start">Qayta ishlash</button>
        <div class="flex gap-2">
          <router-link v-if="!isLearnedTest" :to="`/topic/${type}/${topicId}`" class="btn btn-secondary">Mavzu</router-link>
          <router-link :to="listPath" class="btn btn-secondary">{{ isLearnedTest ? 'Yopish' : 'Mavzular' }}</router-link>
        </div>
      </BottomBar>
    </template>
  </div>
</template>

<script>
import AppIcon from '../components/AppIcon.vue'
import BottomBar from '../components/BottomBar.vue'
import { store } from '../store.js'
import { findTopic, topicsOf, learnedItems, pickForTest, pickLearned, buildQuestion, ruText, uzText } from '../utils/quiz.js'

// Mavzu testi (/test/words/:id, /test/sentences/:id) va o'rganilganlar testi (/test/learned)
export default {
  name: 'TestPage',
  components: { AppIcon, BottomBar },
  data() {
    const { type, id } = this.$route.params
    return {
      type,
      topicId: id,
      questions: [],
      index: 0,
      selected: null,
      correctCount: 0,
      wrongItems: [],
      showResult: false,
      unlockedNow: false,
    }
  },
  computed: {
    isLearnedTest() { return !this.type },
    listPath() { return this.isLearnedTest ? '/learned' : `/${this.type}` },
    current() { return this.questions[this.index] },
    answered() { return this.selected !== null },
    progressPercent() { return ((this.index + (this.answered ? 1 : 0)) / this.questions.length) * 100 },
    scorePercent() { return Math.round((this.correctCount / this.questions.length) * 100) },
    scoreClass() {
      if (this.scorePercent >= 70) return 'bg-success-soft text-success'
      if (this.scorePercent >= 40) return 'bg-warning-soft text-warning'
      return 'bg-danger-soft text-danger'
    },
    canRetry() {
      return !this.isLearnedTest || learnedItems('words').length + learnedItems('sentences').length > 0
    },
  },
  created() {
    if (!this.isLearnedTest && !findTopic(this.type, this.topicId)) {
      this.$router.replace('/')
      return
    }
    this.start()
    if (!this.questions.length) this.$router.replace(this.listPath)
  },
  methods: {
    ruText,
    uzText,
    start() {
      const items = this.isLearnedTest ? pickLearned() : pickForTest(this.topicId, this.type)
      this.questions = items.map(item => buildQuestion(item, store.testLang))
      this.index = 0
      this.selected = null
      this.correctCount = 0
      this.wrongItems = []
      this.showResult = false
      this.unlockedNow = false
      window.scrollTo(0, 0)
    },
    optionClass(opt) {
      if (this.answered && opt === this.current.answer) return 'border-success bg-success-soft text-success'
      if (this.answered && opt === this.selected) return 'border-danger bg-danger-soft text-danger'
      return 'border-transparent bg-card' + (this.answered ? '' : ' active:bg-fill')
    },
    selectAnswer(opt) {
      if (this.answered) return
      this.selected = opt
      const { item, answer } = this.current
      const isCorrect = opt === answer
      if (isCorrect) this.correctCount++
      else this.wrongItems.push(item)
      // O'rganilgan elementda xato qilinsa, recordAnswer uni ro'yxatdan chiqaradi
      store.recordAnswer(item.id, item.type, isCorrect)
    },
    next() {
      if (this.index < this.questions.length - 1) {
        this.index++
        this.selected = null
      } else {
        this.finish()
      }
      window.scrollTo(0, 0)
    },
    finish() {
      if (!this.isLearnedTest) {
        const before = store.unlockedGroups[this.type]
        store.saveTopicScore(this.topicId, this.correctCount, this.questions.length)
        store.checkGroupUnlock(this.type, topicsOf(this.type))
        this.unlockedNow = store.unlockedGroups[this.type] > before
      }
      this.showResult = true
    },
  },
}
</script>
