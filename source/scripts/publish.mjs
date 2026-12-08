// Copies the production build (dist/) to the repo root, which is what gets hosted.
import { cpSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const dist = resolve(here, '../dist')
const root = resolve(here, '../..')

cpSync(resolve(dist, 'assets'), resolve(root, 'assets'), { recursive: true })
cpSync(resolve(dist, 'index.html'), resolve(root, 'index.html'))
console.log('Published', readFileSync(resolve(dist, 'index.html'), 'utf8').match(/assets\/index-[\w-]+\.js/)?.[0])
