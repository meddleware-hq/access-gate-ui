// F15: every VITE_* variable the code reads is listed in .env.example (and the Dockerfile build args).
import { describe, it, expect } from 'vitest'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dirname, '..')

/** The .ts and .vue files under a directory, recursively. */
function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? sourceFiles(join(dir, e.name)) : /\.(ts|vue)$/.test(e.name) ? [join(dir, e.name)] : [],
  )
}

// names(text): the VITE_* names a text mentions.
const names = (text: string) => new Set([...text.matchAll(/VITE_[A-Z][A-Z0-9_]*[A-Z0-9](?![A-Z0-9_])/g)].map((m) => m[0]))

// VITE_E2E and VITE_APP_VERSION are not settings: the first is the end-to-end build mode's own switch (guarded in vite.config.ts), the second is
// set by the build from package.json (meddlewareApp), so neither is documented nor an arg.
const BUILD_MODE_FLAGS = new Set(['VITE_E2E', 'VITE_APP_VERSION'])
const used = new Set(sourceFiles(join(root, 'src')).flatMap((f) => [...names(readFileSync(f, 'utf8'))]).filter((n) => !BUILD_MODE_FLAGS.has(n)))

// Every variable the code reads is documented and, except the two links, a build argument.
describe('VITE_* inventory', () => {
  it('finds the variables the code reads', () => {
    expect(used.has('VITE_NETWORK')).toBe(true)
    expect(used.size).toBeGreaterThanOrEqual(9)
  })

  it('lists every variable the code reads in .env.example', () => {
    const documented = names(readFileSync(join(root, '.env.example'), 'utf8'))
    expect([...used].filter((n) => !documented.has(n))).toEqual([])
  })

  it('declares every variable the code reads except the docs links as a Dockerfile build arg', () => {
    const dockerfile = readFileSync(join(root, 'Dockerfile'), 'utf8')
    const args = new Set([...dockerfile.matchAll(/^ARG (VITE_[A-Z0-9_]+)/gm)].map((m) => m[1]))
    const optionalLinks = new Set(['VITE_DOCS_URL', 'VITE_DEV_URL'])
    expect([...used].filter((n) => !args.has(n) && !optionalLinks.has(n))).toEqual([])
  })
})
