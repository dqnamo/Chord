import MenubarItem from 'paper:components/{{MenubarItem}}';
import MenubarSeparator from 'paper:components/{{MenubarSeparator}}';
import MenubarPopup from 'paper:components/{{MenubarPopup}}';
export default function MenubarMenu({
  label = 'File',
  open = false,
  state = 'default',
  items = [
    <MenubarItem key="new" label="New File" />,
    <MenubarItem key="open" label="Open…" />,
    <MenubarSeparator key="sep" />,
    <MenubarItem key="save" label="Save" />,
  ],
}: {
  label?: string;
  /** Shows the menu's popup 6px below the trigger, aligned to its start */
  open?: boolean;
  /**
   * Static interaction state of the trigger
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   */
  state?: 'default' | 'hover' | 'focus';
  /** MenubarItem and MenubarSeparator instances shown when open */
  items?: JSX.Element[];
}) {
  const active = open || state === 'hover';
  return (
    <div layer-name="Menubar menu" style={{ position: 'relative', display: 'flex' }}>
      <div
        layer-name="Trigger"
        style={{
          display: 'flex',
          alignItems: 'center',
          paddingLeft: 8,
          paddingRight: 8,
          paddingTop: 4,
          paddingBottom: 4,
          borderRadius: 'var(--radius-md)',
          backgroundColor: active ? 'var(--color-grayscale-3)' : 'transparent',
          boxShadow: state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
        }}
      >
        <span
          layer-name="Label"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            color: 'var(--color-grayscale-11)',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      </div>
      {open && (
        <div layer-name="Positioner" style={{ position: 'absolute', left: 0, top: 'calc(100% + 6px)', zIndex: 50 }}>
          <MenubarPopup>{items}</MenubarPopup>
        </div>
      )}
    </div>
  );
}
