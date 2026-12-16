export default function Separator({
  orientation = 'horizontal',
}: {
  /**
   * Horizontal fills the width of its container, vertical fills the height of its row
   * @option horizontal Horizontal
   * @option vertical Vertical
   */
  orientation?: 'horizontal' | 'vertical';
}) {
  const horizontal = orientation === 'horizontal';
  return (
    <div
      layer-name="Separator"
      style={{
        backgroundColor: 'var(--color-grayscale-3)',
        flexShrink: 0,
        alignSelf: 'stretch',
        width: horizontal ? undefined : 1,
        height: horizontal ? 1 : undefined,
        minWidth: horizontal ? 160 : 1,
        minHeight: horizontal ? 1 : 20,
      }}
    />
  );
}
