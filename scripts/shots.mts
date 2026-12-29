import assert from 'node:assert/strict'
import { copyFile, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { runShots, shotFileName, WINDOW_VIEWPORT, type CustomShotContext, type ShotRecord } from '@miorin/dsh-plugin-shots'

interface ShowcaseTarget {
  readonly asset: string
  readonly dir: string
  readonly id: string
}

const TARGETS: readonly ShowcaseTarget[] = [
  { asset: 'atlas', dir: '../../plugins/dsh-atlas', id: 'atlas' },
  { asset: 'repo-atelier', dir: '../../plugins/dsh-repo-atelier', id: 'repo-atelier' },
  { asset: 'preview-file-navigation', dir: '../../plugins/dsh-preview-file-navigation', id: 'preview-file-navigation' },
  { asset: 'archived-session-viewer', dir: '../../plugins/dsh-archived-session-viewer', id: 'archived-session-viewer' },
  { asset: 'sideby-note', dir: '../../plugins/dsh-sideby-note', id: 'sideby-note' },
  { asset: 'next-actions', dir: '../../plugins/dsh-next-actions', id: 'next-actions' },
  { asset: 'session-caesura', dir: '../../plugins/dsh-session-caesura', id: 'session-caesura' },
  { asset: 'model-presets', dir: '../../plugins/dsh-model-presets', id: 'model-presets' },
  { asset: 'activity-hub-whale-post', dir: '../../plugins/dsh-whale-post', id: 'whale-post' },
]

const EXPECTED_SIZE = { width: WINDOW_VIEWPORT.width * 2, height: WINDOW_VIEWPORT.height * 2 }

export default async function run(ctx: CustomShotContext) {
  const selected = ctx.scene === undefined
    ? TARGETS
    : TARGETS.filter(entry => entry.asset === ctx.scene || entry.id === ctx.scene)
  if (selected.length === 0) {
    throw new Error(`Unknown showcase scene ${JSON.stringify(ctx.scene)} (available: ${TARGETS.map(entry => entry.asset).join(', ')})`)
  }

  const tempOut = await mkdtemp(join(tmpdir(), 'miorin-org-shots-'))
  try {
    const inner = await runShots({
      targets: selected.map(entry => resolve(ctx.pluginDir, entry.dir)),
      scene: 'window',
      themes: ctx.themes,
      locale: ctx.locale,
      presentation: ctx.presentation,
      prebuilt: ctx.prebuilt,
      out: tempOut,
      write: false,
    })
    assert.ok(inner.destination, 'Expected staged candidate destination from nested runShots')

    const byId = new Map(selected.map(entry => [entry.id, entry]))
    const records: ShotRecord[] = []
    for (const target of inner.targets) {
      const entry = byId.get(target.id)
      assert.ok(entry, `Unexpected target summary ${target.id}`)
      for (const record of target.records) {
        assert.deepEqual(
          record.size,
          EXPECTED_SIZE,
          `${entry.asset}/${record.file} must be ${EXPECTED_SIZE.width}×${EXPECTED_SIZE.height}, got ${record.size.width}×${record.size.height}`,
        )
        const file = shotFileName(entry.asset, record.theme, record.locale)
        await copyFile(join(inner.destination, target.id, record.file), join(ctx.outputDir, file))
        records.push({ ...record, scene: entry.asset, file })
      }
    }
    return { outDir: 'profile/assets', records }
  } finally {
    await rm(tempOut, { recursive: true, force: true })
  }
}
