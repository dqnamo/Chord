export default function MenuSeparator() {
  return (
    <div
      layer-name="Menu separator"
      style={{
        display: 'flex',
        flexDirection: 'column',
        paddingTop: 4,
        paddingBottom: 4,
        width: '100%',
        minWidth: 32,
        boxSizing: 'border-box',
      }}
    >
      <div layer-name="Line" style={{ height: 1, width: '100%', background: 'var(--color-grayscale-3)' }} />
    </div>
  );
}
