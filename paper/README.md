# Chord for Paper

Chord's design file for [Paper](https://paper.design): the design tokens, all 83 components as
Paper components, and a showcase artboard for every component, on 9 pages.

**See it:** [Chord in Paper](https://app.paper.design/file/01M9Z6KK2R1FPTRGTDX44566JJ)

Paper doesn't let people outside our team duplicate that file, so this folder holds everything
in it as plain files. An AI agent with Paper's MCP tools reads them and rebuilds the whole file
in your own Paper account.

## What you need

- **Paper**, with its MCP server: either [Paper Desktop](https://paper.design) running, or
  Paper's remote MCP connected to your agent.
- **An agent** that can use MCP tools, such as Claude Code, and can read this repo.
  Node.js is handy (the agent uses a small script to fill in component ids) but not required.

## Build it

Paste this into your agent:

> Read `paper/IMPORT.md` in github.com/dqnamo/Chord and follow it to build Chord in a new Paper file.

The agent creates a new file called "Chord" and fills it in. It's about 250 tool calls: expect
around an hour for one agent working alone, or 15–20 minutes if your agent can split the work
across subagents (IMPORT.md says how).

Tested on 16 Dec 2026: a fresh import from this folder matched the original file pixel for
pixel on all 57 artboards, with the same tokens, components, pages and positions.

## What you get

- **37 tokens:** the grayscale and accent (Radix teal) scales, the red danger scale, Inter and
  JetBrains Mono, and radii. Change the 12 `--color-accent-*` tokens to retheme everything.
- **83 components** with props for their variants and states, e.g. a Button with `variant`,
  `size` and `state`, or a Select you can open and fill with your own options.
- **9 pages:** Cover, Foundations (colour, type and shape), then Buttons & Actions, Forms &
  Inputs, Overlays, Navigation, Data Display, Feedback and Layout, with one artboard per
  component showing its variants and states.

## How the components map to the code

Every Paper component draws one part of a component in `components/public/`. Compound
components (e.g. `Select.Root`, `Select.Item`) become a parent and its parts in Paper.

| Source file | Paper components |
| --- | --- |
| `Accordion.tsx` | Accordion, AccordionItem |
| `Alert.tsx` | Alert |
| `AlertDialog.tsx` | AlertDialog |
| `AspectRatio.tsx` | AspectRatio |
| `Autocomplete.tsx` | Autocomplete, AutocompleteItem |
| `Avatar.tsx` | Avatar |
| `Badge.tsx` | Badge |
| `Breadcrumb.tsx` | Breadcrumb, BreadcrumbItem, BreadcrumbSeparator |
| `Button.tsx` | Button |
| `ButtonGroup.tsx` | ButtonGroup, ButtonGroupItem |
| `Card.tsx` | Card |
| `Checkbox.tsx` | Checkbox |
| `CheckboxGroup.tsx` | CheckboxGroup |
| `Collapsible.tsx` | Collapsible |
| `Combobox.tsx` | Combobox, ComboboxItem |
| `ContextMenu.tsx` | ContextMenu (uses MenuItem, MenuSeparator) |
| `Dialog.tsx` | Dialog |
| `Drawer.tsx` | Drawer |
| `DropdownMenu.tsx` | DropdownMenu, MenuItem, MenuGroupLabel, MenuSeparator |
| `Field.tsx` | Field |
| `Fieldset.tsx` | Fieldset |
| `Form.tsx` | Form |
| `HoverCard.tsx` | HoverCard |
| `Input.tsx` | Input |
| `InputGroup.tsx` | InputGroup |
| `InputOTP.tsx` | InputOTP |
| `Item.tsx` | Item |
| `Kbd.tsx` | Kbd |
| `Label.tsx` | Label |
| `Menubar.tsx` | Menubar, MenubarItem, MenubarMenu, MenubarPopup, MenubarSeparator |
| `Meter.tsx` | Meter |
| `NavigationMenu.tsx` | NavigationMenu, NavigationMenuItem, NavigationMenuLink |
| `NumberField.tsx` | NumberField |
| `Pagination.tsx` | Pagination, PaginationEllipsis, PaginationItem, PaginationNext, PaginationPrevious |
| `Popover.tsx` | Popover |
| `Progress.tsx` | Progress |
| `RadioGroup.tsx` | RadioGroup, RadioGroupItem |
| `ScrollArea.tsx` | ScrollArea |
| `Select.tsx` | Select, SelectItem |
| `Separator.tsx` | Separator |
| `Skeleton.tsx` | Skeleton |
| `Slider.tsx` | Slider |
| `Spinner.tsx` | Spinner |
| `Switch.tsx` | Switch |
| `Table.tsx` | Table, TableCell, TableHead, TableRow |
| `Tabs.tsx` | Tabs, TabsTab |
| `TextLink.tsx` | TextLink |
| `Textarea.tsx` | Textarea |
| `Toast.tsx` | Toast |
| `Toggle.tsx` | Toggle |
| `ToggleGroup.tsx` | ToggleGroup |
| `Toolbar.tsx` | Toolbar, ToolbarButton, ToolbarGroup, ToolbarInput, ToolbarLink, ToolbarSeparator |
| `Tooltip.tsx` | Tooltip |

The Paper components are drawings of the code, not the code itself: they render static
states (hover, focus, open, disabled) through props, since Paper components can't hold state
or respond to clicks.

## What's in this folder

| Path | What it is |
| --- | --- |
| `IMPORT.md` | Step-by-step instructions for the agent. |
| `manifest.json` | Components in the order they must be created (`dependsOn`, `level`), and pages in order with their icon, the divider, and each artboard's file, styles, size and position. |
| `tokens.json` | Every design token: name, type, value, description. |
| `components/<Name>.tsx` | Each Paper component's code. Imports of other components use a placeholder, `'paper:components/{{Name}}'`, which the agent swaps for the id Paper gives that component. |
| `pages/<nn>-<page>/<nn>-<artboard>.jsx` | Each artboard's content, with the same placeholder imports. |
| `scripts/resolve.mjs` | Prints a kit file with its placeholders filled in from an `ids.json`. |
| `scripts/check.mjs` | Checks the kit is complete: run `node paper/scripts/check.mjs`. |
| `scripts/build-kit.mjs` | For maintainers: rebuilds the kit from a fresh dump of the Paper file. |

## Known limits

- **Your file is a copy, not a link.** Changes to our Chord file don't reach yours, and the
  components aren't linked to this repo's code.
- **Fonts.** The file uses Inter and JetBrains Mono. Without them installed, Paper shows a
  fallback font.
- **Instance overrides.** One instance in the original had a direct edit (the ContextMenu
  example's position); the kit bakes it into that instance's styles, so it looks the same but
  is a plain style rather than an override.
- **Two extra layers.** In the Textarea artboard, the "Empty" and "Filled" row labels are text
  layers with top padding. Paper writes a padded text element as a frame holding the text, so
  each becomes two layers. They look exactly the same.
- **Copying is on the agent.** Paper's tools take code inline, so the agent copies each file
  into its tool calls. A slip shows up as a broken drawing, which is why IMPORT.md has it
  screenshot as it goes.
- **Ids differ.** Paper gives your file its own component and layer ids, so links to layers in
  our file won't work in yours.

## Updating the kit

When the Paper file changes, dump it again with the Paper MCP into a folder laid out as
`scripts/build-kit.mjs` describes, then run:

```sh
node paper/scripts/build-kit.mjs <dump-folder>
node paper/scripts/check.mjs
```
