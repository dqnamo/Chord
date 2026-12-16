export default function Button({
  label = 'Button',
  variant = 'primary',
  state = 'default',
  icon,
}: {
  label?: string;
  /**
   * @option primary Primary
   * @option secondary Secondary
   */
  variant?: 'primary' | 'secondary';
  /**
   * Static interaction state, for showing hover, focus or disabled in designs
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** Leading icon. Use a 16px SVG and set its stroke or fill color yourself. */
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

  return (
    <div
      layer-name="Button"
      style={{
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
        borderLeftWidth: 1,
        borderRightWidth: 1,
        borderBottomWidth: 2,
        borderRadius: 'var(--radius-lg)',
        background,
        opacity: state === 'disabled' ? 0.5 : 1,
        outline: state === 'focus' ? '2px solid var(--color-accent-8)' : 'none',
        outlineOffset: 2,
      }}
    >
      {icon}
      <span
        layer-name="Label"
        style={{
          color,
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 500,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
