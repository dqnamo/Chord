import Button from 'paper:components/{{Button}}';
import AlertDialog from 'paper:components/{{AlertDialog}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Overlays
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/AlertDialog.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    AlertDialog
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    A modal that stops the flow to confirm a consequential action. It asks one question and always offers a clear way out.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '100%' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '400px', justifyContent: 'center', overflow: 'clip', position: 'relative' }}>
        <div layer-name="Trigger" style={{ display: 'flex', left: '40px', position: 'absolute', top: '40px' }}>
          <Button label="Delete project" variant="secondary" />
        </div>
        <AlertDialog backdrop={true} style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%' }} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Opens from a secondary trigger and centres over a dimmed, blurred backdrop. Focus is trapped until the person answers.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Destructive" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(50% - 8px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center', padding: '32px' }}>
        <AlertDialog />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Destructive
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          The confirm button turns red when the action deletes data or can't be undone.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Confirm" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(50% - 8px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'center', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '240px', justifyContent: 'center', padding: '32px' }}>
        <AlertDialog title="Leave without saving?" description="Your edits to this page haven't been saved yet. You can keep editing or discard them." cancelLabel="Keep editing" actionLabel="Leave" destructive={false} />
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Confirm
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Turn off destructive for consequential but recoverable choices. The confirm uses the primary Button.
        </span>
      </div>
    </div>
  </div>
</div>
</>
