import ButtonGroup from 'paper:components/{{ButtonGroup}}';
import ButtonGroupItem from 'paper:components/{{ButtonGroupItem}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Layout
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/ButtonGroup.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    ButtonGroup
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    Joins related buttons into one control. Inner corners go square and neighbouring borders collapse into a single line.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <ButtonGroup>
          <ButtonGroupItem key="1" label="Day" position="first" />
          <ButtonGroupItem key="2" label="Week" position="middle" />
          <ButtonGroupItem key="3" label="Month" position="last" />
        </ButtonGroup>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Secondary buttons, rounded only at the outer ends of the group.
        </span>
      </div>
    </div>
    <div layer-name="Cell — With icons" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <ButtonGroup>
          <ButtonGroupItem key="4" label="Undo" position="first" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Undo icon" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
              <path d="M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z" fill="var(--color-grayscale-12)" />
            </svg>} />
          <ButtonGroupItem key="5" label="Redo" position="last" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Redo icon" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
              <path d="M244,56v48a12,12,0,0,1-12,12H184a12,12,0,1,1,0-24H201.1l-19-17.38c-.13-.12-.26-.24-.38-.37A76,76,0,1,0,127,204h1a75.53,75.53,0,0,0,52.15-20.72,12,12,0,0,1,16.49,17.450A99.45,99.45,0,0,1,128,228h-1.37A100,100,0,1,1,198.51,57.06L220,76.72V56a12,12,0,0,1,24,0Z" fill="var(--color-grayscale-12)" />
            </svg>} />
        </ButtonGroup>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          With icons
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Segments take a leading 16px icon, just like Button.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Icon only" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '160px', justifyContent: 'center' }}>
        <ButtonGroup>
          <ButtonGroupItem key="6" label="" position="first" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Align left icon" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
              <path d="M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64Zm12,52H168a12,12,0,0,0,0-24H40a12,12,0,0,0,0,24Zm176,16H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm-48,40H40a12,12,0,0,0,0,24H168a12,12,0,0,0,0-24Z" fill="var(--color-grayscale-12)" />
            </svg>} />
          <ButtonGroupItem key="7" label="" position="middle" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Align center icon" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
              <path d="M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64ZM64,92a12,12,0,0,0,0,24H192a12,12,0,0,0,0-24Zm152,40H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm-24,40H64a12,12,0,0,0,0,24H192a12,12,0,0,0,0-24Z" fill="var(--color-grayscale-12)" />
            </svg>} />
          <ButtonGroupItem key="8" label="" position="last" icon={<svg width="16" height="16" viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg" layer-name="Align right icon" style={{ width: '16px', height: '16px', flexShrink: '0', display: 'inline-block' }}>
              <path d="M28,64A12,12,0,0,1,40,52H216a12,12,0,0,1,0,24H40A12,12,0,0,1,28,64ZM216,92H88a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm0,40H40a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Zm0,40H88a12,12,0,0,0,0,24H216a12,12,0,0,0,0-24Z" fill="var(--color-grayscale-12)" />
            </svg>} />
        </ButtonGroup>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Icon only
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Clear the label for compact icon segments, like text alignment.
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
      <span style={{ display: 'inline-block', flexShrink: '0', width: '160px' }} />
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '220px' }}>
        Default
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '220px' }}>
        Hover (Week)
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '220px' }}>
        Focus (Week)
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '220px' }}>
        Disabled (Week)
      </span>
    </div>
    <div layer-name="Row — Secondary" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '160px' }}>
        Secondary
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '220px' }}>
        <ButtonGroup>
          <ButtonGroupItem key="9" label="Day" position="first" />
          <ButtonGroupItem key="10" label="Week" position="middle" />
          <ButtonGroupItem key="11" label="Month" position="last" />
        </ButtonGroup>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '220px' }}>
        <ButtonGroup>
          <ButtonGroupItem key="12" label="Day" position="first" />
          <ButtonGroupItem key="13" label="Week" position="middle" state="hover" />
          <ButtonGroupItem key="14" label="Month" position="last" />
        </ButtonGroup>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '220px' }}>
        <ButtonGroup>
          <ButtonGroupItem key="15" label="Day" position="first" />
          <ButtonGroupItem key="16" label="Week" position="middle" state="focus" />
          <ButtonGroupItem key="17" label="Month" position="last" />
        </ButtonGroup>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '220px' }}>
        <ButtonGroup>
          <ButtonGroupItem key="18" label="Day" position="first" />
          <ButtonGroupItem key="19" label="Week" position="middle" state="disabled" />
          <ButtonGroupItem key="20" label="Month" position="last" />
        </ButtonGroup>
      </div>
    </div>
    <div layer-name="Row — Primary" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '160px' }}>
        Primary
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '220px' }}>
        <ButtonGroup>
          <ButtonGroupItem key="21" label="Day" position="first" variant="primary" />
          <ButtonGroupItem key="22" label="Week" position="middle" variant="primary" />
          <ButtonGroupItem key="23" label="Month" position="last" variant="primary" />
        </ButtonGroup>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '220px' }}>
        <ButtonGroup>
          <ButtonGroupItem key="24" label="Day" position="first" variant="primary" />
          <ButtonGroupItem key="25" label="Week" position="middle" variant="primary" state="hover" />
          <ButtonGroupItem key="26" label="Month" position="last" variant="primary" />
        </ButtonGroup>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '220px' }}>
        <ButtonGroup>
          <ButtonGroupItem key="27" label="Day" position="first" variant="primary" />
          <ButtonGroupItem key="28" label="Week" position="middle" variant="primary" state="focus" />
          <ButtonGroupItem key="29" label="Month" position="last" variant="primary" />
        </ButtonGroup>
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '220px' }}>
        <ButtonGroup>
          <ButtonGroupItem key="30" label="Day" position="first" variant="primary" />
          <ButtonGroupItem key="31" label="Week" position="middle" variant="primary" state="disabled" />
          <ButtonGroupItem key="32" label="Month" position="last" variant="primary" />
        </ButtonGroup>
      </div>
    </div>
  </div>
</div>
</>
