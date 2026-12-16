import MenubarItem from 'paper:components/{{MenubarItem}}';
import MenubarSeparator from 'paper:components/{{MenubarSeparator}}';
import MenubarMenu from 'paper:components/{{MenubarMenu}}';
export default function Menubar({
  children = [
    <MenubarMenu key="file" label="File" />,
    <MenubarMenu
      key="edit"
      label="Edit"
      items={[
        <MenubarItem key="undo" label="Undo" />,
        <MenubarItem key="redo" label="Redo" />,
        <MenubarSeparator key="sep" />,
        <MenubarItem key="cut" label="Cut" />,
        <MenubarItem key="copy" label="Copy" />,
        <MenubarItem key="paste" label="Paste" />,
      ]}
    />,
    <MenubarMenu
      key="view"
      label="View"
      items={[
        <MenubarItem key="in" label="Zoom In" />,
        <MenubarItem key="out" label="Zoom Out" />,
        <MenubarSeparator key="sep" />,
        <MenubarItem key="full" label="Full Screen" />,
      ]}
    />,
  ],
}: {
  /** MenubarMenu instances. Set open on one to show its popup. */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="Menubar"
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
