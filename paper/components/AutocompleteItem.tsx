export default function AutocompleteItem({
  label = 'documentation',
  highlighted = false,
  style,
}: {
  label?: string;
  /** Pointer or keyboard highlight: darker text on a grayscale-3 fill */
  highlighted?: boolean;
  style?: React.CSSProperties;
}) {
  return (
    <div
      layer-name="Autocomplete item"
      style={{
        display: 'flex',
        alignItems: 'center',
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
          color: highlighted ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-11)',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          whiteSpace: 'nowrap',
          userSelect: 'none',
        }}
      >
        {label}
      </span>
    </div>
  );
}
