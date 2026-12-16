import Label from 'paper:components/{{Label}}';
import Input from 'paper:components/{{Input}}';
export default function Field({
  label = 'Email',
  placeholder = 'you@example.com',
  value = '',
  description = "We'll never share your email.",
  error = 'An email address is required.',
  invalid = false,
  state = 'default',
  style,
}: {
  /** Field.Label text */
  label?: string;
  /** Field.Control placeholder */
  placeholder?: string;
  /** Field.Control value. Leave empty to show the placeholder. */
  value?: string;
  /** Field.Description, always visible. Hidden when empty. */
  description?: string;
  /** Field.Error message, shown only when Invalid is on */
  error?: string;
  /** Validation failed: red control border and the error message */
  invalid?: boolean;
  /**
   * Static interaction state of the control
   * @option default Default
   * @option hover Hover
   * @option focus Focus
   * @option disabled Disabled
   */
  state?: 'default' | 'hover' | 'focus' | 'disabled';
  style?: React.CSSProperties;
}) {
  const helper = {
    fontFamily: 'var(--font-sans)',
    fontSize: 12,
    lineHeight: '16px',
    fontWeight: 400,
  };

  return (
    <div
      layer-name="Field"
      style={{ display: 'flex', flexDirection: 'column', gap: 6, width: 256, ...style }}
    >
      <Label label={label} />
      <Input
        placeholder={placeholder}
        value={value}
        state={state}
        invalid={invalid}
        style={{ width: '100%' }}
      />
      {description !== '' && (
        <span layer-name="Description" style={{ ...helper, color: 'var(--color-grayscale-10)' }}>
          {description}
        </span>
      )}
      {invalid && error !== '' && (
        <span layer-name="Error" style={{ ...helper, color: 'var(--color-red-10)' }}>
          {error}
        </span>
      )}
    </div>
  );
}
