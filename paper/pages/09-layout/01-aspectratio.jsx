import AspectRatio from 'paper:components/{{AspectRatio}}';
import Card from 'paper:components/{{Card}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Layout
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/AspectRatio.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    AspectRatio
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    Holds media to a fixed width-to-height ratio at any width, clipping whatever overflows. Defaults to 16 / 9.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — 16 / 9" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '320px', justifyContent: 'center' }}>
        <AspectRatio ratio={1.7777777777777777} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default · 16 / 9
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Widescreen, for video, hero images and link previews.
        </span>
      </div>
    </div>
    <div layer-name="Cell — 4 / 3" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '320px', justifyContent: 'center' }}>
        <AspectRatio ratio={1.3333333333333333} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          4 / 3
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Classic photo framing, for screenshots and product shots.
        </span>
      </div>
    </div>
    <div layer-name="Cell — 1 / 1" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '320px', justifyContent: 'center' }}>
        <AspectRatio ratio={1} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          1 / 1
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Square, for avatars, album art and grid tiles.
        </span>
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — Examples" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Examples
  </span>
  <div layer-name="Example — Video preview" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', justifyContent: 'center', padding: '40px' }}>
      <Card>
        <Card layer={1}>
          <div layer-name="Content" style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '8px' }}>
            <AspectRatio ratio={1.7777777777777777} style={{ width: '100%' }}>
              <div layer-name="Poster" style={{ alignItems: 'center', backgroundColor: 'var(--color-accent-12)', display: 'flex', height: '100%', justifyContent: 'center', width: '100%' }}>
                <div layer-name="Play button" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-0)', borderRadius: 'var(--radius-full)', display: 'flex', flexShrink: 0, height: '40px', justifyContent: 'center', width: '40px' }}>
                  <svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Play icon" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
                    <path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z" fill="var(--color-accent-12)" />
                  </svg>
                </div>
              </div>
            </AspectRatio>
            <div layer-name="Meta" style={{ display: 'flex', flexDirection: 'column', gap: '2px', paddingBottom: '8px', paddingInline: '8px' }}>
              <p style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
                Building with Chord
              </p>
              <p style={{ color: 'var(--color-grayscale-10)', fontFamily: 'var(--font-sans)', fontSize: '12px', lineHeight: '16px' }}>
                4 min · Layout primitives
              </p>
            </div>
          </div>
        </Card>
      </Card>
    </div>
    <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Video preview
      </span>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
        Stretched to its container's width inside a Card, the poster keeps 16 / 9 and its corners clip to 8px.
      </span>
    </div>
  </div>
</div>
</>
