import ToolbarButton from 'paper:components/{{ToolbarButton}}';
export default function ToolbarGroup({
  children = [
    <ToolbarButton
      key="bold"
      label=""
      icon={
        <svg layer-name="Bold icon" width="15" height="15" viewBox="0 0 256 256" style={{ width: 15, height: 15, flexShrink: 0 }}>
          <path d="M185.08,114.46A48,48,0,0,0,148,36H80A12,12,0,0,0,68,48V200a12,12,0,0,0,12,12h80a52,52,0,0,0,25.08-97.54ZM92,60h56a24,24,0,0,1,0,48H92Zm68,128H92V132h68a28,28,0,0,1,0,56Z" fill="var(--color-grayscale-11)" />
        </svg>
      }
    />,
    <ToolbarButton
      key="italic"
      label=""
      icon={
        <svg layer-name="Italic icon" width="15" height="15" viewBox="0 0 256 256" style={{ width: 15, height: 15, flexShrink: 0 }}>
          <path d="M204,56a12,12,0,0,1-12,12H160.65l-40,120H144a12,12,0,0,1,0,24H64a12,12,0,0,1,0-24H95.35l40-120H112a12,12,0,0,1,0-24h80A12,12,0,0,1,204,56Z" fill="var(--color-grayscale-11)" />
        </svg>
      }
    />,
    <ToolbarButton
      key="underline"
      label=""
      icon={
        <svg layer-name="Underline icon" width="15" height="15" viewBox="0 0 256 256" style={{ width: 15, height: 15, flexShrink: 0 }}>
          <path d="M204,224a12,12,0,0,1-12,12H64a12,12,0,0,1,0-24H192A12,12,0,0,1,204,224Zm-76-28a68.07,68.07,0,0,0,68-68V56a12,12,0,0,0-24,0v72a44,44,0,0,1-88,0V56a12,12,0,0,0-24,0v72A68.07,68.07,0,0,0,128,196Z" fill="var(--color-grayscale-11)" />
        </svg>
      }
    />,
  ],
}: {
  /** ToolbarButton instances, spaced 2px apart */
  children?: JSX.Element[];
}) {
  return (
    <div layer-name="Toolbar group" style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      {children}
    </div>
  );
}
