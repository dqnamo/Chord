export default function Kbd({
  label = 'K',
}: {
  /**
   * Key name or symbol, e.g. ⌘, Shift, Esc
   * @placeholder K
   */
  label?: string;
}) {
  return (
    <div
      layer-name="Kbd"
      style={{
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        paddingLeft: 6,
        paddingRight: 6,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-4)',
        borderRadius: 'var(--radius-md)',
        background: 'var(--color-grayscale-1)',
      }}
    >
      <span
        layer-name="Key"
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          lineHeight: '20px',
          fontWeight: 400,
          color: 'var(--color-grayscale-11)',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
