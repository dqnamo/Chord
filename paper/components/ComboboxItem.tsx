export default function ComboboxItem({
  label = 'Astro',
  selected = false,
  highlighted = false,
  style,
}: {
  label?: string;
  /** Darker text and the check indicator */
  selected?: boolean;
  /** Pointer or keyboard highlight: darker text on a grayscale-3 fill */
  highlighted?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      layer-name="Combobox item"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        width: 248,
        paddingTop: 4,
        paddingBottom: 4,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-md)',
        backgroundColor: highlighted ? 'var(--color-grayscale-3)' : 'transparent',
        ...style,
      }}
    >
      <span
        layer-name="Item text"
        style={{
          minWidth: 0,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          color: highlighted || selected ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-11)',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          userSelect: 'none',
        }}
      >
        {label}
      </span>
      {selected && (
        <svg layer-name="Check icon" width="13" height="13" viewBox="0 0 256 256" style={{ display: 'block', width: 13, height: 13, flexShrink: 0 }}>
          <path d="M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z" fill="var(--color-accent-9)" />
        </svg>
      )}
    </div>
  );
}
