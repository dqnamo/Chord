import Button from 'paper:components/{{Button}}';
import DropdownMenu from 'paper:components/{{DropdownMenu}}';
import MenuItem from 'paper:components/{{MenuItem}}';
import MenuSeparator from 'paper:components/{{MenuSeparator}}';
import MenuGroupLabel from 'paper:components/{{MenuGroupLabel}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Overlays
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/DropdownMenu.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    DropdownMenu
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    A list of actions that drops from a button. Compose it from MenuItem, MenuSeparator and MenuGroupLabel.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '6px', height: '280px', justifyContent: 'center' }}>
        <Button label="Options" variant="secondary" />
        <DropdownMenu>
          <MenuItem key="1" label="Edit" />
          <MenuItem key="2" label="Duplicate" />
          <MenuItem key="3" label="Move to…" />
          <MenuSeparator key="4" />
          <MenuItem key="5" label="Delete" />
        </DropdownMenu>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Opens 6px below its trigger, centred, at least 176px wide. A separator sets the destructive action apart.
        </span>
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — Examples" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Examples
  </span>
  <div layer-name="Cell — Grouped" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
    <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '6px', height: '420px', justifyContent: 'center' }}>
      <Button label="Project" variant="secondary" />
      <DropdownMenu style={{ width: 224 }}>
        <MenuGroupLabel key="6" label="Project" />
        <MenuItem key="7" label="Edit" shortcut="⌘E" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
            <path d="M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z" fill="var(--color-grayscale-11)" />
          </svg>} />
        <MenuItem key="8" label="Duplicate" shortcut="⌘D" state="highlighted" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
            <path d="M216,32H88a8,8,0,0,0-8,8V80H40a8,8,0,0,0-8,8V216a8,8,0,0,0,8,8H168a8,8,0,0,0,8-8V176h40a8,8,0,0,0,8-8V40A8,8,0,0,0,216,32ZM160,208H48V96H160Zm48-48H176V88a8,8,0,0,0-8-8H96V48H208Z" fill="var(--color-grayscale-11)" />
          </svg>} />
        <MenuItem key="9" label="Move to…" submenu={true} icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
            <path d="M216,72H130.67L102.930,51.2a16.12,16.12,0,0,0-9.6-3.2H40A16,16,0,0,0,24,64V200a16,16,0,0,0,16,16H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72Zm0,128H40V64H93.33L123.2,86.4A8,8,0,0,0,128,88h88Z" fill="var(--color-grayscale-11)" />
          </svg>} />
        <MenuSeparator key="10" />
        <MenuGroupLabel key="11" label="View" />
        <MenuItem key="12" label="Show archived" checked={true} />
        <MenuItem key="13" label="Compact rows" />
        <MenuSeparator key="14" />
        <MenuItem key="15" label="Delete" state="disabled" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
            <path d="M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z" fill="var(--color-grayscale-9)" />
          </svg>} />
      </DropdownMenu>
    </div>
    <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Grouped, with icons and shortcuts
      </span>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
        Group labels name each section. Items can lead with a 16px icon and trail a shortcut, a check (checkbox and radio items) or a submenu caret.
      </span>
    </div>
  </div>
</div>
</>
