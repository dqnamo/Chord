import Button from 'paper:components/{{Button}}';
export default function AlertDialog({
  title = 'Delete project?',
  description = 'This permanently removes the project and all of its data. This action cannot be undone.',
  cancelLabel = 'Cancel',
  actionLabel = 'Delete',
  destructive = true,
  backdrop = false,
}: {
  title?: string;
  description?: string;
  /** Secondary button that dismisses the dialog */
  cancelLabel?: string;
  /** Button that confirms the action */
  actionLabel?: string;
  /** Red confirm button, for irreversible actions. Off uses the primary Button. */
  destructive?: boolean;
  /** Shows the dimmed, blurred page backdrop behind the dialog. Resize the instance to fill your frame. */
  backdrop?: boolean;
}) {
  return (
    <div
      layer-name="Alert dialog"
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
          width: 384,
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
        <div
          layer-name="Actions"
          style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, paddingTop: 12 }}
        >
          <Button label={cancelLabel} variant="secondary" />
          {destructive ? (
            <div
              layer-name="Destructive button"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                height: 32,
                paddingLeft: 12,
                paddingRight: 12,
                boxSizing: 'border-box',
                borderStyle: 'solid',
                borderColor: 'var(--color-red-10)',
                borderTopWidth: 1,
                borderLeftWidth: 1,
                borderRightWidth: 1,
                borderBottomWidth: 2,
                borderRadius: 'var(--radius-lg)',
                background: 'var(--color-red-9)',
              }}
            >
              <span
                layer-name="Label"
                style={{
                  color: 'var(--color-grayscale-0)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 14,
                  lineHeight: '20px',
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                }}
              >
                {actionLabel}
              </span>
            </div>
          ) : (
            <Button label={actionLabel} variant="primary" />
          )}
        </div>
      </div>
    </div>
  );
}
