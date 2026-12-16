export default function HoverCard({
  initials = 'DQ',
  name = 'dqnamo',
  subtitle = 'Building chord',
  description = 'Quiet, dense, bordered components on Base UI.',
  side = 'bottom',
  arrow = true,
}: {
  initials?: string;
  name?: string;
  subtitle?: string;
  description?: string;
  /**
   * Which side of the trigger the card sits on. The arrow points back at the trigger.
   * @option bottom Bottom
   * @option top Top
   */
  side?: 'bottom' | 'top';
  arrow?: boolean;
}) {
  const top = side === 'top';
  return (
    <div
      layer-name="Hover card"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: arrow && !top ? 6 : 0,
        paddingBottom: arrow && top ? 6 : 0,
        boxSizing: 'border-box',
      }}
    >
      <div
        layer-name="Popup"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          width: 256,
          padding: 16,
          boxSizing: 'border-box',
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: 'var(--color-grayscale-3)',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--color-grayscale-1)',
          boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 1.5px 6px 0 rgba(0, 0, 0, 0.04)',
        }}
      >
        <div layer-name="Profile" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            layer-name="Avatar"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 40,
              height: 40,
              flexShrink: 0,
              borderRadius: 'var(--radius-full)',
              background: 'var(--color-accent-9)',
            }}
          >
            <span
              layer-name="Initials"
              style={{
                color: 'var(--color-grayscale-0)',
                fontFamily: 'var(--font-sans)',
                fontSize: 14,
                lineHeight: '20px',
                fontWeight: 500,
              }}
            >
              {initials}
            </span>
          </div>
          <div layer-name="Identity" style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <span
              layer-name="Name"
              style={{
                color: 'var(--color-grayscale-12)',
                fontFamily: 'var(--font-sans)',
                fontSize: 14,
                lineHeight: '20px',
                fontWeight: 500,
              }}
            >
              {name}
            </span>
            <span
              layer-name="Subtitle"
              style={{
                color: 'var(--color-grayscale-10)',
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                lineHeight: '16px',
                fontWeight: 400,
              }}
            >
              {subtitle}
            </span>
          </div>
        </div>
        <span
          layer-name="Description"
          style={{
            color: 'var(--color-grayscale-11)',
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 400,
          }}
        >
          {description}
        </span>
      </div>
      {arrow && (
        <svg
          layer-name="Arrow"
          width="14"
          height="7"
          viewBox="0 0 14 7"
          style={{
            position: 'absolute',
            left: 'calc(50% - 7px)',
            top: top ? undefined : 0,
            bottom: top ? 0 : undefined,
            width: 14,
            height: 7,
            overflow: 'visible',
          }}
        >
          <path
            d={top ? 'M0 0L5.59 5.59Q7 7 8.41 5.59L14 0Z' : 'M0 7L5.59 1.41Q7 0 8.41 1.41L14 7Z'}
            fill="var(--color-grayscale-1)"
          />
          <path
            d={top ? 'M0 0L5.59 5.59Q7 7 8.41 5.59L14 0' : 'M0 7L5.59 1.41Q7 0 8.41 1.41L14 7'}
            fill="none"
            stroke="var(--color-grayscale-3)"
            strokeWidth="1"
          />
        </svg>
      )}
    </div>
  );
}
