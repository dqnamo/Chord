import Button from 'paper:components/{{Button}}';
export default function Dialog({
  title = 'Update available',
  description = 'A new version of Chord is ready to install.',
  cancelLabel = 'Later',
  actionLabel = 'Install',
  backdrop = false,
  children,
}: {
  title?: string;
  description?: string;
  /** Secondary button. Leave empty to hide it. */
  cancelLabel?: string;
  /** Primary button. Leave empty to hide it. */
  actionLabel?: string;
  /** Shows the dimmed, blurred page backdrop behind the dialog. Resize the instance to fill your frame. */
  backdrop?: boolean;
  /** Optional body content between the description and the buttons */
  children?: JSX.Element;
}) {
  return (
    <div
      layer-name="Dialog"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        minWidth: backdrop ? 720 : undefined,
        minHeight: backdrop ? 400 : undefined,
        padding: backdrop ? 32 : 0,
        background: backdrop ? 'color-mix(in srgb, var(--color-grayscale-1) 70%, transparent)' : 'transparent',
        backdropFilter: backdrop ? 'blur(2px)' : undefined,
      }}
    >
      <div
        layer-name="Popup"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          width: 448,
          flexShrink: 1,
          padding: 16,
          boxSizing: 'border-box',
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: 'var(--color-grayscale-3)',
          borderRadius: 'var(--radius-xl)',
          background: 'var(--color-grayscale-1)',
          boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 1.5px 6px 0 rgba(0, 0, 0, 0.04)',
        }}
      >
        <span
          layer-name="Title"
          style={{
            color: 'var(--color-grayscale-12)',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 500,
          }}
        >
          {title}
        </span>
        <span
          layer-name="Description"
          style={{
            color: 'var(--color-grayscale-10)',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            textWrap: 'balance',
          }}
        >
          {description}
        </span>
        {children}
        {(cancelLabel || actionLabel) && (
          <div
            layer-name="Actions"
            style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 12 }}
          >
            {cancelLabel && <Button label={cancelLabel} variant="secondary" />}
            {actionLabel && <Button label={actionLabel} variant="primary" />}
          </div>
        )}
      </div>
    </div>
  );
}
