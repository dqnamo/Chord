export default function RadioGroupItem({
  checked = true,
  state = 'default',
  label = 'Standard',
}: {
  checked?: boolean;
  /**
   * Static interaction state, for showing hover, focus or disabled in designs
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /**
   * Label beside the radio (Chord's Label: text-sm, medium, grayscale-11). Leave empty for a bare radio.
   * @placeholder Standard
   */
  label?: string;
}) {
  const borderColor = checked
    ? 'var(--color-accent-9)'
    : state === 'hover'
      ? 'var(--color-grayscale-7)'
      : 'var(--color-grayscale-5)';

  return (
    <div
      layer-name="RadioGroupItem"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <div
        layer-name="Radio"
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
          borderRadius: 'var(--radius-full)',
          background: 'var(--color-grayscale-1)',
          boxShadow: state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
          opacity: state === 'disabled' ? 0.5 : 1,
        }}
      >
        {checked && (
          <div
            layer-name="Indicator"
            style={{
              width: 8,
              height: 8,
              flexShrink: 0,
              borderRadius: 'var(--radius-full)',
              background: 'var(--color-accent-9)',
            }}
          />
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
