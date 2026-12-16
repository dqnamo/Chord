import Button from 'paper:components/{{Button}}';
import Switch from 'paper:components/{{Switch}}';
import Checkbox from 'paper:components/{{Checkbox}}';
import DropdownMenu from 'paper:components/{{DropdownMenu}}';
import Tabs from 'paper:components/{{Tabs}}';
import Field from 'paper:components/{{Field}}';
import Toast from 'paper:components/{{Toast}}';

<>
<div layer-name="Intro" style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', justifyContent: 'space-between', width: '620px' }}>
  <div layer-name="Brand" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
    <div layer-name="Logo" style={{ alignItems: 'center', display: 'flex', gap: '20px' }}>
      <div layer-name="Bars" style={{ display: 'flex', gap: '6px' }}>
        <div style={{ backgroundColor: '#F76B15', flexShrink: 0, height: '64px', width: '18px' }} />
        <div style={{ backgroundColor: '#00A2C7', flexShrink: 0, height: '64px', width: '18px' }} />
        <div style={{ backgroundColor: '#7CE2FE', flexShrink: 0, height: '64px', width: '18px' }} />
      </div>
      <span layer-name="Wordmark" style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '80px', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: '64px', textTransform: 'uppercase' }}>
        Chord
      </span>
    </div>
    <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '24px', fontWeight: 500, letterSpacing: '-0.01em', lineHeight: '34px', width: '560px' }}>
      Opinionated, open source component library built with Radix Colors, Tailwind CSS and Base UI primitives.
    </p>
  </div>
  <div layer-name="How to use" style={{ borderTopColor: 'var(--color-grayscale-5)', borderTopStyle: 'solid', borderTopWidth: '1px', display: 'flex', flexDirection: 'column' }}>
    <div layer-name="Step 01" style={{ borderBottomColor: 'var(--color-grayscale-5)', borderBottomStyle: 'solid', borderBottomWidth: '1px', display: 'flex', gap: '24px', paddingBlock: '20px' }}>
      <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: '22px', width: '32px' }}>
        01
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 600, lineHeight: '22px' }}>
          Browse 53 components
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: '22px' }}>
          Every Chord component is a real Paper component with props for its variants and states, laid out by category with its source file.
        </span>
      </div>
    </div>
    <div layer-name="Step 02" style={{ borderBottomColor: 'var(--color-grayscale-5)', borderBottomStyle: 'solid', borderBottomWidth: '1px', display: 'flex', gap: '24px', paddingBlock: '20px' }}>
      <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: '22px', width: '32px' }}>
        02
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 600, lineHeight: '22px' }}>
          Make it yours
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: '22px' }}>
          Change the 12 accent tokens to retheme everything. Chord ships 20 Radix accents and 6 grays; teal is the default.
        </span>
      </div>
    </div>
    <div layer-name="Step 03" style={{ borderBottomColor: 'var(--color-grayscale-5)', borderBottomStyle: 'solid', borderBottomWidth: '1px', display: 'flex', gap: '24px', paddingBlock: '20px' }}>
      <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: '22px', width: '32px' }}>
        03
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '16px', fontWeight: 600, lineHeight: '22px' }}>
          Get it into your own file
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '15px', lineHeight: '22px' }}>
          Copy any artboard into your file, or point your agent at the Chord for Paper kit in the repo to rebuild the whole file.
        </span>
      </div>
    </div>
  </div>
  <div layer-name="Footer" style={{ alignItems: 'center', display: 'flex', gap: '24px' }}>
    <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: '20px' }}>
      github.com/dqnamo/Chord
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '13px', lineHeight: '20px' }}>
      By dqnamo
    </span>
  </div>
</div>
<div layer-name="Showcase" style={{ backgroundColor: 'var(--color-grayscale-4)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexDirection: 'column', flexGrow: '1', gap: '1px', overflow: 'clip' }}>
  <div layer-name="Row 1" style={{ display: 'flex', flexBasis: '0px', flexGrow: '1', gap: '1px' }}>
    <div layer-name="Tile — Button" style={{ backgroundColor: 'var(--color-grayscale-0)', display: 'flex', flexBasis: '0px', flexDirection: 'column', flexGrow: '1', padding: '16px' }}>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Button
      </span>
      <div layer-name="Stage" style={{ alignItems: 'center', display: 'flex', flexGrow: '1', gap: '8px', justifyContent: 'center' }}>
        <Button label="Get started" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Music note icon" style={{ display: 'inline-block', width: '16px', height: '16px', flexShrink: 0 }}>
            <path d="M210.3,56.34l-80-24A8,8,0,0,0,120,40V148.26A48,48,0,1,0,136,184V98.75l69.7,20.91A8,8,0,0,0,216,112V64A8,8,0,0,0,210.3,56.34Z" fill="var(--color-grayscale-0)" />
          </svg>} />
        <Button label="GitHub" variant="secondary" />
      </div>
    </div>
    <div layer-name="Tile — Switch" style={{ backgroundColor: 'var(--color-grayscale-0)', display: 'flex', flexBasis: '0px', flexDirection: 'column', flexGrow: '1', padding: '16px' }}>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Switch &amp; Checkbox
      </span>
      <div layer-name="Stage" style={{ alignItems: 'center', display: 'flex', flexGrow: '1', gap: '24px', justifyContent: 'center' }}>
        <Switch checked={true} size={24} />
        <Checkbox checked={true} />
      </div>
    </div>
  </div>
  <div layer-name="Row 2" style={{ display: 'flex', flexBasis: '0px', flexGrow: '1.4', gap: '1px' }}>
    <div layer-name="Tile — Dropdown Menu" style={{ backgroundColor: 'var(--color-grayscale-0)', display: 'flex', flexBasis: '0px', flexDirection: 'column', flexGrow: '1', padding: '16px' }}>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Dropdown Menu
      </span>
      <div layer-name="Stage" style={{ alignItems: 'center', display: 'flex', flexGrow: '1', justifyContent: 'center' }}>
        <DropdownMenu />
      </div>
    </div>
    <div layer-name="Tile — Tabs" style={{ backgroundColor: 'var(--color-grayscale-0)', display: 'flex', flexBasis: '0px', flexDirection: 'column', flexGrow: '1', padding: '16px' }}>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Tabs
      </span>
      <div layer-name="Stage" style={{ alignItems: 'center', display: 'flex', flexGrow: '1', justifyContent: 'center' }}>
        <Tabs />
      </div>
    </div>
  </div>
  <div layer-name="Row 3" style={{ display: 'flex', flexBasis: '0px', flexGrow: '1', gap: '1px' }}>
    <div layer-name="Tile — Field" style={{ backgroundColor: 'var(--color-grayscale-0)', display: 'flex', flexBasis: '0px', flexDirection: 'column', flexGrow: '1', padding: '16px' }}>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Field
      </span>
      <div layer-name="Stage" style={{ alignItems: 'center', display: 'flex', flexGrow: '1', justifyContent: 'center' }}>
        <Field />
      </div>
    </div>
    <div layer-name="Tile — Toast" style={{ backgroundColor: 'var(--color-grayscale-0)', display: 'flex', flexBasis: '0px', flexDirection: 'column', flexGrow: '1', padding: '16px' }}>
      <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
        Toast
      </span>
      <div layer-name="Stage" style={{ alignItems: 'center', display: 'flex', flexGrow: '1', justifyContent: 'center' }}>
        <Toast actionLabel="Undo" />
      </div>
    </div>
  </div>
</div>
</>
