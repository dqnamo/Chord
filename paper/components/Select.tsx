import SelectItem from 'paper:components/{{SelectItem}}';
export default function Select({
  value = 'Apple',
  options = 'Apple\nBanana\nOrange\nGrape',
  open = false,
  highlighted = '',
  state = 'default',
  alignItemWithTrigger = true,
  style,
}: {
  /** Selected option, shown in the trigger and checked in the list */
  value?: string;
  /**
   * One option per line. A line of --- adds a separator; a line starting with # adds a group label.
   * @placeholder Apple
   */
  options?: string;
  /** Show the popup */
  open?: boolean;
  /** Option to show with the hover highlight while open */
  highlighted?: string;
  /**
   * Static interaction state of the trigger
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  /** On: the popup overlaps the trigger with the selected item over the value (Base UI default for mouse). Off: the popup opens 6px below. */
  alignItemWithTrigger?: boolean;
  style?: React.CSSProperties;
}) {
  const focus = state === 'focus';
  const rows = options
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '')
    .map((line, i) =>
      line === '---'
        ? { kind: 'separator', label: '', key: `sep-${i}`, height: 9 }
        : line.startsWith('#')
          ? { kind: 'group', label: line.slice(1).trim(), key: `group-${i}`, height: 23 }
          : { kind: 'item', label: line, key: `item-${line}-${i}`, height: 28 },
    );
  const items = rows.filter((row) => row.kind === 'item');
  const anchor = items.find((row) => row.label === value) || items[0];
  let offset = 5;
  for (const row of rows) {
    if (row === anchor) break;
    offset += row.height;
  }

  return (
    <div
      layer-name="Select"
      style={{ position: 'relative', display: 'flex', width: 'fit-content', ...style }}
    >
      <div
        layer-name="Trigger"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexGrow: 1,
          minWidth: 160,
          height: 28,
          paddingLeft: 8,
          paddingRight: 8,
          boxSizing: 'border-box',
          borderStyle: 'solid',
          borderWidth: 1,
          borderColor: focus
            ? 'var(--color-accent-8)'
            : state === 'hover'
              ? 'var(--color-grayscale-5)'
              : 'var(--color-grayscale-4)',
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--color-grayscale-1)',
          boxShadow: focus ? '0 0 0 2px var(--color-accent-4)' : 'none',
          opacity: state === 'disabled' ? 0.5 : 1,
        }}
      >
        <span
          layer-name="Value"
          style={{
            color: 'var(--color-grayscale-12)',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
            whiteSpace: 'nowrap',
          }}
        >
          {value}
        </span>
        <svg layer-name="Caret up down icon" width="14" height="14" viewBox="0 0 256 256" style={{ display: 'block', width: 14, height: 14, flexShrink: 0 }}>
          <path d="M184.49,167.51a12,12,0,0,1,0,17l-48,48a12,12,0,0,1-17,0l-48-48a12,12,0,0,1,17-17L128,207l39.51-39.52A12,12,0,0,1,184.49,167.51Zm-96-79L128,49l39.51,39.52a12,12,0,0,0,17-17l-48-48a12,12,0,0,0-17,0l-48,48a12,12,0,0,0,17,17Z" fill="var(--color-grayscale-10)" />
        </svg>
      </div>
      {open && (
        <div
          layer-name="Popup"
          style={{
            position: 'absolute',
            zIndex: 10,
            left: alignItemWithTrigger ? -4 : 0,
            top: alignItemWithTrigger ? -offset : 34,
            display: 'flex',
            flexDirection: 'column',
            minWidth: '100%',
            padding: 4,
            boxSizing: 'border-box',
            borderStyle: 'solid',
            borderWidth: 1,
            borderColor: 'var(--color-grayscale-3)',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'var(--color-grayscale-1)',
            boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 1.5px 6px 0 rgba(0, 0, 0, 0.04)',
          }}
        >
          {rows.map((row) =>
            row.kind === 'separator' ? (
              <div key={row.key} layer-name="Separator" style={{ display: 'flex', flexDirection: 'column', paddingTop: 4, paddingBottom: 4 }}>
                <div style={{ height: 1, backgroundColor: 'var(--color-grayscale-3)' }} />
              </div>
            ) : row.kind === 'group' ? (
              <span
                key={row.key}
                layer-name="Group label"
                style={{
                  paddingTop: 4,
                  paddingBottom: 4,
                  paddingLeft: 8,
                  paddingRight: 8,
                  color: 'var(--color-grayscale-10)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 10,
                  lineHeight: '15px',
                  fontWeight: 500,
                  letterSpacing: '0.025em',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {row.label}
              </span>
            ) : (
              <SelectItem
                key={row.key}
                label={row.label}
                selected={row.label === value}
                highlighted={row.label === highlighted}
                style={{ width: 'auto' }}
              />
            ),
          )}
        </div>
      )}
    </div>
  );
}
