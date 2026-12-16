export default function MenubarItem({
  label = 'New File',
  state = 'default',
}: {
  label?: string;
  /**
   * Highlighted is the keyboard or pointer focus inside an open menu
   * @option default Default
   * @option highlighted Highlighted
   * @option disabled Disabled
   */
  state?: 'default' | 'highlighted' | 'disabled';
}) {
  return (
    <div
      layer-name="Menubar item"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 8,
        paddingLeft: 8,
        paddingRight: 8,
        paddingTop: 4,
        paddingBottom: 4,
        borderRadius: 'var(--radius-md)',
        backgroundColor: state === 'highlighted' ? 'var(--color-grayscale-3)' : 'transparent',
      }}
    >
      <span
        layer-name="Label"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 400,
          color: state === 'disabled' ? 'var(--color-grayscale-9)' : 'var(--color-grayscale-11)',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}
