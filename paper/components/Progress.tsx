export default function Progress({
  value = 60,
  label = 'Uploading',
  showValue = true,
}: {
  /**
   * Percent complete
   * @min 0
   * @max 100
   * @step 1
   * @unit %
   */
  value?: number;
  /** Leave empty to hide the label */
  label?: string;
  /** Shows the formatted percentage on the right */
  showValue?: boolean;
}) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      layer-name="Progress"
      style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 256, boxSizing: 'border-box' }}
    >
      {(label || showValue) && (
        <div
          layer-name="Header"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}
        >
          <span
            layer-name="Label"
            style={{
              color: 'var(--color-grayscale-11)',
              fontFamily: 'var(--font-sans)',
              fontSize: 12,
              lineHeight: '16px',
              fontWeight: 500,
            }}
          >
            {label}
          </span>
          {showValue && (
            <span
              layer-name="Value"
              style={{
                color: 'var(--color-grayscale-10)',
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                lineHeight: '16px',
                fontWeight: 400,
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
          style={{ width: `${pct}%`, height: '100%', flexShrink: 0, background: 'var(--color-accent-9)' }}
        />
      </div>
    </div>
  );
}
