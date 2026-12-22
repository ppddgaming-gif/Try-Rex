// Downloads the private Storage bucket `live-data` (what upload-live-data.mjs
// put there) into a local folder, so the trading screen can run with
// LIVE_DATA_DIR and no internet (the offline demo). Plain Node 18+.
//
//   SUPABASE_URL=https://<project>.supabase.co SUPABASE_SERVICE_ROLE_KEY=... \
//     node scripts/download-live-data.mjs offline/live-data
//
// The service-role key stays in your terminal; nothing but the candle files is
// written to disk. Re-running skips files that are already there.

import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"

const dir = process.argv[2] ?? "offline/live-data"
const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY
if (!url || !key) {
  console.error("Set SUPABASE_URL (or NEXT_PUBLIC_SUPABASE_URL) and SUPABASE_SERVICE_ROLE_KEY first.")
  process.exit(1)
}

async function get(path) {
  const res = await fetch(`${url}/storage/v1/object/live-data/${path}`, {
    headers: { Authorization: `Bearer ${key}`, apikey: key },
  })
  if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`)
  return Buffer.from(await res.arrayBuffer())
}

function save(path, body) {
  const file = join(dir, path)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, body)
}

const manifestBody = await get("manifest.json")
const manifest = JSON.parse(manifestBody.toString("utf8"))
save("manifest.json", manifestBody)

const paths = Object.entries(manifest.pairs).flatMap(([pair, info]) =>
  info.months.map((month) => `${pair}/M15/${month}.json.gz`),
)

let done = 0
let skipped = 0
const queue = [...paths]
async function worker() {
  for (let path = queue.shift(); path; path = queue.shift()) {
    if (existsSync(join(dir, path))) skipped++
    else save(path, await get(path))
    done++
    if (done % 100 === 0) console.log(`${done}/${paths.length}`)
  }
}
await Promise.all(Array.from({ length: 8 }, worker))
console.log(`Done: ${paths.length} chunks in ${dir} (${skipped} already there).`)
