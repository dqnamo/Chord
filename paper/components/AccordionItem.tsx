export default function AccordionItem({
  title = 'Is it accessible?',
  content = 'Yes. It follows the WAI-ARIA disclosure pattern out of the box.',
  open = true,
}: {
  title?: string;
  /** Panel text, shown when open */
  content?: string;
  open?: boolean;
}) {
  return (
    <div
      layer-name="AccordionItem"
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        boxSizing: 'border-box',
        borderBottomStyle: 'solid',
        borderBottomWidth: 1,
        borderBottomColor: 'var(--color-grayscale-3)',
      }}
    >
      <div
        layer-name="Trigger"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          width: '100%',
          paddingTop: 8,
          paddingBottom: 8,
        }}
      >
        <span
          layer-name="Title"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            color: 'var(--color-grayscale-12)',
          }}
        >
          {title}
        </span>
        <svg
          layer-name="Caret icon"
          width="14"
          height="14"
          viewBox="0 0 256 256"
          style={{ width: 14, height: 14, flexShrink: 0 }}
        >
          <path
            d={
              open
                ? 'M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z'
                : 'M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z'
            }
            fill="var(--color-grayscale-10)"
          />
        </svg>
      </div>
      {open && (
        <div
          layer-name="Panel"
          style={{
            paddingBottom: 8,
          }}
        >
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
