import { reactive } from 'vue'

const STORAGE_KEY = 'rus-tili-app'
export const GROUP_SIZE = 5
const LEARN_MIN_CORRECT = 5
const LEARN_MIN_DAYS = 3

// Mahalliy sana (YYYY-MM-DD). toISOString() UTC qaytaradi — O'zbekistonda (UTC+5)
// soat 00:00–05:00 oralig'idagi javoblar oldingi kunga yozilib qolardi.
export function localDate(d = new Date()) {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

function defaults() {
  return {
    theme: 'dark',
    testLang: 'ru_to_uz', // 'ru_to_uz' | 'uz_to_ru' | 'mixed'
    apiKey: '',
    // { itemId: { correctCount, wrongCount, correctDates[], lastCorrectDate, lastWrongDate, isLearned } }
    wordProgress: {},
    sentenceProgress: {},
    // { topicId: { score, total, percentage, lastDate } }
    topicScores: {},
    unlockedGroups: { words: 1, sentences: 1 },
    topicViewed: {},
  }
}

// Saqlangan / import qilingan ma'lumotni tekshirib, yetishmayotgan maydonlarni to'ldiradi
function normalize(data) {
  const d = defaults()
  if (!isObj(data)) return d
  if (data.theme === 'light' || data.theme === 'dark') d.theme = data.theme
  if (['ru_to_uz', 'uz_to_ru', 'mixed'].includes(data.testLang)) d.testLang = data.testLang
  if (typeof data.apiKey === 'string') d.apiKey = data.apiKey
  for (const key of ['wordProgress', 'sentenceProgress']) {
    if (!isObj(data[key])) continue
    for (const [id, p] of Object.entries(data[key])) {
      if (!isObj(p)) continue
      const dates = Array.isArray(p.correctDates) ? [...new Set(p.correctDates.filter(x => typeof x === 'string'))] : []
      d[key][id] = {
        correctCount: Number(p.correctCount) || 0,
        wrongCount: Number(p.wrongCount) || 0,
        correctDates: dates,
        lastCorrectDate: p.lastCorrectDate || dates[dates.length - 1] || null,
        lastWrongDate: p.lastWrongDate || null,
        isLearned: !!p.isLearned,
      }
    }
  }
  if (isObj(data.topicScores)) d.topicScores = data.topicScores
  if (isObj(data.topicViewed)) d.topicViewed = data.topicViewed
  if (isObj(data.unlockedGroups)) {
    d.unlockedGroups.words = Math.max(1, Number(data.unlockedGroups.words) || 1)
    d.unlockedGroups.sentences = Math.max(1, Number(data.unlockedGroups.sentences) || 1)
  }
  return d
}

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch { return null }
}

const PERSISTED = Object.keys(defaults())

function snapshot(src) {
  const out = {}
  for (const k of PERSISTED) out[k] = src[k]
  return out
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot(store)))
  } catch (e) {
    console.error('localStorage saqlashda xato:', e)
  }
}

export const store = reactive({
  ...normalize(loadState()),

  setTheme(theme) {
    this.theme = theme
    document.documentElement.setAttribute('data-theme', theme)
    saveState()
  },

  setTestLang(lang) {
    this.testLang = lang
    saveState()
  },

  setApiKey(key) {
    this.apiKey = (key || '').trim()
    saveState()
  },

  progressOf(type) {
    return type === 'words' ? this.wordProgress : this.sentenceProgress
  },

  // Test javobini yozish (Spaced Repetition)
  recordAnswer(itemId, type, isCorrect) {
    const progress = this.progressOf(type)
    if (!progress[itemId]) {
      progress[itemId] = { correctCount: 0, wrongCount: 0, correctDates: [], lastCorrectDate: null, lastWrongDate: null, isLearned: false }
    }
    const p = progress[itemId]
    const today = localDate()

    if (isCorrect) {
      p.correctCount++
      p.lastCorrectDate = today
      if (!p.correctDates.includes(today)) p.correctDates.push(today)
      // O'rgangan: kamida 5 marta to'g'ri VA kamida 3 xil kunda
      if (p.correctCount >= LEARN_MIN_CORRECT && p.correctDates.length >= LEARN_MIN_DAYS) {
        p.isLearned = true
      }
    } else {
      p.wrongCount = (p.wrongCount || 0) + 1
      p.lastWrongDate = today
      // O'rgangan so'zda xato qilinsa (istalgan testda) — qaytadan o'rganiladi
      if (p.isLearned) {
        p.isLearned = false
        p.correctCount = 0
        p.correctDates = []
      }
    }
    saveState()
  },

  saveTopicScore(topicId, score, total) {
    this.topicScores[topicId] = {
      score,
      total,
      percentage: total ? Math.round((score / total) * 100) : 0,
      lastDate: new Date().toISOString(),
    }
    this.topicViewed[topicId] = true
    saveState()
  },

  // Guruhdagi barcha 5 mavzu kamida 1 marta test ishlangan bo'lsa keyingi guruh ochiladi.
  // Bir necha guruh ketma-ket ochilishi mumkin.
  checkGroupUnlock(type, topics) {
    let changed = false
    while (true) {
      const current = this.unlockedGroups[type]
      const start = (current - 1) * GROUP_SIZE
      const end = start + GROUP_SIZE
      if (end >= topics.length) break
      const allTested = topics.slice(start, end).every(t => this.topicViewed[t.id])
      if (!allTested) break
      this.unlockedGroups[type] = current + 1
      changed = true
    }
    if (changed) saveState()
  },

  // Test ishlangan mavzu, tartib o'zgarsa ham, qayta yopilmaydi
  isTopicUnlocked(topicIndex, type, topicId) {
    const group = Math.floor(topicIndex / GROUP_SIZE) + 1
    return group <= this.unlockedGroups[type] || !!this.topicViewed[topicId]
  },

  isLearned(itemId, type) {
    return !!this.progressOf(type)[itemId]?.isLearned
  },

  // Eksport: API kaliti zaxira faylga YOZILMAYDI (fayl orqali kalit tarqalib ketmasligi uchun)
  exportData() {
    const { apiKey, ...rest } = snapshot(this)
    const data = JSON.stringify({ app: 'rus-tili', version: 2, ...rest, exportDate: new Date().toISOString() }, null, 2)
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rus-tili-backup-${localDate()}.json`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  },

  // Import: faylni tekshiradi; joriy API kaliti saqlanib qoladi
  importData(jsonString) {
    let data
    try { data = JSON.parse(jsonString) } catch { return false }
    if (!isObj(data) || !('wordProgress' in data || 'sentenceProgress' in data || 'topicScores' in data)) return false
    const currentKey = this.apiKey
    const next = normalize(data)
    if (currentKey) next.apiKey = currentKey
    Object.assign(this, next)
    document.documentElement.setAttribute('data-theme', this.theme)
    saveState()
    return true
  },

  resetAll() {
    try { localStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ }
    Object.assign(this, defaults())
    document.documentElement.setAttribute('data-theme', this.theme)
  },
})

document.documentElement.setAttribute('data-theme', store.theme)
