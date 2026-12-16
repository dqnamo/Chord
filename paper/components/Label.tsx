export default function Label({
  label = 'Email',
  style,
}: {
  label?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      layer-name="Label"
      style={{
        display: 'inline-block',
        color: 'var(--color-grayscale-11)',
        fontFamily: 'var(--font-sans)',
        fontSize: 14,
        lineHeight: '20px',
        fontWeight: 500,
        userSelect: 'none',
        ...style,
      }}
    >
      {label}
    </span>
  );
}
