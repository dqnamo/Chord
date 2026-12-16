import MenuItem from 'paper:components/{{MenuItem}}';
import MenuSeparator from 'paper:components/{{MenuSeparator}}';
export default function DropdownMenu({
  children = [
    <MenuItem key="edit" label="Edit" />,
    <MenuItem key="duplicate" label="Duplicate" />,
    <MenuItem key="move" label="Move to…" />,
    <MenuSeparator key="sep" />,
    <MenuItem key="delete" label="Delete" />,
  ],
}: {
  /** Menu contents: MenuItem, MenuSeparator and MenuGroupLabel instances */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="Dropdown menu"
      style={{
        display: 'flex',
        flexDirection: 'column',
        minWidth: 176,
        padding: 4,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-3)',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--color-grayscale-1)',
        boxShadow: '0 4px 16px 0 rgba(0, 0, 0, 0.06), 0 1.5px 6px 0 rgba(0, 0, 0, 0.04)',
      }}
    >
      {children}
    </div>
  );
}
