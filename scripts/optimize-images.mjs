// Gene - Dec, 25, 2026: convert public/images JPEG/PNG files into .webp companions using native cwebp while keeping originals intact
import { readdirSync, statSync } from 'node:fs'
import { join, extname } from 'node:path'
import { execFileSync } from 'node:child_process'

const rootDir = join(process.cwd(), 'public', 'images')
const SKIP_FILES = new Set(['cba-favicon.png', 'logo.png', 'logo-full.png', 'logo-original-2016.png'])

function walk(dir) {
  const results = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walk(full))
    } else {
      results.push(full)
    }
  }
  return results
}

const files = walk(rootDir)
let converted = 0
let skipped = 0
let originalBytes = 0
let webpBytes = 0

for (const file of files) {
  const ext = extname(file).toLowerCase()
  if (ext !== '.jpg' && ext !== '.jpeg' && ext !== '.png') continue
  const base = file.split('/').pop() || ''
  if (SKIP_FILES.has(base)) {
    skipped++
    continue
  }

  const stat = statSync(file)
  const outFile = file.replace(/\.(jpe?g|png)$/i, '.webp')
  let needsBuild = true
  try {
    const outStat = statSync(outFile)
    if (outStat.mtimeMs >= stat.mtimeMs && outStat.size > 0) {
      needsBuild = false
    }
  } catch {
    needsBuild = true
  }

  if (needsBuild) {
    execFileSync('cwebp', ['-quiet', '-q', '82', '-mt', file, '-o', outFile])
    converted++
  } else {
    skipped++
  }

  const finalWebp = statSync(outFile)
  originalBytes += stat.size
  webpBytes += finalWebp.size
}

const origMb = (originalBytes / (1024 * 1024)).toFixed(2)
const webpMb = (webpBytes / (1024 * 1024)).toFixed(2)
const pct = originalBytes > 0 ? Math.round(((originalBytes - webpBytes) / originalBytes) * 100) : 0
console.log(
  `optimize-images: converted=${converted}, skipped=${skipped}, original=${origMb}MB -> webp=${webpMb}MB (${pct}% smaller)`
)
