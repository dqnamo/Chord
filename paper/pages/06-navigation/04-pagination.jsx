import Pagination from 'paper:components/{{Pagination}}';
import PaginationItem from 'paper:components/{{PaginationItem}}';
import PaginationPrevious from 'paper:components/{{PaginationPrevious}}';
import PaginationNext from 'paper:components/{{PaginationNext}}';
import PaginationEllipsis from 'paper:components/{{PaginationEllipsis}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Navigation
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Pagination.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Pagination
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    Moves through pages of results. The current page fills with the accent; long ranges collapse around it with ellipses.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <Pagination current={2} total={5} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Prev and Next bracket every page. 32px square buttons sit 4px apart.
        </span>
      </div>
    </div>
    <div layer-name="Cell — First page" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <Pagination current={1} total={5} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          At an edge
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          On the first or last page the step that leads nowhere drops to 50% opacity.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Icon only" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <Pagination current={3} total={5} previousLabel="" nextLabel="" />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Icon only
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Clear the step labels for a compact row where space is tight.
        </span>
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — States" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    States
  </span>
  <div layer-name="Stage" style={{ backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexDirection: 'column', gap: '24px', padding: '40px' }}>
    <div layer-name="Row — Column labels" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ display: 'inline-block', flexShrink: '0', width: '200px' }} />
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '160px' }}>
        Default
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '160px' }}>
        Hover
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '160px' }}>
        Focus
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '160px' }}>
        Disabled
      </span>
    </div>
    <div layer-name="Row — Page" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Page
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationItem label="3" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationItem label="3" state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationItem label="3" state="focus" />
      </div>
    </div>
    <div layer-name="Row — Current page" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Current page
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationItem label="2" active={true} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationItem label="2" active={true} state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationItem label="2" active={true} state="focus" />
      </div>
    </div>
    <div layer-name="Row — Previous" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Previous
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationPrevious />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationPrevious state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationPrevious state="focus" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationPrevious state="disabled" />
      </div>
    </div>
    <div layer-name="Row — Next" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Next
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationNext />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationNext state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationNext state="focus" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationNext state="disabled" />
      </div>
    </div>
    <div layer-name="Row — Ellipsis" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Ellipsis
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '160px' }}>
        <PaginationEllipsis />
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — Examples" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Examples
  </span>
  <div layer-name="Example — Long range" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '16px', height: 'fit-content', justifyContent: 'center', paddingBlock: '40px' }}>
      <Pagination current={3} total={20} />
      <Pagination current={10} total={20} />
      <Pagination current={19} total={20} />
    </div>
    <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Long range
      </span>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
        Past seven pages the row keeps the first and last page and collapses the rest around the current one.
      </span>
    </div>
  </div>
</div>
</>
