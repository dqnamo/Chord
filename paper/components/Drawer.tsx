import Button from 'paper:components/{{Button}}';
export default function Drawer({
  title = 'Project settings',
  description = 'Tune how this workspace behaves. Changes save automatically.',
  closeLabel = 'Done',
  backdrop = false,
  children,
}: {
  title?: string;
  description?: string;
  /** Close button at the end of the panel. Leave empty to hide it. */
  closeLabel?: string;
  /** Shows the dimmed, blurred page backdrop; the panel docks to its right edge at full height. Resize the instance to fill your frame. */
  backdrop?: boolean;
  /** Optional body content between the description and the close button */
  children?: JSX.Element;
}) {
  return (
    <div
      layer-name="Drawer"
      style={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'stretch',
        boxSizing: 'border-box',
        width: backdrop ? 960 : undefined,
        height: backdrop ? 560 : undefined,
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
          width: 320,
          flexShrink: 0,
          height: backdrop ? undefined : 560,
          padding: 16,
          boxSizing: 'border-box',
          borderStyle: 'solid',
          borderColor: 'var(--color-grayscale-3)',
          borderTopWidth: 0,
          borderRightWidth: 0,
          borderBottomWidth: 0,
          borderLeftWidth: 1,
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
        {closeLabel && (
          <div
            layer-name="Actions"
            style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 12 }}
          >
            <Button label={closeLabel} variant="secondary" />
          </div>
        )}
      </div>
    </div>
  );
}
