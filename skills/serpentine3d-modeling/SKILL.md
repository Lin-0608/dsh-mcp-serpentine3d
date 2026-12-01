# Skill: serpentine3d-modeling

Drive Serpentine3D through its MCP tools (`mcp__serpentine3d__serp_*`) to turn a
modelling request into real geometry.

## Preconditions

1. The Serpentine3D desktop application must be running: the MCP server only
   relays to the live GUI over a loopback JSON-RPC socket.
2. A tool call that fails with `ConnectionRefusedError`, `Error executing tool
   serp_*`, or a timeout means the GUI is closed, crashed, or busy in a
   modelling prompt. Tell the user, ask them to start or unblock Serpentine3D,
   then retry. Do not invent a result.
3. Read the scene before writing to it.

## Workflow

1. **Inspect.** Call `serp_scene_info`. Note existing object names, kinds,
   layers, bounds, and selection so new geometry does not collide with them.
2. **Plan.** Convert the request into exact coordinates and a short ordered
   list of operations. State the unit choice (the scene has no unit setting;
   use the unit the user implies and say which one you assumed).
3. **Build in stages**, naming every object:
   - `serp_create_curve` (`kind`: `interp`, `control`, `polyline`, `line`) for
     profiles and rails.
   - `serp_create_surface` with `operation`: `extrude`, `revolve`, `loft`,
     `planar`, `sweep`, referencing curves by name; pass `params` such as
     `{ "distance": 20 }`, `{ "angle": 360 }`.
   - `serp_boolean` (`union`, `difference`, `intersection`) on solids; tools
     are consumed by the operation.
   - `serp_transform` (`move`, `copy`, `rotate`, `scale`, `mirror`) by name.
   - `serp_command` for anything the typed command line owns (`circle`, `box`,
     `filletedge`, ...). Give `inputs` in prompt order; selection prompts accept
     object names, `all`, or `''` to finish. A leftover input is an error.
   - `serp_layers` to create or assign layers when the model needs structure.
4. **Verify after each stage.** Call `serp_screenshot` and look at the image.
   Use `serp_scene_info` for names and bounds, and `serp_measure` (`length`,
   `area`, `volume`, `bbox`, `centroid`, `distance`) when dimensions matter.
   Re-run a step instead of guessing when the viewport disagrees with the plan.
5. **Recover.** On a failed or wrong step call `serp_undo` (`redo: true` to redo)
   before trying a different construction. Geometry edits join the app's undo
   history.
6. **Deliver.** Only export when asked: `serp_export` with a `.serp`, `.step` /
   `.stp`, or `.obj` path. Report object names, dimensions, layer layout, and
   anything that failed or stayed unverified.

## Rules

- Do not call `serp_prepare_script` unless the user asks for a Python draft;
  it opens an unexecuted script in the UI instead of changing the model.
- `serp_import` merges a file into the current scene; never import over work
  the user did not ask to replace.
- `serp_viewport` (`view`, `display_mode`, `zoom_extents`) only changes the
  camera. It is not evidence that geometry is correct.
- Never claim a model exists until `serp_scene_info` or `serp_screenshot`
  confirms it in the same turn.