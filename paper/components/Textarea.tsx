export default function Textarea({
  placeholder = "Tell us what's on your mind...",
  value = '',
  rows = 4,
  state = 'default',
  style,
}: {
  /** Shown in grayscale-9 while value is empty */
  placeholder?: string;
  /** Typed text. Leave empty to show the placeholder. */
  value?: string;
  /**
   * Visible lines of text (20px each). Never shorter than 64px.
   * @min 1
   * @max 20
   * @step 1
   */
  rows?: number;
  /**
   * Static interaction state, for showing hover, focus or disabled in designs
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  style?: React.CSSProperties;
}) {
  const focus = state === 'focus';
  const borderColor = focus
    ? 'var(--color-accent-8)'
    : state === 'hover'
      ? 'var(--color-grayscale-5)'
      : 'var(--color-grayscale-4)';
  const hasValue = value !== '';

  return (
    <div
      layer-name="Textarea"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        width: 256,
        height: Math.max(64, rows * 20 + 14),
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor,
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--color-grayscale-1)',
        boxShadow: focus ? '0 0 0 2px var(--color-accent-4)' : 'none',
        opacity: state === 'disabled' ? 0.5 : 1,
        overflow: 'hidden',
        ...style,
      }}
    >
      <span
        layer-name={hasValue ? 'Value' : 'Placeholder'}
        style={{
          color: hasValue ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-9)',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          whiteSpace: 'pre-wrap',
        }}
      >
        {hasValue ? value : placeholder}
      </span>
      <svg
        layer-name="Resize handle"
        width="8"
        height="8"
        viewBox="0 0 8 8"
        style={{ position: 'absolute', right: 3, bottom: 3, width: 8, height: 8 }}
      >
        <path d="M7.5 1.5L1.5 7.5M7.5 5L5 7.5" stroke="var(--color-grayscale-8)" strokeWidth="1" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}
