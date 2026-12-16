export default function SelectItem({
  label = 'Apple',
  selected = false,
  highlighted = false,
  disabled = false,
  style,
}: {
  label?: string;
  /** Shows the check indicator */
  selected?: boolean;
  /** Pointer or keyboard highlight */
  highlighted?: boolean;
  disabled?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      layer-name="Select item"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        width: 176,
        paddingTop: 4,
        paddingBottom: 4,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-md)',
        backgroundColor: highlighted ? 'var(--color-grayscale-3)' : 'transparent',
        opacity: disabled ? 0.5 : 1,
        ...style,
      }}
    >
      <span
        layer-name="Item text"
        style={{
          color: 'var(--color-grayscale-12)',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
      {selected && (
        <svg layer-name="Check icon" width="14" height="14" viewBox="0 0 256 256" style={{ display: 'block', width: 14, height: 14, flexShrink: 0 }}>
          <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" fill="var(--color-accent-9)" />
        </svg>
      )}
    </div>
  );
}
