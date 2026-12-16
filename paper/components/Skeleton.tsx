export default function Skeleton({
  shape = 'rectangle',
}: {
  /**
   * Resize the instance to match the content it stands in for
   * @option rectangle Rectangle
   * @option circle Circle
   */
  shape?: 'rectangle' | 'circle';
}) {
  const circle = shape === 'circle';
  return (
    <div
      layer-name="Skeleton"
      style={{
        width: circle ? 40 : 192,
        height: circle ? 40 : 12,
        flexShrink: 0,
        borderRadius: circle ? 'var(--radius-full)' : 'var(--radius-md)',
        background: 'var(--color-grayscale-3)',
      }}
    />
  );
}
