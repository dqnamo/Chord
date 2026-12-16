export default function MenuItem({
  label = 'Edit',
  shortcut = '',
  state = 'default',
  checked = false,
  submenu = false,
  icon,
}: {
  label?: string;
  /** Optional trailing keyboard shortcut, e.g. ⌘D. Leave empty to hide. */
  shortcut?: string;
  /**
   * Static interaction state, for showing hover or keyboard focus in designs
   * @option default Default
   * @option highlighted Highlighted
   * @option disabled Disabled
   */
  state?: 'default' | 'highlighted' | 'disabled';
  /** Shows the accent check indicator used by checkbox and radio items */
  checked?: boolean;
  /** Shows a trailing caret, as on a submenu trigger */
  submenu?: boolean;
  /** Leading icon. Use a 16px SVG and set its fill color yourself (grayscale-11, or grayscale-9 when disabled). */
  icon?: JSX.Element;
}) {
  const disabled = state === 'disabled';
  const highlighted = state === 'highlighted';
  const textColor = disabled ? 'var(--color-grayscale-9)' : 'var(--color-grayscale-11)';

  return (
    <div
      layer-name="Menu item"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 4,
        paddingBottom: 4,
        borderRadius: 'var(--radius-md)',
        background: highlighted ? 'var(--color-grayscale-3)' : 'transparent',
        boxSizing: 'border-box',
      }}
    >
      {icon}
      <span
        layer-name="Label"
        style={{
          flexGrow: 1,
          color: textColor,
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
      {shortcut && (
        <span
          layer-name="Shortcut"
          style={{
            color: 'var(--color-grayscale-9)',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 400,
            whiteSpace: 'nowrap',
          }}
        >
          {shortcut}
        </span>
      )}
      {checked && (
        <svg layer-name="Check indicator" width="14" height="14" viewBox="0 0 256 256" style={{ flexShrink: 0 }}>
          <path
            d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"
            fill={disabled ? 'var(--color-grayscale-9)' : 'var(--color-accent-9)'}
          />
        </svg>
      )}
      {submenu && (
        <svg layer-name="Submenu caret" width="12" height="12" viewBox="0 0 256 256" style={{ flexShrink: 0 }}>
          <path
            d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"
            fill="var(--color-grayscale-9)"
          />
        </svg>
      )}
    </div>
  );
}
