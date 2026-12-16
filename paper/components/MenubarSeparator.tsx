export default function MenubarSeparator() {
  return (
    <div layer-name="Menubar separator" style={{ display: 'flex', flexDirection: 'column', paddingTop: 4, paddingBottom: 4, minWidth: 24 }}>
      <div layer-name="Line" style={{ height: 1, backgroundColor: 'var(--color-grayscale-3)' }} />
    </div>
  );
}
