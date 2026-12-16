import TabsTab from 'paper:components/{{TabsTab}}';
export default function Tabs({
  framed = true,
  tabs = [
    <TabsTab key="overview" label="Overview" active />,
    <TabsTab key="features" label="Features" />,
    <TabsTab key="reviews" label="Reviews" />,
  ],
  children = (
    <p
      layer-name="Panel text"
      style={{ fontFamily: 'var(--font-sans)', fontSize: 12, lineHeight: '16px', fontWeight: 400, color: 'var(--color-grayscale-11)' }}
    >
      A quick look at the product and what it does.
    </p>
  ),
}: {
  /** Sets the tabs in a layer-1 card with a divider under the list, as in Chord's docs. Off renders the bare list and panel. */
  framed?: boolean;
  /** TabsTab instances. Set active on the selected one. */
  tabs?: JSX.Element[];
  /** Content of the active panel */
  children?: JSX.Element;
}) {
  return (
    <div
      layer-name="Tabs"
      style={{
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
        width: 320,
        ...(framed
          ? {
              overflow: 'hidden',
              borderRadius: 'var(--radius-lg)',
              borderStyle: 'solid',
              borderWidth: 1,
              borderColor: 'var(--color-grayscale-3)',
              backgroundColor: 'var(--color-grayscale-1)',
              boxShadow: '2px 2px 4px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.03)',
            }
          : {}),
      }}
    >
      <div
        layer-name="Header"
        style={{
          display: 'flex',
          padding: framed ? 8 : 0,
          borderBottomStyle: 'solid',
          borderBottomWidth: framed ? 1 : 0,
          borderBottomColor: 'var(--color-grayscale-3)',
        }}
      >
        <div layer-name="Tabs list" style={{ display: 'flex', flexDirection: 'row', gap: 2 }}>
          {tabs}
        </div>
      </div>
      <div
        layer-name="Panel"
        style={{ display: 'flex', flexDirection: 'column', padding: framed ? 12 : 0, minHeight: framed ? 80 : 0, boxSizing: 'border-box' }}
      >
        {children}
      </div>
    </div>
  );
}
