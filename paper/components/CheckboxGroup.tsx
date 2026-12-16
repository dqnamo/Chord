import Checkbox from 'paper:components/{{Checkbox}}';
export default function CheckboxGroup({
  children = [
    <Checkbox key="email" label="Email" checked={true} />,
    <Checkbox key="sms" label="SMS" checked={false} />,
    <Checkbox key="push" label="Push" checked={false} />,
  ],
}: {
  /** Checkbox instances with labels. Set checked on each selected one. */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="CheckboxGroup"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
      }}
    >
      {children}
    </div>
  );
}
