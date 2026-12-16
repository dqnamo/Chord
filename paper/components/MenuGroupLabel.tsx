export default function MenuGroupLabel({
  label = 'Actions',
}: {
  label?: string;
}) {
  return (
    <div
      layer-name="Menu group label"
      style={{
        display: 'flex',
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 4,
        paddingBottom: 4,
        boxSizing: 'border-box',
      }}
    >
      <span
        layer-name="Label"
        style={{
          color: 'var(--color-grayscale-10)',
          fontFamily: 'var(--font-mono)',
          fontSize: 10,
          lineHeight: '15px',
          fontWeight: 400,
          letterSpacing: '0.025em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
