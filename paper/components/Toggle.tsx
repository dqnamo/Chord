export default function Toggle({
  pressed = false,
  state = 'default',
  bordered = true,
  label = '',
  showIcon = true,
  icon = (
    <svg
      layer-name="Bold icon"
      width="16"
      height="16"
      viewBox="0 0 256 256"
      style={{ width: 16, height: 16, flexShrink: 0 }}
    >
      <path
        d="M185.08,114.46A48,48,0,0,0,148,36H80A12,12,0,0,0,68,48V200a12,12,0,0,0,12,12h80a52,52,0,0,0,25.08-97.54ZM92,60h56a24,24,0,0,1,0,48H92Zm68,128H92V132h68a28,28,0,0,1,0,56Z"
        fill={pressed ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-11)'}
      />
    </svg>
  ),
}: {
  pressed?: boolean;
  /**
   * Static interaction state, for showing hover, focus or disabled in designs
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** Turn off inside a ToggleGroup, which renders its toggles with border-0 */
  bordered?: boolean;
  /**
   * Optional text after the icon (text-sm)
   * @placeholder Bold
   */
  label?: string;
  showIcon?: boolean;
  /** 16px Phosphor icon (bold weight). Set its fill yourself: grayscale-11, or grayscale-12 when pressed. */
  icon?: JSX.Element;
}) {
  const background = pressed
    ? 'var(--color-grayscale-3)'
    : state === 'hover'
      ? 'var(--color-grayscale-2)'
      : 'var(--color-grayscale-1)';

  return (
    <div
      layer-name="Toggle"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 6,
        height: 28,
        paddingLeft: 8,
        paddingRight: 8,
        flexShrink: 0,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: bordered ? 1 : 0,
        borderColor: 'var(--color-grayscale-3)',
        borderRadius: 'var(--radius-md)',
        background,
        boxShadow: state === 'focus' ? '0 0 0 2px var(--color-accent-4)' : 'none',
        opacity: state === 'disabled' ? 0.5 : 1,
      }}
    >
      {showIcon && icon}
      {label !== '' && (
        <span
          layer-name="Label"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            color: pressed ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-11)',
            whiteSpace: 'nowrap',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
