import PaginationItem from 'paper:components/{{PaginationItem}}';
import PaginationPrevious from 'paper:components/{{PaginationPrevious}}';
import PaginationNext from 'paper:components/{{PaginationNext}}';
import PaginationEllipsis from 'paper:components/{{PaginationEllipsis}}';
export default function Pagination({
  current = 2,
  total = 5,
  previousLabel = 'Prev',
  nextLabel = 'Next',
}: {
  /**
   * The active page
   * @min 1
   * @step 1
   */
  current?: number;
  /**
   * Number of pages. Above 7, pages collapse around the current one with ellipses.
   * @min 1
   * @step 1
   */
  total?: number;
  /** Leave empty for an icon-only button */
  previousLabel?: string;
  /** Leave empty for an icon-only button */
  nextLabel?: string;
}) {
  const count = Math.max(1, Math.round(total));
  const page = Math.min(Math.max(1, Math.round(current)), count);
  let pages = [];
  if (count <= 7) {
    for (let i = 1; i <= count; i++) pages.push(i);
  } else if (page <= 4) {
    pages = [1, 2, 3, 4, 5, 'end', count];
  } else if (page >= count - 3) {
    pages = [1, 'start', count - 4, count - 3, count - 2, count - 1, count];
  } else {
    pages = [1, 'start', page - 1, page, page + 1, 'end', count];
  }
  return (
    <div layer-name="Pagination" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <PaginationPrevious label={previousLabel} state={page <= 1 ? 'disabled' : 'default'} />
      {pages.map((p) =>
        typeof p === 'number' ? (
          <PaginationItem key={'page-' + p} label={String(p)} active={p === page} />
        ) : (
          <PaginationEllipsis key={p} />
        ),
      )}
      <PaginationNext label={nextLabel} state={page >= count ? 'disabled' : 'default'} />
    </div>
  );
}
