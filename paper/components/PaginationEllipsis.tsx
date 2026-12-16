export default function PaginationEllipsis() {
  return (
    <div
      layer-name="Pagination ellipsis"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 32, minWidth: 32 }}
    >
      <svg layer-name="Dots three icon" width="16" height="16" viewBox="0 0 256 256" style={{ width: 16, height: 16, flexShrink: 0 }}>
        <path
          d="M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z"
          fill="var(--color-grayscale-9)"
        />
      </svg>
    </div>
  );
}
