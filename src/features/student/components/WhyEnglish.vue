<script setup lang="ts">
import { computed, ref } from 'vue'
import { BaseButton } from 'rei-kit'
import { ResponsiveDialog } from 'rei-kit/web'
import { Rocket } from 'lucide-vue-next'

import { CandyButton, LuguMascot, playSound } from '@/design'
import type { Expression } from '@/design'
import type { CharacterKey } from '@/domain/content'

import SpeakButton from '../play/SpeakButton.vue'

/*
 * "İngilizce sana neler kazandırır?": a big inviting card on the home page opens a short
 * slideshow where the mascots take turns telling what English can open up,
 * each line in Turkish and English.
 */
const SLIDES: { who: CharacterKey; mood: Expression; tr: string; en: string }[] = [
  { who: 'momo', mood: 'celebrating', tr: 'Dünyanın dört bir yanından arkadaşlar edinebilirsin! Japonya’dan, Brezilya’dan, Kanada’dan…', en: 'You can make friends from all over the world!' },
  { who: 'leo', mood: 'happy', tr: 'Dünyayı gezersin: yol sorarsın, menüyü okursun, havaalanında hiç kaybolmazsın.', en: 'You can travel the world and find your way anywhere.' },
  { who: 'sasha', mood: 'encouraging', tr: 'Bir gün başka bir ülkede okuyabilirsin: belki bir yaz okulunda, belki üniversitede.', en: 'One day, you can study in another country.' },
  { who: 'piko', mood: 'thinking', tr: 'İnternetteki bilginin çoğu İngilizce. Merak ettiğin her şeyi kaynağından öğrenebilirsin.', en: 'Most of the internet is in English. You can learn anything you are curious about.' },
  { who: 'dora', mood: 'happy', tr: 'Sevdiğin şarkıları, filmleri ve oyunları çeviri beklemeden anlarsın.', en: 'You can enjoy songs, films and games without waiting for subtitles.' },
  { who: 'sasha', mood: 'celebrating', tr: 'Hayalindeki mesleğe bir adım yaklaşırsın: doktor, mühendis, pilot, bilim insanı, tasarımcı… Kapılar açılır!', en: 'English opens the door to your dream job.' },
  { who: 'piko', mood: 'surprised', tr: 'Yeni bir dil, dünyaya yeni bir pencere demek. Ufkun açılır, beynin de spor yapmış gibi güçlenir!', en: 'A new language is a new window to the world.' },
  { who: 'momo', mood: 'happy', tr: 'Bir gün başka ülkelerden insanlara Türkiye’yi, şehrini ve sevdiğin şeyleri sen anlatırsın.', en: 'One day, you can tell the world about Türkiye.' },
  { who: 'dora', mood: 'encouraging', tr: 'En güzeli: her ders bu kapılardan birini biraz daha aralıyor. Hadi, bir ders daha!', en: 'Every lesson takes you one step closer. Let’s go!' },
]
const CAST: CharacterKey[] = ['momo', 'leo', 'sasha', 'piko', 'dora']
const NAMES: Record<CharacterKey, string> = { piko: 'Piko', sasha: 'Sasha', momo: 'Momo', dora: 'Dora', leo: 'Leo' }

const open = ref(false)
const i = ref(0)
const slide = computed(() => SLIDES[i.value]!)
const last = computed(() => i.value === SLIDES.length - 1)

function start() {
  i.value = 0
  open.value = true
  playSound('pop')
}
function go(d: number) {
  i.value = Math.max(0, Math.min(SLIDES.length - 1, i.value + d))
  playSound('tik')
}
</script>

<template>
  <button
    type="button"
    class="why-card focus-ring rounded-shell relative w-full overflow-hidden p-5 text-start shadow-(--shadow-card) sm:p-6"
    aria-label="İngilizce sana neler kazandırır? Maskotlar sırayla anlatıyor. Açmak için dokun."
    @click="start"
  >
    <span class="relative flex flex-col gap-4 sm:flex-row sm:items-center">
      <span class="flex -space-x-3 shrink-0" aria-hidden="true">
        <LuguMascot v-for="(c, n) in CAST" :key="c" :character="c" expression="happy" :size="64" class="why-peek" :style="{ animationDelay: `${n * 0.25}s` }" />
      </span>
      <span class="flex min-w-0 flex-1 flex-col gap-1">
        <span class="type-eyebrow text-on-primary/80 flex items-center gap-1"><Rocket :size="16" aria-hidden="true" /> Maskotların sana anlatmak istiyor</span>
        <span class="type-title text-on-primary block">İngilizce sana neler kazandırır?</span>
        <span class="type-body text-on-primary/90 block">Dünyayı gezmek, yeni arkadaşlar, hayalindeki meslek… 9 süper sır seni bekliyor!</span>
      </span>
      <span class="why-go bg-accent text-on-accent rounded-control type-task shrink-0 self-start px-4 py-2 font-bold sm:self-center">Hadi bak! 👆</span>
    </span>
  </button>

  <ResponsiveDialog v-model="open" title="İngilizce sana neler kazandırır?" close-label="Kapat">
    <div class="flex flex-col items-center gap-4 text-center">
      <Transition name="why" mode="out-in">
        <div :key="i" class="flex flex-col items-center gap-3">
          <LuguMascot :character="slide.who" :expression="slide.mood" :size="112" />
          <p class="type-eyebrow text-ink-soft">{{ NAMES[slide.who] }} diyor ki</p>
          <p class="type-task text-ink">{{ slide.tr }}</p>
          <p class="type-body text-ink-soft italic" lang="en">“{{ slide.en }}”</p>
          <SpeakButton :text="slide.en" label="İngilizcesini dinle" />
        </div>
      </Transition>
      <ol class="flex gap-1.5" :aria-label="`${SLIDES.length} karttan ${i + 1}. kart`">
        <li v-for="(_, n) in SLIDES" :key="n" class="h-2 rounded-full transition-all" :class="n === i ? 'bg-primary w-5' : 'bg-muted w-2'" />
      </ol>
    </div>
    <template #actions>
      <BaseButton variant="secondary" :disabled="i === 0" @click="go(-1)">Önceki</BaseButton>
      <CandyButton v-if="!last" @click="go(1)">Sonraki</CandyButton>
      <CandyButton v-else @click="open = false">Hadi öğrenelim!</CandyButton>
    </template>
  </ResponsiveDialog>
</template>

<style scoped>
.why-card {
  background: linear-gradient(135deg, var(--color-primary), color-mix(in oklab, var(--color-primary) 55%, var(--color-accent)));
  transition: transform var(--duration-fast) ease;
}
.why-card:hover {
  transform: translateY(-2px) scale(1.01);
}
.why-card:active {
  transform: scale(var(--press-scale));
}
.why-peek {
  animation: why-bob 2.4s ease-in-out infinite;
}
@keyframes why-bob {
  50% {
    transform: translateY(-6px) rotate(-5deg);
  }
}
.why-go {
  animation: why-pulse 1.6s ease-in-out infinite;
}
@keyframes why-pulse {
  50% {
    transform: scale(1.08);
  }
}
.why-enter-active,
.why-leave-active {
  transition:
    opacity var(--duration-fast) ease,
    transform var(--duration-fast) ease;
}
.why-enter-from {
  opacity: 0;
  transform: translateX(16px);
}
.why-leave-to {
  opacity: 0;
  transform: translateX(-16px);
}
@media (prefers-reduced-motion: reduce) {
  .why-peek,
  .why-go {
    animation: none;
  }
}
</style>
