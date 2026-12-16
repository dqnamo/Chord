import Table from 'paper:components/{{Table}}';
import TableRow from 'paper:components/{{TableRow}}';
import TableHead from 'paper:components/{{TableHead}}';
import TableCell from 'paper:components/{{TableCell}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Data Display
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Table.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Table
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    Rows and columns of data with hairline dividers. Small, muted headers keep the focus on the values.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', gap: '12px', justifyContent: 'center', minHeight: '160px', paddingBlock: '40px' }}>
        <Table>
          <TableRow key="1">
            <TableHead key="2" label="Invoice" />
            <TableHead key="3" label="Status" />
            <TableHead key="4" label="Amount" />
          </TableRow>
          <TableRow key="5">
            <TableCell key="6" label="INV-001" />
            <TableCell key="7" label="Paid" />
            <TableCell key="8" label="$250.00" />
          </TableRow>
          <TableRow key="9">
            <TableCell key="10" label="INV-002" />
            <TableCell key="11" label="Pending" />
            <TableCell key="12" label="$120.00" />
          </TableRow>
          <TableRow key="13">
            <TableCell key="14" label="INV-003" />
            <TableCell key="15" label="Overdue" />
            <TableCell key="16" label="$80.00" />
          </TableRow>
        </Table>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A header row of 12px labels over 14px body rows, each with a bottom hairline.
        </span>
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — Parts" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Parts
  </span>
  <div layer-name="Stage" style={{ backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexDirection: 'column', gap: '24px', padding: '40px' }}>
    <div layer-name="Row — Column labels" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '200px' }}>
        TableHead
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '200px' }}>
        TableCell
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '328px' }}>
        TableRow
      </span>
    </div>
    <div layer-name="Row — Parts" style={{ alignItems: 'center', display: 'flex' }}>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <div style={{ display: 'flex', flexShrink: 0, width: '96px' }}>
          <TableHead />
        </div>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <div style={{ display: 'flex', flexShrink: 0, width: '96px' }}>
          <TableCell />
        </div>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '328px' }}>
        <div style={{ display: 'flex', flexShrink: 0, width: '288px' }}>
          <TableRow />
        </div>
      </div>
    </div>
  </div>
</div>
</>
