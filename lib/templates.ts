import { TemplateInfo } from "@/types/invitation";

export const TEMPLATES: TemplateInfo[] = [
  {
    id: "royal-gold",
    name: "Royal Gold & Ivory",
    sampleCoupleAmharic: "ሰሎሜ እና ዳዊት",
    sampleCoupleEnglish: "Salome & Dawit",
    tagline: "Regal, timeless elegance with shimmering gold accents",
    description: "Designed for grand Ethiopian & international celebrations. Features rich serif typography, ornate golden crests, soft ivory backgrounds, and warm ambient lighting accents.",
    themeColor: "#0F172A",
    accentColor: "#D97706",
    badge: "Most Popular",
    bgGradient: "from-amber-950 via-zinc-900 to-black",
    fontClass: "font-serif",
    thumbnail: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "boho-botanical",
    name: "Boho Botanical Sanctuary",
    sampleCoupleAmharic: "ሲሳይ እና ርብቃ",
    sampleCoupleEnglish: "Sisay & Rebika",
    tagline: "Soft sage, organic botanicals, and dreamy romance",
    description: "Perfect for outdoor garden, vineyard, or rustic countryside weddings. Filled with hand-drawn leaf motifs, warm terracotta accents, and airy layout.",
    themeColor: "#14532D",
    accentColor: "#D4A373",
    badge: "Trending",
    bgGradient: "from-emerald-950 via-zinc-900 to-stone-950",
    fontClass: "font-sans",
    thumbnail: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "modern-minimal",
    name: "Monochrome Minimalist",
    sampleCoupleAmharic: "ሀና እና ዮሴፍ",
    sampleCoupleEnglish: "Hana & Yosef",
    tagline: "Bold typography, architectural lines, sleek modern luxury",
    description: "Striking black and white design with high editorial typography, sharp contrasts, and clean geometric structures. Ideal for modern urban weddings.",
    themeColor: "#09090B",
    accentColor: "#E4E4E7",
    badge: "Editorial Style",
    bgGradient: "from-zinc-950 via-zinc-900 to-black",
    fontClass: "font-mono",
    thumbnail: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: "midnight-starry",
    name: "Midnight Celestial Starry",
    sampleCoupleAmharic: "ሜሮን እና አበበ",
    sampleCoupleEnglish: "Meron & Abebe",
    tagline: "Enchanting night sky, shimmering gold constellations",
    description: "Deep indigo and sapphire gradient filled with twinkling stars, celestial moon graphics, and luminous golden text. Unforgettable night romance.",
    themeColor: "#1E1B4B",
    accentColor: "#F59E0B",
    badge: "Romantic Night",
    bgGradient: "from-indigo-950 via-slate-950 to-black",
    fontClass: "font-serif",
    thumbnail: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=600"
  }
];

export function getTemplateById(id: string): TemplateInfo {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}
