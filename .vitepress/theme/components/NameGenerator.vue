<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useData } from 'vitepress'
import {
  ARCHETYPE_TO_TRADITION,
  CURATED_NAMES,
  ELEMENTS,
  FORMATS,
  GAME_LINKS,
  INPUT_HINTS,
  SURNAMES,
  TITLES,
  TRADITIONS,
  UI,
  VIBES
} from '../../data/name-generator.js'

const { lang } = useData()

const locale = computed(() => {
  if (lang.value === 'zh-CN') return 'zh'
  if (lang.value === 'ja') return 'ja'
  return 'en'
})

const localePrefix = computed(() => {
  if (lang.value === 'zh-CN') return '/zh'
  if (lang.value === 'ja') return '/ja'
  return ''
})

const t = computed(() => UI[locale.value])

const userInput = ref('')
const selectedTradition = ref('all')
const selectedElement = ref('all')
const selectedFormat = ref('codename')
const selectedVibe = ref('all')

const results = ref([])
const activeIndex = ref(0)
const recentIds = ref([])
const copiedKey = ref('')
const linkCopied = ref(false)
const isSpeaking = ref(false)
const isExporting = ref(false)
const speechSupported = ref(false)
const fromQuiz = ref(false)

let copyTimer = null
let linkTimer = null

const traditionMap = Object.fromEntries(TRADITIONS.map((item) => [item.id, item]))
const elementMap = Object.fromEntries(ELEMENTS.map((item) => [item.id, item]))
const surnameMap = Object.fromEntries(SURNAMES.map((item) => [item.id, item]))
const titleMap = Object.fromEntries(TITLES.map((item) => [item.id, item]))
const nameMap = Object.fromEntries(CURATED_NAMES.map((item) => [item.id, item]))

const activeTraditionMeta = computed(() =>
  selectedTradition.value === 'all' ? null : traditionMap[selectedTradition.value]
)

const activeFormatMeta = computed(() =>
  FORMATS.find((item) => item.id === selectedFormat.value) || FORMATS[0]
)

const currentCard = computed(() => results.value[activeIndex.value] || null)

