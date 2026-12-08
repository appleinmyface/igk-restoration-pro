import {
  Biohazard,
  Cloud,
  Droplets,
  Flame,
  ShieldAlert,
  Wind,
  type LucideIcon,
} from "lucide-react";
import type { ServiceIconKey } from "@/lib/services";

export const ICONS: Record<ServiceIconKey, LucideIcon> = {
  droplets: Droplets,
  biohazard: Biohazard,
  flame: Flame,
  cloud: Cloud,
  wind: Wind,
  shield: ShieldAlert,
};
