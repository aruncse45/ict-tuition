import { ICON_PATHS, type IconName } from './paths';

type SvgIconProps = {
  name: IconName;
  className?: string;
};

export default function SvgIcon({ name, className = 'h-6 w-6' }: SvgIconProps) {
  const icon = ICON_PATHS[name];
  const viewBox = icon.viewBox ?? '0 0 24 24';

  return (
    <svg
      className={className}
      fill={icon.type === 'fill' ? 'currentColor' : 'none'}
      stroke={icon.type === 'stroke' ? 'currentColor' : undefined}
      viewBox={viewBox}
    >
      {icon.paths.map((path, i) => (
        <path
          key={i}
          d={path.d}
          {...(icon.type === 'stroke'
            ? {
                strokeLinecap: 'round' as const,
                strokeLinejoin: 'round' as const,
                strokeWidth: path.strokeWidth ?? 2,
              }
            : {})}
        />
      ))}
    </svg>
  );
}

export type { IconName };
