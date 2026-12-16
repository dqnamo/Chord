import AutocompleteItem from 'paper:components/{{AutocompleteItem}}';
export default function Autocomplete({
  value = '',
  placeholder = 'e.g. bug',
  items = 'bug\ndocumentation\nduplicate\nenhancement\ngood first issue\nhelp wanted\ninvalid\nquestion\nwontfix',
  open = false,
  highlighted = '',
  state = 'default',
  style,
}: {
  /** Typed text. Filters the list (contains, case-insensitive) and shows the clear button. */
  value?: string;
  /** Shown in grayscale-9 while value is empty */
  placeholder?: string;
  /** Suggestions, one per line */
  items?: string;
  /** Show the popup. It stays hidden when nothing matches, as in the codebase. */
  open?: boolean;
  /** Suggestion to show with the hover highlight */
  highlighted?: string;
  /**
   * Static interaction state of the input
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   */
  state?: 'default' | 'hover' | 'focus';
  style?: React.CSSProperties;
}) {
  const focus = state === 'focus';
  const hasValue = value !== '';
  const query = value.toLowerCase();
  const matches = items
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line !== '' && line.toLowerCase().includes(query));

  return (
    <div
      layer-name="Autocomplete"
      style={{ position: 'relative', display: 'flex', flexDirection: 'column', width: 256, ...style }}
    >
      <div
        layer-name="Input"
        style={{
          display: 'flex',
          alignItems: 'center',
          height: 28,
          paddingLeft: 8,
          paddingRight: 32,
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
          layer-name={hasValue ? 'Value' : 'Placeholder'}
          style={{
            whiteSpace: 'nowrap',
            color: hasValue ? 'var(--color-grayscale-12)' : 'var(--color-grayscale-9)',
            fontFamily: 'var(--font-sans)',
            fontSize: 14,
            lineHeight: '20px',
            fontWeight: 400,
          }}
        >
          {hasValue ? value : placeholder}
        </span>
      </div>
      {hasValue && (
        <div
          layer-name="Clear"
          style={{
            position: 'absolute',
            right: 6,
            top: 4,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 20,
            height: 20,
            borderRadius: 'var(--radius-md)',
          }}
        >
          <svg layer-name="X icon" width="13" height="13" viewBox="0 0 256 256" style={{ display: 'block', width: 13, height: 13 }}>
            <path d="M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z" fill="var(--color-grayscale-10)" />
          </svg>
        </div>
      )}
      {open && matches.length > 0 && (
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
          {matches.map((label) => (
            <AutocompleteItem
              key={label}
              label={label}
              highlighted={label === highlighted}
              style={{ width: 'auto', flexShrink: 0 }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
