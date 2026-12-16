import NavigationMenuItem from 'paper:components/{{NavigationMenuItem}}';
export default function NavigationMenu({
  children = [
    <NavigationMenuItem key="products" label="Products" />,
    <NavigationMenuItem key="pricing" label="Pricing" type="link" />,
  ],
}: {
  /** NavigationMenuItem instances. Set open on a trigger to show its panel. */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="Navigation menu"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        padding: 4,
        borderRadius: 'var(--radius-lg)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-3)',
        backgroundColor: 'var(--color-grayscale-1)',
        boxSizing: 'border-box',
        width: 'fit-content',
      }}
    >
      {children}
    </div>
  );
}