function hashString(str) {
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function pickFrom(list, seed) {
  if (!list.length) return null
  return list[Math.abs(seed) % list.length]
}

function parseInputSignals(raw) {
  const cleaned = raw.trim().toLowerCase()
  if (!cleaned) return { tokens: [], expanded: [], initials: [] }
  const tokens = cleaned
    .split(/[\s,，、·_-]+/)
    .map((s) => s.trim())
    .filter(Boolean)
  const expanded = new Set()
  const initials = new Set()
  for (const token of tokens) {
    expanded.add(token)
    if (INPUT_HINTS[token]) {
      for (const kw of INPUT_HINTS[token]) expanded.add(kw)
    }
    if (/^[a-z]/.test(token)) {
      initials.add(token[0])
    }
  }
  return {
    tokens,
    expanded: [...expanded],
    initials: [...initials]
  }
}

function scoreEntry(entry, signals, seedOffset) {
  let score = 0
  let matchedTerm = ''

  if (signals.expanded.length) {
    for (const kw of signals.expanded) {
      if (entry.keywords.includes(kw)) {
        score += 18
        if (!matchedTerm) matchedTerm = kw
      } else if (entry.keywords.some((k) => k.includes(kw) || kw.includes(k))) {
        score += 10
        if (!matchedTerm) matchedTerm = kw
      }
      if (
        entry.hanzi.includes(kw) ||
        entry.meaning.zh.includes(kw) ||
        entry.meaning.ja.includes(kw) ||
        entry.meaning.en.toLowerCase().includes(kw)
      ) {
        score += 20
        if (!matchedTerm) matchedTerm = kw
      }
    }
    if (signals.initials.length) {
      const firstChar = entry.plainPinyin[0]?.toLowerCase()
      if (firstChar && signals.initials.includes(firstChar)) {
        score += 6
      }
    }
  }

  if (selectedElement.value !== 'all' && entry.element === selectedElement.value) {
    score += 12
  }
  if (selectedVibe.value !== 'all' && entry.vibe === selectedVibe.value) {
    score += 8
  }
  if (!recentIds.value.includes(entry.id)) {
    score += 9
  }

  const jitter = (hashString(`${entry.id}:${seedOffset}:${userInput.value}`) % 100) / 100
  return { score: score + jitter, matchedTerm }
}

function pickSurnameFor(entry, seed) {
  const firstHanzi = entry.hanzi[0]
  const preferred = SURNAMES.filter(
    (s) => s.traditions.includes(entry.tradition) && s.hanzi !== firstHanzi
  )
  const fallback = SURNAMES.filter((s) => s.hanzi !== firstHanzi)
  return pickFrom(preferred.length ? preferred : fallback, seed)
}

function pickTitleFor(entry, seed) {
  const preferred = TITLES.filter((item) => item.traditions.includes(entry.tradition))
  return pickFrom(preferred.length ? preferred : TITLES, seed)
}

function buildDisplayCard(entry, format, surnameObj, titleObj, matchedTerm = '') {
  const isJa = locale.value === 'ja'
  const coreHanzi = isJa ? entry.hanziJa : entry.hanzi
  const tradition = traditionMap[entry.tradition]
  const element = elementMap[entry.element]

  let displayHanzi = coreHanzi
  let displayHanziZh = entry.hanzi
  let displayPinyin = entry.pinyin
  let plainId = entry.plainPinyin
  let pronunciation = entry.pronunciation
  let gamertag = `${entry.plainPinyin}_${entry.epithet.en.replace(/[^A-Za-z0-9]+/g, '')}`

  if (format === 'fullname' && surnameObj) {
    const sHanzi = isJa ? surnameObj.hanziJa || surnameObj.hanzi : surnameObj.hanzi
    displayHanzi = `${sHanzi}${coreHanzi}`
    displayHanziZh = `${surnameObj.hanzi}${entry.hanzi}`
    displayPinyin = `${surnameObj.pinyin} ${entry.pinyin}`
    plainId = `${surnameObj.plain}${entry.plainPinyin}`
    pronunciation = `${surnameObj.pron} · ${entry.pronunciation}`
    gamertag = `${surnameObj.plain}_${entry.plainPinyin}`
  } else if (format === 'moniker' && titleObj) {
    const tHanzi = isJa ? titleObj.hanziJa || titleObj.hanzi : titleObj.hanzi
    displayHanzi = `${coreHanzi}${tHanzi}`
    displayHanziZh = `${entry.hanzi}${titleObj.hanzi}`
    displayPinyin = `${entry.pinyin} ${titleObj.pinyin}`
    plainId = `${entry.plainPinyin}${titleObj.plain}`
    pronunciation = `${entry.pronunciation} · ${titleObj.pron}`
    gamertag = `${entry.plainPinyin}_${titleObj.en.replace(/[^A-Za-z0-9]+/g, '')}`
  }

  return {
    entry,
    format,
    surname: format === 'fullname' ? surnameObj : null,
    title: format === 'moniker' ? titleObj : null,
    tradition,
    element,
    displayHanzi,
    displayHanziZh,
    displayPinyin,
    plainId,
    pronunciation,
    gamertag,
    matchedTerm,
    accent: selectedTradition.value === 'wuxing' ? element.accent : tradition.accent
  }
}

function buildPool() {
  let pool = CURATED_NAMES.slice()
  if (selectedTradition.value !== 'all') {
    pool = pool.filter((item) => item.tradition === selectedTradition.value)
  }
  if (selectedElement.value !== 'all') {
    const byEl = pool.filter((item) => item.element === selectedElement.value)
    if (byEl.length >= 3) pool = byEl
    else if (selectedTradition.value === 'wuxing') pool = byEl
  }
  if (selectedVibe.value !== 'all') {
    const byVibe = pool.filter((item) => item.vibe === selectedVibe.value)
    if (byVibe.length >= 3) pool = byVibe
  }
  if (pool.length < 3) {
    pool = CURATED_NAMES.filter(
      (item) =>
        selectedTradition.value === 'all' || item.tradition === selectedTradition.value
    )
  }
  return pool
}

let drawCounter = 0

function forgeNames(isRedraw = false) {
  drawCounter += 1
  const pool = buildPool()
  const signals = parseInputSignals(userInput.value)
  const seedBase = isRedraw ? Date.now() + drawCounter * 97 : drawCounter * 31 + 17

  const ranked = pool
    .map((entry) => {
      const { score, matchedTerm } = scoreEntry(entry, signals, seedBase)
      return { entry, score, matchedTerm }
    })
    .sort((a, b) => b.score - a.score)

  const chosen = ranked.slice(0, 3)
  const nextRecent = [...chosen.map((c) => c.entry.id), ...recentIds.value].slice(0, 18)
  recentIds.value = nextRecent

  results.value = chosen.map(({ entry, matchedTerm }, idx) => {
    const seed = hashString(`${entry.id}:${seedBase}:${idx}`)
    const surname = pickSurnameFor(entry, seed)
    const title = pickTitleFor(entry, seed >> 3)
    return buildDisplayCard(entry, selectedFormat.value, surname, title, matchedTerm)
  })
  activeIndex.value = 0
  stopSpeech()
}

function surpriseMe() {
  fromQuiz.value = false
  const randomTrad = TRADITIONS[Math.floor(Math.random() * TRADITIONS.length)]
  const randomFormat = FORMATS[Math.floor(Math.random() * FORMATS.length)]
  selectedTradition.value = randomTrad.id
  selectedElement.value =
    randomTrad.id === 'wuxing'
      ? ELEMENTS[Math.floor(Math.random() * ELEMENTS.length)].id
      : 'all'
  selectedFormat.value = randomFormat.id
  selectedVibe.value = 'all'
  userInput.value = ''
  forgeNames(true)
}

function selectTradition(id) {
  fromQuiz.value = false
  selectedTradition.value = id
  if (id !== 'wuxing' && selectedElement.value !== 'all') {
    selectedElement.value = 'all'
  }
  forgeNames(true)
}

function selectElement(id) {
  fromQuiz.value = false
  selectedElement.value = id
  forgeNames(true)
}

function selectFormat(id) {
  selectedFormat.value = id
  if (!results.value.length) {
    forgeNames(false)
    return
  }
  results.value = results.value.map((card, idx) => {
    const seed = hashString(`${card.entry.id}:${Date.now()}:${idx}`)
    const surname = card.surname || pickSurnameFor(card.entry, seed)
    const title = card.title || pickTitleFor(card.entry, seed >> 2)
    return buildDisplayCard(card.entry, id, surname, title, card.matchedTerm)
  })
}

function selectVibe(id) {
  fromQuiz.value = false
  selectedVibe.value = id
  forgeNames(true)
}

function onInputEnter(e) {
  if (e.isComposing || e.keyCode === 229) return
  forgeNames(true)
}

async function copyText(text, key) {
  if (typeof window === 'undefined') return
  try {
    await navigator.clipboard.writeText(text)
    copiedKey.value = key
    clearTimeout(copyTimer)
    copyTimer = setTimeout(() => {
      copiedKey.value = ''
    }, 1800)
  } catch {
    window.prompt(text, text)
  }
}

async function copyShareLink() {
  if (typeof window === 'undefined' || !currentCard.value) return
  const card = currentCard.value
  const params = new URLSearchParams()
  params.set('n', card.entry.id)
  params.set('f', card.format)
  if (card.surname) params.set('s', card.surname.id)
  if (card.title) params.set('t', card.title.id)
  const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`
  try {
    await navigator.clipboard.writeText(url)
    linkCopied.value = true
    clearTimeout(linkTimer)
    linkTimer = setTimeout(() => {
      linkCopied.value = false
    }, 2000)
  } catch {
    window.prompt(url, url)
  }
}

function stopSpeech() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
  isSpeaking.value = false
}

function speakName() {
  if (!speechSupported.value || !currentCard.value) return
  stopSpeech()
  const utter = new SpeechSynthesisUtterance(currentCard.value.displayHanziZh)
  utter.lang = 'zh-CN'
  utter.rate = 0.85
  const voices = window.speechSynthesis.getVoices()
  const zhVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('zh'))
  if (zhVoice) utter.voice = zhVoice
  utter.onstart = () => {
    isSpeaking.value = true
  }
  utter.onend = () => {
    isSpeaking.value = false
  }
  utter.onerror = () => {
    isSpeaking.value = false
  }
  window.speechSynthesis.speak(utter)
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 3) {
  const isCjk = /[\u3040-\u30ff\u3400-\u9fff]/.test(text)
  const units = isCjk ? [...text] : text.split(' ')
  const joiner = isCjk ? '' : ' '
  let line = ''
  let linesDrawn = 0

  for (let i = 0; i < units.length; i += 1) {
    const testLine = line ? `${line}${joiner}${units[i]}` : units[i]
    if (ctx.measureText(testLine).width > maxWidth && line) {
      linesDrawn += 1
      if (linesDrawn >= maxLines) {
        ctx.fillText(`${line.slice(0, -1)}…`, x, y)
        return y + lineHeight
      }
      ctx.fillText(line, x, y)
      line = units[i]
      y += lineHeight
    } else {
      line = testLine
    }
  }
  if (line) {
    ctx.fillText(line, x, y)
    y += lineHeight
  }
  return y
}

async function downloadInkCard() {
  if (typeof window === 'undefined' || !currentCard.value || isExporting.value) return
  isExporting.value = true
  try {
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve))
    )
    const card = currentCard.value
    const canvas = document.createElement('canvas')
    canvas.width = 1200
    canvas.height = 630
    const ctx = canvas.getContext('2d')

    // Deep ink-wash background
    const bg = ctx.createRadialGradient(260, 140, 40, 600, 315, 760)
    bg.addColorStop(0, '#221b1b')
    bg.addColorStop(0.55, '#141414')
    bg.addColorStop(1, '#0b0b0c')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, 1200, 630)

    // Subtle atmospheric ink glow on right
    const glow = ctx.createRadialGradient(960, 260, 20, 960, 260, 320)
    glow.addColorStop(0, 'rgba(163, 0, 0, 0.16)')
    glow.addColorStop(1, 'rgba(163, 0, 0, 0)')
    ctx.fillStyle = glow
    ctx.fillRect(0, 0, 1200, 630)

    // Double classical frame
    ctx.strokeStyle = 'rgba(163, 0, 0, 0.45)'
    ctx.lineWidth = 2
    ctx.strokeRect(28, 28, 1144, 574)
    ctx.strokeStyle = 'rgba(232, 230, 227, 0.12)'
    ctx.lineWidth = 1
    ctx.strokeRect(40, 40, 1120, 550)

    // Top kicker
    ctx.fillStyle = '#ff4d4d'
    ctx.font = '600 18px system-ui, -apple-system, sans-serif'
    ctx.fillText(
      `${card.tradition[locale.value].toUpperCase()}  ·  ${card.element[locale.value].toUpperCase()}`,
      76,
      96
    )

    // Large Chinese name
    const nameLen = card.displayHanzi.length
    const nameSize = nameLen >= 4 ? 92 : nameLen === 3 ? 112 : 132
    ctx.fillStyle = '#e8e6e3'
    ctx.font = `700 ${nameSize}px "Songti SC", "Noto Serif SC", "Hiragino Mincho ProN", Georgia, serif`
    ctx.fillText(card.displayHanzi, 74, 228)

    // Pinyin & pronunciation
    ctx.fillStyle = '#d4cdc4'
    ctx.font = '500 28px system-ui, -apple-system, sans-serif'
    ctx.fillText(`${card.displayPinyin}   /   ${card.pronunciation}`, 76, 284)

    // Epithet
    ctx.fillStyle = '#ff4d4d'
    ctx.font = '600 26px "Songti SC", Georgia, serif'
    ctx.fillText(`「${card.entry.epithet[locale.value]}」`, 72, 336)

    // Divider line
    ctx.fillStyle = 'rgba(163, 0, 0, 0.5)'
    ctx.fillRect(76, 366, 720, 2)

    // Meaning & citation
    ctx.fillStyle = '#e8e6e3'
    ctx.font = '400 22px system-ui, -apple-system, sans-serif'
    const nextY = wrapCanvasText(ctx, card.entry.meaning[locale.value], 76, 410, 740, 34, 2)

    ctx.fillStyle = '#a8a29b'
    ctx.font = 'italic 19px Georgia, "Songti SC", serif'
    wrapCanvasText(ctx, card.entry.source[locale.value], 76, nextY + 12, 740, 28, 2)

    // Red Vermilion Seal Stamp on the right
    const sealX = 918
    const sealY = 128
    const sealSize = 196
    ctx.fillStyle = 'rgba(163, 0, 0, 0.22)'
    ctx.fillRect(sealX, sealY, sealSize, sealSize)
    ctx.strokeStyle = '#c41e1e'
    ctx.lineWidth = 4
    ctx.strokeRect(sealX, sealY, sealSize, sealSize)
    ctx.strokeStyle = 'rgba(255, 77, 77, 0.4)'
    ctx.lineWidth = 1.5
    ctx.strokeRect(sealX + 8, sealY + 8, sealSize - 16, sealSize - 16)

    // 2-char seal calligraphy inside stamp
    const core = locale.value === 'ja' ? card.entry.hanziJa : card.entry.hanzi
    ctx.fillStyle = '#ff4d4d'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '700 72px "Songti SC", "Noto Serif SC", "Hiragino Mincho ProN", serif'
    ctx.fillText(core[0], sealX + sealSize / 2, sealY + sealSize * 0.34)
    ctx.fillText(core[1] || '', sealX + sealSize / 2, sealY + sealSize * 0.69)

    // Gamertag badge beneath seal
    ctx.fillStyle = '#a8a29b'
    ctx.font = '500 18px ui-monospace, SFMono-Regular, Menlo, monospace'
    ctx.fillText(card.plainId, sealX + sealSize / 2, sealY + sealSize + 38)

    // Footer colophon
    ctx.textAlign = 'left'
    ctx.textBaseline = 'alphabetic'
    ctx.fillStyle = '#807a74'
    ctx.font = '500 17px system-ui, -apple-system, sans-serif'
    ctx.fillText(t.value.cardColophon, 76, 562)

    const filename = `china3agames-${card.plainId.toLowerCase()}.png`
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
    const link = document.createElement('a')
    link.download = filename
    if (blob) {
      const objectUrl = URL.createObjectURL(blob)
      link.href = objectUrl
      link.click()
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000)
    } else {
      link.href = canvas.toDataURL('image/png')
      link.click()
    }
  } finally {
    isExporting.value = false
  }
}

onMounted(() => {
  speechSupported.value =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search)
    const sharedId = params.get('n')
    const sharedFormat = params.get('f')
    const sharedSurname = params.get('s')
    const sharedTitle = params.get('t')
    const archetype = params.get('archetype')

    if (sharedId && nameMap[sharedId]) {
      const entry = nameMap[sharedId]
      const fmt = FORMATS.some((f) => f.id === sharedFormat) ? sharedFormat : 'codename'
      selectedTradition.value = entry.tradition
      selectedFormat.value = fmt
      const surname =
        (sharedSurname && surnameMap[sharedSurname]) || pickSurnameFor(entry, 1)
      const title = (sharedTitle && titleMap[sharedTitle]) || pickTitleFor(entry, 1)

      const siblings = CURATED_NAMES.filter(
        (item) => item.tradition === entry.tradition && item.id !== entry.id
      ).slice(0, 2)

      results.value = [
        buildDisplayCard(entry, fmt, surname, title),
        ...siblings.map((sib, i) =>
          buildDisplayCard(
            sib,
            fmt,
            pickSurnameFor(sib, i + 7),
            pickTitleFor(sib, i + 3)
          )
        )
      ]
      activeIndex.value = 0
      return
    }

    if (archetype && ARCHETYPE_TO_TRADITION[archetype]) {
      const preset = ARCHETYPE_TO_TRADITION[archetype]
      selectedTradition.value = preset.tradition
      selectedVibe.value = preset.vibe
      fromQuiz.value = true
      forgeNames(false)
      return
    }
  }

  forgeNames(false)
})

onBeforeUnmount(stopSpeech)
</script>

<template>
  <div class="ng-shell">
    <header class="ng-header">
      <p class="ng-kicker">{{ t.kicker }}</p>
      <h1 class="ng-title">{{ t.title }}</h1>
      <p class="ng-lead">{{ t.lead }}</p>
      <p v-if="fromQuiz" class="ng-banner">{{ t.fromQuizBanner }}</p>
    </header>

    <!-- 控制面板 -->
    <section class="ng-controls" :aria-label="t.filtersAria">
      <div class="ng-field">
        <label class="ng-label" for="ng-input">{{ t.inputLabel }}</label>
        <div class="ng-input-row">
          <input
            id="ng-input"
            v-model="userInput"
            class="ng-input"
            type="text"
            maxlength="40"
            :placeholder="t.inputPlaceholder"
            @keydown.enter="onInputEnter"
          />
          <button class="ng-btn-primary" type="button" @click="forgeNames(true)">
            {{ t.generate }}
          </button>
          <button class="ng-btn-ghost" type="button" @click="surpriseMe">
            {{ t.surprise }}
          </button>
        </div>
      </div>

      <div class="ng-field">
        <span class="ng-label">{{ t.traditionLabel }}</span>
        <div class="ng-chips" role="group" :aria-label="t.traditionLabel">
          <button
            class="ng-chip"
            :class="{ 'is-active': selectedTradition === 'all' }"
            type="button"
            :aria-pressed="selectedTradition === 'all'"
            @click="selectTradition('all')"
          >
            {{ t.allTraditions }}
          </button>
          <button
            v-for="item in TRADITIONS"
            :key="item.id"
            class="ng-chip"
            :class="{ 'is-active': selectedTradition === item.id }"
            type="button"
            :aria-pressed="selectedTradition === item.id"
            @click="selectTradition(item.id)"
          >
            <span class="ng-chip-icon" aria-hidden="true">{{ item.icon }}</span>
            {{ item[locale] }}
          </button>
        </div>
        <p v-if="activeTraditionMeta" class="ng-hint">
          {{ activeTraditionMeta.desc[locale] }}
        </p>
      </div>

      <!-- 五行元素筛选（选五行时高亮展开，其他流派也可叠加按五行细筛） -->
      <div class="ng-field">
        <span class="ng-label">{{ t.elementLabel }}</span>
        <div class="ng-chips" role="group" :aria-label="t.elementLabel">
          <button
            class="ng-chip ng-chip-sm"
            :class="{ 'is-active': selectedElement === 'all' }"
            type="button"
            :aria-pressed="selectedElement === 'all'"
            @click="selectElement('all')"
          >
            {{ t.allElements }}
          </button>
          <button
            v-for="el in ELEMENTS"
            :key="el.id"
            class="ng-chip ng-chip-sm"
            :class="{ 'is-active': selectedElement === el.id }"
            type="button"
            :aria-pressed="selectedElement === el.id"
            @click="selectElement(el.id)"
          >
            <span class="ng-el-dot" :style="{ background: el.accent }" aria-hidden="true"></span>
            {{ el[locale] }}
          </button>
        </div>
      </div>

      <div class="ng-split">
        <div class="ng-field">
          <span class="ng-label">{{ t.formatLabel }}</span>
          <div class="ng-chips" role="group" :aria-label="t.formatLabel">
            <button
              v-for="fmt in FORMATS"
              :key="fmt.id"
              class="ng-chip ng-chip-sm"
              :class="{ 'is-active': selectedFormat === fmt.id }"
              type="button"
              :aria-pressed="selectedFormat === fmt.id"
              @click="selectFormat(fmt.id)"
            >
              {{ fmt[locale] }}
            </button>
          </div>
          <p class="ng-hint">{{ activeFormatMeta.hint[locale] }}</p>
        </div>

        <div class="ng-field">
          <span class="ng-label">{{ t.vibeLabel }}</span>
          <div class="ng-chips" role="group" :aria-label="t.vibeLabel">
            <button
              v-for="v in VIBES"
              :key="v.id"
              class="ng-chip ng-chip-sm"
              :class="{ 'is-active': selectedVibe === v.id }"
              type="button"
              :aria-pressed="selectedVibe === v.id"
              @click="selectVibe(v.id)"
            >
              {{ v[locale] }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 3 个候选名切换条 -->
    <section v-if="results.length" class="ng-results" aria-live="polite">
      <div class="ng-results-head">
        <span class="ng-label">{{ t.candidatesLabel }}</span>
        <button class="ng-btn-text" type="button" @click="forgeNames(true)">
          ↻ {{ t.redraw }}
        </button>
      </div>

      <div class="ng-tabs" role="tablist">
        <button
          v-for="(card, idx) in results"
          :key="card.entry.id + '-' + idx"
          class="ng-tab"
          :class="{ 'is-selected': idx === activeIndex }"
          role="tab"
          type="button"
          :aria-selected="idx === activeIndex"
          @click="activeIndex = idx; stopSpeech()"
        >
          <span class="ng-tab-hanzi">{{ card.displayHanzi }}</span>
          <span class="ng-tab-pinyin">{{ card.displayPinyin }}</span>
          <span class="ng-tab-meta">
            {{ card.tradition[locale] }} · {{ card.element.hanzi }}
          </span>
        </button>
      </div>

      <!-- 主名帖详情卡 -->
      <article
        v-if="currentCard"
        class="ng-card"
        :style="{ '--card-accent': currentCard.accent }"
      >
        <div class="ng-card-hero">
          <div class="ng-seal" aria-hidden="true">
            <span class="ng-seal-char">{{ (locale === 'ja' ? currentCard.entry.hanziJa : currentCard.entry.hanzi)[0] }}</span>
            <span class="ng-seal-char">{{ (locale === 'ja' ? currentCard.entry.hanziJa : currentCard.entry.hanzi)[1] }}</span>
          </div>

          <div class="ng-hero-main">
            <div class="ng-badges">
              <span class="ng-badge">{{ currentCard.tradition[locale] }}</span>
              <span class="ng-badge ng-badge-muted">
                <span class="ng-el-dot" :style="{ background: currentCard.element.accent }"></span>
                {{ currentCard.element[locale] }}
              </span>
              <span v-if="currentCard.matchedTerm" class="ng-badge ng-badge-match">
                {{ t.matchedBy }}: “{{ currentCard.matchedTerm }}”
              </span>
            </div>

            <h2 class="ng-hero-name">{{ currentCard.displayHanzi }}</h2>
            <p class="ng-hero-pinyin">{{ currentCard.displayPinyin }}</p>

            <div class="ng-pron-row">
              <span class="ng-pron-text">
                {{ t.pronLabel }}: <strong>{{ currentCard.pronunciation }}</strong>
              </span>
              <button
                v-if="speechSupported"
                class="ng-speak-btn"
                type="button"
                @click="speakName"
              >
                🔊 {{ isSpeaking ? t.listening : t.listen }}
              </button>
            </div>

            <p class="ng-epithet">「{{ currentCard.entry.epithet[locale] }}」</p>
          </div>
        </div>

        <!-- 逐字拆解 -->
        <div class="ng-section">
          <p class="ng-section-label">{{ t.charsLabel }}</p>
          <div class="ng-chars">
            <div v-if="currentCard.surname" class="ng-char-tile">
              <span class="ng-char-hanzi">
                {{ locale === 'ja' ? currentCard.surname.hanziJa || currentCard.surname.hanzi : currentCard.surname.hanzi }}
              </span>
              <span class="ng-char-pinyin">{{ currentCard.surname.pinyin }}</span>
              <span class="ng-char-mean">{{ t.surnameDesc }}</span>
            </div>
            <div
              v-for="(ch, i) in currentCard.entry.chars"
              :key="i"
              class="ng-char-tile"
            >
              <span class="ng-char-hanzi">{{ locale === 'ja' ? ch.cJa : ch.c }}</span>
              <span class="ng-char-pinyin">{{ ch.p }}</span>
              <span class="ng-char-mean">{{ ch[locale] }}</span>
            </div>
            <div v-if="currentCard.title" class="ng-char-tile">
              <span class="ng-char-hanzi">
                {{ locale === 'ja' ? currentCard.title.hanziJa || currentCard.title.hanzi : currentCard.title.hanzi }}
              </span>
              <span class="ng-char-pinyin">{{ currentCard.title.pinyin }}</span>
              <span class="ng-char-mean">{{ currentCard.title[locale] }}</span>
            </div>
          </div>
        </div>

        <!-- 典故与释义 -->
        <div class="ng-section">
          <p class="ng-section-label">{{ t.sourceLabel }}</p>
          <p class="ng-meaning">{{ currentCard.entry.meaning[locale] }}</p>
          <blockquote class="ng-source">
            {{ currentCard.entry.source[locale] }}
          </blockquote>
        </div>

        <!-- 即拿即用游戏 ID -->
        <div class="ng-section">
          <p class="ng-section-label">{{ t.idsLabel }}</p>
          <div class="ng-id-grid">
            <button
              class="ng-id-pill"
              type="button"
              @click="copyText(currentCard.displayHanzi, 'hanzi')"
            >
              <span class="ng-id-tag">{{ t.idChinese }}</span>
              <span class="ng-id-val">{{ currentCard.displayHanzi }}</span>
              <span class="ng-id-state">{{ copiedKey === 'hanzi' ? t.copied : '⧉' }}</span>
            </button>
            <button
              class="ng-id-pill"
              type="button"
              @click="copyText(currentCard.plainId, 'pinyin')"
            >
              <span class="ng-id-tag">{{ t.idPinyin }}</span>
              <span class="ng-id-val">{{ currentCard.plainId }}</span>
              <span class="ng-id-state">{{ copiedKey === 'pinyin' ? t.copied : '⧉' }}</span>
            </button>
            <button
              class="ng-id-pill"
              type="button"
              @click="copyText(currentCard.gamertag, 'gamertag')"
            >
              <span class="ng-id-tag">{{ t.idGamertag }}</span>
              <span class="ng-id-val">{{ currentCard.gamertag }}</span>
              <span class="ng-id-state">{{ copiedKey === 'gamertag' ? t.copied : '⧉' }}</span>
            </button>
          </div>
        </div>

        <!-- 导出与分享操作 -->
        <div class="ng-actions">
          <button
            class="ng-btn-primary"
            type="button"
            :disabled="isExporting"
            @click="downloadInkCard"
          >
            {{ isExporting ? t.downloading : t.downloadCard }}
          </button>
          <button class="ng-btn-ghost" type="button" @click="copyShareLink">
            {{ linkCopied ? t.linkCopied : t.shareLink }}
          </button>
        </div>

        <!-- 适配游戏推荐 -->
        <div v-if="currentCard.entry.gameFit?.length" class="ng-games">
          <span class="ng-games-label">{{ t.fitGamesLabel }}:</span>
          <a
            v-for="gameKey in currentCard.entry.gameFit"
            :key="gameKey"
            class="ng-game-link"
            :href="localePrefix + GAME_LINKS[gameKey].path"
          >
            {{ GAME_LINKS[gameKey][locale] }}
          </a>
        </div>
      </article>

      <div class="ng-quiz-bridge">
        <a :href="localePrefix + '/quiz'">{{ t.quizCta }}</a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.ng-shell {
  max-width: 860px;
  margin: var(--sp-2, 8px) auto var(--sp-7, 48px);
}

.ng-header {
  margin-bottom: var(--sp-5, 24px);
}

.ng-kicker {
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--accent, #ff4d4d);
  margin: 0 0 var(--sp-3, 12px);
}

.ng-title {
  font-size: 2rem;
  line-height: 1.25;
  margin: 0 0 var(--sp-3, 12px);
  color: var(--paper, #e8e6e3);
}

.ng-lead {
  color: var(--paper-dim, #a8a29b);
  line-height: 1.8;
  margin: 0;
}

.ng-banner {
  margin: var(--sp-3, 12px) 0 0;
  padding: 8px 14px;
  border-radius: var(--radius, 12px);
  border: 1px solid var(--cinnabar-line, rgba(163, 0, 0, 0.28));
  background: var(--cinnabar-soft, rgba(163, 0, 0, 0.16));
  color: var(--accent, #ff4d4d);
  font-size: 0.86rem;
}

.ng-controls {
  padding: 22px;
  background: var(--ink-600, #1a1a1a);
  border: 1px solid var(--cinnabar-line, rgba(163, 0, 0, 0.28));
  border-radius: var(--radius, 12px);
  display: flex;
  flex-direction: column;
  gap: 18px;
  margin-bottom: var(--sp-5, 24px);
}

.ng-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ng-label {
  font-size: 0.76rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--paper-faint, #807a74);
  font-weight: 600;
}

.ng-input-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.ng-input {
  flex: 1 1 240px;
  min-width: 0;
  padding: 11px 16px;
  background: var(--ink-500, #121212);
  border: 1px solid var(--ink-400, #2e2e32);
  border-radius: var(--radius-pill, 999px);
  color: var(--paper, #e8e6e3);
  font-size: 0.95rem;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.ng-input:focus {
  outline: none;
  border-color: var(--accent, #ff4d4d);
  box-shadow: var(--ring, 0 0 0 3px rgba(255, 77, 77, 0.45));
}

.ng-input::placeholder {
  color: var(--paper-faint, #807a74);
}

.ng-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ng-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: var(--radius-pill, 999px);
  border: 1px solid var(--ink-400, #2e2e32);
  background: rgba(255, 255, 255, 0.02);
  color: var(--paper-dim, #a8a29b);
  font-size: 0.86rem;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
}

.ng-chip-sm {
  padding: 6px 12px;
  font-size: 0.82rem;
}

.ng-chip:hover {
  border-color: var(--cinnabar, #a30000);
  color: var(--paper, #e8e6e3);
}

.ng-chip.is-active {
  border-color: var(--accent, #ff4d4d);
  background: var(--cinnabar-soft, rgba(163, 0, 0, 0.16));
  color: var(--paper, #e8e6e3);
  font-weight: 600;
}

.ng-chip-icon {
  font-size: 0.82rem;
  color: var(--accent, #ff4d4d);
}

.ng-el-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.ng-hint {
  margin: 0;
  font-size: 0.82rem;
  color: var(--paper-faint, #807a74);
  line-height: 1.5;
}

.ng-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.ng-btn-primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 22px;
  background: var(--cinnabar, #a30000);
  color: var(--paper, #e8e6e3);
  border: 1px solid var(--cinnabar, #a30000);
  border-radius: var(--radius-pill, 999px);
  font-weight: 600;
  font-size: 0.92rem;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
}

.ng-btn-primary:hover {
  background: var(--cinnabar-deep, #7a0000);
  border-color: var(--cinnabar-deep, #7a0000);
  transform: translateY(-1px);
}

.ng-btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 18px;
  background: transparent;
  border: 1px solid var(--ink-400, #2e2e32);
  border-radius: var(--radius-pill, 999px);
  color: var(--paper-dim, #a8a29b);
  font-size: 0.88rem;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.ng-btn-ghost:hover {
  border-color: var(--accent, #ff4d4d);
  color: var(--accent, #ff4d4d);
}

.ng-btn-text {
  background: transparent;
  border: none;
  color: var(--accent, #ff4d4d);
  font-size: 0.86rem;
  font-weight: 600;
  cursor: pointer;
  padding: 4px 8px;
}

.ng-btn-text:hover {
  text-decoration: underline;
}

.ng-results-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.ng-tabs {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin-bottom: 16px;
}

.ng-tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  padding: 12px 10px;
  background: var(--ink-600, #1a1a1a);
  border: 1px solid var(--ink-400, #2e2e32);
  border-radius: var(--radius, 12px);
  cursor: pointer;
  transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
}

.ng-tab:hover {
  border-color: var(--cinnabar, #a30000);
  transform: translateY(-1px);
}

.ng-tab.is-selected {
  border-color: var(--accent, #ff4d4d);
  background: var(--cinnabar-soft, rgba(163, 0, 0, 0.16));
}

.ng-tab-hanzi {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--paper, #e8e6e3);
  letter-spacing: 0.08em;
}

.ng-tab-pinyin {
  font-size: 0.78rem;
  color: var(--paper-dim, #a8a29b);
}

.ng-tab-meta {
  font-size: 0.72rem;
  color: var(--paper-faint, #807a74);
}

.ng-card {
  padding: 28px;
  background: var(--ink-600, #1a1a1a);
  border: 1px solid var(--card-accent, var(--cinnabar, #a30000));
  border-radius: var(--radius, 12px);
  box-shadow: 0 0 36px -18px var(--card-accent, var(--cinnabar, #a30000));
}

.ng-card-hero {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-bottom: 22px;
  border-bottom: 1px solid var(--ink-400, #2e2e32);
}

.ng-seal {
  flex: 0 0 96px;
  width: 96px;
  height: 96px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 2px solid var(--cinnabar, #a30000);
  border-radius: 10px;
  background: var(--cinnabar-soft, rgba(163, 0, 0, 0.16));
  box-shadow: inset 0 0 0 4px rgba(163, 0, 0, 0.18);
  line-height: 1.05;
}

.ng-seal-char {
  font-size: 1.95rem;
  font-weight: 700;
  color: var(--accent, #ff4d4d);
  font-family: "Songti SC", "Noto Serif SC", "Hiragino Mincho ProN", Georgia, serif;
}

.ng-hero-main {
  flex: 1;
  min-width: 0;
}

.ng-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 8px;
}

.ng-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 10px;
  border-radius: var(--radius-pill, 999px);
  font-size: 0.75rem;
  border: 1px solid var(--cinnabar-line, rgba(163, 0, 0, 0.28));
  background: var(--cinnabar-soft, rgba(163, 0, 0, 0.16));
  color: var(--accent, #ff4d4d);
}

.ng-badge-muted {
  border-color: var(--ink-400, #2e2e32);
  background: rgba(255, 255, 255, 0.03);
  color: var(--paper-dim, #a8a29b);
}

.ng-badge-match {
  border-color: rgba(200, 155, 60, 0.45);
  background: rgba(200, 155, 60, 0.12);
  color: #e6c373;
}

.ng-hero-name {
  margin: 0 0 4px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 2.3rem;
  line-height: 1.2;
  letter-spacing: 0.08em;
  color: var(--paper, #e8e6e3);
  font-family: "Songti SC", "Noto Serif SC", "Hiragino Mincho ProN", Georgia, serif;
}

.ng-hero-pinyin {
  margin: 0 0 10px;
  font-size: 1rem;
  letter-spacing: 0.08em;
  color: var(--paper-dim, #a8a29b);
}

.ng-pron-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 10px;
}

.ng-pron-text {
  font-size: 0.88rem;
  color: var(--paper-dim, #a8a29b);
}

.ng-pron-text strong {
  color: var(--paper, #e8e6e3);
}

.ng-speak-btn {
  padding: 4px 12px;
  border-radius: var(--radius-pill, 999px);
  border: 1px solid var(--ink-400, #2e2e32);
  background: rgba(255, 255, 255, 0.04);
  color: var(--paper, #e8e6e3);
  font-size: 0.8rem;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.ng-speak-btn:hover {
  border-color: var(--accent, #ff4d4d);
  color: var(--accent, #ff4d4d);
}

.ng-epithet {
  margin: 0;
  font-size: 1.02rem;
  color: var(--accent, #ff4d4d);
}

.ng-section {
  padding-top: 20px;
}

.ng-section-label {
  margin: 0 0 10px;
  font-size: 0.74rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--paper-faint, #807a74);
  font-weight: 600;
}

.ng-chars {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
  gap: 10px;
}

.ng-char-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 12px 10px;
  background: rgba(255, 255, 255, 0.025);
  border: 1px solid var(--ink-400, #2e2e32);
  border-radius: 10px;
}

.ng-char-hanzi {
  font-size: 1.55rem;
  font-weight: 700;
  color: var(--paper, #e8e6e3);
  font-family: "Songti SC", "Noto Serif SC", "Hiragino Mincho ProN", serif;
}

.ng-char-pinyin {
  font-size: 0.78rem;
  color: var(--accent, #ff4d4d);
  margin: 2px 0 4px;
}

.ng-char-mean {
  font-size: 0.82rem;
  color: var(--paper-dim, #a8a29b);
  line-height: 1.4;
}

.ng-meaning {
  margin: 0 0 12px;
  color: var(--paper, #e8e6e3);
  line-height: 1.75;
}

.ng-source {
  margin: 0;
  padding: 10px 16px;
  border-left: 3px solid var(--cinnabar, #a30000);
  background: rgba(255, 255, 255, 0.025);
  border-radius: 0 8px 8px 0;
  color: var(--paper-dim, #a8a29b);
  font-size: 0.9rem;
  line-height: 1.65;
}

.ng-id-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}

.ng-id-pill {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  padding: 11px 14px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--ink-400, #2e2e32);
  border-radius: 10px;
  cursor: pointer;
  text-align: left;
  position: relative;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.ng-id-pill:hover {
  border-color: var(--accent, #ff4d4d);
  background: var(--cinnabar-soft, rgba(163, 0, 0, 0.14));
}

.ng-id-tag {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: var(--paper-faint, #807a74);
}

.ng-id-val {
  font-size: 0.92rem;
  font-weight: 600;
  color: var(--paper, #e8e6e3);
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  word-break: break-all;
}

.ng-id-state {
  position: absolute;
  top: 10px;
  right: 12px;
  font-size: 0.75rem;
  color: var(--accent, #ff4d4d);
}

.ng-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--ink-400, #2e2e32);
}

.ng-games {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  font-size: 0.84rem;
}

.ng-games-label {
  color: var(--paper-faint, #807a74);
}

.ng-game-link {
  padding: 3px 10px;
  border-radius: var(--radius-pill, 999px);
  border: 1px solid var(--ink-400, #2e2e32);
  color: var(--paper-dim, #a8a29b) !important;
  text-decoration: none !important;
  transition: border-color 0.2s ease, color 0.2s ease;
}

.ng-game-link:hover {
  border-color: var(--accent, #ff4d4d);
  color: var(--accent, #ff4d4d) !important;
}

.ng-quiz-bridge {
  margin-top: 20px;
  text-align: center;
}

.ng-quiz-bridge a {
  color: var(--accent, #ff4d4d);
  font-size: 0.9rem;
  text-decoration: none;
}

.ng-quiz-bridge a:hover {
  text-decoration: underline;
}

.ng-btn-primary:focus-visible,
.ng-btn-ghost:focus-visible,
.ng-chip:focus-visible,
.ng-tab:focus-visible,
.ng-id-pill:focus-visible,
.ng-speak-btn:focus-visible {
  outline: none;
  box-shadow: var(--ring, 0 0 0 3px rgba(255, 77, 77, 0.45));
}

@media (max-width: 720px) {
  .ng-title {
    font-size: 1.55rem;
  }
  .ng-split {
    grid-template-columns: 1fr;
  }
  .ng-tabs {
    grid-template-columns: 1fr;
  }
  .ng-card {
    padding: 20px;
  }
  .ng-card-hero {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
  .ng-id-grid {
    grid-template-columns: 1fr;
  }
  .ng-actions {
    flex-direction: column;
  }
  .ng-actions > * {
    width: 100%;
  }
}
</style>
