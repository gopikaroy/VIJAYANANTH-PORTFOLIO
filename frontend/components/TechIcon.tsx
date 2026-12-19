import type { ComponentType } from "react";
import { FaAws } from "react-icons/fa6";
import {
  SiDjango,
  SiDocker,
  SiFigma,
  SiGit,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { TechIconKey } from "@/types/portfolio";

const ICON_MAP: Record<TechIconKey, ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  react: SiReact,
  nextjs: SiNextdotjs,
  typescript: SiTypescript,
  nodejs: SiNodedotjs,
  django: SiDjango,
  python: SiPython,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  tailwind: SiTailwindcss,
  docker: SiDocker,
  git: SiGit,
  aws: FaAws,
  figma: SiFigma,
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
