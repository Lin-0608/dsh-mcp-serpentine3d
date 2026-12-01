# Serpentine3D bridge

Connects the MCP server that ships with Serpentine3D to DeepSeek Harness, so the agent can drive modelling directly.

## Requirements

- Serpentine3D 0.13.3 or newer installed, with the application window open. The MCP server relays to the live GUI over a loopback JSON-RPC socket (`~/.serpentine3d/rpc.port`); with the application closed, tool calls fail with a connection error.
- The bridge starts `serp3d.exe --mcp` as a child process. Resolution order:
  1. `SERP3D_EXE`, when set to the executable or AppImage path;
  2. `%LOCALAPPDATA%\Programs\Serpentine3D\serp3d.exe` on Windows;
  3. `serp3d` on `PATH`.

## Tools

The connection exposes 15 `mcp__serpentine3d__serp_*` tools: scene information, screenshot, curve and surface creation, boolean, transform, selection, command line, script draft, layers, import, export, measure, undo, and viewport. Screenshots return PNG images, so the agent can see the viewport.

## Bundled skill

`serpentine3d-modeling` is registered by `index.js` through `ctx.skills.register()`, so it ships with the plugin instead of living under `~/.dsh/skills`. It fixes the workflow: read the scene, model in named stages with exact coordinates, screenshot after each stage, undo before retrying, then report names, dimensions, and anything unverified.

## Limits

- Only the `--mcp` stdio mode is wired; the plugin never launches the GUI.
- Geometry edits join the Serpentine3D undo history. Document-external effects such as exported files are not undone.
- One tool call may run for up to 120 seconds.
- With the GUI closed or crashed, the tools are listed but every call fails. That is expected.

## License

MIT.