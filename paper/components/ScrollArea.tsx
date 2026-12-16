export default function ScrollArea({
  scroll = 0,
  thumbSize = 18,
  children = (
    <div layer-name="Release notes" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: 'var(--color-grayscale-12)' }}>Release notes</p>
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
        <p key={n} style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 400, color: 'var(--color-grayscale-11)' }}>
          {'Line ' + n + ': Chord ships quiet, dense, bordered primitives you can paste into any project.'}
        </p>
      ))}
    </div>
  ),
}: {
  /**
   * How far the content is scrolled, from top to bottom
   * @min 0
   * @max 100
   * @step 1
   * @unit %
   */
  scroll?: number;
  /**
   * Thumb length as a share of the track. Match it to how much of the content is visible.
   * @min 5
   * @max 100
   * @step 1
   * @unit %
   */
  thumbSize?: number;
  /** Content taller than the area. It is clipped and offset by scroll. */
  children?: JSX.Element;
}) {
  const s = Math.min(Math.max(scroll, 0), 100);
  const t = Math.min(Math.max(thumbSize, 5), 100);
  return (
    <div
      layer-name="Scroll area"
      style={{
        position: 'relative',
        width: 256,
        height: 128,
        overflow: 'hidden',
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-lg)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-3)',
      }}
    >
      <div layer-name="Viewport" style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, overflow: 'hidden' }}>
        <div
          layer-name="Content"
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            padding: 12,
            boxSizing: 'border-box',
            top: s + '%',
            transform: 'translateY(-' + s + '%)',
          }}
        >
          {children}
        </div>
      </div>
      <div layer-name="Scrollbar" style={{ position: 'absolute', top: 0, bottom: 0, right: 0, width: 6, padding: 1, boxSizing: 'border-box', display: 'flex' }}>
        <div layer-name="Track" style={{ position: 'relative', flexGrow: 1 }}>
          <div
            layer-name="Thumb"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: ((100 - t) * s) / 100 + '%',
              height: t + '%',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--color-grayscale-6)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
