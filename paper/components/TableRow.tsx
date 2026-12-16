import TableCell from 'paper:components/{{TableCell}}';
export default function TableRow({
  children = [
    <TableCell key="invoice" label="INV-001" />,
    <TableCell key="status" label="Paid" />,
    <TableCell key="amount" label="$250.00" />,
  ],
}: {
  /** TableCell instances, or TableHead instances for the header row. Cells share the width equally. */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="TableRow"
      style={{
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        boxSizing: 'border-box',
        borderBottomStyle: 'solid',
        borderBottomWidth: 1,
        borderBottomColor: 'var(--color-grayscale-3)',
      }}
    >
      {children}
    </div>
  );
}
