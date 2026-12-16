import Field from 'paper:components/{{Field}}';
import Button from 'paper:components/{{Button}}';
export default function Form({
  children = [
    <Field key="email" label="Email" placeholder="you@example.com" description="" style={{ width: '100%' }} />,
    <div key="actions" layer-name="Actions" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <Button label="Subscribe" variant="secondary" />
    </div>,
  ],
  style,
}: {
  /** Form contents: Field instances, Fieldsets and a submit Button, stacked 16px apart */
  children?: JSX.Element[];
  style?: React.CSSProperties;
}) {
  return (
    <div
      layer-name="Form"
      style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 256, ...style }}
    >
      {children}
    </div>
  );
}
