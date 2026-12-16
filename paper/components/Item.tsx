import Badge from 'paper:components/{{Badge}}';
export default function Item({
  title = 'Annual report.pdf',
  description = '2.4 MB · Updated 2 days ago',
  state = 'default',
  media = (
    <svg layer-name="File text icon" width="18" height="18" viewBox="0 0 256 256" style={{ width: 18, height: 18, flexShrink: 0 }}>
      <path
        d="M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"
        fill="var(--color-grayscale-11)"
      />
    </svg>
  ),
  actions = <Badge label="PDF" variant="secondary" />,
}: {
  title?: string;
  description?: string;
  /**
   * Static interaction state
   * @option default Default
   * @option hover Hover
   */
  state?: 'default' | 'hover';
  /** 18px Phosphor icon (bold) inside the 36px media tile. Set its fill to grayscale-11 yourself. */
  media?: JSX.Element;
  /** Trailing content, e.g. a Badge or a Button */
  actions?: JSX.Element;
}) {
  return (
    <div
      layer-name="Item"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        width: 384,
        padding: 8,
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: state === 'hover' ? 'var(--color-grayscale-2)' : 'transparent',
      }}
    >
      <div
        layer-name="Media"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 36,
          height: 36,
          flexShrink: 0,
          boxSizing: 'border-box',
          borderRadius: 'var(--radius-md)',
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: 'var(--color-grayscale-3)',
          backgroundColor: 'var(--color-grayscale-1)',
        }}
      >
        {media}
      </div>
      <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: 2, flexGrow: 1, flexShrink: 1, flexBasis: 0, minWidth: 0 }}>
        <span
          layer-name="Title"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            color: 'var(--color-grayscale-12)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {title}
        </span>
        <span
          layer-name="Description"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 400,
            color: 'var(--color-grayscale-10)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {description}
        </span>
      </div>
      <div layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        {actions}
      </div>
    </div>
  );
}
