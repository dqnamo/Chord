export default function TabsTab({
  label = 'Overview',
  active = false,
}: {
  label?: string;
  /** The selected tab: darker text with the indicator behind it */
  active?: boolean;
}) {
  return (
    <div
      layer-name={active ? 'Tab (active)' : 'Tab'}
      style={{ position: 'relative', display: 'flex', alignItems: 'center', paddingLeft: 8, paddingRight: 8, paddingTop: 4, paddingBottom: 4 }}
    >
      {active && (
        <div
          layer-name="Indicator"
          style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-grayscale-3)' }}
        />
      )}
      <span
        layer-name="Label"
        style={{
          position: 'relative',
          fontFamily: 'var(--font-sans)',
          fontSize: 12,
          lineHeight: '16px',
          fontWeight: 400,
          color: active ? 'var(--color-grayscale-11)' : 'var(--color-grayscale-10)',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
