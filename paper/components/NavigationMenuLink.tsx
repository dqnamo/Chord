export default function NavigationMenuLink({
  label = 'Analytics',
  state = 'default',
}: {
  label?: string;
  /**
   * Static interaction state. Hover and focus share the same highlight.
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   */
  state?: 'default' | 'hover' | 'focus';
}) {
  return (
    <div
      layer-name="Navigation link"
      style={{
        display: 'flex',
        alignItems: 'center',
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 6,
        paddingBottom: 6,
        borderRadius: 'var(--radius-md)',
        backgroundColor: state === 'default' ? 'transparent' : 'var(--color-grayscale-3)',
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
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
