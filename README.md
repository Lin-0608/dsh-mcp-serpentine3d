# dsh-mcp-serpentine3d

DeepSeek Harness plugin: connects the MCP server that ships with
[Serpentine3D](https://github.com/chisomobanzi/Serpentine3D) so an agent can model
from a user prompt.

## What it contains

| File | Role |
| --- | --- |
| `cordis.patch.yml` | Inserts `@deepseek-ai/dsh-mcp-client` (stdio, `serp3d --mcp`) and this package's skill row |
| `index.js` | Registers the embedded `serpentine3d-modeling` skill through `ctx.skills.register()` |
| `skills/serpentine3d-modeling/SKILL.md` | Modelling workflow: read the scene, build, screenshot, verify |
| `docs/DETAIL.md`, `docs/DETAIL.zh.md`, `locale/*.json`, `icon.svg` | Plugin-page display resources |

## Requirements

- Serpentine3D 0.13.3 or newer, with the application window open.
- The plugin starts `serp3d --mcp`; the executable resolves from `SERP3D_EXE`,
  then `%LOCALAPPDATA%\Programs\Serpentine3D\serp3d.exe` on Windows, then `serp3d`
  on `PATH`. Set `SERP3D_EXE` for a Linux AppImage, a macOS bundle, or a
  non-default install path.

```powershell
# Windows, non-default install path
[Environment]::SetEnvironmentVariable('SERP3D_EXE', 'D:\Apps\Serpentine3D\serp3d.exe', 'User')
```

## Install

**Plugins → Add plugin** and select this directory, or run `plugin_manager` with
`install_bundle` and this directory as `target`. Then open a new session.

The package is not published to npm yet; install from a local checkout or a Git
URL. The repository URL is not set in `package.json` until the public repository
exists.

## Use

Open the Serpentine3D window first, then prompt the agent, for example:

> Build a 40 × 30 × 20 box in Serpentine3D and show me a screenshot.

The agent calls `mcp__serpentine3d__serp_*` tools and returns a screenshot plus
scene information. With the GUI closed, the tools stay listed but every call
fails with a connection error; that is expected.

## Limits

- Only the `--mcp` stdio mode is wired; the plugin never launches the GUI.
- Geometry edits join the Serpentine3D undo history. Exported files are not
  undone.
- One tool call runs for up to 120 seconds.

## License

MIT. See [LICENSE](LICENSE).