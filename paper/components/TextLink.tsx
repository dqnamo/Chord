export default function TextLink({
  label = 'Text Link',
  state = 'default',
}: {
  label?: string;
  /**
   * Static interaction state. Hover deepens the tint and nudges the arrow 2px right.
   * @option default Default
   * @option hover Hover
   */
  state?: 'default' | 'hover';
}) {
  const hover = state === 'hover';
  const color = hover ? 'var(--color-accent-10)' : 'var(--color-accent-9)';
  return (
    <div
      layer-name="Text link"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        width: 'fit-content',
        backgroundColor: hover ? 'var(--color-accent-3)' : 'var(--color-accent-2)',
      }}
    >
      <span
        layer-name="Label"
        style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '12px', fontWeight: 400, color, whiteSpace: 'nowrap' }}
      >
        {label}
      </span>
      <svg
        layer-name="Arrow right icon"
        width="11"
        height="11"
        viewBox="0 0 256 256"
        style={{ width: 11, height: 11, flexShrink: 0, transform: hover ? 'translateX(2px)' : 'none' }}
      >
        <path
          d="M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"
          fill={color}
        />
      </svg>
    </div>
  );
}
