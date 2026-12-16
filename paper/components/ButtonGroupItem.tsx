export default function ButtonGroupItem({
  label = 'Day',
  position = 'first',
  variant = 'secondary',
  state = 'default',
  icon,
}: {
  /** Leave empty for an icon-only segment */
  label?: string;
  /**
   * Where the segment sits in the group. Only the outer corners are rounded, and inner segments share one border.
   * @option first First
   * @option middle Middle
   * @option last Last
   */
  position?: 'first' | 'middle' | 'last';
  /**
   * @option primary Primary
   * @option secondary Secondary
   */
  variant?: 'primary' | 'secondary';
  /**
   * Static interaction state
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** Leading icon. Use a 16px SVG and set its fill yourself: grayscale-12 on secondary, grayscale-0 on primary. */
  icon?: JSX.Element;
}) {
  const hover = state === 'hover';
  const primary = variant === 'primary';
  const background = primary
    ? hover ? 'var(--color-grayscale-11)' : 'var(--color-grayscale-12)'
    : hover ? 'var(--color-grayscale-3)' : 'var(--color-grayscale-0)';
  const borderColor = primary
    ? hover ? 'var(--color-grayscale-11)' : 'var(--color-grayscale-12)'
    : 'var(--color-grayscale-5)';
  const color = primary ? 'var(--color-grayscale-0)' : 'var(--color-grayscale-12)';
  const radius = 'var(--radius-lg)';
  const first = position === 'first';
  const last = position === 'last';
  return (
    <div
      layer-name="Button group item"
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        height: 32,
        paddingLeft: 12,
        paddingRight: 12,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderColor,
        borderTopWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 2,
        borderLeftWidth: first ? 1 : 0,
        borderTopLeftRadius: first ? radius : 0,
        borderBottomLeftRadius: first ? radius : 0,
        borderTopRightRadius: last ? radius : 0,
        borderBottomRightRadius: last ? radius : 0,
        background,
        opacity: state === 'disabled' ? 0.5 : 1,
        outline: state === 'focus' ? '2px solid var(--color-accent-8)' : 'none',
        outlineOffset: 2,
        zIndex: state === 'focus' ? 1 : 0,
      }}
    >
      {icon}
      {label !== '' && (
        <span
          layer-name="Label"
          style={{ color, fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, whiteSpace: 'nowrap' }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
