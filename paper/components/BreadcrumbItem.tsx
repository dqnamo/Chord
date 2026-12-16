export default function BreadcrumbItem({
  label = 'Components',
  current = false,
  state = 'default',
}: {
  label?: string;
  /** The page you're on: medium weight, darkest text, not a link */
  current?: boolean;
  /**
   * Static interaction state for links
   * @option default Default
   * @option hover Hover
   */
  state?: 'default' | 'hover';
}) {
  const color = current || state === 'hover' ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-10)';
  return (
    <div
      layer-name={current ? 'Breadcrumb page' : 'Breadcrumb link'}
      style={{ display: 'flex', alignItems: 'center', gap: 6 }}
    >
      <span
        layer-name="Label"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: current ? 500 : 400,
          color,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
