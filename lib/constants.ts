import type { LeadStatus, LeadServiceType, LeadUrgency } from "@/lib/types/database";

export const COMPANY = {
  name: "Summit Roofing & Restoration",
  phone: "(720) 555-0100",
  email: "hello@summitroofing.co",
  address: "1842 S. Peoria St, Denver, CO 80247",
  license: "CO Roofing License #RC-2019-047",
  hours: "Mon–Sat, 7am–6pm",
  emergencyHours: "24/7 Emergency Line",
  warranty: "10-Year Workmanship Warranty",
} as const;

export const SERVICE_TYPES: { value: LeadServiceType; label: string; description: string; icon: string }[] = [
  {
    value: "inspection",
    label: "Roof Inspection",
    description: "Comprehensive inspection to assess your roof's condition.",
    icon: "🔍",
  },
  {
    value: "repair",
    label: "Roof Repair",
    description: "Fix leaks, missing shingles, flashing, and more.",
    icon: "🔧",
  },
  {
    value: "replacement",
    label: "Full Replacement",
    description: "Complete tear-off and new roof installation.",
    icon: "🏠",
  },
  {
    value: "gutters",
    label: "Gutters & Drainage",
    description: "Install, repair, or clean gutters and downspouts.",
    icon: "💧",
  },
  {
    value: "emergency",
    label: "Emergency Service",
    description: "24/7 emergency response for active leaks or storm damage.",
    icon: "⚡",
  },
  {
    value: "other",
    label: "Other / Not Sure",
    description: "Not sure what you need? We'll help figure it out.",
    icon: "❓",
  },
];

export const SERVICE_AREAS = [
  "Denver",
  "Aurora",
  "Lakewood",
  "Arvada",
  "Westminster",
  "Thornton",
  "Centennial",
  "Highlands Ranch",
  "Castle Rock",
  "Parker",
  "Englewood",
  "Littleton",
];

export const URGENCY_LEVELS: { value: LeadUrgency; label: string }[] = [
  { value: "emergency", label: "Emergency — Active leak or storm damage" },
  { value: "urgent", label: "Urgent — Within 48 hours" },
  { value: "standard", label: "Standard — This week" },
  { value: "flexible", label: "Flexible — No rush" },
];

export const STATUS_LABELS: Record<
  LeadStatus,
  { label: string; className: string }
> = {
  new: {
    label: "New",
    className: "bg-blue-100 text-blue-800",
  },
  contacted: {
    label: "Contacted",
    className: "bg-yellow-100 text-yellow-800",
  },
  booked: {
    label: "Booked",
    className: "bg-green-100 text-green-800",
  },
  closed: {
    label: "Closed",
    className: "bg-slate-100 text-slate-700",
  },
  lost: {
    label: "Lost",
    className: "bg-red-100 text-red-700",
  },
};

export const FAQS = [
  {
    question: "Do you offer free estimates?",
    answer:
      "Yes! We provide free, no-obligation roof inspections and estimates for all residential and commercial projects. Our team will thoroughly assess your roof and provide a detailed written estimate.",
  },
  {
    question: "How long does a typical roof replacement take?",
    answer:
      "Most residential roof replacements are completed in 1–2 days, depending on the size and complexity of the roof. Larger or more complex jobs may take 3–4 days. We'll give you a realistic timeline during your estimate.",
  },
  {
    question: "Do you work with insurance companies?",
    answer:
      "We have extensive experience working with homeowners on insurance claims. We can document the damage and provide the documentation your insurance company needs. However, we cannot guarantee any specific insurance outcome — final decisions are made by your insurer.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve the greater Denver metro area including Aurora, Lakewood, Arvada, Westminster, Thornton, Centennial, Highlands Ranch, Castle Rock, Parker, Englewood, and Littleton. Not sure if we cover your area? Give us a call!",
  },
  {
    question: "What roofing materials do you work with?",
    answer:
      "We install and repair all major roofing types: asphalt shingles (3-tab and architectural), metal roofing, flat/TPO roofing, tile, and cedar shake. We'll help you choose the best material for your home, budget, and climate.",
  },
  {
    question: "Do you offer a warranty?",
    answer:
      "All our installations come with a 10-year workmanship warranty in addition to the manufacturer's material warranty (typically 25–50 years for architectural shingles). We stand behind our work.",
  },
  {
    question: "What should I do if my roof is actively leaking?",
    answer:
      "If you have an active leak, call us immediately at (720) 555-0100 — we offer 24/7 emergency service. In the meantime, place buckets to collect water, move valuables away from the leak, and avoid the attic. Do NOT go on the roof yourself, especially in wet conditions.",
  },
];
