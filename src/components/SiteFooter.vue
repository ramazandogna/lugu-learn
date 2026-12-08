<script setup lang="ts">
import { Github, Globe, Instagram, Linkedin } from 'lucide-vue-next'

import { signature } from '@/signature'

/* One small line at the bottom of every page: who made Lugu and where to find him. */
const LINKS = [
  { href: signature.portfolio, label: 'Portfolyo', icon: Globe },
  { href: signature.github, label: 'GitHub', icon: Github },
  { href: signature.linkedin, label: 'LinkedIn', icon: Linkedin },
  { href: signature.instagram, label: 'Instagram', icon: Instagram },
]
</script>

<template>
  <footer class="text-ink-soft type-small flex flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)]">
    <span>© 2026 · Created by <b class="text-ink font-semibold">{{ signature.name }}</b></span>
    <ul class="flex items-center gap-1">
      <li v-for="l in LINKS" :key="l.href">
        <a :href="l.href" target="_blank" rel="noopener" class="focus-ring hover:text-ink flex h-8 w-8 items-center justify-center rounded-full" :aria-label="l.label" :title="l.label">
          <component :is="l.icon" :size="16" aria-hidden="true" />
        </a>
      </li>
    </ul>
  </footer>
</template>
