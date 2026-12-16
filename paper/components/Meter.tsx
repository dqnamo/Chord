export default function Meter({
  value = 72,
  label = 'Storage',
  showValue = true,
}: {
  /**
   * How full the meter is, from 0 to 100. Shown as a percentage.
   * @min 0
   * @max 100
   * @step 1
   */
  value?: number;
  /** Text above the bar. Empty it and turn off showValue for a bare bar. */
  label?: string;
  /** Shows the value as a percentage, right-aligned above the bar */
  showValue?: boolean;
}) {
  const pct = Math.min(100, Math.max(0, value));
  const showHeader = label !== '' || showValue;

  return (
    <div
      layer-name="Meter"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        width: 256,
      }}
    >
      {showHeader && (
        <div
          layer-name="Header"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <span
            layer-name="Label"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 12,
              lineHeight: '16px',
              fontWeight: 500,
              color: 'var(--color-grayscale-11)',
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </span>
          {showValue && (
            <span
              layer-name="Value"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                lineHeight: '16px',
                fontWeight: 400,
                color: 'var(--color-grayscale-10)',
                whiteSpace: 'nowrap',
              }}
            >
              {`${Math.round(pct)}%`}
            </span>
          )}
        </div>
      )}
      <div
        layer-name="Track"
        style={{
          display: 'flex',
          width: '100%',
          height: 6,
          overflow: 'hidden',
          borderRadius: 'var(--radius-full)',
          background: 'var(--color-grayscale-4)',
        }}
      >
        <div
          layer-name="Indicator"
          style={{
            width: `${pct}%`,
            height: '100%',
            flexShrink: 0,
            background: 'var(--color-accent-9)',
          }}
        />
      </div>
    </div>
  );
}
