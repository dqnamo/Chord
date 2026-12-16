import ButtonGroupItem from 'paper:components/{{ButtonGroupItem}}';
export default function ButtonGroup({
  children = [
    <ButtonGroupItem key="day" label="Day" position="first" />,
    <ButtonGroupItem key="week" label="Week" position="middle" />,
    <ButtonGroupItem key="month" label="Month" position="last" />,
  ],
}: {
  /** ButtonGroupItem instances. Set position first on the leftmost, last on the rightmost and middle between. */
  children?: JSX.Element[];
}) {
  return (
    <div layer-name="Button group" style={{ display: 'flex', alignItems: 'center', width: 'fit-content' }}>
      {children}
    </div>
  );
}
