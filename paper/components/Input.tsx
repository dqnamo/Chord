export default function Input({
  placeholder = 'you@example.com',
  value = '',
  state = 'default',
  invalid = false,
  style,
}: {
  /** Shown in grayscale-9 while value is empty */
  placeholder?: string;
  /** Typed text. Leave empty to show the placeholder. */
  value?: string;
  /**
   * Static interaction state, for showing hover, focus or disabled in designs
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** Error styling (red border and focus ring). Set when used as a Field control that failed validation. */
  invalid?: boolean;
  style?: React.CSSProperties;
}) {
  const focus = state === 'focus';
  const borderColor = invalid
    ? 'var(--color-red-8)'
    : focus
      ? 'var(--color-accent-8)'
      : state === 'hover'
        ? 'var(--color-grayscale-5)'
        : 'var(--color-grayscale-4)';
  const hasValue = value !== '';

  return (
    <div
      layer-name="Input"
      style={{
        display: 'flex',
        alignItems: 'center',
        width: 224,
        height: 28,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor,
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--color-grayscale-1)',
        boxShadow: focus
          ? `0 0 0 2px ${invalid ? 'var(--color-red-4)' : 'var(--color-accent-4)'}`
          : 'none',
        opacity: state === 'disabled' ? 0.5 : 1,
        overflow: 'hidden',
        ...style,
      }}
    >
      <span
        layer-name={hasValue ? 'Value' : 'Placeholder'}
        style={{
          flexGrow: 1,
          minWidth: 0,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          color: hasValue ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-9)',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
        }}
      >
        {hasValue ? value : placeholder}
      </span>
    </div>
  );
}
