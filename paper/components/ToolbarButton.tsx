export default function ToolbarButton({
  label = 'Format',
  pressed = false,
  state = 'default',
  icon,
}: {
  /** Leave empty for an icon-only button */
  label?: string;
  /** Toggled on, e.g. Bold while bold is applied */
  pressed?: boolean;
  /**
   * Static interaction state
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** 15px Phosphor icon (bold). Set its fill yourself: grayscale-11, grayscale-12 when pressed, grayscale-9 when disabled. */
  icon?: JSX.Element;
}) {
  const disabled = state === 'disabled';
  const color = disabled
    ? 'var(--color-grayscale-9)'
    : pressed ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-11)';
  const highlighted = !disabled && (pressed || state === 'hover');
  return (
    <div
      layer-name="Toolbar button"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        height: 28,
        minWidth: 28,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-md)',
        backgroundColor: highlighted ? 'var(--color-grayscale-3)' : 'transparent',
        boxShadow: state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
      }}
    >
      {icon}
      {label !== '' && (
        <span
          layer-name="Label"
          style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 400, color, whiteSpace: 'nowrap' }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
