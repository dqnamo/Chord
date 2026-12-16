import MenubarItem from 'paper:components/{{MenubarItem}}';
import MenubarSeparator from 'paper:components/{{MenubarSeparator}}';
export default function MenubarPopup({
  children = [
    <MenubarItem key="new" label="New File" />,
    <MenubarItem key="open" label="Open…" />,
    <MenubarSeparator key="sep" />,
    <MenubarItem key="save" label="Save" />,
  ],
}: {
  /** MenubarItem and MenubarSeparator instances */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="Menubar popup"
      style={{
        display: 'flex',
        flexDirection: 'column',
        minWidth: 176,
        padding: 4,
        borderRadius: 'var(--radius-lg)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-3)',
        backgroundColor: 'var(--color-grayscale-1)',
        boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 1.5px 6px 0 rgba(0, 0, 0, 0.04)',
        boxSizing: 'border-box',
      }}
    >
      {children}
    </div>
  );
}
