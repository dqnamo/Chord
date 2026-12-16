import Field from 'paper:components/{{Field}}';
export default function Fieldset({
  legend = 'Profile',
  children = [
    <Field key="name" label="Full name" placeholder="Ada Lovelace" description="" style={{ width: '100%' }} />,
    <Field key="username" label="Username" placeholder="ada" description="" style={{ width: '100%' }} />,
  ],
  style,
}: {
  /** Fieldset.Legend text */
  legend?: string;
  /** The grouped fields. Place Field instances here. */
  children?: JSX.Element[];
  style?: React.CSSProperties;
}) {
  return (
    <div
      layer-name="Fieldset"
      style={{ display: 'flex', flexDirection: 'column', gap: 12, width: 256, ...style }}
    >
      <span
        layer-name="Legend"
        style={{
          color: 'var(--color-grayscale-12)',
          fontFamily: 'var(--font-sans)',
          fontSize: 14,
          lineHeight: '20px',
          fontWeight: 500,
        }}
      >
        {legend}
      </span>
      {children}
    </div>
  );
}
