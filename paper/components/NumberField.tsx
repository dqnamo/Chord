export default function NumberField({
  value = 1,
  min = 0,
  max = 100,
  state = 'default',
}: {
  value?: number;
  /** Decrement is disabled at or below this value */
  min?: number;
  /** Increment is disabled at or above this value */
  max?: number;
  /**
   * Static interaction state. Hover shows the pointer over the increment button.
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
}) {
  const focus = state === 'focus';
  const disabled = state === 'disabled';
  const decDisabled = disabled || value <= min;
  const incDisabled = disabled || value >= max;
  const button = (side: 'left' | 'right', off: boolean, hover: boolean) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    flexShrink: 0,
    boxSizing: 'border-box',
    borderStyle: 'solid',
    borderColor: 'var(--color-grayscale-4)',
    borderTopWidth: 0,
    borderBottomWidth: 0,
    borderLeftWidth: side === 'right' ? 1 : 0,
    borderRightWidth: side === 'left' ? 1 : 0,
    backgroundColor: hover && !off ? 'var(--color-grayscale-2)' : 'transparent',
    opacity: off ? 0.5 : 1,
  });

  return (
    <div
      layer-name="Number field"
      style={{
        display: 'flex',
        alignItems: 'stretch',
        height: 28,
        width: 'fit-content',
        boxSizing: 'border-box',
        overflow: 'hidden',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: focus ? 'var(--color-accent-8)' : 'var(--color-grayscale-4)',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--color-grayscale-1)',
        boxShadow: focus ? '0 0 0 2px var(--color-accent-4)' : 'none',
      }}
    >
      <div layer-name="Decrement" style={button('left', decDisabled, false)}>
        <svg layer-name="Minus icon" width="14" height="14" viewBox="0 0 256 256" style={{ display: 'block', width: 14, height: 14 }}>
          <path d="M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z" fill="var(--color-grayscale-11)" />
        </svg>
      </div>
      <div
        layer-name="Input"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 56,
          flexShrink: 0,
          paddingLeft: 8,
          paddingRight: 8,
          boxSizing: 'border-box',
        }}
      >
        <span
          layer-name="Value"
          style={{
            color: 'var(--color-grayscale-12)',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            fontVariantNumeric: 'tabular-nums',
            textAlign: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          {String(value)}
        </span>
      </div>
      <div layer-name="Increment" style={button('right', incDisabled, state === 'hover')}>
        <svg layer-name="Plus icon" width="14" height="14" viewBox="0 0 256 256" style={{ display: 'block', width: 14, height: 14 }}>
          <path d="M228,128a12,12,0,0,1-12,12H140v76a12,12,0,0,1-24,0V140H40a12,12,0,0,1,0-24h76V40a12,12,0,0,1,24,0v76h76A12,12,0,0,1,228,128Z" fill="var(--color-grayscale-11)" />
        </svg>
      </div>
    </div>
  );
}
