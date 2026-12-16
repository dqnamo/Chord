export default function ToolbarInput({
  value = '',
  placeholder = 'Search…',
  state = 'default',
}: {
  /** Leave empty to show the placeholder */
  value?: string;
  placeholder?: string;
  /**
   * Static interaction state
   * @option default Default
   * @option focus Focus
   */
  state?: 'default' | 'focus';
}) {
  const focus = state === 'focus';
  const empty = value === '';
  return (
    <div
      layer-name="Toolbar input"
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 28,
        width: 160,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        overflow: 'hidden',
        borderRadius: 'var(--radius-md)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: focus ? 'var(--color-accent-8)' : 'var(--color-grayscale-3)',
        backgroundColor: 'var(--color-grayscale-1)',
        boxShadow: focus ? '0 0 0 2px var(--color-accent-4)' : 'none',
      }}
    >
      <span
        layer-name={empty ? 'Placeholder' : 'Value'}
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          color: empty ? 'var(--color-grayscale-9)' : 'var(--color-grayscale-12)',
          whiteSpace: 'nowrap',
        }}
      >
        {empty ? placeholder : value}
      </span>
    </div>
  );
}
