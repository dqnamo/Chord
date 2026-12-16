export default function TableHead({
  label = 'Invoice',
}: {
  label?: string;
}) {
  return (
    <div
      layer-name="TableHead"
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
          fontSize: 12,
          lineHeight: '16px',
          fontWeight: 500,
          color: 'var(--color-grayscale-10)',
          textAlign: 'left',
        }}
      >
        {label}
      </span>
    </div>
  );
}
