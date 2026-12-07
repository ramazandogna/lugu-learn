<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'

import { LuguMascot } from '@/design'

/*
 * The study tip before the word cards: rises from the bottom, stays, then
 * floats off the top of the screen. Lives 5 s (or until tapped) and never
 * takes focus or blocks the cards underneath.
 */
const emit = defineEmits<{ done: [] }>()
const MS = 5000

let t: ReturnType<typeof setTimeout> | undefined
onMounted(() => (t = setTimeout(() => emit('done'), MS)))
onBeforeUnmount(() => clearTimeout(t))
</script>

<template>
  <div class="pointer-events-none fixed inset-0 flex items-end justify-center px-4 pb-[calc(env(safe-area-inset-bottom)+6rem)]" style="z-index: var(--z-overlay)">
    <button
      type="button"
      class="vtt surface rounded-shell focus-ring pointer-events-auto flex w-full max-w-md items-center gap-3 border-2 border-accent p-4 text-start shadow-(--shadow-card)"
      role="status"
      aria-label="Kelime ipucu: Her kelimeyi defterine 3 kere yaz! Zor gelirse sadece yanıldığın kelimeleri 3 kere yaz. Unutma, yazdığın şeyleri sonra hatırlamak çok kolay. Kapatmak için dokun."
      @click="emit('done')"
    >
      <LuguMascot character="momo" expression="happy" :size="56" />
      <span class="min-w-0 flex-1">
        <span class="type-eyebrow text-ink-soft block">Momo'dan süper ipucu ✨</span>
        <span class="type-task text-ink block">Her kelimeyi defterine <strong>3 kere yaz!</strong> ✏️</span>
        <span class="type-small text-ink-soft block">Zor gelirse dert etme: sadece yanıldığın kelimeleri 3 kere yaz.</span>
        <span class="type-small text-ink block font-bold">Unutma: yazdığın şeyleri sonra hatırlamak çok kolay! 🧠</span>
      </span>
    </button>
  </div>
</template>

<style scoped>
.vtt {
  animation: vtt-fly 5s var(--ease-sheet) both;
}
/* Rise from below, wait, float off the top. */
@keyframes vtt-fly {
  0% {
    transform: translateY(120vh);
    opacity: 0;
  }
  12% {
    transform: translateY(0);
    opacity: 1;
  }
  80% {
    transform: translateY(0);
    opacity: 1;
  }
  100% {
    transform: translateY(-120vh);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vtt {
    animation: vtt-fade 5s linear both;
  }
  @keyframes vtt-fade {
    0%,
    100% {
      opacity: 0;
    }
    8%,
    90% {
      opacity: 1;
    }
  }
}
</style>
