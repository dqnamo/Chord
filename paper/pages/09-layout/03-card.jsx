import Card from 'paper:components/{{Card}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Layout
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Card.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Card
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    A two-layer surface. Layer 0 is a recessed tray; layer 1 is the raised card that sits inside it, and can respond to hover.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Base" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center' }}>
        <Card layer={0} style={{ width: 296 }}>
          <Card layer={1}>
            <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '16px' }}>
              <p style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
                Chord components
              </p>
              <p style={{ color: 'var(--color-grayscale-10)', fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: '16px' }}>
                A layered surface for grouped interface content.
              </p>
            </div>
          </Card>
        </Card>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Base
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A layer-1 card resting in a layer-0 tray, 6px in from its edge.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Hoverable" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center' }}>
        <Card layer={1} hoverable={true}>
          <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '16px' }}>
            <p style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
              Interactive card
            </p>
            <p style={{ color: 'var(--color-grayscale-10)', fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: '16px' }}>
              Hover to preview the active surface state.
            </p>
          </div>
        </Card>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Hoverable
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A standalone layer-1 card that darkens its border and fill on hover.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Stacked" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center' }}>
        <Card layer={0} style={{ width: 296, gap: 6 }}>
          <Card layer={1} hoverable={true}>
            <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '16px' }}>
              <p style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
                Storage
              </p>
              <p style={{ color: 'var(--color-grayscale-10)', fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: '16px' }}>
                12.4 GB of 50 GB used
              </p>
            </div>
          </Card>
          <Card layer={1} hoverable={true}>
            <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '16px' }}>
              <p style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
                Members
              </p>
              <p style={{ color: 'var(--color-grayscale-10)', fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: '16px' }}>
                8 seats · 2 pending invites
              </p>
            </div>
          </Card>
        </Card>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Stacked
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          One tray can hold several surfaces, spaced to match its 6px inset.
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
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '320px' }}>
        Default
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '320px' }}>
        Hover
      </span>
    </div>
    <div layer-name="Row — Layer 1 hoverable" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Layer 1 · hoverable
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '320px' }}>
        <Card layer={1} hoverable={true}>
          <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '16px' }}>
            <p style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
              Interactive card
            </p>
            <p style={{ color: 'var(--color-grayscale-10)', fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: '16px' }}>
              Hover to preview the active surface state.
            </p>
          </div>
        </Card>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '320px' }}>
        <Card layer={1} hoverable={true} state="hover">
          <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '16px' }}>
            <p style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
              Interactive card
            </p>
            <p style={{ color: 'var(--color-grayscale-10)', fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: '16px' }}>
              Hover to preview the active surface state.
            </p>
          </div>
        </Card>
      </div>
    </div>
  </div>
</div>
</>
