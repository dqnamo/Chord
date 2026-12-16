export default function Slider({
  value = 40,
  state = 'default',
}: {
  /**
   * Position of the thumb, from 0 to 100
   * @min 0
   * @max 100
   * @step 1
   */
  value?: number;
  /**
   * Static interaction state, for showing focus or disabled in designs
   * @option default Default
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'focus' | 'disabled';
}) {
  const pct = Math.min(100, Math.max(0, value));

  return (
    <div
      layer-name="Slider"
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 224,
      }}
    >
      <div
        layer-name="Control"
        style={{
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          height: 16,
        }}
      >
        <div
          layer-name="Track"
          style={{
            position: 'relative',
            display: 'flex',
            width: '100%',
            height: 6,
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
              borderRadius: 'var(--radius-full)',
              background: 'var(--color-accent-9)',
            }}
          />
          <div
            layer-name="Thumb"
            style={{
              position: 'absolute',
              left: `calc(${pct}% - 8px)`,
              top: -5,
              width: 16,
              height: 16,
              boxSizing: 'border-box',
              borderStyle: 'solid',
              borderWidth: 1,
              borderColor: 'var(--color-grayscale-5)',
              borderRadius: 'var(--radius-full)',
              background: 'var(--color-grayscale-1)',
              boxShadow:
                state === 'focus'
                  ? '0 0 0 2px var(--color-accent-4), 2px 2px 4px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.03)'
                  : '2px 2px 4px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.03)',
              opacity: state === 'disabled' ? 0.5 : 1,
            }}
          />
        </div>
      </div>
    </div>
  );
}
