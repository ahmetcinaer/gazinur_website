export type Locale = "tr" | "en";

export type IconKey =
  | "history"
  | "truck"
  | "map"
  | "radar"
  | "droplet"
  | "fuel"
  | "warehouse"
  | "shield-check"
  | "scale"
  | "eye"
  | "hard-hat"
  | "gauge"
  | "credit-card"
  | "clock"
  | "container"
  | "refresh-cw"
  | "activity"
  | "file-check"
  | "award"
  | "leaf"
  | "user-check"
  | "check-circle"
  | "phone-call"
  | "message-circle";

export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  companyName: string;
  legalName: string;
  tagline: string;
  description: string;
  logoPath: string;
  ctaLabel: string;
  ctaHref: string;
  navItems: NavItem[];
  quickMenuTitle: string;
  quickLinks: NavItem[];
  legalMenuTitle: string;
  legalLinks: NavItem[];
  contactMenuTitle: string;
  contactPageLinkLabel: string;
  footerSummary: string;
  contact: {
    shortAddress: string;
    fullAddress: string;
    phone: string;
    phoneHref: string;
    email: string;
    emailHref: string;
    taxOfficeAndNo: string;
    mersisNo: string;
    workingHours: string;
    dispatchNote: string;
    coordinates: string;
    highwayExit: string;
    mapsUrl: string;
  };
  copyright: string;
  complianceNote: string;
}

export interface MetricItem {
  id: string;
  value: string;
  label: string;
  icon: IconKey;
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
  icon: IconKey;
}

export interface ServiceDetail {
  id: string;
  code: string;
  category: string;
  badges: string[];
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
  reverse?: boolean;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface RouteCorridor {
  id: "guney" | "icanadolu" | "marmara";
  title: string;
  summary: string;
  vehicleCount: string;
  dailyTripsBadge: string;
  deliveryTime: string;
  mainTerminal: string;
  onTimeRate: string;
  svgPath: string;
  googleMapsDirUrl: string;
  googleMapsEmbedQuery: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
}

export interface PrincipleItem {
  id: string;
  title: string;
  description: string;
  icon: IconKey;
}

export interface ChairmanMessage {
  eyebrow: string;
  title: string;
  quote: string;
  authorName: string;
  authorRole: string;
  note: string;
}

export interface LeadershipMember {
  id: string;
  initials: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  focusAreas: string[];
  photoUrl?: string;
}

export interface TankerClass {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  compartmentsBadge: string;
  countBadge: string;
}

export interface FleetInventoryRow {
  vehicleClass: string;
  material: string;
  capacity: string;
  compartments: string;
  dischargeEquipment: string;
  quantity: number;
}

export interface TelemetryFeature {
  title: string;
  description: string;
}

export interface CertificateDoc {
  id: string;
  title: string;
  code: string;
  meta: string;
  category: string;
  description: string;
  fileUrl: string;
  fileSize: string;
  icon: IconKey;
}

export interface StationFeatureTile {
  title: string;
  description: string;
  icon: IconKey;
}

export interface StationItem {
  id: string;
  regionLabel: string;
  name: string;
  address: string;
  accessNote: string;
  lat: number;
  lng: number;
  coordinates: string;
  mapsUrl: string;
  workingHours: string;
  parkingInfo: string;
  fuelTypes: string[];
  statusLabel: string;
  image: string;
  imageAlt: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalPageData {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  updatedAt: string;
  sections: LegalSection[];
}

export const QUOTE_REQUEST_TYPES = [
  "ADR Tanker Taşımacılığı",
  "Toptan Akaryakıt Tedariki",
  "Depolama & Dağıtım Yönetimi",
  "Filo Kart / İstasyon Anlaşması",
  "Tedarikçi Onay Dosyası",
] as const;

export type QuoteRequestType = (typeof QUOTE_REQUEST_TYPES)[number];

export interface QuoteSubmissionInput {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  requestType: QuoteRequestType | string;
  notes: string;
  kvkkAccepted: boolean;
}

export interface QuoteSubmissionRecord extends QuoteSubmissionInput {
  referenceCode: string;
  receivedAt: string;
  status: "yeni" | "inceleniyor" | "cevaplandi";
}

export interface SupplierPackageInput {
  companyName: string;
  email: string;
}

export interface SupplierPackageRecord extends SupplierPackageInput {
  referenceCode: string;
  receivedAt: string;
}
