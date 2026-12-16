import Toolbar from 'paper:components/{{Toolbar}}';
import ToolbarGroup from 'paper:components/{{ToolbarGroup}}';
import ToolbarButton from 'paper:components/{{ToolbarButton}}';
import ToolbarSeparator from 'paper:components/{{ToolbarSeparator}}';
import ToolbarInput from 'paper:components/{{ToolbarInput}}';
import ToolbarLink from 'paper:components/{{ToolbarLink}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Navigation
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Toolbar.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Toolbar
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    Groups compact controls for an editor or canvas: buttons, toggles, inputs and links in one bordered strip, split by thin separators.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <Toolbar>
          <ToolbarGroup key="1">
            <ToolbarButton key="2" label="" icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Bold icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
                <path d="M185.08,114.46A48,48,0,0,0,148,36H80A12,12,0,0,0,68,48V200a12,12,0,0,0,12,12h80a52,52,0,0,0,25.08-97.54ZM92,60h56a24,24,0,0,1,0,48H92Zm68,128H92V132h68a28,28,0,0,1,0,56Z" fill="var(--color-grayscale-11)" />
              </svg>} />
            <ToolbarButton key="3" label="" icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Italic icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
                <path d="M204,56a12,12,0,0,1-12,12H160.65l-40,120H144a12,12,0,0,1,0,24H64a12,12,0,0,1,0-24H95.35l40-120H112a12,12,0,0,1,0-24h80A12,12,0,0,1,204,56Z" fill="var(--color-grayscale-11)" />
              </svg>} />
            <ToolbarButton key="4" label="" icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Underline icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
                <path d="M204,224a12,12,0,0,1-12,12H64a12,12,0,0,1,0-24H192A12,12,0,0,1,204,224Zm-76-28a68.07,68.07,0,0,0,68-68V56a12,12,0,0,0-24,0v72a44,44,0,0,1-88,0V56a12,12,0,0,0-24,0v72A68.07,68.07,0,0,0,128,196Z" fill="var(--color-grayscale-11)" />
              </svg>} />
          </ToolbarGroup>
          <ToolbarSeparator key="5" />
          <ToolbarButton key="6" label="Format" />
          <ToolbarButton key="7" label="Insert" />
        </Toolbar>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A group of 15px icon buttons, a separator, then text buttons. All 28px tall.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Pressed" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <Toolbar>
          <ToolbarGroup key="8">
            <ToolbarButton key="9" label="" pressed={true} icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Bold icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
                <path d="M185.08,114.46A48,48,0,0,0,148,36H80A12,12,0,0,0,68,48V200a12,12,0,0,0,12,12h80a52,52,0,0,0,25.08-97.54ZM92,60h56a24,24,0,0,1,0,48H92Zm68,128H92V132h68a28,28,0,0,1,0,56Z" fill="var(--color-grayscale-12)" />
              </svg>} />
            <ToolbarButton key="10" label="" icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Italic icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
                <path d="M204,56a12,12,0,0,1-12,12H160.65l-40,120H144a12,12,0,0,1,0,24H64a12,12,0,0,1,0-24H95.35l40-120H112a12,12,0,0,1,0-24h80A12,12,0,0,1,204,56Z" fill="var(--color-grayscale-11)" />
              </svg>} />
            <ToolbarButton key="11" label="" pressed={true} icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Underline icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
                <path d="M204,224a12,12,0,0,1-12,12H64a12,12,0,0,1,0-24H192A12,12,0,0,1,204,224Zm-76-28a68.07,68.07,0,0,0,68-68V56a12,12,0,0,0-24,0v72a44,44,0,0,1-88,0V56a12,12,0,0,0-24,0v72A68.07,68.07,0,0,0,128,196Z" fill="var(--color-grayscale-12)" />
              </svg>} />
          </ToolbarGroup>
          <ToolbarSeparator key="12" />
          <ToolbarButton key="13" label="Format" />
          <ToolbarButton key="14" label="Insert" />
        </Toolbar>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Pressed
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Toggled buttons keep a grey fill and darken their content, here Bold and Underline.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Disabled" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <Toolbar>
          <ToolbarButton key="15" label="Undo" />
          <ToolbarButton key="16" label="Redo" state="disabled" />
          <ToolbarSeparator key="17" />
          <ToolbarButton key="18" label="Format" />
          <ToolbarButton key="19" label="Insert" state="disabled" />
        </Toolbar>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Disabled
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Unavailable actions keep their place and fade to grayscale-9.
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
      <span style={{ display: 'inline-block', flexShrink: '0', width: '180px' }} />
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '180px' }}>
        Default
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '180px' }}>
        Hover
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '180px' }}>
        Pressed
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '180px' }}>
        Focus
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '180px' }}>
        Disabled
      </span>
    </div>
    <div layer-name="Row — Button" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '180px' }}>
        ToolbarButton
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarButton label="Format" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarButton label="Format" state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarButton label="Format" pressed={true} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarButton label="Format" state="focus" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarButton label="Format" state="disabled" />
      </div>
    </div>
    <div layer-name="Row — Input" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '180px' }}>
        ToolbarInput
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarInput />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }} />
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }} />
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarInput value="Quarterly" state="focus" />
      </div>
    </div>
    <div layer-name="Row — Link" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '180px' }}>
        ToolbarLink
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarLink label="View history" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarLink label="View history" state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }} />
      <div style={{ display: 'flex', flexShrink: '0', width: '180px' }}>
        <ToolbarLink label="View history" state="focus" />
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — Examples" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Examples
  </span>
  <div layer-name="Example — Editor toolbar" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
      <Toolbar>
        <ToolbarGroup key="20">
          <ToolbarButton key="21" label="" pressed={true} icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Bold icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
              <path d="M185.08,114.46A48,48,0,0,0,148,36H80A12,12,0,0,0,68,48V200a12,12,0,0,0,12,12h80a52,52,0,0,0,25.08-97.54ZM92,60h56a24,24,0,0,1,0,48H92Zm68,128H92V132h68a28,28,0,0,1,0,56Z" fill="var(--color-grayscale-12)" />
            </svg>} />
          <ToolbarButton key="22" label="" icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Italic icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
              <path d="M204,56a12,12,0,0,1-12,12H160.65l-40,120H144a12,12,0,0,1,0,24H64a12,12,0,0,1,0-24H95.35l40-120H112a12,12,0,0,1,0-24h80A12,12,0,0,1,204,56Z" fill="var(--color-grayscale-11)" />
            </svg>} />
          <ToolbarButton key="23" label="" icon={<svg width="15" height="15" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Underline icon" style={{ width: '15px', height: '15px', flexShrink: '0', display: 'inline-block' }}>
              <path d="M204,224a12,12,0,0,1-12,12H64a12,12,0,0,1,0-24H192A12,12,0,0,1,204,224Zm-76-28a68.07,68.07,0,0,0,68-68V56a12,12,0,0,0-24,0v72a44,44,0,0,1-88,0V56a12,12,0,0,0-24,0v72A68.07,68.07,0,0,0,128,196Z" fill="var(--color-grayscale-11)" />
            </svg>} />
        </ToolbarGroup>
        <ToolbarSeparator key="24" />
        <ToolbarButton key="25" label="Format" />
        <ToolbarButton key="26" label="Insert" />
        <ToolbarSeparator key="27" />
        <ToolbarInput key="28" placeholder="Find in document…" />
        <ToolbarSeparator key="29" />
        <ToolbarLink key="30" label="Edited 2m ago" />
      </Toolbar>
    </div>
    <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Editor toolbar
      </span>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
        Formatting toggles, menu buttons, an inline find field and a quiet link to the document history.
      </span>
    </div>
  </div>
</div>
</>
