export default function Tooltip({
  label = 'Sync everything instantly',
  side = 'top',
  arrow = true,
}: {
  label?: string;
  /**
   * Which side of the trigger the tooltip sits on. The arrow points back at the trigger.
   * @option top Top
   * @option bottom Bottom
   */
  side?: 'top' | 'bottom';
  arrow?: boolean;
}) {
  const top = side === 'top';
  return (
    <div
      layer-name="Tooltip"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: arrow && !top ? 5 : 0,
        paddingBottom: arrow && top ? 5 : 0,
        boxSizing: 'border-box',
      }}
    >
      <div
        layer-name="Popup"
        style={{
          display: 'flex',
          paddingLeft: 8,
          paddingRight: 8,
          paddingTop: 4,
          paddingBottom: 4,
          borderRadius: 'var(--radius-md)',
          background: 'var(--color-grayscale-12)',
          boxSizing: 'border-box',
        }}
      >
        <span
          layer-name="Label"
          style={{
            color: 'var(--color-grayscale-1)',
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 400,
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      </div>
      {arrow && (
        <svg
          layer-name="Arrow"
          width="12"
          height="6"
          viewBox="0 0 12 6"
          style={{
            position: 'absolute',
            left: 'calc(50% - 6px)',
            top: top ? undefined : 0,
            bottom: top ? 0 : undefined,
            width: 12,
            height: 6,
          }}
        >
          <path
            d={top ? 'M0 0L4.59 4.59Q6 6 7.41 4.59L12 0Z' : 'M0 6L4.59 1.41Q6 0 7.41 1.41L12 6Z'}
            fill="var(--color-grayscale-12)"
          />
        </svg>
      )}
    </div>
  );
}
