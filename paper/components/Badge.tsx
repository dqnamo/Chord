export default function Badge({
  label = 'Stable',
  variant = 'secondary',
  icon,
}: {
  label?: string;
  /**
   * @option secondary Secondary
   * @option accent Accent
   * @option outline Outline
   * @option solid Solid
   */
  variant?: 'secondary' | 'accent' | 'outline' | 'solid';
  /** Optional leading 12px icon. Set its fill to match the badge text yourself. */
  icon?: JSX.Element;
}) {
  const styles = {
    secondary: {
      borderColor: 'var(--color-grayscale-4)',
      background: 'var(--color-grayscale-2)',
      color: 'var(--color-grayscale-11)',
    },
    accent: {
      borderColor: 'var(--color-accent-6)',
      background: 'var(--color-accent-3)',
      color: 'var(--color-accent-11)',
    },
    outline: {
      borderColor: 'var(--color-grayscale-5)',
      background: 'transparent',
      color: 'var(--color-grayscale-11)',
    },
    solid: {
      borderColor: 'var(--color-accent-9)',
      background: 'var(--color-accent-9)',
      color: 'var(--color-grayscale-0)',
    },
  }[variant];

  return (
    <div
      layer-name="Badge"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        flexShrink: 0,
        paddingLeft: 6,
        paddingRight: 6,
        paddingTop: 2,
        paddingBottom: 2,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: styles.borderColor,
        borderRadius: 'var(--radius-md)',
        background: styles.background,
      }}
    >
      {icon}
      <span
        layer-name="Label"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 12,
          lineHeight: '12px',
          fontWeight: 500,
          color: styles.color,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
