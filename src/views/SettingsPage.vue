<template>
  <div class="page pb-[calc(var(--tabbar)+24px)]">
    <NavBar title="Sozlamalar" />

    <section class="mb-6">
      <h2 class="list-title">Ko'rinish</h2>
      <div class="list-card">
        <label class="list-row cursor-pointer">
          <span class="flex-1 text-[17px]">Qorong'i rejim</span>
          <input type="checkbox" class="peer sr-only" :checked="store.theme === 'dark'" @change="store.setTheme($event.target.checked ? 'dark' : 'light')" />
          <span class="relative h-[31px] w-[51px] shrink-0 rounded-full bg-fill transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-[27px] after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-success peer-checked:after:translate-x-5 peer-focus-visible:outline-2 peer-focus-visible:outline-accent"></span>
        </label>
      </div>
    </section>

    <section class="mb-6">
      <h2 class="list-title">Test</h2>
      <div class="list-card">
        <button class="list-row active:bg-fill" @click="drawer = 'lang'">
          <span class="flex-1 text-[17px]">Test turi</span>
          <span class="text-[15px] text-muted">{{ langLabel }}</span>
          <AppIcon name="forward" class="size-4 shrink-0 text-muted" />
        </button>
      </div>
    </section>

    <section class="mb-6">
      <h2 class="list-title">Gemini</h2>
      <div class="list-card">
        <button class="list-row active:bg-fill" @click="openKey">
          <span class="flex-1 text-[17px]">API kaliti</span>
          <span class="text-[15px] text-muted">{{ store.apiKey ? '••••••••' : 'Kiritilmagan' }}</span>
          <AppIcon name="forward" class="size-4 shrink-0 text-muted" />
        </button>
      </div>
    </section>

    <section class="mb-6">
      <h2 class="list-title">Zaxira nusxa</h2>
      <div class="list-card">
        <button class="list-row active:bg-fill" @click="store.exportData()">
          <span class="flex-1 text-[17px]">Zaxira nusxa saqlash</span>
          <span class="text-[15px] text-muted">Eksport</span>
        </button>
        <label class="list-row relative cursor-pointer active:bg-fill">
          <span class="flex-1 text-[17px]">Zaxira nusxadan tiklash</span>
          <span class="text-[15px] text-muted">Import</span>
          <input type="file" accept=".json,application/json" class="absolute inset-0 cursor-pointer opacity-0" @change="importData" />
        </label>
      </div>
      <p v-if="importMessage" class="px-4 pt-2 text-[13px]" :class="importSuccess ? 'text-success' : 'text-danger'" role="status">{{ importMessage }}</p>
    </section>

    <section class="mb-6">
      <h2 class="list-title">Statistika</h2>
      <div class="list-card">
        <div v-for="row in stats" :key="row.label" class="list-row">
          <span class="flex-1 text-[17px]">{{ row.label }}</span>
          <span class="text-[17px] tabular-nums text-muted">{{ row.value }}</span>
        </div>
      </div>
    </section>

    <div class="list-card">
      <button class="list-row justify-center text-[17px] text-danger active:bg-fill" @click="confirmReset">Barcha ma'lumotlarni o'chirish</button>
    </div>

    <!-- Test turi -->
    <BottomDrawer :open="drawer === 'lang'" title="Test turi" @close="drawer = null">
      <div class="list-card">
        <button v-for="opt in langOptions" :key="opt.value" class="list-row active:bg-fill" @click="setLang(opt.value)">
          <span class="flex-1 text-[17px]">{{ opt.label }}</span>
          <AppIcon v-if="store.testLang === opt.value" name="check" class="size-5 text-accent stroke-[2.4]" />
        </button>
      </div>
    </BottomDrawer>

    <!-- API kaliti -->
    <BottomDrawer :open="drawer === 'key'" title="API kaliti" @close="drawer = null">
      <form class="flex flex-col gap-3" @submit.prevent="saveKey">
        <input
          v-model="keyDraft"
          type="password"
          class="w-full select-none rounded-2xl bg-card px-4 py-3.5 text-[17px] outline-none placeholder:text-muted focus:ring-2 focus:ring-accent"
          placeholder="Gemini API kaliti"
          aria-label="Gemini API kaliti"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          @copy.prevent
          @cut.prevent
          @dragstart.prevent
          @contextmenu.prevent
          @paste.prevent="onPaste"
        />
        <p class="px-4 text-[13px] leading-snug text-muted">Kalit faqat shu qurilmada saqlanadi va zaxira faylga yozilmaydi.</p>
        <button type="submit" class="btn btn-primary" :disabled="!keyDraft.trim()">Saqlash</button>
        <button v-if="store.apiKey" type="button" class="btn text-danger" @click="clearKey">Kalitni o'chirish</button>
      </form>
    </BottomDrawer>
  </div>
