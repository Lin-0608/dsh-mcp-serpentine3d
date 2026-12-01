import { readFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

export const inject = ['skills']

const skillFile = fileURLToPath(new URL('./skills/serpentine3d-modeling/SKILL.md', import.meta.url))
const skillDir = dirname(skillFile)

/**
 * Registers the bundled modeling skill. The MCP connection itself is a
 * separate `@deepseek-ai/dsh-mcp-client` row in cordis.patch.yml.
 */
export function apply(ctx) {
  const skills = ctx.skills
  if (!skills) {
    ctx.logger?.warn('serpentine3d: ctx.skills is unavailable, bundled skill not registered')
    return
  }
  ctx.effect(() => {
    const content = readFileSync(skillFile, 'utf8')
    return skills.register({
      name: 'serpentine3d-modeling',
      description:
        'Build and modify models in the running Serpentine3D application through its MCP tools.',
      whenToUse:
        'Use when the user asks to create, edit, measure, screenshot, or export a 3D model in Serpentine3D.',
      content,
      path: skillFile,
      source: 'runtime',
      resourceBase: { kind: 'directory', path: skillDir },
    })
  }, 'serpentine3d: embedded modeling skill')
}