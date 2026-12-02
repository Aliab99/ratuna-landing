import {
  ArrowLeftIcon,
  BookOpenTextIcon,
  BriefcaseIcon,
  BuildingsIcon,
  CalendarCheckIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CheckIcon,
  ClockIcon,
  CompassIcon,
  CopyIcon,
  EnvelopeSimpleIcon,
  EyeSlashIcon,
  FileMagnifyingGlassIcon,
  FileTextIcon,
  GraduationCapIcon,
  HardDrivesIcon,
  ListIcon,
  LockKeyIcon,
  MagnifyingGlassIcon,
  PaperPlaneTiltIcon,
  ScalesIcon,
  SealCheckIcon,
  ShieldCheckIcon,
  SlidersHorizontalIcon,
  StackIcon,
  UserCheckIcon,
  WarningIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";

const iconRegistry = {
  alertTriangle: WarningIcon,
  arrowLeft: ArrowLeftIcon,
  bookOpen: BookOpenTextIcon,
  briefcase: BriefcaseIcon,
  building: BuildingsIcon,
  calendarClock: CalendarCheckIcon,
  check: CheckIcon,
  chevronDown: CaretDownIcon,
  chevronLeft: CaretLeftIcon,
  clock: ClockIcon,
  close: XIcon,
  compass: CompassIcon,
  copy: CopyIcon,
  eyeOff: EyeSlashIcon,
  fileCheck: SealCheckIcon,
  fileSearch: FileMagnifyingGlassIcon,
  fileText: FileTextIcon,
  filter: SlidersHorizontalIcon,
  graduationCap: GraduationCapIcon,
  layers: StackIcon,
  lock: LockKeyIcon,
  mail: EnvelopeSimpleIcon,
  menu: ListIcon,
  scale: ScalesIcon,
  search: MagnifyingGlassIcon,
  send: PaperPlaneTiltIcon,
  server: HardDrivesIcon,
  shield: ShieldCheckIcon,
  userCheck: UserCheckIcon,
} as const satisfies Record<string, PhosphorIcon>;

export type IconName = keyof typeof iconRegistry;

const strokeUiIcons = new Set<IconName>([
  "arrowLeft",
  "check",
  "chevronDown",
  "chevronLeft",
  "close",
  "menu",
]);

export type IconProps = {
  name: IconName;
  size?: number;
  weight?: IconWeight;
  className?: string;
};

export function Icon({ name, size = 20, weight, className }: IconProps) {
  const IconComponent = iconRegistry[name];
  const resolvedWeight: IconWeight =
    weight ?? (strokeUiIcons.has(name) ? "regular" : "duotone");

  return (
    <IconComponent
      size={size}
      weight={resolvedWeight}
      aria-hidden="true"
      className={cn("shrink-0", className)}
    />
  );
}
