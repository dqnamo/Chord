export default function BreadcrumbSeparator() {
  return (
    <div
      layer-name="Breadcrumb separator"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: 20 }}
    >
      <svg layer-name="Caret right icon" width="12" height="12" viewBox="0 0 256 256" style={{ width: 12, height: 12, flexShrink: 0 }}>
        <path
          d="M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"
          fill="var(--color-grayscale-8)"
        />
      </svg>
    </div>
  );
}
