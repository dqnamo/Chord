import Toggle from 'paper:components/{{Toggle}}';
export default function ToggleGroup({
  children = [
    <Toggle
      key="left"
      pressed={true}
      bordered={false}
      icon={
        <svg layer-name="Align left icon" width="16" height="16" viewBox="0 0 256 256" style={{ width: 16, height: 16, flexShrink: 0 }}>
          <path d="M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64Zm12,52H168a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24Zm176,16H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm-48,40H40a12,12,0,0,0,0,24H168a12,12,0,0,0,0-24Z" fill="var(--color-grayscale-12)" />
        </svg>
      }
    />,
    <Toggle
      key="center"
      pressed={false}
      bordered={false}
      icon={
        <svg layer-name="Align center icon" width="16" height="16" viewBox="0 0 256 256" style={{ width: 16, height: 16, flexShrink: 0 }}>
          <path d="M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64ZM64,92a12,12,0,0,0,0,24H192a12,12,0,0,0,0-24Zm152,40H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm-24,40H64a12,12,0,0,0,0,24H192a12,12,0,0,0,0-24Z" fill="var(--color-grayscale-11)" />
        </svg>
      }
    />,
    <Toggle
      key="right"
      pressed={false}
      bordered={false}
      icon={
        <svg layer-name="Align right icon" width="16" height="16" viewBox="0 0 256 256" style={{ width: 16, height: 16, flexShrink: 0 }}>
          <path d="M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64ZM216,92H88a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm0,40H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm0,40H88a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z" fill="var(--color-grayscale-11)" />
        </svg>
      }
    />,
  ],
}: {
  /** Toggle instances with bordered off. Set pressed on the selected ones. */
  children?: JSX.Element[];
}) {
  return (
    <div
      layer-name="ToggleGroup"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 2,
        padding: 2,
        flexShrink: 0,
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: 1,
        borderColor: 'var(--color-grayscale-3)',
        borderRadius: 'var(--radius-lg)',
        background: 'var(--color-grayscale-1)',
      }}
    >
      {children}
    </div>
  );
}
