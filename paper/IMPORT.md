# Build Chord in Paper — steps for agents

You are rebuilding the Chord design file in a **new** Paper file using only the files in this
`paper/` folder: 37 design tokens, 83 components and 57 artboards on 9 pages.

All paths below are relative to `paper/`. If you don't have the repo locally, clone it first
(`git clone --depth 1 https://github.com/dqnamo/Chord`) or read files from
`https://raw.githubusercontent.com/dqnamo/Chord/main/paper/<path>`.

## Rules

- You need the Paper MCP tools (Paper Desktop or Paper's remote MCP).
- Only write to the file you create in step 2. Never edit any other Paper file.
- Send file contents exactly as they are. Don't restyle, reformat, shorten or "fix" them.
- **Placeholders.** Kit files import components as `'paper:components/{{Name}}'`. Before sending
  a file to Paper, swap each `{{Name}}` for the id Paper gave component `Name` in your file.
  Keep that map in an `ids.json` file as you go, e.g. `{ "Button": "Ca1", "SelectItem": "Ca2" }`.
  `node scripts/resolve.mjs <file> ids.json` prints the file with every placeholder swapped, and
  fails if one has no id yet. Without Node, do the same find-and-replace yourself.
- **Long files.** Some files are 10–40 KB, more than a terminal preview shows. Write the resolved
  code to a temporary folder of your own (`node scripts/resolve.mjs <file> ids.json > <tmp>/<name>`),
  read that file in full, and copy it into the tool call from what you just read, not from
  memory. One changed character in an SVG path or a style shows up as a broken drawing, so
  screenshot as you go.
- `manifest.json` is the source of truth for order, names, styles and positions.

## Going faster

Done by one agent in sequence, this is a few hundred tool calls. If you can run subagents, split
the work: step 4 by `level` (components of one level in parallel, each subagent saving its ids to
its own file, merged into `ids.json` before the next level starts), and step 6 by page once all
components exist. Give each subagent this file, the `fileId`, the page ids and `ids.json`.

## Steps

1. **Read the guides.** `get_guide` with `paper-mcp-instructions`, `components/creating` and
   `components/using`. Then read `manifest.json`.

2. **Create the file.** `create_file({ name: "Chord" })` → keep its `fileId` and pass it to every
   call below. Call `get_basic_info({ fileId })` and note the id of its only page ("Page 1").

3. **Tokens.** `create_tokens({ fileId, tokens: <the whole array in tokens.json> })`.
   Every entry must come back `created`.

4. **Components.** For each entry of `manifest.components`, **in order**:
   1. Take its `file` with placeholders resolved (`node scripts/resolve.mjs <file> ids.json`).
   2. `write_jsx_component({ fileId, jsx: <that code> })` — no `componentId`, so it creates a new one.
   3. Save `ids[<name>] = createdComponents[0].id` to `ids.json` before the next one.

   If you notice a slip after a write, send the exact file again **with** that `componentId` to
   fix it in place, rather than creating a duplicate.

   Every component's dependencies come before it, so its placeholders always resolve. Entries with
   the same `level` don't depend on each other, so you may write those in parallel. When all 83
   are done, `get_basic_info` lists 83 components.

5. **Pages.** `manifest.pages` lists the pages in order, with one `{ "divider": true }`.
   1. `update_pages` to give "Page 1" the first page's `name` and `icon`.
   2. `create_page({ fileId, name, icon })` for every other page; keep each `pageId`.
   3. `arrange_pages({ fileId, order: [...] })` with the page ids in manifest order and
      `{ "type": "divider" }` where the manifest has its divider.

6. **Artboards.** For each page, for each entry of its `artboards`, in order:
   1. `create_artboard({ fileId, pageId, name, styles: { ...styles, width, height } })` using the
      entry's `name`, `styles`, `width` and `height` exactly (`height` is `"fit-content"` for all
      but the Cover). Keep the returned artboard id.
   2. `create_artboard` ignores position and picks its own spot, so move it to the entry's
      `left`/`top` (canvas coordinates):
      `update_styles({ fileId, updates: [{ nodeIds: [artboardId], styles: { left: "<left>px", top: "<top>px" } }] })`.
      You can batch every artboard of a page into one `update_styles` call.
   3. `write_jsx({ fileId, targetNodeId: artboardId, mode: "insert-children", jsx: <file, placeholders resolved> })`.
      Each file is the artboard's content as one fragment, with its imports on top. If a call is
      too large, write the fragment's top-level children one per call, in order, each with the
      import lines it needs.

7. **Check.**
   - `get_basic_info({ fileId, pageId })` for each page: the artboard names and count match the
     manifest (`counts` has the totals: 37 tokens, 83 components, 9 pages, 57 artboards).
   - Each artboard's `worldX`/`worldY` equals its `left`/`top`. Artboards with a `"fit-content"`
     height report `height: null` here; that's expected. (If your Paper rejects `"fit-content"` in
     `create_artboard`, create with `"900px"` and set `height: "fit-content"` with `update_styles`.)
   - `get_screenshot` a few artboards, at least the Cover and one artboard per page, and fix
     anything clipped or missing by re-checking you sent the file exactly.

8. **Finish.** `finish_working_on_nodes({ fileId })`. Tell the user the file's URL.

## If something fails

- `write_jsx_component` error about an import: a placeholder wasn't swapped, or its component
  wasn't created yet. Check `ids.json` and the manifest order.
- `write_jsx` error about a prop value: the component was written from a different file than
  the one named in the manifest. Re-write that component from its kit file with its
  `componentId` and try again.
- Fonts: the file uses Inter and JetBrains Mono. If they aren't installed, Paper shows a fallback
  font; the design is otherwise unaffected.
