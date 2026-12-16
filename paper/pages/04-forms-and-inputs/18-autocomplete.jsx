import Label from 'paper:components/{{Label}}';
import Autocomplete from 'paper:components/{{Autocomplete}}';
import AutocompleteItem from 'paper:components/{{AutocompleteItem}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Forms &amp; Inputs
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Autocomplete.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Autocomplete
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    A text input that suggests matches as you type. The value stays free text; the list only offers shortcuts, and hides when nothing matches.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '280px', justifyContent: 'center', paddingTop: '40px' }}>
        <div layer-name="Label + Autocomplete" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Label" />
          <Autocomplete style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          An issue-label picker, as in the codebase demo. Looks like a plain Input until you type.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Suggesting" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '280px', justifyContent: 'center', paddingTop: '40px' }}>
        <div layer-name="Label + Autocomplete" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Label" />
          <Autocomplete value="d" open={true} highlighted="duplicate" state="focus" style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Suggesting
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Matches anywhere in the text, 6px below the input at its full width.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Filled" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '280px', justifyContent: 'center', paddingTop: '40px' }}>
        <div layer-name="Label + Autocomplete" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Label" />
          <Autocomplete value="good first issue" style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Filled
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          A 20px clear button appears inside the right edge once there is text.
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
    <div layer-name="Row — Input" style={{ alignItems: 'end', display: 'flex' }}>
      <span style={{ display: 'inline-block', flexShrink: '0', paddingBottom: '4px', width: '160px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Input
        </span>
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Default
        </span>
        <Autocomplete style={{ width: 256 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Hover
        </span>
        <Autocomplete state="hover" style={{ width: 256 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Focus
        </span>
        <Autocomplete value="bug" state="focus" style={{ width: 256 }} />
      </div>
    </div>
    <div layer-name="Row — Item" style={{ alignItems: 'end', display: 'flex' }}>
      <span style={{ display: 'inline-block', flexShrink: '0', paddingBottom: '4px', width: '160px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          AutocompleteItem
        </span>
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Default
        </span>
        <AutocompleteItem style={{ width: 256 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Highlighted
        </span>
        <AutocompleteItem highlighted={true} style={{ width: 256 }} />
      </div>
    </div>
  </div>
</div>
</>
