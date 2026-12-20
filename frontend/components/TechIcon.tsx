import type { ComponentType } from "react";
import {
  AudioLines,
  Box,
  Compass,
  Cpu,
  Droplets,
  Fan,
  Flame,
  Gauge,
  Ruler,
  ShieldCheck,
  Thermometer,
  Wind,
  Zap,
} from "lucide-react";
import type { TechIconKey } from "@/types/portfolio";

const ICON_MAP: Record<TechIconKey, ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  hvac: Wind,
  electrical: Zap,
  plumbing: Droplets,
  fire: Flame,
  bim: Box,
  cad: Compass,
  bms: Cpu,
  ventilation: Fan,
  hydronics: Thermometer,
  energy: Gauge,
  acoustics: AudioLines,
  controls: Ruler,
  codes: ShieldCheck,
};

interface TechIconProps {
  iconKey: TechIconKey;
  className?: string;
  color?: string;
}

export function TechIcon({ iconKey, className = "h-7 w-7", color }: TechIconProps) {
  const Icon = ICON_MAP[iconKey];
  return <Icon className={className} style={color ? { color } : undefined} />;
}
