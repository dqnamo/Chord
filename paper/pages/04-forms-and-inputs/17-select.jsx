import Select from 'paper:components/{{Select}}';
import SelectItem from 'paper:components/{{SelectItem}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Forms &amp; Inputs
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Select.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Select
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    Picks one option from a short, known list. With a pointer the popup opens over the trigger, lining the selected item up with the value.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center' }}>
        <Select />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          At least 160px wide, with the value and a caret-up-down icon at either end.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Open" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center' }}>
        <Select value="Orange" open={true} highlighted="Banana" />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Open
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          The selected item sits on the trigger with a teal check; hover fills grayscale-3.
        </span>
      </div>
    </div>
    <div layer-name="Cell — With groups" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center' }}>
        <Select value="Banana" options={'# Fruits\nApple\nBanana\n---\n# Vegetables\nCarrot\nLeek'} open={true} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          With groups
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Select.GroupLabel in 10px caps and a Select.Separator hairline split long lists.
        </span>
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — States" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    States
  </span>
  <div layer-name="Stage" style={{ backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexDirection: 'column', gap: '32px', padding: '40px' }}>
    <div layer-name="Row — Trigger" style={{ alignItems: 'end', display: 'flex' }}>
      <span style={{ display: 'inline-block', flexShrink: '0', paddingBottom: '4px', width: '120px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Trigger
        </span>
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '216px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Default
        </span>
        <Select />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '216px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Hover
        </span>
        <Select state="hover" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '216px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Focus
        </span>
        <Select state="focus" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '216px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Disabled
        </span>
        <Select state="disabled" />
      </div>
    </div>
    <div layer-name="Row — Item" style={{ alignItems: 'end', display: 'flex' }}>
      <span style={{ display: 'inline-block', flexShrink: '0', paddingBottom: '4px', width: '120px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          SelectItem
        </span>
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '216px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Default
        </span>
        <SelectItem label="Banana" style={{ width: 160 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '216px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Highlighted
        </span>
        <SelectItem label="Banana" highlighted={true} style={{ width: 160 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '216px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Selected
        </span>
        <SelectItem label="Banana" selected={true} style={{ width: 160 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '216px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Disabled
        </span>
        <SelectItem label="Banana" disabled={true} style={{ width: 160 }} />
      </div>
    </div>
  </div>
</div>
<div layer-name="Section — Popup positioning" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Popup positioning
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Aligned with trigger" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(50% - 8px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center' }}>
        <Select value="Banana" open={true} highlighted="Banana" />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Aligned with trigger
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Base UI's default for mouse input: the list opens over the trigger so the pointer is already on the current value.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Below trigger" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(50% - 8px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center', paddingTop: '40px' }}>
        <Select value="Banana" open={true} alignItemWithTrigger={false} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Below trigger
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Used for touch, when there isn't room, or with alignItemWithTrigger off. Opens 6px below (sideOffset).
        </span>
      </div>
    </div>
  </div>
</div>
</>
