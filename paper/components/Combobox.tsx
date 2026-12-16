import ComboboxItem from 'paper:components/{{ComboboxItem}}';
export default function Combobox({
  value = '',
  inputValue = '',
  placeholder = 'Pick a framework...',
  items = 'Next.js\nRemix\nAstro\nSvelteKit\nNuxt',
  open = false,
  highlighted = '',
  state = 'default',
  emptyText = 'No results.',
  style,
}: {
  /** Selected item. Shown in the input and checked in the list. */
  value?: string;
  /** Text being typed. Overrides the shown text and filters the list (contains, case-insensitive). */
  inputValue?: string;
  /** Shown in grayscale-9 while the input is empty */
  placeholder?: string;
  /** Options, one per line */
  items?: string;
  /** Show the popup */
  open?: boolean;
  /** Option to show with the hover highlight */
  highlighted?: string;
  /**
   * Static interaction state of the input
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   */
  state?: 'default' | 'hover' | 'focus';
  /** Combobox.Empty message when nothing matches */
  emptyText?: string;
  style?: React.CSSProperties;
}) {
  const focus = state === 'focus';
  const shown = inputValue !== '' ? inputValue : value;
  const hasText = shown !== '';
  const query = inputValue !== '' && inputValue !== value ? inputValue.toLowerCase() : '';
  const matches = items
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && line.toLowerCase().includes(query));
  const iconBox = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    flexShrink: 0,
    borderRadius: 'var(--radius-md)',
  };

  return (
    <div
      layer-name="Combobox"
      style={{ position: 'relative', display: 'flex', flexDirection: 'column', width: 256, ...style }}
    >
      <div
        layer-name="Input"
        style={{
          display: 'flex',
          alignItems: 'center',
          height: 28,
          paddingLeft: 8,
          paddingRight: 56,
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
          overflow: 'hidden',
        }}
      >
        <span
          layer-name={hasText ? 'Value' : 'Placeholder'}
          style={{
            whiteSpace: 'nowrap',
            color: hasText ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-9)',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
          }}
        >
          {hasText ? shown : placeholder}
        </span>
      </div>
      <div
        layer-name="Actions"
        style={{
          position: 'absolute',
          right: 6,
          top: 0,
          height: 28,
          display: 'flex',
          alignItems: 'center',
          gap: 2,
        }}
      >
        {hasText && (
          <div layer-name="Clear" style={iconBox}>
            <svg layer-name="X icon" width="13" height="13" viewBox="0 0 256 256" style={{ display: 'block', width: 13, height: 13 }}>
              <path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z" fill="var(--color-grayscale-10)" />
            </svg>
          </div>
        )}
        <div layer-name="Trigger" style={iconBox}>
          <svg layer-name="Caret up down icon" width="14" height="14" viewBox="0 0 256 256" style={{ display: 'block', width: 14, height: 14 }}>
            <path d="M184.49,167.51a12,12,0,0,1,0,17l-48,48a12,12,0,0,1-17,0l-48-48a12,12,0,0,1,17-17L128,207l39.51-39.52A12,12,0,0,1,184.49,167.51Zm-96-79L128,49l39.51,39.52a12,12,0,0,0,17-17l-48-48a12,12,0,0,0-17,0l-48,48a12,12,0,0,0,17,17Z" fill="var(--color-grayscale-10)" />
          </svg>
        </div>
      </div>
      {open && (
        <div
          layer-name="Popup"
          style={{
            position: 'absolute',
            zIndex: 10,
            left: 0,
            right: 0,
            top: 34,
            display: 'flex',
            flexDirection: 'column',
            maxHeight: 256,
            overflow: 'hidden',
            padding: 4,
            boxSizing: 'border-box',
            borderStyle: 'solid',
            borderWidth: 1,
            borderColor: 'var(--color-grayscale-4)',
            borderRadius: 'var(--radius-lg)',
            backgroundColor: 'var(--color-grayscale-1)',
            boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 1.5px 6px 0 rgba(0, 0, 0, 0.04)',
          }}
        >
          {matches.length === 0 && (
            <span
              layer-name="Empty"
              style={{
                paddingTop: 8,
                paddingBottom: 8,
                paddingLeft: 8,
                paddingRight: 8,
                color: 'var(--color-grayscale-10)',
                fontFamily: 'var(--font-sans)',
                fontSize: 14,
                lineHeight: '20px',
                fontWeight: 400,
              }}
            >
              {emptyText}
            </span>
          )}
          {matches.map((label) => (
            <ComboboxItem
              key={label}
              label={label}
              selected={label === value}
              highlighted={label === highlighted}
              style={{ width: 'auto', flexShrink: 0 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
