
import { icons, type IconName } from "./iconMap";

type IconProps = {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
  label?: string;
};

export function Icon({
  name,
  size = 20,
  className,
  strokeWidth = 1.8,
  label,
}: IconProps) {
  const Component = icons[name];

  if (!Component) {
    console.warn(`Icon "${name}" was not found in iconMap.`);
    return null;
  }

  return (
    <Component
      size={size}
      strokeWidth={strokeWidth}
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    />
  );
}

export default Icon;
