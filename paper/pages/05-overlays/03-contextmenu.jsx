import ContextMenu from 'paper:components/{{ContextMenu}}';
import MenuItem from 'paper:components/{{MenuItem}}';
import MenuSeparator from 'paper:components/{{MenuSeparator}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Overlays
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/ContextMenu.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    ContextMenu
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    A menu that opens at the pointer on right-click or long-press, offering actions for whatever sits underneath it.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '340px', justifyContent: 'center', overflow: 'clip', position: 'relative' }}>
        <div layer-name="Trigger area" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-5)', borderRadius: 'var(--radius-lg)', borderStyle: 'dashed', borderWidth: '1px', display: 'flex', flexShrink: 0, height: '112px', justifyContent: 'center', width: '256px' }}>
          <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
            Right-click here
          </span>
        </div>
        <ContextMenu style={{ position: 'absolute', left: 'calc(50% + 72px)', top: 'calc(50% + 6px)' }}>
          <MenuItem key="1" label="Back" />
          <MenuItem key="2" label="Reload" />
          <MenuItem key="3" label="Save as…" />
          <MenuSeparator key="4" />
          <MenuItem key="5" label="Inspect" />
        </ContextMenu>
        <svg width="20" height="20" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Cursor" style={{ position: 'absolute', left: 'calc(50% + 69px)', top: 'calc(50% + 3px)', width: '20px', height: '20px', display: 'inline-block' }}>
          <path d="M220.49,207.8,207.8,220.49a12,12,0,0,1-17,0l-56.57-56.57L115,214.08l-.13.33A15.840,15.840,0,0,1,100.26,224l-.78,0a15.82,15.82,0,0,1-14.41-11L32.8,52.92A15.95,15.95,0,0,1,52.92,32.8L213,85.07a16,16,0,0,1,1.41,29.8l-.33.13-50.16,19.27,56.57,56.56A12,12,0,0,1,220.49,207.8Z" fill="var(--color-grayscale-12)" stroke="var(--color-grayscale-0)" strokeWidth="14" />
        </svg>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Anchors its top-left corner to the pointer. Built from the shared MenuItem and MenuSeparator parts, same panel as DropdownMenu.
        </span>
      </div>
    </div>
  </div>
</div>
</>
