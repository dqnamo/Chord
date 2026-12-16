import NavigationMenu from 'paper:components/{{NavigationMenu}}';
import NavigationMenuItem from 'paper:components/{{NavigationMenuItem}}';
import NavigationMenuLink from 'paper:components/{{NavigationMenuLink}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Navigation
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/NavigationMenu.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    NavigationMenu
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    Site navigation that mixes direct links with triggers that reveal a panel of links. The panel opens centered beneath its trigger and the caret flips.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center', paddingTop: '40px' }}>
        <NavigationMenu>
          <NavigationMenuItem key="1" label="Products" links={[
            <NavigationMenuLink key="2" label="Analytics" />,
            <NavigationMenuLink key="3" label="Automation" />,
            <NavigationMenuLink key="4" label="Integrations" />
          ]} />
          <NavigationMenuItem key="5" label="Pricing" type="link" />
        </NavigationMenu>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Triggers carry a bold 12px caret. Plain links sit beside them at the same height.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Open" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center', paddingTop: '40px' }}>
        <NavigationMenu>
          <NavigationMenuItem key="6" label="Products" open={true} links={[
            <NavigationMenuLink key="7" label="Analytics" />,
            <NavigationMenuLink key="8" label="Automation" />,
            <NavigationMenuLink key="9" label="Integrations" />
          ]} />
          <NavigationMenuItem key="10" label="Pricing" type="link" />
        </NavigationMenu>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Open
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A 208px panel of links, centered under the trigger with a medium shadow.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Hovered link" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center', paddingTop: '40px' }}>
        <NavigationMenu>
          <NavigationMenuItem key="11" label="Products" open={true} links={[
            <NavigationMenuLink key="12" label="Analytics" />,
            <NavigationMenuLink key="13" label="Automation" state="hover" />,
            <NavigationMenuLink key="14" label="Integrations" />
          ]} />
          <NavigationMenuItem key="15" label="Pricing" type="link" />
        </NavigationMenu>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Hovered link
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Links in the panel fill grey on hover and keyboard focus.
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
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '200px' }}>
        Default
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '200px' }}>
        Hover
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '200px' }}>
        Focus
      </span>
    </div>
    <div layer-name="Row — Trigger" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Trigger
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuItem label="Products" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuItem label="Products" state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuItem label="Products" state="focus" />
      </div>
    </div>
    <div layer-name="Row — Link" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Top-level link
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuItem label="Pricing" type="link" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuItem label="Pricing" type="link" state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuItem label="Pricing" type="link" state="focus" />
      </div>
    </div>
    <div layer-name="Row — Panel link" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        NavigationMenuLink
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuLink label="Analytics" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuLink label="Analytics" state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <NavigationMenuLink label="Analytics" state="focus" />
      </div>
    </div>
  </div>
</div>
</>
