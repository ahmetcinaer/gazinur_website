import {
  Activity,
  Award,
  CheckCircle2,
  Clock,
  Container,
  CreditCard,
  Droplet,
  Eye,
  FileCheck2,
  Fuel,
  Gauge,
  HardHat,
  History,
  Leaf,
  Map,
  MessageCircle,
  PhoneCall,
  Radar,
  RefreshCw,
  Scale,
  ShieldCheck,
  Truck,
  UserCheck,
  Warehouse,
} from "lucide-react";
import type { IconKey } from "@/types/content";

interface AppIconProps {
  name: IconKey;
  className?: string;
}

export function AppIcon({ name, className = "h-6 w-6" }: AppIconProps) {
  switch (name) {
    case "history":
      return <History className={className} aria-hidden="true" />;
    case "truck":
      return <Truck className={className} aria-hidden="true" />;
    case "map":
      return <Map className={className} aria-hidden="true" />;
    case "radar":
      return <Radar className={className} aria-hidden="true" />;
    case "droplet":
      return <Droplet className={className} aria-hidden="true" />;
    case "fuel":
      return <Fuel className={className} aria-hidden="true" />;
    case "warehouse":
      return <Warehouse className={className} aria-hidden="true" />;
    case "shield-check":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "scale":
      return <Scale className={className} aria-hidden="true" />;
    case "eye":
      return <Eye className={className} aria-hidden="true" />;
    case "hard-hat":
      return <HardHat className={className} aria-hidden="true" />;
    case "gauge":
      return <Gauge className={className} aria-hidden="true" />;
    case "credit-card":
      return <CreditCard className={className} aria-hidden="true" />;
    case "clock":
      return <Clock className={className} aria-hidden="true" />;
    case "container":
      return <Container className={className} aria-hidden="true" />;
    case "refresh-cw":
      return <RefreshCw className={className} aria-hidden="true" />;
    case "activity":
      return <Activity className={className} aria-hidden="true" />;
    case "file-check":
      return <FileCheck2 className={className} aria-hidden="true" />;
    case "award":
      return <Award className={className} aria-hidden="true" />;
    case "leaf":
      return <Leaf className={className} aria-hidden="true" />;
    case "user-check":
      return <UserCheck className={className} aria-hidden="true" />;
    case "check-circle":
      return <CheckCircle2 className={className} aria-hidden="true" />;
    case "phone-call":
      return <PhoneCall className={className} aria-hidden="true" />;
    case "message-circle":
      return <MessageCircle className={className} aria-hidden="true" />;
  }
}
