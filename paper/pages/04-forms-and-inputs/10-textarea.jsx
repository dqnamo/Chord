import Label from 'paper:components/{{Label}}';
import Textarea from 'paper:components/{{Textarea}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Forms &amp; Inputs
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Textarea.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Textarea
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    A multi-line text field for longer answers like messages and notes. Same border, fill and focus ring as Input, with a height set by rows.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '200px', justifyContent: 'center' }}>
        <div layer-name="Label + Textarea" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Message" />
          <Textarea style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Four rows tall, the size used in the codebase showcase.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Filled" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '200px', justifyContent: 'center' }}>
        <div layer-name="Label + Textarea" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Message" />
          <Textarea value="Loving the new release. Any plans for keyboard shortcuts in the editor?" style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Filled
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Text wraps on 20px lines. The native corner grip lets people resize it.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Compact" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '200px', justifyContent: 'center' }}>
        <div layer-name="Label + Textarea" style={{ display: 'flex', flexDirection: 'column', flexShrink: 0, gap: '6px', width: '256px' }}>
          <Label label="Note" />
          <Textarea placeholder="Add a note for the reviewer" rows={2} style={{ width: '100%' }} />
        </div>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Minimum height
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Fewer rows stop at the 64px floor (min-h-16), so it never reads as an Input.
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
      <span style={{ display: 'inline-block', flexShrink: '0', width: '120px' }} />
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '216px' }}>
        Default
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '216px' }}>
        Hover
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '216px' }}>
        Focus
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '216px' }}>
        Disabled
      </span>
    </div>
    <div layer-name="Row — Empty" style={{ alignItems: 'start', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', paddingTop: '7px', width: '120px' }}>
        Empty
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '216px' }}>
        <Textarea rows={3} style={{ width: 200 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '216px' }}>
        <Textarea rows={3} state="hover" style={{ width: 200 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '216px' }}>
        <Textarea rows={3} state="focus" style={{ width: 200 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '216px' }}>
        <Textarea rows={3} state="disabled" style={{ width: 200 }} />
      </div>
    </div>
    <div layer-name="Row — Filled" style={{ alignItems: 'start', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', paddingTop: '7px', width: '120px' }}>
        Filled
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '216px' }}>
        <Textarea value="Ship it on Friday, after the design review." rows={3} style={{ width: 200 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '216px' }}>
        <Textarea value="Ship it on Friday, after the design review." rows={3} state="hover" style={{ width: 200 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '216px' }}>
        <Textarea value="Ship it on Friday, after the design review." rows={3} state="focus" style={{ width: 200 }} />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '216px' }}>
        <Textarea value="Ship it on Friday, after the design review." rows={3} state="disabled" style={{ width: 200 }} />
      </div>
    </div>
  </div>
</div>
</>
