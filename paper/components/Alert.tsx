export default function Alert({
  variant = 'default',
  title = 'Storage almost full',
  description = 'You have used 92% of your available space.',
  showIcon = true,
  icon,
}: {
  /**
   * @option default Default
   * @option accent Accent
   */
  variant?: 'default' | 'accent';
  title?: string;
  description?: string;
  showIcon?: boolean;
  /** Replaces the variant's icon (Warning for default, Info for accent). Use a 16px SVG and set its fill yourself. */
  icon?: JSX.Element;
}) {
  const accent = variant === 'accent';
  const iconFill = accent ? 'var(--color-accent-9)' : 'var(--color-grayscale-9)';
  const defaultIcon = accent ? (
    <svg layer-name="Info icon" width="16" height="16" viewBox="0 0 256 256" style={{ flexShrink: 0 }}>
      <path
        d="M108,84a16,16,0,1,1,16,16A16,16,0,0,1,108,84Zm128,44A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128Zm-72,36.68V132a20,20,0,0,0-20-20,12,12,0,0,0-4,23.32V168a20,20,0,0,0,20,20,12,12,0,0,0,4-23.32Z"
        fill={iconFill}
      />
    </svg>
  ) : (
    <svg layer-name="Warning icon" width="16" height="16" viewBox="0 0 256 256" style={{ flexShrink: 0 }}>
      <path
        d="M240.26,186.1,152.81,34.23h0a28.74,28.74,0,0,0-49.62,0L15.74,186.1a27.45,27.45,0,0,0,0,27.71A28.31,28.31,0,0,0,40.55,228h174.9a28.31,28.31,0,0,0,24.79-14.19A27.45,27.45,0,0,0,240.26,186.1Zm-20.8,15.7a4.46,4.46,0,0,1-4,2.2H40.55a4.46,4.46,0,0,1-4-2.2,3.56,3.56,0,0,1,0-3.73L124,46.2a4.77,4.77,0,0,1,8,0l87.44,151.87A3.56,3.56,0,0,1,219.46,201.8ZM116,136V104a12,12,0,0,1,24,0v32a12,12,0,0,1-24,0Zm28,40a16,16,0,1,1-16-16A16,16,0,0,1,144,176Z"
        fill={iconFill}
      />
    </svg>
  );

  return (
    <div
      layer-name="Alert"
      style={{
        display: 'flex',
        gap: 8,
        width: 384,
        padding: 12,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: accent ? 'var(--color-accent-6)' : 'var(--color-grayscale-3)',
        borderRadius: 'var(--radius-lg)',
        background: accent ? 'var(--color-accent-2)' : 'var(--color-grayscale-2)',
      }}
    >
      {showIcon && (
        <div layer-name="Icon" style={{ display: 'flex', flexShrink: 0, paddingTop: 2 }}>
          {icon ?? defaultIcon}
        </div>
      )}
      <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0, flexGrow: 1 }}>
        <span
          layer-name="Title"
          style={{
            color: 'var(--color-grayscale-12)',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 500,
          }}
        >
          {title}
        </span>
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
      </div>
    </div>
  );
}
