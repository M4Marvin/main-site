#!/usr/bin/env node
import { execFile } from "node:child_process"
import { access, readdir } from "node:fs/promises"
import { promisify } from "node:util"
import { join, basename, dirname } from "node:path"

const exec = promisify(execFile)

const DIAGRAMS_DIR = "diagrams"
const OUTPUT_DIR = "public"

async function findMmdFiles(dir) {
  const files = []
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      files.push(...(await findMmdFiles(path)))
    } else if (entry.name.endsWith(".mmd")) {
      files.push(path)
    }
  }
  return files
}

function outputName(input) {
  const name = basename(input, ".mmd")
  const dir = basename(dirname(input))
  // Nested flat names use their directory as a namespace: eh577/journey -> eh577-journey.
  // Names that are already namespaced keep as-is: charts/charts-backend -> charts-backend.
  return dir !== DIAGRAMS_DIR && !name.includes("-") ? `${dir}-${name}` : name
}

async function generate(input, output) {
  const args = ["-i", input, "-o", output, "-t", "dark", "-b", "transparent", "-w", "800", "-q"]
  console.log(`  ${input} → ${output}`)
  try {
    await exec("./node_modules/.bin/mmdc", args, { cwd: process.cwd() })
  } catch (err) {
    throw new Error(`Failed to generate ${output}: ${err.stderr || err.message}`)
  }
}

async function main() {
  const force = process.argv.includes("--force")
  const inputs = await findMmdFiles(DIAGRAMS_DIR)
  const jobs = inputs.map((input) => ({
    input,
    output: join(OUTPUT_DIR, outputName(input) + ".svg"),
  }))
  if (!force) {
    const existing = []
    for (const { output } of jobs) {
      try {
        await access(output)
        existing.push(output)
      } catch {
        // output does not exist yet
      }
    }
    if (existing.length > 0) {
      console.error(`Refusing to overwrite ${existing.length} existing SVG(s):`)
      for (const output of existing) console.error(`  ${output}`)
      console.error("Handcrafted SVGs live here. Re-run with --force to overwrite:")
      console.error("  pnpm diagrams -- --force")
      process.exit(1)
    }
  }
  console.log(`Generating ${jobs.length} diagram(s)...`)
  for (const { input, output } of jobs) {
    await generate(input, output)
  }
  console.log("Done.")
}

main().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
