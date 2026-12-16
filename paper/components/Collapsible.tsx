export default function Collapsible({
  trigger = 'Show details',
  content = 'Chord components are copy-paste primitives built on Base UI, so you own every line.',
  open = true,
}: {
  /** Trigger text */
  trigger?: string;
  /** Panel text, shown when open */
  content?: string;
  open?: boolean;
}) {
  return (
    <div
      layer-name="Collapsible"
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 256,
      }}
    >
      <div
        layer-name="Trigger"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 4,
        }}
      >
        <span
          layer-name="Trigger label"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            color: 'var(--color-grayscale-12)',
            whiteSpace: 'nowrap',
          }}
        >
          {trigger}
        </span>
      </div>
      {open && (
        <div layer-name="Panel" style={{ display: 'flex', flexDirection: 'column', paddingTop: 8 }}>
          <p
            layer-name="Content"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 14,
              lineHeight: '20px',
              fontWeight: 400,
              color: 'var(--color-grayscale-10)',
            }}
          >
            {content}
          </p>
        </div>
      )}
    </div>
  );
}
