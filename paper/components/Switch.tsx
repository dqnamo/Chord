export default function Switch({
  checked = true,
  size = 16,
}: {
  checked?: boolean;
  /**
   * Height of the switch. Width is always 1.75× the height.
   * @min 12
   * @max 40
   * @step 2
   * @unit px
   */
  size?: number;
}) {
  return (
    <div
      layer-name="Switch"
      style={{
        position: 'relative',
        display: 'flex',
        justifyContent: checked ? 'flex-end' : 'flex-start',
        width: size * 1.75,
        height: size,
        flexShrink: 0,
        boxSizing: 'border-box',
        padding: 1,
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: checked ? 'var(--color-accent-10)' : 'var(--color-grayscale-6)',
        borderRadius: 'var(--radius-full)',
        background: checked ? 'var(--color-accent-9)' : 'var(--color-grayscale-5)',
      }}
    >
      <div
        layer-name="Thumb"
        style={{
          height: '100%',
          aspectRatio: '1 / 1',
          flexShrink: 0,
          borderRadius: 'var(--radius-full)',
          background: checked ? 'var(--color-accent-4)' : 'var(--color-grayscale-1)',
          boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
        }}
      />
    </div>
  );
}
