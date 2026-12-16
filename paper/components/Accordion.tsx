import AccordionItem from 'paper:components/{{AccordionItem}}';
export default function Accordion({
  children = [
    <AccordionItem
      key="accessible"
      title="Is it accessible?"
      content="Yes. It follows the WAI-ARIA disclosure pattern out of the box."
      open={true}
    />,
    <AccordionItem
      key="customize"
      title="Can I customize it?"
      content="Every part is a thin wrapper, so styling is fully in your control."
      open={false}
    />,
    <AccordionItem
      key="animate"
      title="Does it animate?"
      content="The panel height transitions smoothly when opening and closing."
      open={false}
    />,
  ],
}: {
  /** AccordionItem instances. Set open on the expanded ones. */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="Accordion"
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: 288,
      }}
    >
      {children}
    </div>
  );
}
