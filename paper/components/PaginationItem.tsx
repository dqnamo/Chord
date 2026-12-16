export default function PaginationItem({
  label = '1',
  active = false,
  state = 'default',
}: {
  label?: string;
  /** The current page: filled with the accent color */
  active?: boolean;
  /**
   * Static interaction state
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   */
  state?: 'default' | 'hover' | 'focus';
}) {
  const hover = state === 'hover';
  const background = active
    ? hover ? 'var(--color-accent-10)' : 'var(--color-accent-9)'
    : hover ? 'var(--color-grayscale-2)' : 'var(--color-grayscale-0)';
  const borderColor = active
    ? 'var(--color-accent-9)'
    : hover ? 'var(--color-grayscale-4)' : 'var(--color-grayscale-3)';
  return (
    <div
      layer-name={active ? 'Page (current)' : 'Page'}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 4,
        height: 32,
        minWidth: 32,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-lg)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor,
        backgroundColor: background,
        boxShadow: state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
      }}
    >
      <span
        layer-name="Label"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 500,
          color: active ? 'var(--color-grayscale-0)' : 'var(--color-grayscale-11)',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
