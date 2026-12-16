export default function TableCell({
  label = 'INV-001',
}: {
  label?: string;
}) {
  return (
    <div
      layer-name="TableCell"
      style={{
        display: 'flex',
        alignItems: 'center',
        flex: '1 1 0px',
        minWidth: 0,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 6,
        paddingBottom: 6,
      }}
    >
      <span
        layer-name="Label"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          color: 'var(--color-grayscale-11)',
        }}
      >
        {label}
      </span>
    </div>
  );
}
