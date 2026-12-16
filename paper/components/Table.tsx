import TableRow from 'paper:components/{{TableRow}}';
import TableHead from 'paper:components/{{TableHead}}';
import TableCell from 'paper:components/{{TableCell}}';
export default function Table({
  children = [
    <TableRow key="header">
      <TableHead key="invoice" label="Invoice" />
      <TableHead key="status" label="Status" />
      <TableHead key="amount" label="Amount" />
    </TableRow>,
    <TableRow key="inv-001">
      <TableCell key="invoice" label="INV-001" />
      <TableCell key="status" label="Paid" />
      <TableCell key="amount" label="$250.00" />
    </TableRow>,
    <TableRow key="inv-002">
      <TableCell key="invoice" label="INV-002" />
      <TableCell key="status" label="Pending" />
      <TableCell key="amount" label="$120.00" />
    </TableRow>,
    <TableRow key="inv-003">
      <TableCell key="invoice" label="INV-003" />
      <TableCell key="status" label="Overdue" />
      <TableCell key="amount" label="$80.00" />
    </TableRow>,
  ],
}: {
  /** TableRow instances: a header row of TableHeads, then body rows of TableCells */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="Table"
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
