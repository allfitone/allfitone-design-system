import {
  forwardRef,
  type ForwardedRef,
  type ForwardRefExoticComponent,
  type RefAttributes,
} from "react";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  ChartLine,
  Check,
  Camera,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  CircleCheck,
  CircleX,
  CirclePlus,
  ClipboardList,
  Clock3,
  Compass,
  Copy,
  Download,
  Image,
  Share,
  Dumbbell,
  Ellipsis,
  Flag,
  Heart,
  History,
  House,
  Info,
  LayoutDashboard,
  Library,
  ListChecks,
  LoaderCircle,
  Lock,
  Medal,
  Menu,
  GripVertical,
  Minus,
  Moon,
  Pause,
  Pencil,
  Play,
  Plus,
  PanelLeft,
  Repeat,
  RefreshCw,
  Search,
  Settings,
  Target,
  ShieldCheck,
  Trash2,
  TriangleAlert,
  Utensils,
  UserRound,
  UsersRound,
  Weight,
  X,
  Zap,
  WavesHorizontal,
  WavesLadder,
  Volleyball,
  Trophy,
  Tent,
  Sunset,
  Sunrise,
  Star,
  Snowflake,
  Route,
  Leaf,
  Infinity,
  Hourglass,
  Gauge,
  Feather,
  Brain,
  BicepsFlexed,
  BatteryFull,
  Timer,
  Mountain,
  HeartPulse,
  Footprints,
  Flower,
  Flame,
  Bike,
  type LucideIcon,
  type LucideProps,
  Apple,
  Banana,
  Bean,
  Beef,
  CakeSlice,
  Candy,
  Carrot,
  Citrus,
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  Droplet,
  Drumstick,
  Egg,
  Fish,
  GlassWater,
  Grape,
  Ham,
  Hamburger,
  IceCreamCone,
  LeafyGreen,
  Milk,
  Nut,
  Pizza,
  Popcorn,
  Salad,
  Sandwich,
  Soup,
  Torus,
  Wheat,
  Wine,
  Eye,
  EyeOff,
  Mail,
} from "lucide-react";

import {
  iconCatalog,
  iconSize,
  iconStrokeWidth,
  type IconName,
  type IconSize,
  type IconSource,
  type IconStroke,
} from "./index.js";

const sourceComponents = {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  CalendarDays,
  ChartNoAxesCombined,
  ChartLine,
  Check,
  Camera,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  CircleCheck,
  CircleX,
  CirclePlus,
  ClipboardList,
  Clock3,
  Compass,
  Copy,
  Download,
  Image,
  Share,
  Dumbbell,
  Ellipsis,
  Flag,
  Heart,
  History,
  House,
  Info,
  LayoutDashboard,
  Library,
  ListChecks,
  LoaderCircle,
  Lock,
  Medal,
  Menu,
  GripVertical,
  Minus,
  Moon,
  PanelLeft,
  Pause,
  Pencil,
  Play,
  Plus,
  Repeat,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Target,
  Trash2,
  TriangleAlert,
  Utensils,
  UserRound,
  UsersRound,
  Weight,
  X,
  Zap,
  Bike,
  Flame,
  Flower,
  Footprints,
  HeartPulse,
  Mountain,
  Timer,
  WavesHorizontal,
  BatteryFull,
  BicepsFlexed,
  Brain,
  Feather,
  Gauge,
  Hourglass,
  Infinity,
  Leaf,
  Route,
  Snowflake,
  Star,
  Sunrise,
  Sunset,
  Tent,
  Trophy,
  Volleyball,
  WavesLadder,
  Apple,
  Banana,
  Bean,
  Beef,
  CakeSlice,
  Candy,
  Carrot,
  Citrus,
  Coffee,
  Cookie,
  Croissant,
  CupSoda,
  Droplet,
  Drumstick,
  Egg,
  Fish,
  GlassWater,
  Grape,
  Ham,
  Hamburger,
  IceCreamCone,
  LeafyGreen,
  Milk,
  Nut,
  Pizza,
  Popcorn,
  Salad,
  Sandwich,
  Soup,
  Torus,
  Wheat,
  Wine,
  Eye,
  EyeOff,
  Mail,
} satisfies Record<IconSource, LucideIcon>;

