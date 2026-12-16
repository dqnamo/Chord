export default function PaginationNext({
  label = 'Next',
  state = 'default',
}: {
  /** Leave empty for an icon-only button */
  label?: string;
  /**
   * Static interaction state
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
}) {
  const hover = state === 'hover';
  return (
    <div
      layer-name="Next"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        height: 32,
        minWidth: 32,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-lg)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: hover ? 'var(--color-grayscale-4)' : 'var(--color-grayscale-3)',
        backgroundColor: hover ? 'var(--color-grayscale-2)' : 'var(--color-grayscale-0)',
        boxShadow: state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
        opacity: state === 'disabled' ? 0.5 : 1,
      }}
    >
      {label !== '' && (
        <span
          layer-name="Label"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 500,
            color: 'var(--color-grayscale-11)',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      )}
      <svg layer-name="Caret right icon" width="14" height="14" viewBox="0 0 256 256" style={{ width: 14, height: 14, flexShrink: 0 }}>
        <path
          d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"
          fill="var(--color-grayscale-11)"
        />
      </svg>
    </div>
  );
}
