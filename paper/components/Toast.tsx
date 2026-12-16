export default function Toast({
  title = 'Changes saved',
  description = 'Your settings have been updated.',
  actionLabel = '',
  showClose = true,
}: {
  title?: string;
  /** Leave empty to hide the description */
  description?: string;
  /** Optional small action button below the text, e.g. Undo. Leave empty to hide it. */
  actionLabel?: string;
  showClose?: boolean;
}) {
  return (
    <div
      layer-name="Toast"
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        width: 320,
        padding: 12,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-3)',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--color-grayscale-1)',
        boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 1.5px 6px 0 rgba(0, 0, 0, 0.04)',
      }}
    >
      <span
        layer-name="Title"
        style={{
          color: 'var(--color-grayscale-12)',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 500,
          paddingRight: showClose ? 20 : 0,
        }}
      >
        {title}
      </span>
      {description && (
        <span
          layer-name="Description"
          style={{
            color: 'var(--color-grayscale-10)',
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 400,
          }}
        >
          {description}
        </span>
      )}
      {actionLabel && (
        <div layer-name="Action row" style={{ display: 'flex', paddingTop: 4 }}>
          <div
            layer-name="Action"
            style={{
              display: 'flex',
              alignItems: 'center',
              paddingLeft: 8,
              paddingRight: 8,
              paddingTop: 2,
              paddingBottom: 2,
              boxSizing: 'border-box',
              borderStyle: 'solid',
              borderWidth: 1,
              borderColor: 'var(--color-grayscale-3)',
              borderRadius: 'var(--radius-md)',
              background: 'var(--color-grayscale-1)',
            }}
          >
            <span
              layer-name="Action label"
              style={{
                color: 'var(--color-grayscale-11)',
                fontFamily: 'var(--font-sans)',
                fontSize: 12,
                lineHeight: '16px',
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              {actionLabel}
            </span>
          </div>
        </div>
      )}
      {showClose && (
        <div
          layer-name="Close"
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 20,
            height: 20,
            borderRadius: 'var(--radius-md)',
          }}
        >
          <svg layer-name="X icon" width="12" height="12" viewBox="0 0 256 256" style={{ width: 12, height: 12 }}>
            <path
              d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"
              fill="var(--color-grayscale-9)"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
