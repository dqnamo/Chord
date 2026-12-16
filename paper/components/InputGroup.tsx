export default function InputGroup({
  placeholder = 'Search…',
  value = '',
  leading = 'icon',
  leadingText = '$',
  trailingText = '',
  state = 'default',
  icon = (
    <svg
      layer-name="Magnifying glass icon"
      width="14"
      height="14"
      viewBox="0 0 256 256"
      style={{ display: 'block', width: 14, height: 14, flexShrink: 0 }}
    >
      <path
        d="M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"
        fill="var(--color-grayscale-9)"
      />
    </svg>
  ),
  style,
}: {
  /** Shown in grayscale-9 while value is empty */
  placeholder?: string;
  /** Typed text. Leave empty to show the placeholder. */
  value?: string;
  /**
   * Leading addon (InputGroup.Addon before the field)
   * @option icon Icon
   * @option text Text
   * @option none None
   */
  leading?: 'icon' | 'text' | 'none';
  /** Text for the leading addon when Leading is Text, e.g. a currency sign */
  leadingText?: string;
  /** Optional trailing addon text, e.g. a unit or domain. Hidden when empty. */
  trailingText?: string;
  /**
   * Static interaction state. Focus rings the whole group (focus-within). Disabled dims the field only.
   * @option default Default
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'focus' | 'disabled';
  /** Leading icon when Leading is Icon. Use a 14px Phosphor bold icon filled with grayscale-9. */
  icon?: JSX.Element;
  style?: React.CSSProperties;
}) {
  const focus = state === 'focus';
  const hasValue = value !== '';
  const addonText = {
    flexShrink: 0,
    color: 'var(--color-grayscale-9)',
    fontFamily: 'var(--font-sans)',
    fontSize: 14,
    lineHeight: '20px',
    fontWeight: 400,
    whiteSpace: 'nowrap',
  };

  return (
    <div
      layer-name="Input group"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        width: 320,
        paddingLeft: 8,
        paddingRight: 8,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: focus ? 'var(--color-accent-8)' : 'var(--color-grayscale-4)',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--color-grayscale-1)',
        boxShadow: focus ? '0 0 0 2px var(--color-accent-4)' : 'none',
        ...style,
      }}
    >
      {leading === 'icon' && (
        <div layer-name="Addon" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          {icon}
        </div>
      )}
      {leading === 'text' && (
        <span layer-name="Addon" style={addonText}>
          {leadingText}
        </span>
      )}
      <div
        layer-name="Field"
        style={{
          display: 'flex',
          alignItems: 'center',
          flexGrow: 1,
          minWidth: 0,
          height: 28,
          overflow: 'hidden',
          opacity: state === 'disabled' ? 0.5 : 1,
        }}
      >
        <span
          layer-name={hasValue ? 'Value' : 'Placeholder'}
          style={{
            whiteSpace: 'nowrap',
            color: hasValue ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-9)',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
          }}
        >
          {hasValue ? value : placeholder}
        </span>
      </div>
      {trailingText !== '' && (
        <span layer-name="Trailing addon" style={addonText}>
          {trailingText}
        </span>
      )}
    </div>
  );
}