</template>

<script>
import NavBar from '../components/NavBar.vue'
import AppIcon from '../components/AppIcon.vue'
import BottomDrawer from '../components/BottomDrawer.vue'
import { store } from '../store.js'
import { allItems, learnedItems, topicsOf } from '../utils/quiz.js'

const LANG_OPTIONS = [
  { value: 'ru_to_uz', label: "Ruscha → O'zbekcha" },
  { value: 'uz_to_ru', label: "O'zbekcha → Ruscha" },
  { value: 'mixed', label: 'Aralash' },
]

export default {
  name: 'SettingsPage',
  components: { NavBar, AppIcon, BottomDrawer },
  data() {
    return {
      store,
      langOptions: LANG_OPTIONS,
      drawer: null, // 'lang' | 'key'
      keyDraft: '',
      importMessage: '',
      importSuccess: false,
    }
  },
  computed: {
    langLabel() { return LANG_OPTIONS.find(o => o.value === store.testLang).label },
    stats() {
      const topics = [...topicsOf('words'), ...topicsOf('sentences')]
      return [
        { label: "So'zlar", value: allItems('words').length },
        { label: 'Gaplar', value: allItems('sentences').length },
        { label: "O'rganilgan", value: learnedItems('words').length + learnedItems('sentences').length },
        { label: 'Test ishlangan mavzular', value: topics.filter(t => store.topicScores[t.id]).length },
      ]
    },
  },
  methods: {
    setLang(lang) {
      store.setTestLang(lang)
      this.drawer = null
    },
    openKey() {
      this.keyDraft = store.apiKey
      this.drawer = 'key'
    },
    onPaste(e) {
      // Joylashtirilgan matn eski qiymat o'rniga yoziladi (qo'shilib ketmaydi)
      this.keyDraft = (e.clipboardData?.getData('text') || '').trim()
    },
    saveKey() {
      store.setApiKey(this.keyDraft)
      this.drawer = null
    },
    clearKey() {
      if (!confirm("API kaliti o'chirilsinmi?")) return
      store.setApiKey('')
      this.drawer = null
    },
    importData(e) {
      const file = e.target.files[0]
      e.target.value = ''
      if (!file) return
      if (!confirm("Joriy progress zaxira fayldagi ma'lumotlar bilan almashtiriladi. Davom etilsinmi?")) return
      const reader = new FileReader()
      reader.onload = (ev) => {
        const success = store.importData(ev.target.result)
        this.showImport(success, success
          ? "Ma'lumotlar muvaffaqiyatli tiklandi!"
          : "Fayl noto'g'ri formatda yoki bu ilovaning zaxira fayli emas")
      }
      reader.onerror = () => this.showImport(false, "Faylni o'qib bo'lmadi")
      reader.readAsText(file)
    },
    showImport(success, message) {
      this.importSuccess = success
      this.importMessage = message
      setTimeout(() => { this.importMessage = '' }, 4000)
    },
    confirmReset() {
      if (confirm("Haqiqatan ham barcha ma'lumotlarni o'chirmoqchimisiz? Bu qaytarib bo'lmaydi!")) {
        store.resetAll()
        this.$router.push('/')
      }
    },
  },
}
</script>
