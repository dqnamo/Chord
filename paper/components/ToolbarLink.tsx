export default function ToolbarLink({
  label = 'Edited 2m ago',
  state = 'default',
}: {
  label?: string;
  /**
   * Static interaction state
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   */
  state?: 'default' | 'hover' | 'focus';
}) {
  return (
    <div
      layer-name="Toolbar link"
      style={{
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 4,
        paddingBottom: 4,
        borderRadius: 'var(--radius-md)',
        boxShadow: state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
      }}
    >
      <span
        layer-name="Label"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          color: state === 'hover' ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-10)',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
