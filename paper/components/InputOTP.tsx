export default function InputOTP({
  length = 6,
  value = '',
  state = 'default',
  separator = false,
}: {
  /**
   * Number of slots
   * @min 1
   * @max 10
   * @step 1
   */
  length?: number;
  /** Entered characters, one per slot */
  value?: string;
  /**
   * Static interaction state, shown on the active slot (the first empty one)
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   */
  state?: 'default' | 'hover' | 'focus';
  /** Split the slots into two groups with an InputOTP.Separator */
  separator?: boolean;
}) {
  const count = Math.max(1, Math.round(length));
  const chars = value.split('');
  const active = Math.min(chars.length, count - 1);
  const half = Math.ceil(count / 2);
  const slots = Array.from({ length: count }, (_, i) => i);

  return (
    <div layer-name="InputOTP" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {slots.map((i) => {
        const isActive = i === active;
        const focus = isActive && state === 'focus';
        const hover = isActive && state === 'hover';
        return (
          <>
            {separator && i === half && (
              <span
                key={`sep-${i}`}
                layer-name="Separator"
                style={{
                  color: 'var(--color-grayscale-9)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 14,
                  lineHeight: '20px',
                  fontWeight: 400,
                  userSelect: 'none',
                }}
              >
                –
              </span>
            )}
            <div
              key={`slot-${i}`}
              layer-name="Slot"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 36,
                height: 36,
                flexShrink: 0,
                boxSizing: 'border-box',
                borderStyle: 'solid',
                borderWidth: 1,
                borderColor: focus
                  ? 'var(--color-accent-8)'
                  : hover
                    ? 'var(--color-grayscale-5)'
                    : 'var(--color-grayscale-4)',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--color-grayscale-1)',
                boxShadow: focus ? '0 0 0 2px var(--color-accent-4)' : 'none',
              }}
            >
              <span
                layer-name="Character"
                style={{
                  color: 'var(--color-grayscale-12)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: 14,
                  lineHeight: '20px',
                  fontWeight: 400,
                  textAlign: 'center',
                }}
              >
                {chars[i] || ''}
              </span>
            </div>
          </>
        );
      })}
    </div>
  );
}
