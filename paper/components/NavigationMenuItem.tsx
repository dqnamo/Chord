import NavigationMenuLink from 'paper:components/{{NavigationMenuLink}}';
export default function NavigationMenuItem({
  label = 'Products',
  type = 'trigger',
  open = false,
  state = 'default',
  links = [
    <NavigationMenuLink key="analytics" label="Analytics" />,
    <NavigationMenuLink key="automation" label="Automation" />,
    <NavigationMenuLink key="integrations" label="Integrations" />,
  ],
}: {
  label?: string;
  /**
   * A trigger opens a panel of links, a link navigates directly
   * @option trigger Trigger
   * @option link Link
   */
  type?: 'trigger' | 'link';
  /** Shows the panel 6px below the trigger, centered on it, with the caret flipped */
  open?: boolean;
  /**
   * Static interaction state
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   */
  state?: 'default' | 'hover' | 'focus';
  /** NavigationMenuLink instances shown in the open panel */
  links?: JSX.Element[];
}) {
  const isTrigger = type === 'trigger';
  const isOpen = isTrigger && open;
  const highlighted = isOpen || state === 'hover' || (!isTrigger && state === 'focus');
  return (
    <div layer-name="Navigation item" style={{ position: 'relative', display: 'flex' }}>
      <div
        layer-name={isTrigger ? 'Trigger' : 'Link'}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
          paddingLeft: 8,
          paddingRight: 8,
          paddingTop: 4,
          paddingBottom: 4,
          borderRadius: 'var(--radius-md)',
          backgroundColor: highlighted ? 'var(--color-grayscale-3)' : 'transparent',
          boxShadow: isTrigger && state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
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
        {isTrigger && (
          <svg
            layer-name="Caret down icon"
            width="12"
            height="12"
            viewBox="0 0 256 256"
            style={{ width: 12, height: 12, flexShrink: 0, transform: isOpen ? 'rotate(180deg)' : 'none' }}
          >
            <path
              d="M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"
              fill="var(--color-grayscale-11)"
            />
          </svg>
        )}
      </div>
      {isOpen && (
        <div
          layer-name="Positioner"
          style={{ position: 'absolute', left: '50%', top: 'calc(100% + 6px)', transform: 'translateX(-50%)', zIndex: 50 }}
        >
          <div
            layer-name="Popup"
            style={{
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              borderRadius: 'var(--radius-lg)',
              borderStyle: 'solid',
              borderWidth: 1,
              borderColor: 'var(--color-grayscale-3)',
              backgroundColor: 'var(--color-grayscale-1)',
              boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 1.5px 6px 0 rgba(0, 0, 0, 0.04)',
            }}
          >
            <div
              layer-name="Content"
              style={{ display: 'flex', flexDirection: 'column', width: 208, padding: 4, boxSizing: 'border-box' }}
            >
              {links}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