type IconSizeProps =
  | { size?: IconSize | undefined; customSize?: never }
  | { size?: never; customSize: number };

type IconStrokeProps =
  | { strokeScale?: IconStroke | undefined; customStrokeWidth?: never }
  | { strokeScale?: never; customStrokeWidth: number };

export type SemanticIconProps = Omit<LucideProps, "size" | "strokeWidth"> &
  IconSizeProps &
  IconStrokeProps & {
    decorative?: boolean | undefined;
  };

export type FoundationIconProps = SemanticIconProps & {
  name: IconName;
};

function positiveFinite(value: number, label: string) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${label} must be a positive finite number.`);
  }
  return value;
}

function renderIcon(
  Icon: LucideIcon,
  {
    size,
    customSize,
    strokeScale,
    customStrokeWidth,
    decorative,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-hidden": ariaHidden,
    role,
    ...props
  }: SemanticIconProps,
  ref: ForwardedRef<SVGSVGElement>,
) {
  const resolvedSize = customSize === undefined
    ? iconSize[size ?? "md"]
    : positiveFinite(customSize, "customSize");
  const resolvedStrokeWidth = customStrokeWidth === undefined
    ? iconStrokeWidth[strokeScale ?? "default"]
    : positiveFinite(customStrokeWidth, "customStrokeWidth");
  const hasAccessibleName = Boolean(ariaLabel || ariaLabelledBy);
  const explicitlyHidden = ariaHidden === true || ariaHidden === "true";
  const explicitlyVisible = ariaHidden === false || ariaHidden === "false";
  const isDecorative = explicitlyHidden
    ? true
    : explicitlyVisible
      ? false
      : decorative ?? !hasAccessibleName;

  return (
    <Icon
      {...props}
      ref={ref}
      size={resolvedSize}
      strokeWidth={resolvedStrokeWidth}
      aria-label={isDecorative ? undefined : ariaLabel}
      aria-labelledby={isDecorative ? undefined : ariaLabelledBy}
      aria-hidden={isDecorative}
      role={role ?? (isDecorative ? "presentation" : "img")}
    />
  );
}

export const FoundationIcon = forwardRef<SVGSVGElement, FoundationIconProps>(
  function FoundationIcon({ name, ...props }, ref) {
    const source = iconCatalog[name].source;
    return renderIcon(sourceComponents[source], props, ref);
  },
);

function createSemanticIcon(
  displayName: string,
  Icon: LucideIcon,
): ForwardRefExoticComponent<SemanticIconProps & RefAttributes<SVGSVGElement>> {
  const Component = forwardRef<SVGSVGElement, SemanticIconProps>(
    function SemanticFoundationIcon(props, ref) {
      return renderIcon(Icon, props, ref);
    },
  );
  Component.displayName = displayName;
  return Component;
}

export const BackIcon = /* @__PURE__ */ createSemanticIcon("BackIcon", ArrowLeft);
export const ForwardIcon = /* @__PURE__ */ createSemanticIcon("ForwardIcon", ArrowRight);
export const ExpandIcon = /* @__PURE__ */ createSemanticIcon("ExpandIcon", ChevronDown);
export const CollapseIcon = /* @__PURE__ */ createSemanticIcon("CollapseIcon", ChevronUp);
export const ExternalIcon = /* @__PURE__ */ createSemanticIcon("ExternalIcon", ArrowUpRight);
export const MenuIcon = /* @__PURE__ */ createSemanticIcon("MenuIcon", Menu);
export const CloseIcon = /* @__PURE__ */ createSemanticIcon("CloseIcon", X);
export const AddIcon = /* @__PURE__ */ createSemanticIcon("AddIcon", Plus);
export const EditIcon = /* @__PURE__ */ createSemanticIcon("EditIcon", Pencil);
export const RemoveIcon = /* @__PURE__ */ createSemanticIcon("RemoveIcon", Trash2);
export const SearchIcon = /* @__PURE__ */ createSemanticIcon("SearchIcon", Search);
export const CheckIcon = /* @__PURE__ */ createSemanticIcon("CheckIcon", Check);
export const IndeterminateIcon = /* @__PURE__ */ createSemanticIcon("IndeterminateIcon", Minus);
export const LoadingIcon = /* @__PURE__ */ createSemanticIcon("LoadingIcon", LoaderCircle);
export const SuccessIcon = /* @__PURE__ */ createSemanticIcon("SuccessIcon", CircleCheck);
export const WarningIcon = /* @__PURE__ */ createSemanticIcon("WarningIcon", TriangleAlert);
export const ErrorIcon = /* @__PURE__ */ createSemanticIcon("ErrorIcon", CircleX);
export const InfoIcon = /* @__PURE__ */ createSemanticIcon("InfoIcon", Info);
export const MoreIcon = /* @__PURE__ */ createSemanticIcon("MoreIcon", Ellipsis);
export const PanelIcon = /* @__PURE__ */ createSemanticIcon("PanelIcon", PanelLeft);
export const OverviewIcon = /* @__PURE__ */ createSemanticIcon("OverviewIcon", LayoutDashboard);
export const CalendarIcon = /* @__PURE__ */ createSemanticIcon("CalendarIcon", CalendarDays);
export const TimeIcon = /* @__PURE__ */ createSemanticIcon("TimeIcon", Clock3);
export const PersonIcon = /* @__PURE__ */ createSemanticIcon("PersonIcon", UserRound);
export const PeopleIcon = /* @__PURE__ */ createSemanticIcon("PeopleIcon", UsersRound);
export const OrganizationIcon = /* @__PURE__ */ createSemanticIcon("OrganizationIcon", Building2);
export const TrainingIcon = /* @__PURE__ */ createSemanticIcon("TrainingIcon", Dumbbell);
export const OperationIcon = /* @__PURE__ */ createSemanticIcon("OperationIcon", ClipboardList);
export const BusinessIcon = /* @__PURE__ */ createSemanticIcon("BusinessIcon", ChartNoAxesCombined);
export const PermissionsIcon = /* @__PURE__ */ createSemanticIcon("PermissionsIcon", ShieldCheck);
export const SettingsIcon = /* @__PURE__ */ createSemanticIcon("SettingsIcon", Settings);
export const TargetIcon = /* @__PURE__ */ createSemanticIcon("TargetIcon", Target);
export const RestIcon = /* @__PURE__ */ createSemanticIcon("RestIcon", Moon);
export const LockedIcon = /* @__PURE__ */ createSemanticIcon("LockedIcon", Lock);
export const ExploreIcon = /* @__PURE__ */ createSemanticIcon("ExploreIcon", Compass);
export const SubtractIcon = /* @__PURE__ */ createSemanticIcon("SubtractIcon", Minus);
export const ReorderIcon = /* @__PURE__ */ createSemanticIcon("ReorderIcon", GripVertical);
export const DuplicateIcon = /* @__PURE__ */ createSemanticIcon("DuplicateIcon", Copy);
export const LibraryIcon = /* @__PURE__ */ createSemanticIcon("LibraryIcon", Library);
export const ImageIcon = /* @__PURE__ */ createSemanticIcon("ImageIcon", Image);
export const DownloadIcon = /* @__PURE__ */ createSemanticIcon("DownloadIcon", Download);
export const ShareIcon = /* @__PURE__ */ createSemanticIcon("ShareIcon", Share);
export const ActivityIcon = /* @__PURE__ */ createSemanticIcon("ActivityIcon", Activity);
export const WeightIcon = /* @__PURE__ */ createSemanticIcon("WeightIcon", Weight);
export const RaceIcon = /* @__PURE__ */ createSemanticIcon("RaceIcon", Flag);
export const HeartIcon = /* @__PURE__ */ createSemanticIcon("HeartIcon", Heart);
export const HomeIcon = /* @__PURE__ */ createSemanticIcon("HomeIcon", House);
export const HistoryIcon = /* @__PURE__ */ createSemanticIcon("HistoryIcon", History);
export const NextIcon = /* @__PURE__ */ createSemanticIcon("NextIcon", ChevronRight);
export const NotificationIcon = /* @__PURE__ */ createSemanticIcon("NotificationIcon", Bell);
export const CreateIcon = /* @__PURE__ */ createSemanticIcon("CreateIcon", CirclePlus);
export const CameraIcon = /* @__PURE__ */ createSemanticIcon("CameraIcon", Camera);
export const FreestyleIcon = /* @__PURE__ */ createSemanticIcon("FreestyleIcon", Zap);
export const ChecklistIcon = /* @__PURE__ */ createSemanticIcon("ChecklistIcon", ListChecks);
export const NutritionIcon = /* @__PURE__ */ createSemanticIcon("NutritionIcon", Utensils);
export const ProgressIcon = /* @__PURE__ */ createSemanticIcon("ProgressIcon", ChartLine);
export const FrequencyIcon = /* @__PURE__ */ createSemanticIcon("FrequencyIcon", Repeat);
export const LevelIcon = /* @__PURE__ */ createSemanticIcon("LevelIcon", Medal);
export const StartIcon = /* @__PURE__ */ createSemanticIcon("StartIcon", Play);
export const FlipIcon = /* @__PURE__ */ createSemanticIcon("FlipIcon", RefreshCw);
export const PauseIcon = /* @__PURE__ */ createSemanticIcon("PauseIcon", Pause);
export const RunIcon = /* @__PURE__ */ createSemanticIcon("RunIcon", Footprints);
export const CyclingIcon = /* @__PURE__ */ createSemanticIcon("CyclingIcon", Bike);
export const IntervalIcon = /* @__PURE__ */ createSemanticIcon("IntervalIcon", Timer);
export const CardioIcon = /* @__PURE__ */ createSemanticIcon("CardioIcon", HeartPulse);
export const BurnIcon = /* @__PURE__ */ createSemanticIcon("BurnIcon", Flame);
export const MountainIcon = /* @__PURE__ */ createSemanticIcon("MountainIcon", Mountain);
export const MobilityIcon = /* @__PURE__ */ createSemanticIcon("MobilityIcon", Flower);
export const SwimIcon = /* @__PURE__ */ createSemanticIcon("SwimIcon", WavesHorizontal);
export const ArmsIcon = /* @__PURE__ */ createSemanticIcon("ArmsIcon", BicepsFlexed);
export const EnduranceIcon = /* @__PURE__ */ createSemanticIcon("EnduranceIcon", Infinity);
export const PaceIcon = /* @__PURE__ */ createSemanticIcon("PaceIcon", Gauge);
export const EnergyIcon = /* @__PURE__ */ createSemanticIcon("EnergyIcon", BatteryFull);
export const FocusIcon = /* @__PURE__ */ createSemanticIcon("FocusIcon", Brain);
export const RecoveryIcon = /* @__PURE__ */ createSemanticIcon("RecoveryIcon", Leaf);
export const MorningIcon = /* @__PURE__ */ createSemanticIcon("MorningIcon", Sunrise);
export const EveningIcon = /* @__PURE__ */ createSemanticIcon("EveningIcon", Sunset);
export const ColdIcon = /* @__PURE__ */ createSemanticIcon("ColdIcon", Snowflake);
export const OutdoorIcon = /* @__PURE__ */ createSemanticIcon("OutdoorIcon", Tent);
export const RouteIcon = /* @__PURE__ */ createSemanticIcon("RouteIcon", Route);
export const PoolIcon = /* @__PURE__ */ createSemanticIcon("PoolIcon", WavesLadder);
export const TeamIcon = /* @__PURE__ */ createSemanticIcon("TeamIcon", Volleyball);
export const RecordIcon = /* @__PURE__ */ createSemanticIcon("RecordIcon", Trophy);
export const FavouriteIcon = /* @__PURE__ */ createSemanticIcon("FavouriteIcon", Star);
export const LightIcon = /* @__PURE__ */ createSemanticIcon("LightIcon", Feather);
export const CountdownIcon = /* @__PURE__ */ createSemanticIcon("CountdownIcon", Hourglass);
export const EggIcon = /* @__PURE__ */ createSemanticIcon("EggIcon", Egg);
export const DairyIcon = /* @__PURE__ */ createSemanticIcon("DairyIcon", Milk);
export const GrainIcon = /* @__PURE__ */ createSemanticIcon("GrainIcon", Wheat);
export const BreadIcon = /* @__PURE__ */ createSemanticIcon("BreadIcon", Croissant);
export const SandwichIcon = /* @__PURE__ */ createSemanticIcon("SandwichIcon", Sandwich);
export const MeatIcon = /* @__PURE__ */ createSemanticIcon("MeatIcon", Beef);
export const PoultryIcon = /* @__PURE__ */ createSemanticIcon("PoultryIcon", Drumstick);
export const FishIcon = /* @__PURE__ */ createSemanticIcon("FishIcon", Fish);
export const HamIcon = /* @__PURE__ */ createSemanticIcon("HamIcon", Ham);
export const FruitIcon = /* @__PURE__ */ createSemanticIcon("FruitIcon", Apple);
export const BananaIcon = /* @__PURE__ */ createSemanticIcon("BananaIcon", Banana);
export const CitrusIcon = /* @__PURE__ */ createSemanticIcon("CitrusIcon", Citrus);
export const GrapeIcon = /* @__PURE__ */ createSemanticIcon("GrapeIcon", Grape);
export const VegetableIcon = /* @__PURE__ */ createSemanticIcon("VegetableIcon", Carrot);
export const SaladIcon = /* @__PURE__ */ createSemanticIcon("SaladIcon", Salad);
export const GreensIcon = /* @__PURE__ */ createSemanticIcon("GreensIcon", LeafyGreen);
export const LegumeIcon = /* @__PURE__ */ createSemanticIcon("LegumeIcon", Bean);
export const NutIcon = /* @__PURE__ */ createSemanticIcon("NutIcon", Nut);
export const SoupIcon = /* @__PURE__ */ createSemanticIcon("SoupIcon", Soup);
export const CoffeeIcon = /* @__PURE__ */ createSemanticIcon("CoffeeIcon", Coffee);
export const DrinkIcon = /* @__PURE__ */ createSemanticIcon("DrinkIcon", CupSoda);
export const WaterIcon = /* @__PURE__ */ createSemanticIcon("WaterIcon", GlassWater);
export const SweetIcon = /* @__PURE__ */ createSemanticIcon("SweetIcon", Candy);
export const CookieIcon = /* @__PURE__ */ createSemanticIcon("CookieIcon", Cookie);
export const DessertIcon = /* @__PURE__ */ createSemanticIcon("DessertIcon", IceCreamCone);
export const CakeIcon = /* @__PURE__ */ createSemanticIcon("CakeIcon", CakeSlice);
export const PizzaIcon = /* @__PURE__ */ createSemanticIcon("PizzaIcon", Pizza);
export const BurgerIcon = /* @__PURE__ */ createSemanticIcon("BurgerIcon", Hamburger);
export const SnackIcon = /* @__PURE__ */ createSemanticIcon("SnackIcon", Popcorn);
export const OilIcon = /* @__PURE__ */ createSemanticIcon("OilIcon", Droplet);
export const WineIcon = /* @__PURE__ */ createSemanticIcon("WineIcon", Wine);
export const CheeseIcon = /* @__PURE__ */ createSemanticIcon("CheeseIcon", Torus);
export const RevealIcon = /* @__PURE__ */ createSemanticIcon("RevealIcon", Eye);
export const ConcealIcon = /* @__PURE__ */ createSemanticIcon("ConcealIcon", EyeOff);
export const MailIcon = /* @__PURE__ */ createSemanticIcon("MailIcon", Mail);
