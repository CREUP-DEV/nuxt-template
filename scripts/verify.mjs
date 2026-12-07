// `pnpm verify`: AGENTS.md's validation set minus the build, with its steps
// run side by side instead of one after another. `nuxt prepare` goes first
// and alone: it rewrites .nuxt/, which ESLint's config and vue-tsc's project
// references read, so the type check runs as `typecheck:tsc` (what
// `nuxt typecheck` runs once it has prepared). Each step's output is printed
// whole when it ends, so the logs of two steps never interleave.
// VERIFY_SERIAL=1 runs the steps one at a time.
import { spawn } from 'node:child_process'

const PREPARE = 'pnpm exec nuxt prepare'
const STEPS = ['typecheck:tsc', 'lint', 'format:check'].map((label) => ({
  label,
  command: `pnpm run -s ${label}`,
}))
const serial = process.env.VERIFY_SERIAL === '1'
const colour = process.stdout.isTTY ? { FORCE_COLOR: '1' } : {}

/** Runs a command through the shell, its output kept until it ends. */
function run(label, command, env = {}) {
  const started = Date.now()
  return new Promise((resolve) => {
    const chunks = []
    const child = spawn(command, {
      shell: true,
      stdio: ['ignore', 'pipe', 'pipe'],
      env: { ...process.env, ...colour, ...env },
    })
    child.stdout.on('data', (chunk) => chunks.push(chunk))
    child.stderr.on('data', (chunk) => chunks.push(chunk))
    const finish = (code) => {
      const seconds = ((Date.now() - started) / 1000).toFixed(1)
      const ok = code === 0
      const output = Buffer.concat(chunks).toString().trimEnd()
      process.stdout.write(
        `== ${label}: ${ok ? 'ok' : `FAILED (exit ${code})`} in ${seconds} s ==\n`
      )
      if (output) process.stdout.write(`${output}\n\n`)
      resolve({ label, ok, seconds })
    }
    child.on('error', (error) => {
      chunks.push(Buffer.from(String(error)))
      finish(1)
    })
    child.on('close', (code) => finish(code ?? 1))
  })
}

const started = Date.now()
// Same NODE_ENV as `nuxt typecheck` gives its own prepare.
const prepared = await run('nuxt prepare', PREPARE, {
  NODE_ENV: process.env.NODE_ENV || 'production',
})
if (!prepared.ok) process.exit(1)

const results = []
if (serial) {
  for (const step of STEPS) results.push(await run(step.label, step.command))
} else {
  results.push(...(await Promise.all(STEPS.map((step) => run(step.label, step.command)))))
}

const total = ((Date.now() - started) / 1000).toFixed(1)
const failed = results.filter((result) => !result.ok)
process.stdout.write(
  `${results.map((r) => `  ${r.ok ? 'ok    ' : 'FAILED'} ${r.label} (${r.seconds} s)`).join('\n')}\n`
)
if (failed.length > 0) {
  process.stdout.write(`verify failed in ${total} s: ${failed.map((r) => r.label).join(', ')}\n`)
  process.exit(1)
}
process.stdout.write(`verify passed in ${total} s\n`)
