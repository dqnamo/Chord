import BreadcrumbItem from 'paper:components/{{BreadcrumbItem}}';
import BreadcrumbSeparator from 'paper:components/{{BreadcrumbSeparator}}';
export default function Breadcrumb({
  children = [
    <BreadcrumbItem key="home" label="Home" />,
    <BreadcrumbItem key="components" label="Components" />,
    <BreadcrumbItem key="button" label="Button" current />,
  ],
}: {
  /** BreadcrumbItem instances. A separator is drawn between each pair. Mark the last one current. */
  children?: JSX.Element[];
}) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <div
      layer-name="Breadcrumb"
      style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6 }}
    >
      {items.map((item, i) => (
        <div key={i} layer-name="Crumb" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {i > 0 && <BreadcrumbSeparator />}
          {item}
        </div>
      ))}
    </div>
  );
}
