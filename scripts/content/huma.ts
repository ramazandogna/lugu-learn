/**
 * Publishes Huma's textbook curriculum: units 1-2 only, one lesson per unit (plan: docs/curriculum/huma-mufredati.md).
 * The transcription of the whole book (units 1-10) lives in the git-ignored `content-private/huma/curriculum.json`;
 * later units are built from it only if lessons with Huma continue.
 *
 * Usage:
 *   pnpm dlx tsx --tsconfig tsconfig.node.json scripts/content/huma.ts --check [h1 h2]   # validate only
 *   LUGU_ADMIN_PASSWORD=... pnpm dlx tsx --tsconfig tsconfig.node.json scripts/content/huma.ts [--assign LUGU-XXXX]
 */
import { runCli, type ContentLesson } from './publish.ts'

export const LESSON_FILES = ['h1', 'h2'] as const

runCli(async () => {
  const args = process.argv.slice(2)
  const only = args.includes('--check') ? args.filter((a) => (LESSON_FILES as readonly string[]).includes(a)) : []
  const files = only.length ? only : LESSON_FILES
  const lessons = await Promise.all(files.map(async (f) => ((await import(`./huma/${f}.ts`)) as { default: ContentLesson }).default))
  return {
    name: 'Huma — İngilizce Kitap Müfredatı',
    description: 'Kitabın 10 ünitesinden Ünite 1 (Appearance and Personality) ve Ünite 2 (Sports); ünite başına bir ders.',
    grade: 7,
    targetLevel: 'A2',
    lessons,
  }
})
