import MenuItem from 'paper:components/{{MenuItem}}';
import MenuGroupLabel from 'paper:components/{{MenuGroupLabel}}';
import MenuSeparator from 'paper:components/{{MenuSeparator}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Overlays
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/DropdownMenu.tsx · ContextMenu.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    MenuItem
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    The shared row, separator and group label behind every Chord menu. Drop them into a DropdownMenu or ContextMenu to build any list.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Item" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <MenuItem label="Edit" style={{ width: 176 }} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Item
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A 28px row with a 14px label. Stretches to the menu's width.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Icon and shortcut" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <MenuItem label="Duplicate" shortcut="⌘D" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
            <path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" fill="var(--color-grayscale-11)" />
          </svg>} style={{ width: 176 }} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Icon and shortcut
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Lead with a 16px icon in the icon slot; trail a shortcut in mono.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Checked" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <MenuItem label="Show archived" checked={true} style={{ width: 176 }} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Checkbox and radio item
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Checked items show an accent indicator at the trailing edge.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Submenu" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <MenuItem label="Move to…" submenu={true} style={{ width: 176 }} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Submenu trigger
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A caret marks an item that opens a nested menu. Highlight it while open.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Group label" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <MenuGroupLabel label="Project" style={{ width: 176 }} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          MenuGroupLabel
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A 10px mono, uppercase heading that names a group of items.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Separator" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <MenuSeparator style={{ width: 176 }} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          MenuSeparator
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A 1px rule with 4px above and below, between groups of items.
        </span>
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — States" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    States
  </span>
  <div layer-name="Stage" style={{ backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexDirection: 'column', gap: '24px', padding: '40px' }}>
    <div layer-name="Row — Column labels" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ display: 'inline-block', flexShrink: '0', width: '160px' }} />
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '224px' }}>
        Default
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '224px' }}>
        Highlighted
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '224px' }}>
        Disabled
      </span>
    </div>
    <div layer-name="Row — Item" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '160px' }}>
        Item
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '224px' }}>
        <MenuItem label="Edit" style={{ width: 176 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '224px' }}>
        <MenuItem label="Edit" state="highlighted" style={{ width: 176 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '224px' }}>
        <MenuItem label="Edit" state="disabled" style={{ width: 176 }} />
      </div>
    </div>
    <div layer-name="Row — Checked" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '160px' }}>
        Checked
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '224px' }}>
        <MenuItem label="Show archived" checked={true} style={{ width: 176 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '224px' }}>
        <MenuItem label="Show archived" state="highlighted" checked={true} style={{ width: 176 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '224px' }}>
        <MenuItem label="Show archived" state="disabled" checked={true} style={{ width: 176 }} />
      </div>
    </div>
  </div>
</div>
</>
