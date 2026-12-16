import ToolbarButton from 'paper:components/{{ToolbarButton}}';
import ToolbarGroup from 'paper:components/{{ToolbarGroup}}';
import ToolbarSeparator from 'paper:components/{{ToolbarSeparator}}';
export default function Toolbar({
  children = [
    <ToolbarGroup key="format" />,
    <ToolbarSeparator key="sep" />,
    <ToolbarButton key="format-btn" label="Format" />,
    <ToolbarButton key="insert-btn" label="Insert" />,
  ],
}: {
  /** ToolbarButton, ToolbarGroup, ToolbarSeparator, ToolbarLink and ToolbarInput instances */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="Toolbar"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        padding: 4,
        width: 'fit-content',
        boxSizing: 'border-box',
        borderRadius: 'var(--radius-lg)',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-3)',
        backgroundColor: 'var(--color-grayscale-1)',
      }}
    >
      {children}
    </div>
  );
}
