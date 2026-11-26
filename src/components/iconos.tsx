// Iconos Lucide (vía react-icons/lu): solo se importan los que se usan.
import {
  LuArrowLeft,
  LuArrowRight,
  LuChartColumn,
  LuCheck,
  LuChevronDown,
  LuCoins,
  LuCompass,
  LuExternalLink,
  LuFactory,
  LuHeartHandshake,
  LuLandmark,
  LuLightbulb,
  LuListOrdered,
  LuMaximize,
  LuMinimize,
  LuMinus,
  LuPackageCheck,
  LuPlus,
  LuPresentation,
  LuRocket,
  LuRotateCcw,
  LuSearch,
  LuStore,
  LuUsersRound,
  LuX,
} from 'react-icons/lu';

const ICONS = {
  compass: LuCompass,
  coins: LuCoins,
  heart: LuHeartHandshake,
  users: LuUsersRound,
  package: LuPackageCheck,
  bulb: LuLightbulb,
  store: LuStore,
  rocket: LuRocket,
  search: LuSearch,
  chart: LuChartColumn,
  factory: LuFactory,
  landmark: LuLandmark,
  arrowLeft: LuArrowLeft,
  arrowRight: LuArrowRight,
  check: LuCheck,
  chevron: LuChevronDown,
  external: LuExternalLink,
  list: LuListOrdered,
  maximize: LuMaximize,
  minimize: LuMinimize,
  minus: LuMinus,
  plus: LuPlus,
  present: LuPresentation,
  replay: LuRotateCcw,
  close: LuX,
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name, className, size = '1em' }: { name: IconName; className?: string; size?: string | number }) {
  const Component = ICONS[name];
  return <Component className={className} size={size} aria-hidden="true" focusable="false" />;
}
