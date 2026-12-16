export default function Avatar({
  image = '',
  fallback = 'JD',
}: {
  /**
   * Photo, covering the circle. Leave empty to show the fallback initials.
   * @control image
   */
  image?: string;
  /**
   * Initials shown when there is no image
   * @placeholder JD
   */
  fallback?: string;
}) {
  return (
    <div
      layer-name="Avatar"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 36,
        height: 36,
        flexShrink: 0,
        overflow: 'hidden',
        borderRadius: 'var(--radius-full)',
        background: 'var(--color-grayscale-3)',
      }}
    >
      {image !== '' ? (
        <img
          layer-name="Image"
          src={image}
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      ) : (
        <span
          layer-name="Fallback"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 12,
            lineHeight: '16px',
            fontWeight: 500,
            color: 'var(--color-grayscale-11)',
            whiteSpace: 'nowrap',
          }}
        >
          {fallback}
        </span>
      )}
    </div>
  );
}
