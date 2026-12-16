import Menubar from 'paper:components/{{Menubar}}';
import MenubarMenu from 'paper:components/{{MenubarMenu}}';
import MenubarItem from 'paper:components/{{MenubarItem}}';
import MenubarSeparator from 'paper:components/{{MenubarSeparator}}';

<>
<div layer-name="Header" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
  <div layer-name="Meta" style={{ alignItems: 'center', display: 'flex', gap: '16px' }}>
    <span style={{ color: 'var(--color-accent-11)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
      Navigation
    </span>
    <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px' }}>
      components/public/Menubar.tsx
    </span>
  </div>
  <h1 style={{ color: 'var(--color-grayscale-12)', fontFamily: 'var(--font-sans)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.025em', lineHeight: '44px' }}>
    Menubar
  </h1>
  <p style={{ color: 'var(--color-grayscale-11)', fontFamily: 'var(--font-sans)', fontSize: '16px', lineHeight: '24px', width: '560px' }}>
    A row of application menus, like File, Edit and View, in one bordered bar. Each trigger opens its menu 6px below, aligned to its start.
  </p>
</div>
<div layer-name="Section — Variants" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
  <span layer-name="Section label" style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.08em', lineHeight: '16px', textTransform: 'uppercase' }}>
    Variants
  </span>
  <div layer-name="Grid" style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
    <div layer-name="Cell — Default" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '272px', justifyContent: 'center', paddingTop: '40px' }}>
        <Menubar>
          <MenubarMenu key="1" label="File" />
          <MenubarMenu key="2" label="Edit" items={[
            <MenubarItem key="3" label="Undo" />,
            <MenubarItem key="4" label="Redo" />,
            <MenubarSeparator key="5" />,
            <MenubarItem key="6" label="Cut" />,
            <MenubarItem key="7" label="Copy" />,
            <MenubarItem key="8" label="Paste" />
          ]} />
          <MenubarMenu key="9" label="View" items={[
            <MenubarItem key="10" label="Zoom In" />,
            <MenubarItem key="11" label="Zoom Out" />,
            <MenubarSeparator key="12" />,
            <MenubarItem key="13" label="Full Screen" />
          ]} />
        </Menubar>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Default
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          Triggers sit 2px apart inside a 4px-padded bar with a soft border.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Open" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '272px', justifyContent: 'center', paddingTop: '40px' }}>
        <Menubar>
          <MenubarMenu key="14" label="File" open={true} />
          <MenubarMenu key="15" label="Edit" items={[
            <MenubarItem key="16" label="Undo" />,
            <MenubarItem key="17" label="Redo" />,
            <MenubarSeparator key="18" />,
            <MenubarItem key="19" label="Cut" />,
            <MenubarItem key="20" label="Copy" />,
            <MenubarItem key="21" label="Paste" />
          ]} />
          <MenubarMenu key="22" label="View" items={[
            <MenubarItem key="23" label="Zoom In" />,
            <MenubarItem key="24" label="Zoom Out" />,
            <MenubarSeparator key="25" />,
            <MenubarItem key="26" label="Full Screen" />
          ]} />
        </Menubar>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Open
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          The open trigger keeps its fill. The popup is at least 176px wide, with a medium shadow.
        </span>
      </div>
    </div>
    <div layer-name="Cell — Highlighted" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: 'calc(33.3333% - 10.6667px)' }}>
      <div layer-name="Stage" style={{ alignItems: 'start', backgroundColor: 'var(--color-grayscale-1)', borderColor: 'var(--color-grayscale-4)', borderRadius: 'var(--radius-xl)', borderStyle: 'solid', borderWidth: '1px', display: 'flex', flexShrink: '0', height: '272px', justifyContent: 'center', paddingTop: '40px' }}>
        <Menubar>
          <MenubarMenu key="27" label="File" />
          <MenubarMenu key="28" label="Edit" open={true} items={[
            <MenubarItem key="29" label="Undo" />,
            <MenubarItem key="30" label="Redo" state="disabled" />,
            <MenubarSeparator key="31" />,
            <MenubarItem key="32" label="Cut" />,
            <MenubarItem key="33" label="Copy" state="highlighted" />,
            <MenubarItem key="34" label="Paste" />
          ]} />
          <MenubarMenu key="35" label="View" items={[
            <MenubarItem key="36" label="Zoom In" />,
            <MenubarItem key="37" label="Zoom Out" />,
            <MenubarSeparator key="38" />,
            <MenubarItem key="39" label="Full Screen" />
          ]} />
        </Menubar>
      </div>
      <div layer-name="Caption" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px' }}>
          Highlighted item
        </span>
        <span style={{ color: 'var(--color-grayscale-11)', display: 'inline-block', fontFamily: 'var(--font-sans)', fontSize: '14px', lineHeight: '20px' }}>
          The item under the pointer or keyboard fills grey. Disabled items fade to a lighter grey.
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
        Hover / Highlighted
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '200px' }}>
        Focus
      </span>
      <span style={{ color: 'var(--color-grayscale-10)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-mono)', fontSize: '12px', lineHeight: '16px', width: '200px' }}>
        Disabled
      </span>
    </div>
    <div layer-name="Row — Trigger" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        Trigger
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <MenubarMenu label="File" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <MenubarMenu label="File" state="hover" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <MenubarMenu label="File" state="focus" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }} />
    </div>
    <div layer-name="Row — Item" style={{ alignItems: 'center', display: 'flex' }}>
      <span style={{ color: 'var(--color-grayscale-12)', display: 'inline-block', flexShrink: '0', fontFamily: 'var(--font-sans)', fontSize: '14px', fontWeight: 500, lineHeight: '20px', width: '200px' }}>
        MenubarItem
      </span>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <MenubarItem label="New File" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <MenubarItem label="New File" state="highlighted" />
      </div>
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }} />
      <div style={{ display: 'flex', flexShrink: '0', width: '200px' }}>
        <MenubarItem label="New File" state="disabled" />
      </div>
    </div>
  </div>
</div>
</>
