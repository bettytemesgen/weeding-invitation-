export interface FeatureCategory {
  title: string;
  items: string[];
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  priceAmount: number;
  usdPrice: string;
  period: string;
  description: string;
  subhead?: string;
  popular: boolean;
  badge: string;
  features: string[];
  categories: FeatureCategory[];
  highlight?: boolean;
  clearFeatures: string[];
  idealFor: string;
}

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "basic",
    name: "Basic",
    price: "12,000 ETB",
    priceAmount: 12000,
    usdPrice: "$99 USD",
    period: "One-time payment",
    description: "A beautiful digital wedding invitation with all the essentials.",
    popular: false,
    badge: "Basic",
    idealFor: "Best for simple 1-event wedding ceremonies",
    clearFeatures: [
      "1 Wedding Event & Venue (ሰርግ ብቻ)",
      "Google Maps GPS Venue Directions",
      "5 Couple Photos & Love Story Section",
      "Interactive Envelope Opening Animation",
      "Online RSVP Attendance Confirmation",
      "Live Wedding Day Countdown Timer",
      "English or Amharic Invitation",
      "Dedicated Designer Customizes Everything"
    ],
    features: [
      "Personalized wedding invitation website",
      "Interactive envelope opening animation",
      "Couple's names, wedding date, and invitation message",
      "5 photos and love story section",
      "Wedding countdown timer",
      "1 wedding event",
      "1 venue with Google Maps directions",
      "Online RSVP form & attendance confirmation",
      "Plus-one tracking",
      "Amharic or English",
      "Unique invitation link and QR code",
      "WhatsApp and Telegram sharing",
      "High-resolution invitation card download"
    ],
    categories: [
      {
        title: "Invitation Design",
        items: [
          "Personalized wedding invitation website",
          "Interactive envelope opening animation",
          "Couple's names, wedding date, and invitation message",
          "5 photos and love story section",
          "Wedding countdown timer"
        ]
      },
      {
        title: "Wedding Events",
        items: [
          "1 wedding event",
          "1 venue with Google Maps directions"
        ]
      },
      {
        title: "Guest Management",
        items: [
          "Online RSVP form",
          "Guest attendance confirmation",
          "Plus-one tracking"
        ]
      },
      {
        title: "Sharing & Language",
        items: [
          "Amharic or English",
          "Unique invitation link and QR code",
          "WhatsApp and Telegram sharing",
          "High-resolution invitation card download"
        ]
      }
    ]
  },
  {
    id: "standard",
    name: "Standard",
    price: "16,000 ETB",
    priceAmount: 16000,
    usdPrice: "$130 USD",
    period: "One-time payment",
    description: "More personalization and support for multiple wedding events.",
    subhead: "Everything in Basic, plus:",
    popular: true,
    highlight: true,
    badge: "Popular",
    idealFor: "Best for traditional Wedding + Melse celebrations",
    clearFeatures: [
      "2 Wedding Events: Wedding + Melse (ሰርግ + መልስ)",
      "2 Venue Locations with Google Maps GPS",
      "15 Couple Photos & Romantic Slideshow",
      "Background Wedding Music (የሰርግ ሙዚቃ)",
      "Custom Couple Monogram Crest (የጥንዶች አርማ)",
      "Wedding Day Timeline & Schedule",
      "Guest RSVP Dashboard + Excel Export",
      "Bilingual: English + Amharic (Dual በሁለቱም)",
      "Dedicated Designer Setup within 24 Hours"
    ],
    features: [
      "Everything in Basic, plus:",
      "15 photos & romantic photo slideshow",
      "Custom couple monogram",
      "Custom colors and fonts",
      "Background wedding music",
      "Up to 2 wedding events & 2 venue locations",
      "Wedding day timeline and schedule",
      "Guest list management & RSVP dashboard",
      "Guest list export to Excel/CSV",
      "RSVP reminder tools",
      "Amharic and English",
      "Personalized invitation messages",
      "RSVP notification options"
    ],
    categories: [
      {
        title: "Invitation Design",
        items: [
          "15 photos",
          "Custom couple monogram",
          "Custom colors and fonts",
          "Romantic photo slideshow",
          "Background wedding music"
        ]
      },
      {
        title: "Wedding Events",
        items: [
          "Up to 2 wedding events",
          "2 venue locations",
          "Wedding day timeline and schedule"
        ]
      },
      {
        title: "Guest Management",
        items: [
          "Guest list management",
          "RSVP dashboard",
          "Guest list export to Excel/CSV",
          "RSVP reminder tools"
        ]
      },
      {
        title: "Sharing & Language",
        items: [
          "Amharic and English",
          "Personalized invitation messages",
          "RSVP notification options"
        ]
      }
    ]
  },
  {
    id: "ultimate",
    name: "Ultimate",
    price: "28,500 ETB",
    priceAmount: 28500,
    usdPrice: "$225 USD",
    period: "One-time payment",
    description: "A complete digital wedding and guest management experience.",
    subhead: "Everything in Standard, plus:",
    popular: false,
    badge: "Ultimate VIP",
    idealFor: "Best for large weddings & multi-day VIP celebrations",
    clearFeatures: [
      "Up to 4 Events & Venues (ሰርግ፣ መልስ፣ ክርስትና...)",
      "Up to 100 Photos & Wedding Video Teaser",
      "VIP Guest QR Entrance Tickets (የበር QR ኮድ)",
      "Live Door QR Scanner App for Ushers",
      "Background Wedding Music & Custom Monogram",
      "Family & VIP Table Guest Management",
      "4 Languages (English, Amharic, Oromo, Tigrinya)",
      "Priority VIP Designer & Fast 24h Turnaround"
    ],
    features: [
      "Everything in Standard, plus:",
      "Up to 100 photos",
      "Wedding video teaser",
      "Bride and groom profile pages",
      "Custom invitation URL",
      "Up to 4 wedding events & 4 venue locations",
      "Separate event details and schedules",
      "Guest-specific QR tickets",
      "Live QR entrance scanner & duplicate check-in prevention",
      "Family and guest group management",
      "Advanced attendance analytics",
      "Digital wedding memory wall",
      "Amharic, English, Afaan Oromo, and Tigrinya",
      "Guest language selection & blessing links",
      "Priority setup & custom graphic design assistance",
      "Priority customer support"
    ],
    categories: [
      {
        title: "Invitation Design",
        items: [
          "Up to 100 photos",
          "Wedding video teaser",
          "Bride and groom profile pages",
          "Custom invitation URL"
        ]
      },
      {
        title: "Wedding Events",
        items: [
          "Up to 4 wedding events",
          "4 venue locations",
          "Separate event details and schedules"
        ]
      },
      {
        title: "Guest Management",
        items: [
          "Guest-specific QR tickets",
          "Live QR entrance scanner",
          "Duplicate check-in prevention",
          "Family and guest group management",
          "Advanced attendance analytics",
          "Digital wedding memory wall"
        ]
      },
      {
        title: "Sharing & Language",
        items: [
          "Amharic, English, Afaan Oromo, and Tigrinya",
          "Guest language selection",
          "Digital wedding blessing links"
        ]
      },
      {
        title: "Premium Services",
        items: [
          "Priority setup",
          "Custom graphic design assistance",
          "Priority customer support"
        ]
      }
    ]
  }
];

export function getPackageById(packageId?: string | null): PricingPackage {
  if (!packageId) return PRICING_PACKAGES[1]; // Default to Standard (Popular - 16,000 ETB)
  const normalized = packageId.toLowerCase().trim();
  // Map legacy aliases
  if (normalized === "premium") return PRICING_PACKAGES[1]; // maps to standard
  if (normalized === "royal") return PRICING_PACKAGES[2]; // maps to ultimate
  const found = PRICING_PACKAGES.find(
    (p) => p.id === normalized || p.name.toLowerCase().includes(normalized)
  );
  return found || PRICING_PACKAGES[1];
}
