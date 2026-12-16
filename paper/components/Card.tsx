export default function Card({
  layer = 0,
  hoverable = false,
  state = 'default',
  children = layer === 0 ? (
    <Card layer={1}>
      <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 16 }}>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: 'var(--color-grayscale-12)' }}>Chord components</p>
        <p style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 400, color: 'var(--color-grayscale-10)' }}>A layered surface for grouped interface content.</p>
      </div>
    </Card>
  ) : (
    <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: 4, padding: 16 }}>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 14, lineHeight: '20px', fontWeight: 500, color: 'var(--color-grayscale-12)' }}>Interactive card</p>
      <p style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 400, color: 'var(--color-grayscale-10)' }}>Hover to preview the active surface state.</p>
    </div>
  ),
}: {
  /**
   * Layer 0 is the outer tray, layer 1 the raised surface that sits inside it
   * @option 0 Layer 0 · Tray
   * @option 1 Layer 1 · Surface
   */
  layer?: 0 | 1;
  /** Layer 1 only: darkens border and fill on hover */
  hoverable?: boolean;
  /**
   * Static interaction state. Hover only shows on a hoverable layer-1 card.
   * @option default Default
   * @option hover Hover
   */
  state?: 'default' | 'hover';
  /** Card content. Layer 1 has no padding of its own, so pad the content. */
  children?: JSX.Element;
}) {
  const surface = layer === 1;
  const hovered = surface && hoverable && state === 'hover';
  return (
    <div
      layer-name={surface ? 'Card · Layer 1' : 'Card · Layer 0'}
      style={
        surface
          ? {
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              minWidth: 0,
              boxSizing: 'border-box',
              borderRadius: 'var(--radius-lg)',
              borderStyle: 'solid',
              borderWidth: 1,
              borderColor: hovered ? 'var(--color-grayscale-4)' : 'var(--color-grayscale-3)',
              backgroundColor: hovered ? 'var(--color-grayscale-2)' : 'var(--color-grayscale-1)',
              boxShadow: '2px 2px 4px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.03)',
            }
          : {
              display: 'flex',
              flexDirection: 'column',
              width: 320,
              padding: 6,
              boxSizing: 'border-box',
              borderRadius: 'var(--radius-xl)',
              borderStyle: 'solid',
              borderWidth: 1,
              borderColor: 'var(--color-grayscale-3)',
              backgroundColor: 'var(--color-grayscale-2)',
            }
      }
    >
      {children}
    </div>
  );
}
