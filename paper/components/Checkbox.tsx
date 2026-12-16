export default function Checkbox({
  checked = true,
  indeterminate = false,
  state = 'default',
  label = '',
}: {
  checked?: boolean;
  /** Shows a dash instead of a check. Wins over checked. */
  indeterminate?: boolean;
  /**
   * Static interaction state, for showing hover, focus or disabled in designs
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /**
   * Optional Label beside the box (Chord's Label: text-sm, medium, grayscale-11). Leave empty for a bare checkbox.
   * @placeholder Accept terms and conditions
   */
  label?: string;
}) {
  const on = checked || indeterminate;
  const borderColor = on
    ? 'var(--color-accent-9)'
    : state === 'hover'
      ? 'var(--color-grayscale-7)'
      : 'var(--color-grayscale-5)';

  return (
    <div
      layer-name="Checkbox"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <div
        layer-name="Box"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 16,
          height: 16,
          flexShrink: 0,
          boxSizing: 'border-box',
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor,
          borderRadius: 'var(--radius-md)',
          background: on ? 'var(--color-accent-9)' : 'var(--color-grayscale-1)',
          boxShadow: state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
          opacity: state === 'disabled' ? 0.5 : 1,
        }}
      >
        {on && (
          <svg
            layer-name={indeterminate ? 'Minus icon' : 'Check icon'}
            width="12"
            height="12"
            viewBox="0 0 256 256"
            style={{ width: 12, height: 12, flexShrink: 0 }}
          >
            <path
              d={
                indeterminate
                  ? 'M228,128a12,12,0,0,1-12,12H40a12,12,0,0,1,0-24H216A12,12,0,0,1,228,128Z'
                  : 'M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z'
              }
              fill="var(--color-grayscale-1)"
            />
          </svg>
        )}
      </div>
      {label !== '' && (
        <span
          layer-name="Label"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 500,
            color: 'var(--color-grayscale-11)',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
