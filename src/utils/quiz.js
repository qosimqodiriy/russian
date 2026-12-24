import { wordsData } from '../data/words.js'
import { sentencesData } from '../data/sentences.js'
import { store } from '../store.js'

// Bitta testdagi savollar soni (so'zlarda 15–20, gaplarda 10–15)
export const TEST_SIZE = { words: 20, sentences: 15 }

export function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function topicsOf(type) {
  return type === 'words' ? wordsData : sentencesData
}

export function findTopic(type, id) {
  return topicsOf(type).find(t => t.id === id) || null
}

const POOLS = Object.fromEntries(['words', 'sentences'].map(type => [
  type,
  topicsOf(type).flatMap(t => t[type].map(item => ({ ...item, topicId: t.id, type }))),
]))

// Barcha elementlar, har biri o'z mavzusi bilan
export function allItems(type) {
  return POOLS[type]
}

export function learnedItems(type) {
  return POOLS[type].filter(i => store.isLearned(i.id, type))
}

export function cap(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''
}

// Testda raqamlar harf bilan emas, raqam bilan yoziladi
export function uzText(item) {
  return item.digit || cap(item.uzbek)
}

export function ruText(item) {
  return cap(item.russian)
}

// Mavzudan test uchun savollar tanlaydi: avval hali kam ishlangan elementlar,
// shunda ketma-ket testlarda mavzudagi hamma so'zlar aylanib chiqadi
export function pickForTest(topicId, type) {
  const progress = store.progressOf(type)
  const seen = (i) => {
    const p = progress[i.id]
    if (!p) return 0
    return p.isLearned ? Infinity : p.correctCount + p.wrongCount
  }
  const items = shuffle(POOLS[type].filter(i => i.topicId === topicId))
  items.sort((a, b) => (seen(a) === seen(b) ? 0 : seen(a) - seen(b)))
  return shuffle(items.slice(0, TEST_SIZE[type]))
}

// O'rganilganlar testi: eng uzoq vaqt takrorlanmaganlari birinchi navbatda
export function pickLearned() {
  const date = (i) => store.progressOf(i.type)[i.id]?.lastCorrectDate || ''
  const items = shuffle([...learnedItems('words'), ...learnedItems('sentences')])
  items.sort((a, b) => date(a).localeCompare(date(b)))
  return shuffle(items.slice(0, TEST_SIZE.words))
}

// Tarjima variantlari: "aka / uka" → ["aka", "uka"], izohlar (qavs ichidagi) hisobga olinmaydi
const meanings = (s) => s
  .toLowerCase()
  .replace(/\([^)]*\)/g, ' ')
  .split('/')
  .map(x => x.replace(/[.,!?¿¡…:;"'«»()\-–—\s]+/g, ' ').trim())
  .filter(Boolean)

/**
 * Bitta savol yaratadi: 1 ta to'g'ri, 3 ta noto'g'ri variant.
 * - Noto'g'ri variantlar AVVAL shu mavzudan, yetmasa shu turdagi boshqa mavzulardan olinadi
 * - Ma'nosi to'g'ri javob bilan bir xil bo'lgan variantlar chiqarib tashlanadi
 */
export function buildQuestion(item, lang) {
  const isRuToUz = lang === 'mixed' ? Math.random() < 0.5 : lang !== 'uz_to_ru'
  const [ask, reply] = isRuToUz ? [ruText, uzText] : [uzText, ruText]
  const pool = POOLS[item.type].filter(i => i.id !== item.id)

  const asked = new Set(meanings(ask(item)))
  const used = new Set(meanings(reply(item)))
  const wrong = []
  const candidates = [
    ...shuffle(pool.filter(i => i.topicId === item.topicId)),
    ...shuffle(pool.filter(i => i.topicId !== item.topicId)),
  ]
  for (const cand of candidates) {
    const keys = meanings(reply(cand))
    if (keys.some(k => used.has(k)) || meanings(ask(cand)).some(k => asked.has(k))) continue
    keys.forEach(k => used.add(k))
    wrong.push(reply(cand))
    if (wrong.length === 3) break
  }

  const answer = reply(item)
  return { item, question: ask(item), answer, options: shuffle([answer, ...wrong]) }
}
