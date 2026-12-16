import Label from 'paper:components/{{Label}}';
import Combobox from 'paper:components/{{Combobox}}';
import ComboboxItem from 'paper:components/{{ComboboxItem}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Forms &amp; Inputs
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Combobox.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Combobox
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    A searchable select. Type to filter the options, then pick one; the choice is checked in the list and can be cleared from the input.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(50% - 8px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '280px', justifyContent: 'center', paddingTop: '40px' }}>
        <div layer-name="Label + Combobox" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Framework" />
          <Combobox style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          An input with a caret trigger inside its right edge, so it reads as a select you can type into.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Open" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(50% - 8px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '280px', justifyContent: 'center', paddingTop: '40px' }}>
        <div layer-name="Label + Combobox" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Framework" />
          <Combobox value="Astro" open={true} highlighted="Remix" style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Open with a selection
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Reopening shows every option. The chosen one is darker with a teal check, and a clear button joins the caret.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Filtering" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(50% - 8px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '280px', justifyContent: 'center', paddingTop: '40px' }}>
        <div layer-name="Label + Combobox" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Framework" />
          <Combobox inputValue="s" open={true} highlighted="SvelteKit" state="focus" style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Filtering
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Typing narrows the list to options containing the text, ignoring case.
        </span>
      </div>
    </div>
    <div layer-name="Cell — No results" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(50% - 8px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '280px', justifyContent: 'center', paddingTop: '40px' }}>
        <div layer-name="Label + Combobox" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Framework" />
          <Combobox inputValue="Gatsby" open={true} state="focus" style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          No results
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Combobox.Empty keeps the popup open with a short grayscale-10 message.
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
        <Combobox style={{ width: 256 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Hover
        </span>
        <Combobox state="hover" style={{ width: 256 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Focus
        </span>
        <Combobox value="Astro" state="focus" style={{ width: 256 }} />
      </div>
    </div>
    <div layer-name="Row — Item" style={{ alignItems: 'end', display: 'flex' }}>
      <span style={{ display: 'inline-block', flexShrink: '0', paddingBottom: '4px', width: '160px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          ComboboxItem
        </span>
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Default
        </span>
        <ComboboxItem style={{ width: 256 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Highlighted
        </span>
        <ComboboxItem highlighted={true} style={{ width: 256 }} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flexShrink: '0', gap: '12px', width: '276px' }}>
        <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
          Selected
        </span>
        <ComboboxItem selected={true} style={{ width: 256 }} />
      </div>
    </div>
  </div>
</div>
</>
