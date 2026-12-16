function ratioLabel(r) {
  for (let d = 1; d <= 32; d++) {
    const n = r * d;
    if (Math.abs(n - Math.round(n)) < 0.02) return Math.round(n) + ' / ' + d;
  }
  return String(Math.round(r * 100) / 100);
}

export default function AspectRatio({
  ratio = 16 / 9,
  children = (
    <div
      layer-name="Placeholder"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-lg)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-3)',
        backgroundColor: 'var(--color-grayscale-3)',
      }}
    >
      <span style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 400, color: 'var(--color-grayscale-10)' }}>
        {ratioLabel(ratio)}
      </span>
    </div>
  ),
}: {
  /**
   * Width divided by height, e.g. 1.78 for 16 / 9, 1.33 for 4 / 3, 1 for a square
   * @min 0.1
   * @step 0.01
   */
  ratio?: number;
  /** Media or content to fit the box, e.g. an image filling 100% of it */
  children?: JSX.Element;
}) {
  return (
    <div
      layer-name="Aspect ratio"
      style={{
        display: 'flex',
        width: 256,
        aspectRatio: String(ratio),
        overflow: 'hidden',
        borderRadius: 'var(--radius-lg)',
      }}
    >
      {children}
    </div>
  );
}
