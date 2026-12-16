import RadioGroupItem from 'paper:components/{{RadioGroupItem}}';
export default function RadioGroup({
  children = [
    <RadioGroupItem key="standard" label="Standard" checked={true} />,
    <RadioGroupItem key="express" label="Express" checked={false} />,
    <RadioGroupItem key="overnight" label="Overnight" checked={false} />,
  ],
}: {
  /** RadioGroupItem instances. Set checked on the selected one only. */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="RadioGroup"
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
