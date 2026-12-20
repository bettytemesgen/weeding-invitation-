"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { InvitationData } from "@/types/invitation";
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  Share2,
  Sparkles,
  Download,
  ExternalLink,
  Camera,
  Check,
  Send,
  MessageCircle,
  Utensils,
  Music,
  Navigation,
  ChevronUp,
  Maximize2,
  X,
  Volume2,
  VolumeX,
  Eye,
  BookOpen,
  QrCode,
  Copy,
  CheckCircle2,
  Ticket,
  ShieldCheck,
  Play,
  Pause,
  Crown,
  Film,
  Users,
  Award,
  Radio,
  Layers,
  MessageSquare
} from "lucide-react";
import { generateCouplePassCode, generateGuestCode, generateQrDataUrl } from "@/lib/qr";

function parseCoupleName(raw?: string, defaultEnglish = "Sisay"): { english: string; amharic: string } {
  if (!raw) return { english: defaultEnglish, amharic: "" };
  const trimmed = raw.trim();
  const match = trimmed.match(/^(.*?)\s*[\(\[]\s*(.*?)\s*[\)\]]$/);
  if (match) {
    const p1 = match[1].trim();
    const p2 = match[2].trim();
    const p1IsLatin = /[a-zA-Z]/.test(p1);
    const p2IsLatin = /[a-zA-Z]/.test(p2);
    const english = p1IsLatin ? p1 : (p2IsLatin ? p2 : defaultEnglish);
    const amharic = !p1IsLatin ? p1 : (!p2IsLatin ? p2 : "");
    return { english: english || defaultEnglish, amharic };
  }
  const hasLatin = /[a-zA-Z]/.test(trimmed);
  return {
    english: hasLatin ? trimmed : defaultEnglish,
    amharic: !hasLatin ? trimmed : ""
  };
}

// 4-Languages Multilingual Content for Ultimate VIP Suite
type Language = "en" | "am" | "om" | "ti";

const I18N: Record<Language, {
  gettingMarried: string;
  scripture: string;
  welcomeTitle: string;
  welcomeDesc: string;
  venueDesc: string;
  saveTheDate: string;
  markCalendar: string;
  eventsTitle: string;
  eventsSubtitle: string;
  galleryTitle: string;
  gallerySubtitle: string;
  videoTitle: string;
  videoSubtitle: string;
  profilesTitle: string;
  profilesSubtitle: string;
  memoryWallTitle: string;
  memoryWallSubtitle: string;
  dressCodeTitle: string;
  dressCodeText: string;
  rsvpTitle: string;
  seeYouTitle: string;
  seeYouSub: string;
}> = {
  en: {
    gettingMarried: "ARE GETTING MARRIED !",
    scripture: "“Therefore what God has joined together, let no one separate.” (Matthew 19:6)",
    welcomeTitle: "DEAR FAMILIES AND FRIENDS",
    welcomeDesc: "Together with their families, Sisay & Rebika joyfully invite you to celebrate their Holy Matrimony & Wedding Events across Addis Ababa!",
    venueDesc: "Join us across our 4 sacred celebrations starting at the Hilton International Grand Ballroom.",
    saveTheDate: "SAVE THE DATE",
    markCalendar: "MARK YOUR CALENDAR",
    eventsTitle: "FOUR SACRED WEDDING EVENTS",
    eventsSubtitle: "4 Events & Venues with Live Google Maps GPS Navigation",
    galleryTitle: "CHERISHED PHOTO ALBUM",
    gallerySubtitle: "Moments of Eternal Love & Devotion",
    videoTitle: "OFFICIAL WEDDING CINEMA TEASER",
    videoSubtitle: "4K High Definition Cinema Experience",
    profilesTitle: "MEET THE BRIDE & GROOM",
    profilesSubtitle: "Two Hearts, One Sacred Covenant in Faith",
    memoryWallTitle: "DIGITAL WEDDING MEMORY WALL",
    memoryWallSubtitle: "Live Blessings & Warm Wishes from Loved Ones Worldwide",
    dressCodeTitle: "WEDDING DRESS CODE & PALETTE",
    dressCodeText: "Traditional Habesha Tibeb & Royal Black Tie Attire",
    rsvpTitle: "VIP ATTENDANCE CONFIRMATION",
    seeYouTitle: "See You There!",
    seeYouSub: "We wait for you with open hearts and joy."
  },
  am: {
    gettingMarried: "የቅዱስ ጋብቻ ጥሪ",
    scripture: "“ስለዚህ ሰው አባቱንና እናቱን ይተዋል፥ ከሚስቱም ጋር ይተባበራል፥ ሁለቱም አንድ ሥጋ ይሆናሉ።” (ማቴዎስ 19:5)",
    welcomeTitle: "የተከበራችሁ ቤተሰቦቻችንና ወዳጆቻችን",
    welcomeDesc: "ከቤተሰቦቻቸው ጋር በመሆን፣ ሲሳይ እና ርብቃ በሠርጋቸውና ተከታይ 4ቱ ዝግጅቶቻቸው ላይ አብረዋቸው እንዲያከብሩ በታላቅ ክብር ይጋብዛሉ!",
    venueDesc: "በሒልተን ኢንተርናሽናል ግራንድ ቦልሩም በሚጀመረው ክብረ በዓል በክብር እንጠብቃችኋለን::",
    saveTheDate: "ቀኑን ያስቀምጡ",
    markCalendar: "ቀኑን በልዩ ሁኔታ ያስቀምጡ",
    eventsTitle: "የ 4ቱ የሰርግ ዝግጅቶች መርሃ-ግብር",
    eventsSubtitle: "4ቱ ዝግጅቶችና አዳራሾች ከቀጥታ የጂፒኤስ ካርታ ጋር",
    galleryTitle: "የፍቅራችን የፎቶ አልበም",
    gallerySubtitle: "የማይረሱ የፍቅርና የቃል ኪዳን ማስታወሻዎች",
    videoTitle: "የሰርግ ሲኒማቲክ ቪዲዮ ማስታወቂያ",
    videoSubtitle: "ልዩ የ 4K ሲኒማቲክ የፍቅር ፊልም",
    profilesTitle: "ሙሽሮቹን ይተዋወቁ",
    profilesSubtitle: "ሁለት ልቦች፣ አንድ ቅዱስ የቃል ኪዳን ጉዞ",
    memoryWallTitle: "የዲጂታል የፍቅርና የበረከት መዝገብ",
    memoryWallSubtitle: "የቤተሰብና የወዳጆች የቀጥታ መልካም ምኞት መግለጫ",
    dressCodeTitle: "የአለባበስ ስነ-ስርዓትና የቀለም ምርጫ",
    dressCodeText: "ባህላዊ የሀበሻ ጥበብና ካባ / መደበኛ የክብር የምሽት ልብስ",
    rsvpTitle: "የክብር እንግዳ መገኘት ማረጋገጫ",
    seeYouTitle: "በሰርጋችን ላይ በደስታ እንጠብቃችኋለን!",
    seeYouSub: "በፍቅርና በክብር እንጠብቃችኋለን::"
  },
  om: {
    gettingMarried: "FUUDHAA FI HEERUMA QULQULLUU",
    scripture: "“Kanaafis wanta Waaqayyo walitti qabsiise, namni gargar hin baasin.” (Maatewos 19:6)",
    welcomeTitle: "MAATII FI HIRKATTUU KABBAMOO",
    welcomeDesc: "Maatii isaanii waliin ta'uun, Siisaay fi Ribqaan sirna gaa'ila qulqulluu isaanii Finfinneetti kabajuuf kabajaan isin waamu!",
    venueDesc: "Galma Guddaa Hoteela Hiltanitti eegaluun sagantaalee afran irratti argamaa.",
    saveTheDate: "GUYYAA QULQULLUU",
    markCalendar: "GUYYAA SIRNAA GALMEESSAA",
    eventsTitle: "SAGANTAA SIRNOOTA AFRAN",
    eventsSubtitle: "Bakkeewwan sirnaa afran kallattii GPS waliin",
    galleryTitle: "ALBAMA SUURAA JAALALAA",
    gallerySubtitle: "Yadannoo fi Suuraawwan Qulqulluu",
    videoTitle: "VIIDIYOO CINEMA JAALALAA",
    videoSubtitle: "Muuxannoo Fiilmii 4K Ol'aanaa",
    profilesTitle: "MISIRROO LAMAAN BEEKAA",
    profilesSubtitle: "Onnee Lama, Imala Qulqulluu Tokko",
    memoryWallTitle: "GABAASA DIIJITAALAA EERMUU",
    memoryWallSubtitle: "Dhaamsa Eebbaa Maatii fi Hiriyootaa",
    dressCodeTitle: "Uffata Aadaa fi Halluu Sirnaa",
    dressCodeText: "Uffata Aadaa Habashaa / Uffata Kabajaa Boonaa",
    rsvpTitle: "MIRKANEESSA HIRMAANNAA VIP",
    seeYouTitle: "Baga Nagaan Dhuftan!",
    seeYouSub: "Gammachuu guddaadhaan isin eegna."
  },
  ti: {
    gettingMarried: "ናይ ቅዱስ መርዓ ጻውዒት",
    scripture: "“እምበኣርከስ ነቲ ኣምላኽ ዘተኣሳሰሮስ ሰብ ኣይፍለዮ።” (ማቴዎስ 19:6)",
    welcomeTitle: "ዝኸበርኩም ቤተሰብናን ፈተውትናን",
    welcomeDesc: "ምስ ስድራቤቶም ብምዃን፣ ሲሳይን ርብቃን ኣብ ናይ መርዓ ጽምብሎምን 4ቱ ስነ-ስርዓታትን ሓቢርኩም ክትሳተፉ ብኽብሪ ይዕድሙ!",
    venueDesc: "ኣብ ሒልተን ሆቴል ግራንድ ቦልሩም ብኽብሪ ንጽበየኩም::",
    saveTheDate: "ዕለተ መርዓ",
    markCalendar: "ዕለቱ ብኽብሪ መዝግቡ",
    eventsTitle: "መደብ 4ቱ ናይ መርዓ ስነ-ስርዓታት",
    eventsSubtitle: "4ቱ ኣዳራሻት ምስ ናይ ቀጥታ GPS ካርታ",
    galleryTitle: "ናይ ፍቕሪ ፎቶ ኣልበም",
    gallerySubtitle: "ዘይርሳዕ ናይ ቃል ኪዳን መዘከርታ",
    videoTitle: "ናይ መርዓ ቪድዮ ትረይለር",
    videoSubtitle: "ፍሉይ ናይ 4K ሲኒማቲክ ፊልም",
    profilesTitle: "መርዓውቲ ይፈለጡ",
    profilesSubtitle: "ክልተ ልብታት፣ ሓደ ቅዱስ ጉዕዞ",
    memoryWallTitle: "ናይ በረኸትን ሰናይ ምንዮትን መዝገብ",
    memoryWallSubtitle: "ናይ ቤተሰብን ፈተውትን ናይ ቀጥታ ሰናይ ምንዮት",
    dressCodeTitle: "ስርዓተ ኣከዳድናን ሕብርታትን",
    dressCodeText: "ባህላዊ ጥልፊ ሓበሻ / ፎርማል ናይ ምሸት ክዳን",
    rsvpTitle: "ምልክታ ምምጻእ መረጋገጺ",
    seeYouTitle: "ብደሓን ምጹ!",
    seeYouSub: "ብሓጎስን ብኽብርን ንጽበየኩም::"
  }
};

// 4 Events & Venues for Ultimate Package
const ULTIMATE_EVENTS = [
  {
    id: "wedding",
    num: "1",
    tag: "EVENT 1 • ዋናው ሰርግ",
    title: "Holy Matrimony & Reception",
    titleAmharic: "የቅዱስ ጋብቻ ስነ-ስርዓትና የሰርግ ግብዣ",
    date: "Thursday, January 22, 2026",
    dateEth: "ሐሙስ፣ ጥር 14 ቀን 2018 ዓ.ም.",
    time: "11:00 AM – 5:00 PM",
    venue: "Hilton International Grand Ballroom",
    city: "Menelik II Avenue, Kirkos, Addis Ababa",
    image: "/venue-hilton.jpg",
    attire: "Royal Black Tie / Formal Evening Attire",
    mapsUrl: "https://maps.google.com/?q=Hilton+Addis+Ababa",
    timeline: [
      { time: "11:00 AM – 1:00 PM", title: "Welcoming & Royal Lunch Feast", titleAmharic: "የእንግዶች አቀባበልና የምሳ ግብዣ" },
      { time: "1:15 PM – 2:15 PM", title: "Sacred Marriage Vows & Blessing", titleAmharic: "የጋብቻ ስነ-ስርዓትና ምርቃት" },
      { time: "2:30 PM – 3:30 PM", title: "VIP Photo Session with Couple", titleAmharic: "የፎቶ ፕሮግራም ከጥንዶቹ ጋር" },
      { time: "3:30 PM – 5:00 PM", title: "Toast, Cake & Joyful Dancing", titleAmharic: "ኬክ ቆረሳ፣ ሻምፓኝና ደማቅ ጭፈራ" },
    ]
  },
  {
    id: "melse",
    num: "2",
    tag: "EVENT 2 • መልስ",
    title: "Traditional Melse & Kaba Ceremony",
    titleAmharic: "ባህላዊ የመልስ ስነ-ስርዓትና የካባ ልብስ",
    date: "Saturday, January 24, 2026",
    dateEth: "ቅዳሜ፣ ጥር 16 ቀን 2018 ዓ.ም.",
    time: "4:00 PM – 10:00 PM",
    venue: "Sheraton Addis, Lalibela Grand Ballroom",
    city: "Taitu Street, Kirkos Sub-City, Addis Ababa",
    image: "/weeding-four.jpg",
    attire: "Traditional Habesha Tibeb & Royal Kaba (የሀበሻ ጥበብና ካባ)",
    mapsUrl: "https://maps.google.com/?q=Sheraton+Addis",
    timeline: [
      { time: "4:00 PM – 5:30 PM", title: "Arrival of Families & Traditional Songs", titleAmharic: "የቤተሰብ መድረስና የባህል ዘፈኖች" },
      { time: "5:45 PM – 6:45 PM", title: "Royal Kaba Investiture & Blessing", titleAmharic: "የክብር ካባ ማልበስና የሽማግሌዎች ምርቃት" },
      { time: "7:00 PM – 8:30 PM", title: "Authentic Melse Culinary Feast", titleAmharic: "ልዩ የባህል የራት ድግስ" },
      { time: "8:30 PM – 10:00 PM", title: "Eskista & Traditional Celebrations", titleAmharic: "ባህላዊ እስክስታና ደማቅ ጭፈራ" },
    ]
  },
  {
    id: "kelekel",
    num: "3",
    tag: "EVENT 3 • ቀለቀል",
    title: "Kelekel Family & Friends Toast",
    titleAmharic: "የቀለቀል ዝግጅትና የቅርብ ወዳጆች ግብዣ",
    date: "Sunday, January 25, 2026",
    dateEth: "እሑድ፣ ጥር 17 ቀን 2018 ዓ.ም.",
    time: "2:00 PM – 7:00 PM",
    venue: "Ethiopian Skylight Hotel, Sky Pavilion",
    city: "Bole International Airport Area, Addis Ababa",
    image: "/venue-skylight.jpg",
    attire: "Cocktail Chic / Cultural Modern Elegance",
    mapsUrl: "https://maps.google.com/?q=Skylight+Hotel+Addis+Ababa",
    timeline: [
      { time: "2:00 PM – 3:30 PM", title: "High Tea, Pastries & Welcome Drinks", titleAmharic: "የሻይና ጣፋጭ ምግቦች ግብዣ" },
      { time: "3:45 PM – 5:00 PM", title: "Family Speeches & Couple Toast", titleAmharic: "የወዳጅ ዘመድ ንግግርና የደስታ ቶስት" },
      { time: "5:00 PM – 7:00 PM", title: "Evening Music & Fellowship", titleAmharic: "ዘና ያለ ምሽትና የደስታ ጭውውት" },
    ]
  },
  {
    id: "breakfast",
    num: "4",
    tag: "EVENT 4 • ቁርስና ምርቃት",
    title: "Morning Blessing & Fellowship Breakfast",
    titleAmharic: "የምርቃትና የጠዋት ቁርስ ስነ-ስርዓት",
    date: "Monday, January 26, 2026",
    dateEth: "ሰኞ፣ ጥር 18 ቀን 2018 ዓ.ም.",
    time: "9:00 AM – 1:00 PM",
    venue: "Haile Grand Resort Addis Ababa",
    city: "CMC Area, Yeka Sub-City, Addis Ababa",
    image: "/engagment-two.jpg",
    attire: "Relaxed Sunday Smart / Cultural Casual",
    mapsUrl: "https://maps.google.com/?q=Haile+Grand+Addis+Ababa",
    timeline: [
      { time: "9:00 AM – 10:30 AM", title: "Traditional Ethiopian Breakfast Buffet", titleAmharic: "ሞቅ ያለ የባህል ቁርስ ግብዣ" },
      { time: "10:30 AM – 11:30 AM", title: "Elders' Final Sacred Blessing", titleAmharic: "የሽማግሌዎች የመጨረሻ ምርቃት" },
      { time: "11:30 AM – 1:00 PM", title: "Traditional Jebena Buna Coffee Ceremony", titleAmharic: "የጀበና ቡና ስነ-ስርዓትና መሰናበቻ" },
    ]
  }
];

// Expanded Curated Photos for Ultimate Package
const ULTIMATE_GALLERY = [
  { src: "/weeding.jpg", title: "Holy Matrimony", titleAm: "ቅዱስ ጋብቻ", cat: "wedding" },
  { src: "/engagment-two.jpg", title: "The Beginning", titleAm: "የመጀመሪያው ቀን", cat: "romance" },
  { src: "/weeding-three.jpg", title: "Sacred Vows", titleAm: "የቃል ኪዳን ቀን", cat: "wedding" },
  { src: "/weeding-four.jpg", title: "Golden Moments", titleAm: "ወርቃማው ፍቅር", cat: "romance" },
  { src: "/engagment.jpg", title: "The Sacred Promise", titleAm: "የጋብቻ ቃል ኪዳን ቀለበት", cat: "engagement" },
  { src: "/venue-hilton.jpg", title: "Hilton Grand Ballroom", titleAm: "የሒልተን አዳራሽ ድምቀት", cat: "wedding" },
  { src: "/venue-skylight.jpg", title: "Skylight Sky Pavilion", titleAm: "የስካይላይት ድባብ", cat: "melse" },
  { src: "/weeding-four.jpg", title: "Traditional Kaba Grace", titleAm: "የክብር ካባ ልብስ", cat: "melse" },
];

interface TemplateProps {
  invitation: InvitationData;
}

export default function RoyalGoldTemplate({ invitation }: TemplateProps) {
  const isUltimate = invitation.packageId === "ultimate";
  const isStandard = invitation.packageId === "standard";
  const isBasic = invitation.packageId === "basic" || (!isStandard && !isUltimate);
  const isDemo = invitation.id?.startsWith("demo-") || invitation.id === "demo-basic" || invitation.id === "demo-ultimate";

  // Dynamic Couple Names & Monogram
  const groom = parseCoupleName(invitation.groomName, "Sisay");
  const bride = parseCoupleName(invitation.brideName, "Rebika");
  const coupleMonogram = `${(groom.english.charAt(0) || "S").toUpperCase()} & ${(bride.english.charAt(0) || "R").toUpperCase()}`;
  const coupleTitleEnglish = `${groom.english.toUpperCase()} & ${bride.english.toUpperCase()}`;
  const coupleTitleAmharic = (groom.amharic && bride.amharic) ? `${groom.amharic} & ${bride.amharic}` : "";
  const coupleDisplayName = `${groom.english} & ${bride.english}`;
  const couplePassCode = generateCouplePassCode(bride.english, groom.english, invitation.weddingDate);

  // Language state (4 languages in Ultimate: English, Amharic, Oromo, Tigrinya)
  const [lang, setLang] = useState<Language>("en");
  const t = I18N[lang] || I18N.en;

  // Multi-Event State for Ultimate
  const [activeEventIdx, setActiveEventIdx] = useState(0);
  const currentEvent = ULTIMATE_EVENTS[activeEventIdx] || ULTIMATE_EVENTS[0];

  // Gallery Filter & Slideshow State
  const [activePhotoCat, setActivePhotoCat] = useState<string>("all");
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState(false);
  const [slideshowIdx, setSlideshowIdx] = useState(0);

  // Video Teaser Player State
  const [isPlayingVideo, setIsPlayingVideo] = useState(false);
  const [videoProgress, setVideoProgress] = useState(38);

  // Color Palette state
  const [selectedColor, setSelectedColor] = useState<string>("#D4AF37");

  // Digital Memory Wall / Guestbook State
  const [blessings, setBlessings] = useState([
    {
      id: "b1",
      name: "Dr. Helen Bekele & Family",
      location: "Washington DC, USA",
      relation: "Groom's Family",
      text: "To our beloved Sisay & Rebika, may God shower your holy matrimony with abundant blessings, peace, and boundless joy! Wishing we could hug you both today. Congratulations from DC!",
      date: "Just now"
    },
    {
      id: "b2",
      name: "Ato Dawit Mengistu & Family",
      location: "Addis Ababa, Ethiopia",
      relation: "Family Elder",
      text: "እንኳን ለዚህ የተቀደሰ የጋብቻ ክብር ቀን በሰላም አበቃችሁ:: እግዚአብሔር ቤታችሁን በበረከት፣ በፍቅርና በጤና ይሙላው:: መልካም የጋብቻ ዘመን ይሁንላችሁ!",
      date: "2 hours ago"
    },
    {
      id: "b3",
      name: "Samuel & Meron Kebede",
      location: "London, UK",
      relation: "Bride's Side",
      text: "Sending so much love from London! Can't wait for the live streaming and to celebrate with you at the Melse! You two look absolutely breathtaking together!",
      date: "5 hours ago"
    },
    {
      id: "b4",
      name: "Hon. Yohannes Tadesse",
      location: "Addis Ababa",
      relation: "Honored VIP Guest",
      text: "የተወደዳችሁ ሲሳይ እና ርብቃ፣ ፍቅራችሁ ጸንቶ ለዘላለም ይኑር:: በሰርጉና በመልሱ ቀን በታላቅ ደስታ አብረናችሁ እንገኛለን::",
      date: "1 day ago"
    }
  ]);
  const [newBlessingName, setNewBlessingName] = useState("");
  const [newBlessingMsg, setNewBlessingMsg] = useState("");
  const [newBlessingRelation, setNewBlessingRelation] = useState("Family & Friends");
  const [blessingSubmitted, setBlessingSubmitted] = useState(false);

  const handleAddBlessing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlessingName.trim() || !newBlessingMsg.trim()) return;
    setBlessings([
      {
        id: `b-${Date.now()}`,
        name: newBlessingName.trim(),
        location: "Guest Blessing",
        relation: newBlessingRelation,
        text: newBlessingMsg.trim(),
        date: "Just now"
      },
      ...blessings
    ]);
    setNewBlessingName("");
    setNewBlessingMsg("");
    setBlessingSubmitted(true);
    setTimeout(() => setBlessingSubmitted(false), 5000);
  };

  // RSVP & Unique QR Pass State
  const [rsvpName, setRsvpName] = useState("");
  const [rsvpAttendance, setRsvpAttendance] = useState<"Yes" | "No">("Yes");
  const [rsvpPlusOnes, setRsvpPlusOnes] = useState<number>(1);
  const [rsvpMeal, setRsvpMeal] = useState<string>("Traditional Ethiopian Feast");
  const [rsvpRelation, setRsvpRelation] = useState<"Groom's Side" | "Bride's Side" | "Both">("Both");
  const [rsvpMessage, setRsvpMessage] = useState("");
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);
  const [guestTicketCode, setGuestTicketCode] = useState<string>("");
  const [activePassView, setActivePassView] = useState<"couple" | "guest">("guest");
  const [qrCodeUrl, setQrCodeUrl] = useState<string>("");
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [invitationUrl, setInvitationUrl] = useState<string>("");

  const [copiedLink, setCopiedLink] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Gate / Envelope Opening Screen State
  const [gateOpen, setGateOpen] = useState(false);
  const [cardLifting, setCardLifting] = useState(false);

  // Background Music Synthesizer & Floating Equalizer State
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [activeTrack, setActiveTrack] = useState<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const musicTimerRef = useRef<NodeJS.Timeout | null>(null);

  const tracks = [
    { title: "The Narcissus Melody (Royal Harp)", titleAm: "የሰርግ በገና እና ክራር" },
    { title: "Traditional Melse Joy (Krar & Washint)", titleAm: "ባህላዊ የመልስ ዜማ" },
    { title: "Tizita Romance (Acoustic Saxophone)", titleAm: "ትዝታ ፍቅር" }
  ];

  const toggleMusic = () => {
    if (isPlayingMusic) {
      if (musicTimerRef.current) clearInterval(musicTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => { });
        audioCtxRef.current = null;
      }
      setIsPlayingMusic(false);
    } else {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContextClass) return;
        const ctx = new AudioContextClass();
        audioCtxRef.current = ctx;

        // Royal Ethiopian Pentatonic Scale (Tizita Minor / Anchihoye notes)
        const notes = activeTrack === 1
          ? [293.66, 329.63, 392.00, 440.00, 523.25, 587.33]
          : activeTrack === 2
          ? [329.63, 392.00, 440.00, 493.88, 587.33, 659.25]
          : [369.99, 466.16, 554.37, 622.25, 739.99, 622.25, 554.37, 466.16];

        let noteIdx = 0;

        const playPluck = (freq: number) => {
          if (!audioCtxRef.current || audioCtxRef.current.state === "closed") return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, ctx.currentTime);
          const now = ctx.currentTime;
          gain.gain.setValueAtTime(0.001, now);
          gain.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 2.0);
        };

        playPluck(notes[0]);

        musicTimerRef.current = setInterval(() => {
          noteIdx = (noteIdx + 1) % notes.length;
          playPluck(notes[noteIdx]);
          if (noteIdx % 3 === 0) playPluck(notes[0] / 2);
        }, 620);

        setIsPlayingMusic(true);
      } catch (err) {
        console.error("Music error:", err);
      }
    }
  };

  const handleOpenGate = () => {
    setCardLifting(true);
    // Music is included in Standard & Ultimate packages
    if (!isBasic && !isPlayingMusic) {
      setTimeout(() => toggleMusic(), 350);
    }
    setTimeout(() => {
      setGateOpen(true);
      setCardLifting(false);
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }, 950);
  };

  // Fullscreen Photo Lightbox State
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; caption: string } | null>(null);

  // Countdown timer state
  const targetDate = invitation.weddingDate || "2026-01-22";
  const [timeLeft, setTimeLeft] = useState({
    days: 278,
    hours: 22,
    minutes: 45,
    seconds: 12
  });

  // Dynamic January Calendar Days Calculation
  const januaryDays: (number | null)[] = [];
  for (let i = 0; i < 4; i++) januaryDays.push(null);
  for (let d = 1; d <= 31; d++) januaryDays.push(d);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const origin = window.location.origin;
      const link = `${origin}/invitation/${invitation.id || "demo-ultimate"}`;
      setInvitationUrl(link);
    }

    const initialCode = couplePassCode;
    generateQrDataUrl(`https://eternalvows.et/verify/${initialCode}`)
      .then(url => setQrCodeUrl(url))
      .catch(err => console.error("QR Code Error:", err));

    const calculateTime = () => {
      const target = new Date("2026-01-22T11:00:00").getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScroll);
      if (musicTimerRef.current) clearInterval(musicTimerRef.current);
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => { });
      }
    };
  }, [targetDate, couplePassCode, invitation.id]);

  // Slideshow auto-cycle when active
  useEffect(() => {
    if (!isPlayingSlideshow) return;
    const sId = setInterval(() => {
      setSlideshowIdx(prev => (prev + 1) % ULTIMATE_GALLERY.length);
    }, 3500);
    return () => clearInterval(sId);
  }, [isPlayingSlideshow]);

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleShare = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(invitationUrl || window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 3000);
    }
  };

  const handleRsvpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;

    const guestCode = generateGuestCode(rsvpName, rsvpRelation);
    setGuestTicketCode(guestCode);

    try {
      const qrData = await generateQrDataUrl(
        `https://eternalvows.et/verify/${guestCode}?guest=${encodeURIComponent(rsvpName)}&plus=${rsvpPlusOnes}&meal=${encodeURIComponent(rsvpMeal)}&table=Table-1`
      );
      setQrCodeUrl(qrData);
    } catch (err) {
      console.error("QR Pass generation error:", err);
    }

    setRsvpSubmitted(true);
    setActivePassView("guest");

    const passElem = document.getElementById("wedding-pass-section");
    if (passElem) {
      setTimeout(() => {
        passElem.scrollIntoView({ behavior: "smooth" });
      }, 250);
    }
  };

  const handleDownloadPass = () => {
    if (!qrCodeUrl) return;
    const a = document.createElement("a");
    a.href = qrCodeUrl;
    a.download = `${coupleDisplayName}-Wedding-VIP-Pass-${rsvpName || "VIP"}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const filteredPhotos = activePhotoCat === "all"
    ? ULTIMATE_GALLERY
    : ULTIMATE_GALLERY.filter(p => p.cat === activePhotoCat);

  return (
    <div className="min-h-screen bg-[#070707] text-[#FAF8F5] font-serif antialiased selection:bg-amber-500 selection:text-black">

      {/* GATE / ENVELOPE OPENING OVERLAY */}
      {!gateOpen && (
        <div className="fixed inset-0 z-50 bg-black/98 flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-radial from-amber-500/20 via-transparent to-transparent rounded-full blur-[100px]" />
          </div>

          <div className="relative z-10 max-w-sm sm:max-w-md w-full flex flex-col items-center text-center my-auto">
            {/* VIP Crown Monogram */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-amber-400 bg-gradient-to-b from-amber-400/25 to-black/90 flex flex-col items-center justify-center text-amber-300 font-serif font-extrabold text-2xl shadow-2xl shadow-amber-500/30 mb-4 ring-4 ring-amber-400/20 animate-pulse">
              {isUltimate && <Crown className="w-4 h-4 text-amber-300 mb-0.5 fill-amber-300" />}
              <span>{coupleMonogram}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif font-extrabold text-white tracking-[0.18em] uppercase drop-shadow-xl mb-1">
              <span>{groom.english}</span>
              <span className="text-amber-400 px-2">&amp;</span>
              <span>{bride.english}</span>
            </h1>
            {coupleTitleAmharic && (
              <p className="text-base sm:text-lg font-serif text-amber-300/90 tracking-widest mb-2">
                {coupleTitleAmharic}
              </p>
            )}
            <p className="font-serif italic text-sm text-neutral-300 mb-6">
              Joyfully invite you to celebrate their Holy Matrimony &amp; Wedding Celebrations
            </p>

            {/* Royal Gold Envelope Card */}
            <div
              onClick={handleOpenGate}
              className={`cursor-pointer group relative w-full aspect-[4/3] rounded-3xl border border-amber-500/50 bg-gradient-to-b from-neutral-900/95 via-neutral-950 to-black p-4 shadow-[0_25px_60px_rgba(0,0,0,0.8)] flex flex-col items-center justify-between transition-all duration-700 hover:shadow-[0_30px_70px_rgba(212,175,55,0.3)] ring-1 ring-amber-400/20 ${
                cardLifting ? "animate-card-lift pointer-events-none" : "scale-100 hover:scale-[1.02]"
              }`}
            >
              <div className="relative w-44 sm:w-52 aspect-[3/4] rounded-t-2xl rounded-b-xl overflow-hidden border-2 border-amber-400/80 shadow-2xl p-1 bg-neutral-900 -mt-10 group-hover:-translate-y-2 transition-transform duration-500">
                <div className="relative w-full h-full rounded-t-xl rounded-b-lg overflow-hidden">
                  <Image
                    src="/weeding.jpg"
                    alt={`${groom.english} & ${bride.english}`}
                    fill
                    priority
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent flex items-end justify-center p-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase text-amber-300 font-bold">
                      January 22, 2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Wax Seal */}
              <div className="w-full flex items-center justify-center pt-2">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 text-black flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform ring-4 ring-amber-400/40">
                  <Heart className="w-5 h-5 fill-black stroke-black" />
                </div>
              </div>
            </div>

            <button
              onClick={handleOpenGate}
              className="mt-6 px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-serif font-bold text-xs tracking-[0.2em] uppercase transition-all duration-300 shadow-xl shadow-amber-500/20 cursor-pointer hover:scale-105 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-black" />
              Open Wedding Invitation
            </button>

            <button
              onClick={() => {
                setGateOpen(true);
                if (!isBasic && !isPlayingMusic) toggleMusic();
              }}
              className="mt-3 text-neutral-400 hover:text-white text-xs underline font-sans transition-colors cursor-pointer"
            >
              Skip to invitation →
            </button>
          </div>
        </div>
      )}

      {/* FLOATING MUSIC CONTROLLER WITH LIVE EQUALIZER (Standard & Ultimate) */}
      {!isBasic && (
        <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2">
          <button
            onClick={toggleMusic}
            className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-neutral-900/95 hover:bg-neutral-800 text-amber-300 border border-amber-400/40 shadow-2xl backdrop-blur-md transition-all cursor-pointer group"
            title={isPlayingMusic ? "Pause Music" : "Play Royal Melody"}
          >
            {isPlayingMusic ? (
              <>
                <div className="flex items-end gap-0.5 h-3.5 w-3.5">
                  <span className="w-0.5 bg-amber-400 rounded-full animate-eq-1" />
                  <span className="w-0.5 bg-amber-300 rounded-full animate-eq-2" />
                  <span className="w-0.5 bg-amber-400 rounded-full animate-eq-3" />
                  <span className="w-0.5 bg-amber-300 rounded-full animate-eq-4" />
                </div>
                <span className="text-xs font-serif font-semibold">{tracks[activeTrack].titleAm}</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-neutral-400 group-hover:text-amber-300" />
                <span className="text-xs font-serif text-neutral-400 group-hover:text-amber-300">Play Music</span>
              </>
            )}
          </button>

          {isUltimate && isPlayingMusic && (
            <button
              onClick={() => {
                const nextTrack = (activeTrack + 1) % tracks.length;
                setActiveTrack(nextTrack);
                if (isPlayingMusic) {
                  toggleMusic();
                  setTimeout(() => toggleMusic(), 200);
                }
              }}
              className="px-3 py-2.5 rounded-full bg-neutral-900/90 border border-amber-400/30 text-amber-300 text-xs hover:bg-neutral-800 transition-colors shadow-lg cursor-pointer"
              title="Next Song"
            >
              Track {activeTrack + 1}/3
            </button>
          )}
        </div>
      )}

      {/* MAIN CONTAINER */}
      <div className="w-full max-w-4xl mx-auto min-h-screen bg-black/90 backdrop-blur-md text-white relative shadow-2xl flex flex-col border-x border-neutral-900/60 overflow-hidden">

        {/* TOP VIP CROWN BANNER (Ultimate VIP Suite Highlight) */}
        {isUltimate && (
          <div className="w-full bg-gradient-to-r from-neutral-950 via-[#1F190E] to-neutral-950 border-b border-amber-500/40 py-2 px-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 font-serif font-bold text-[11px] flex items-center gap-1.5 shadow-sm">
                <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                ULTIMATE VIP SUITE • የክብር ሙሉ የሰርግ ጥሪ
              </span>
              <span className="text-[11px] text-amber-200/70 hidden md:inline font-serif italic">
                4 Events • 100 Photos &amp; Video Teaser • VIP QR Pass &amp; Live Door Scanner • 4 Languages
              </span>
            </div>
            <Link
              href={`/invitation/${invitation.id || "demo-ultimate"}/scanner`}
              className="px-3 py-1 rounded-full bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 text-amber-300 text-[10px] font-sans font-bold flex items-center gap-1 transition-colors"
            >
              <QrCode className="w-3 h-3" /> Usher Scanner
            </Link>
          </div>
        )}

        {/* 4 LANGUAGES SELECTOR (Ultimate Feature) */}
        <div className="w-full flex items-center justify-center pt-4 pb-2 px-4">
          <div className="inline-flex items-center p-1 rounded-full bg-neutral-900/90 border border-amber-400/40 shadow-lg text-xs font-serif backdrop-blur-md gap-1">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                lang === "en" ? "bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold shadow-md" : "text-neutral-400 hover:text-white"
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("am")}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                lang === "am" ? "bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold shadow-md" : "text-neutral-400 hover:text-white"
              }`}
            >
              አማርኛ
            </button>
            {isUltimate && (
              <>
                <button
                  type="button"
                  onClick={() => setLang("om")}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    lang === "om" ? "bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold shadow-md" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  Afaan Oromoo
                </button>
                <button
                  type="button"
                  onClick={() => setLang("ti")}
                  className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                    lang === "ti" ? "bg-gradient-to-r from-amber-400 to-amber-500 text-black font-bold shadow-md" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  ትግርኛ
                </button>
              </>
            )}
          </div>
        </div>

        {/* SECTION 1: GRAND CINEMATIC HERO & WELCOME */}
        <section className="relative w-full bg-black flex flex-col items-center">
          <div
            onClick={() => setLightboxPhoto({ src: "/weeding.jpg", caption: `${coupleDisplayName} — Holy Matrimony` })}
            className="relative w-full h-[65vh] sm:h-[80vh] min-h-[500px] overflow-hidden bg-black cursor-pointer group"
            title="Click to view full photo in high resolution"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/weeding.jpg"
              alt="Sisay & Rebika Wedding Portrait"
              className="w-full h-full object-cover object-[center_28%] filter brightness-95 contrast-105 group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent" />

            <div className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-black/65 backdrop-blur-md border border-amber-400/35 text-amber-200 text-xs flex items-center gap-1.5 opacity-85 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden sm:inline font-serif">Tap to Zoom</span>
            </div>
          </div>

          {/* Majestic Typography Under Photo */}
          <div className="relative z-10 w-full px-6 pt-4 pb-8 text-center space-y-4 max-w-2xl mx-auto">
            {/* Golden Monogram Crest with Royal Crown */}
            <div className="w-16 h-16 rounded-full border-2 border-amber-400 bg-gradient-to-b from-amber-400/20 to-black/80 mx-auto flex flex-col items-center justify-center text-amber-300 font-serif font-extrabold text-xl shadow-xl shadow-amber-500/20">
              {isUltimate && <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400 -mb-1" />}
              <span>{coupleMonogram}</span>
            </div>

            <div className="space-y-1">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-[0.2em] leading-tight drop-shadow-xl uppercase">
                {coupleTitleEnglish}
              </h1>
              {coupleTitleAmharic && (
                <p className="text-base sm:text-xl font-serif text-amber-300/90 tracking-widest">
                  {coupleTitleAmharic}
                </p>
              )}
            </div>

            <p className="text-xs sm:text-sm font-sans tracking-[0.3em] text-neutral-300 font-medium uppercase">
              {t.gettingMarried}
            </p>

            <div className="pt-1">
              <span className="text-xs sm:text-sm font-serif tracking-widest text-amber-300 font-semibold uppercase">
                JANUARY 22TH, 2026 • ጥር 14 ቀን 2018 ዓ.ም.
              </span>
              <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent mx-auto mt-2" />
            </div>
          </div>

          {/* DEAR FAMILIES AND FRIENDS */}
          <div className="w-full px-6 py-8 text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-wider bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
              {t.welcomeTitle}
            </h2>

            <div className="space-y-3 text-sm sm:text-base text-neutral-200 leading-relaxed font-sans max-w-lg mx-auto">
              <p>{t.welcomeDesc}</p>
              <p className="text-neutral-400 text-xs sm:text-sm">{t.venueDesc}</p>
            </div>
          </div>
        </section>

        {/* SECTION 1.5: MEET THE BRIDE & GROOM (Ultimate VIP Feature) */}
        {isUltimate && (
          <section className="relative w-full bg-black py-10 px-4 flex flex-col items-center">
            <div className="w-full max-w-3xl space-y-6">
              <div className="text-center space-y-1">
                <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.25em] text-amber-400 font-bold">
                  {t.profilesSubtitle}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                  {t.profilesTitle}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Groom Card */}
                <div className="rounded-3xl bg-gradient-to-b from-[#18150f] via-[#0e0c08] to-[#12100a] border border-amber-500/40 p-6 shadow-2xl relative overflow-hidden group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-md shrink-0">
                      <Image src="/weeding.jpg" alt="Sisay" fill className="object-cover object-top" />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-sans font-bold uppercase mb-1">
                        The Groom • ሙሽራው
                      </div>
                      <h3 className="font-serif text-xl font-bold text-white">{groom.english} ({groom.amharic || "ሲሳይ"})</h3>
                    </div>
                  </div>
                  <p className="font-serif italic text-sm text-neutral-300 leading-relaxed">
                    “Loving Rebika has been the most sacred decision of my life. She brings laughter, wisdom, and boundless grace into my world.”
                  </p>
                  <p className="text-xs text-amber-300/90 font-serif mt-2">
                    «ርብቃን ማፍቀር በሕይወቴ ውስጥ ከተደረጉ ውሳኔዎች ሁሉ ታላቁና ቅዱሱ በረከቴ ነው::»
                  </p>
                </div>

                {/* Bride Card */}
                <div className="rounded-3xl bg-gradient-to-b from-[#18150f] via-[#0e0c08] to-[#12100a] border border-amber-500/40 p-6 shadow-2xl relative overflow-hidden group">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-20 h-20 rounded-2xl overflow-hidden border-2 border-amber-400/80 shadow-md shrink-0">
                      <Image src="/weeding-three.jpg" alt="Rebika" fill className="object-cover object-top" />
                    </div>
                    <div>
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-sans font-bold uppercase mb-1">
                        The Bride • ሙሽሪት
                      </div>
                      <h3 className="font-serif text-xl font-bold text-white">{bride.english} ({bride.amharic || "ርብቃ"})</h3>
                    </div>
                  </div>
                  <p className="font-serif italic text-sm text-neutral-300 leading-relaxed">
                    “Sisay is my anchor, my peace, and my truest prayer answered. Standing beside him today in holy matrimony is pure joy.”
                  </p>
                  <p className="text-xs text-amber-300/90 font-serif mt-2">
                    «ሲሳይ የጸሎቴ መልስ፣ ሰላሜና የሕይወቴ ብርታት ነው:: ዛሬ ከእርሱ ጋር ቅዱስ ቃል ኪዳን መግባቴ ታላቅ ደስታዬ ነው::»
                  </p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SECTION 2: OUR LOVE STORY & CHERISHED MOMENTS */}
        <section className="relative w-full bg-black py-12 px-4 sm:px-6 flex flex-col items-center">
          <div className="w-full max-w-2xl rounded-[32px] sm:rounded-[40px] bg-gradient-to-b from-[#181611]/95 via-[#0F0E0B] to-black border-2 border-[#D4AF37]/50 shadow-[0_25px_60px_rgba(0,0,0,0.85)] p-6 sm:p-10 space-y-6 text-center relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-amber-500/15 blur-[90px] rounded-full pointer-events-none" />

            <div className="w-24 mx-auto text-[#D4AF37] relative z-10 pt-1">
              <svg viewBox="0 0 96 30" aria-hidden="true" className="w-full drop-shadow-md">
                <path d="M8 15h80" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
                <g fill="currentColor" opacity=".95">
                  <ellipse cx="34" cy="10" rx="7" ry="2.8" transform="rotate(-22 34 10)" />
                  <ellipse cx="48" cy="8" rx="7" ry="2.8" transform="rotate(-2 48 8)" />
                  <ellipse cx="62" cy="10" rx="7" ry="2.8" transform="rotate(22 62 10)" />
                  <ellipse cx="41" cy="20" rx="7" ry="2.8" transform="rotate(18 41 20)" />
                  <ellipse cx="55" cy="20" rx="7" ry="2.8" transform="rotate(-18 55 20)" />
                </g>
              </svg>
            </div>

            <div className="space-y-2 relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/40 text-[10px] font-serif font-bold uppercase tracking-widest text-amber-300 shadow-sm">
                <Heart className="w-3 h-3 fill-amber-400 text-amber-400" />
                OUR LOVE STORY • FOREVER DEVOTION
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                HOW OUR LOVE BEGAN
              </h2>
            </div>

            {/* Scripture */}
            <div className="relative z-10 max-w-lg mx-auto p-4 sm:p-5 rounded-2xl bg-neutral-900/60 border border-amber-500/30 shadow-inner">
              <span className="text-amber-400 font-serif text-3xl leading-none select-none block -mb-2">“</span>
              <p className="font-serif italic text-amber-200/95 text-sm sm:text-base leading-relaxed px-2">
                {t.scripture}
              </p>
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent mx-auto mt-3" />
            </div>

            {/* Narrative text */}
            <div className="relative z-10 text-xs sm:text-sm text-neutral-300 leading-relaxed font-sans max-w-lg mx-auto space-y-3 px-2">
              <p>
                From our first coffee in Addis Ababa to our golden engagement, our love has been guided by faith, family, and shared devotion. We are blessed to unite our lives in holy matrimony and celebrate all 4 sacred events with the people who mean the world to us.
              </p>
            </div>

            {/* Photo Gallery with Filter Tabs & Slideshow */}
            <div className="relative z-10 pt-8 border-t border-amber-500/20">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3 border-b border-amber-500/15">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span className="font-serif italic text-base sm:text-lg text-amber-200">
                    {t.galleryTitle}
                  </span>
                </div>
                {isUltimate && (
                  <button
                    type="button"
                    onClick={() => setIsPlayingSlideshow(!isPlayingSlideshow)}
                    className="px-3.5 py-1.5 rounded-full bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/50 text-amber-300 text-xs font-serif flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    {isPlayingSlideshow ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-amber-300" />}
                    <span>{isPlayingSlideshow ? "Pause Slideshow" : "Play Slideshow ▷"}</span>
                  </button>
                )}
              </div>

              {/* Category Pills (Ultimate Feature: Up to 100 photos categories) */}
              {isUltimate && (
                <div className="flex flex-wrap items-center justify-center gap-2 mb-6 text-xs">
                  {[
                    { id: "all", label: "All Moments" },
                    { id: "wedding", label: "Holy Matrimony" },
                    { id: "melse", label: "Traditional Melse" },
                    { id: "romance", label: "Addis Romance" },
                    { id: "engagement", label: "The Engagement" },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActivePhotoCat(tab.id)}
                      className={`px-3 py-1 rounded-full border transition-all cursor-pointer font-serif ${
                        activePhotoCat === tab.id
                          ? "bg-amber-400 text-black border-amber-400 font-bold shadow-md"
                          : "bg-neutral-900/80 text-neutral-300 border-neutral-800 hover:border-amber-400/50"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Photo Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredPhotos.slice(0, 6).map((photo, pIdx) => (
                  <div
                    key={pIdx}
                    onClick={() => setLightboxPhoto({ src: photo.src, caption: `${photo.title} — ${coupleDisplayName}` })}
                    className="aspect-[4/5] overflow-hidden rounded-2xl sm:rounded-3xl relative cursor-pointer group border border-amber-500/30 hover:border-amber-400 transition-all duration-500 shadow-xl"
                  >
                    <Image src={photo.src} alt={photo.title} fill className="object-cover object-top group-hover:scale-106 transition-transform duration-700 ease-out" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-4 text-left">
                      <p className="font-serif text-white font-semibold text-sm sm:text-base drop-shadow">{photo.title}</p>
                      <p className="text-[11px] text-amber-300 font-serif italic">{photo.titleAm}</p>
                    </div>
                    <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 text-white/90 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-neutral-400 font-serif italic pt-4">
                ✦ Tap any photograph to view in high-resolution fullscreen
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2.5: CINEMATIC WEDDING VIDEO TEASER (Ultimate VIP Feature) */}
        {isUltimate && (
          <section className="relative w-full bg-black py-10 px-4 flex flex-col items-center">
            <div className="w-full max-w-2xl rounded-3xl bg-gradient-to-b from-[#18150f] via-[#0d0c09] to-[#12100b] border-2 border-[#D4AF37]/60 p-6 sm:p-8 shadow-2xl space-y-5 text-center">
              <div className="space-y-1">
                <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.25em] text-amber-400 font-bold flex items-center justify-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-amber-400" />
                  {t.videoSubtitle}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                  {t.videoTitle}
                </h2>
              </div>

              {/* Video Player Card */}
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-amber-500/40 shadow-2xl bg-neutral-950 group">
                <Image
                  src="/weeding-four.jpg"
                  alt="Cinema Video Teaser"
                  fill
                  className="object-cover object-[center_30%] filter brightness-75 group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/40" />

                {/* Big Center Play Button */}
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlayingVideo(!isPlayingVideo)}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-400 hover:bg-amber-300 text-black flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer ring-4 ring-amber-400/30"
                  >
                    {isPlayingVideo ? <Pause className="w-8 h-8 fill-black" /> : <Play className="w-8 h-8 fill-black ml-1" />}
                  </button>
                  <span className="text-xs font-serif font-bold tracking-widest uppercase text-white bg-black/60 px-3 py-1 rounded-full backdrop-blur-md border border-white/20">
                    {isPlayingVideo ? "Playing Preview..." : "Watch 4K Teaser Trailer (01:45)"}
                  </span>
                </div>

                {/* Video HUD Timeline */}
                <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-[11px] font-mono text-neutral-300">
                  <span>01:45</span>
                  <div className="flex-1 mx-3 h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-400 rounded-full" style={{ width: `${videoProgress}%` }} />
                  </div>
                  <span>03:20 • 4K UHD</span>
                </div>
              </div>

              <p className="text-xs text-neutral-400 font-serif italic">
                Cinema Production by Addis Visuals • Tiri Events Exclusive
              </p>
            </div>
          </section>
        )}

        {/* SECTION 3: SAVE THE DATE & CALENDAR TABLET */}
        <section className="relative w-full bg-black py-12 px-4 flex flex-col items-center space-y-6">
          <div className="text-center space-y-2">
            <span className="text-[11px] font-serif tracking-[0.25em] uppercase text-amber-400 font-bold">
              {t.markCalendar}
            </span>
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
              {t.saveTheDate}
            </h2>
          </div>

          <div className="relative w-full max-w-md rounded-[32px] sm:rounded-[36px] overflow-hidden border-2 border-[#D4AF37]/60 p-6 sm:p-8 bg-gradient-to-b from-[#18150f] via-[#0d0c09] to-[#14110a] shadow-[0_25px_60px_rgba(212,175,55,0.22)]">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-amber-500/20 blur-[60px] rounded-full pointer-events-none" />

            {/* Corner Decorative Star Flares */}
            <div className="absolute top-3.5 left-4 text-amber-400/50 text-xs select-none">✦</div>
            <div className="absolute top-3.5 right-4 text-amber-400/50 text-xs select-none">✦</div>
            <div className="absolute bottom-3.5 left-4 text-amber-400/50 text-xs select-none">✦</div>
            <div className="absolute bottom-3.5 right-4 text-amber-400/50 text-xs select-none">✦</div>

            <div className="absolute inset-0 z-0 pointer-events-none opacity-20 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/weeding-three.jpg"
                alt="Calendar Backdrop"
                className="w-full h-full object-cover object-top filter blur-[1px]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/90" />
            </div>

            <div className="relative z-10 space-y-5">
              <div className="text-center pb-2">
                <p className="font-serif font-bold text-amber-300 text-base sm:text-lg tracking-widest uppercase">
                  JANUARY 2026 • ጥር 2018
                </p>
                <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-amber-400/70 to-transparent mx-auto mt-1" />
              </div>

              {/* Days Header */}
              <div className="grid grid-cols-7 gap-1 text-center text-xs font-serif tracking-wider text-amber-400/90 font-bold border-b border-amber-500/25 pb-3">
                <span>SUN</span>
                <span>MON</span>
                <span>TUE</span>
                <span>WED</span>
                <span>THU</span>
                <span>FRI</span>
                <span>SAT</span>
              </div>

              {/* Days Grid */}
              <div className="grid grid-cols-7 gap-y-3 gap-x-1 text-center text-xs sm:text-sm">
                {januaryDays.map((day, idx) => {
                  if (day === null) {
                    return <div key={idx} className="h-9" />;
                  }

                  const isMainWedding = day === 22;
                  const isMelseDay = isUltimate && day === 24;
                  const isKelekelDay = isUltimate && day === 25;
                  const isBreakfastDay = isUltimate && day === 26;

                  return (
                    <div key={idx} className="h-9 flex items-center justify-center">
                      {isMainWedding ? (
                        <div className="relative flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold shadow-[0_0_22px_rgba(245,158,11,0.9)] ring-2 ring-amber-200">
                          <Heart className="w-3.5 h-3.5 fill-black stroke-black absolute -top-1 -right-1" />
                          <span className="text-xs sm:text-sm font-serif font-black">{day}</span>
                        </div>
                      ) : (isMelseDay || isKelekelDay || isBreakfastDay) ? (
                        <div className="w-8 h-8 rounded-full border border-amber-400 bg-amber-400/20 text-amber-300 flex items-center justify-center font-bold text-xs">
                          {day}
                        </div>
                      ) : (
                        <span className="text-neutral-200 hover:text-white font-serif font-medium transition-colors">
                          {day}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Date & Add to Google Calendar */}
              <div className="pt-3 text-center border-t border-amber-500/25 space-y-3">
                <div>
                  <p className="text-sm sm:text-base font-serif font-bold tracking-widest text-amber-200 uppercase">
                    THURSDAY, JANUARY 22, 2026
                  </p>
                  <p className="text-xs text-amber-400/90 font-serif mt-0.5">
                    ሐሙስ፣ ጥር 14 ቀን 2018 ዓ.ም.
                  </p>
                </div>

                <a
                  href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Sisay+%26+Rebika+Wedding&dates=20260122T080000Z/20260122T170000Z&details=Sisay+%26+Rebika+Holy+Matrimony+Celebration+at+Hilton+International+Grand+Ballroom&location=Hilton+Addis+Ababa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/40 text-amber-300 font-serif text-xs font-semibold tracking-wider transition-all cursor-pointer shadow-md hover:scale-102"
                >
                  <Calendar className="w-3.5 h-3.5 text-amber-400" />
                  Add to Google Calendar
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: FOUR SACRED EVENTS & VENUES (Interactive Tabs for Ultimate) */}
        <section className="relative w-full bg-black py-10 px-4 flex flex-col items-center">
          <div className="w-full max-w-2xl rounded-3xl bg-neutral-950 border border-neutral-800 p-6 sm:p-10 shadow-2xl space-y-8">
            <div className="text-center space-y-1">
              <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.2em] text-amber-400 font-bold">
                {isUltimate ? t.eventsSubtitle : "SACRED WEDDING CELEBRATION"}
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                {isUltimate ? t.eventsTitle : "EVENT TIMELINE"}
              </h2>
            </div>

            {/* Event Tabs Switcher for Ultimate Package */}
            {isUltimate && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-neutral-800 pb-4">
                {ULTIMATE_EVENTS.map((ev, eIdx) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setActiveEventIdx(eIdx)}
                    className={`py-2 px-2.5 rounded-xl text-center text-xs font-serif transition-all cursor-pointer ${
                      activeEventIdx === eIdx
                        ? "bg-amber-400 text-black font-extrabold shadow-lg scale-102"
                        : "bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-amber-400/40"
                    }`}
                  >
                    <div className="text-[10px] uppercase tracking-wider">{ev.tag}</div>
                    <div className="truncate font-semibold mt-0.5">{ev.title.split("&")[0]}</div>
                  </button>
                ))}
              </div>
            )}

            {/* Active Event Banner & Venue Image */}
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 p-5 bg-gradient-to-b from-[#18150f] to-neutral-950 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-500/20 pb-3">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold uppercase">
                    {currentEvent.tag}
                  </span>
                  <h3 className="text-xl font-serif font-bold text-white mt-1">
                    {currentEvent.title}
                  </h3>
                  <p className="text-xs font-serif text-amber-300 italic">{currentEvent.titleAmharic}</p>
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs font-serif font-bold text-amber-200">{currentEvent.date}</p>
                  <p className="text-[11px] text-neutral-400">{currentEvent.time}</p>
                </div>
              </div>

              {/* Event Schedule Timeline */}
              <div className="space-y-3 pt-2">
                {currentEvent.timeline.map((item, iIdx) => (
                  <div key={iIdx} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:border-amber-400/40 transition-colors">
                    <span className="font-mono text-neutral-300 text-xs w-28 shrink-0">
                      {item.time}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-amber-500/15 border border-amber-400/40 flex items-center justify-center text-amber-400 shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="font-bold text-white text-xs sm:text-sm">{item.title}</p>
                      <p className="text-[11px] text-amber-300/80">{item.titleAmharic}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Venue & Google Maps GPS */}
              <div className="pt-4 border-t border-neutral-900 text-center space-y-3">
                <div className="space-y-1">
                  <p className="text-sm font-serif font-bold text-white flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4 text-amber-400" />
                    {currentEvent.venue}
                  </p>
                  <p className="text-xs text-neutral-400">
                    {currentEvent.city}
                  </p>
                </div>

                <a
                  href={currentEvent.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black font-extrabold text-xs shadow-lg transition-all cursor-pointer"
                >
                  <Navigation className="w-4 h-4 fill-black text-black" />
                  Open {currentEvent.venue.split(",")[0]} in Google Maps GPS
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4.5: DRESS CODE & COLOR PALETTE (Ultimate Feature) */}
        {isUltimate && (
          <section className="relative w-full bg-black py-8 px-4 flex flex-col items-center">
            <div className="w-full max-w-2xl rounded-3xl bg-neutral-950 border border-neutral-800 p-6 sm:p-8 shadow-2xl text-center space-y-5">
              <div className="space-y-1">
                <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.25em] text-amber-400 font-bold">
                  {t.dressCodeTitle}
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  {t.dressCodeText}
                </h3>
                <p className="text-xs text-neutral-400 font-serif italic">
                  We kindly invite guests to celebrate in harmony with our royal wedding color theme
                </p>
              </div>

              {/* Interactive Color Swatches */}
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                {[
                  { color: "#D4AF37", name: "Imperial Gold", am: "የወርቅ ጥልፍ" },
                  { color: "#0F4C3A", name: "Royal Emerald", am: "ደማቅ አረንጓዴ" },
                  { color: "#FAF8F5", name: "Pure Ivory", am: "ንጹህ ነጭ" },
                  { color: "#0A0A0A", name: "Obsidian Black", am: "ጥቁር ቬልቬት" },
                ].map(swatch => (
                  <button
                    key={swatch.color}
                    type="button"
                    onClick={() => setSelectedColor(swatch.color)}
                    className="flex flex-col items-center gap-1.5 p-2 rounded-2xl hover:bg-neutral-900 transition-all cursor-pointer group"
                  >
                    <div
                      className={`w-12 h-12 rounded-full border-2 shadow-lg transition-transform ${
                        selectedColor === swatch.color ? "scale-110 ring-4 ring-amber-400/40" : "border-neutral-700"
                      }`}
                      style={{ backgroundColor: swatch.color }}
                    />
                    <span className="text-xs font-serif font-semibold text-white">{swatch.name}</span>
                    <span className="text-[10px] text-amber-300 font-serif">{swatch.am}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 5: JOIN US - VIP RSVP FORM */}
        <section id="wedding-rsvp-section" className="relative w-full bg-black py-12 px-6 flex flex-col items-center">
          <div className="w-full max-w-lg space-y-6 p-6 sm:p-10 rounded-3xl bg-neutral-950 border border-neutral-800 shadow-2xl">
            <div className="text-center space-y-1">
              <span className="text-[10px] sm:text-xs font-serif uppercase tracking-widest text-amber-400">
                Attendance Confirmation
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                JOIN US
              </h2>
            </div>

            {rsvpSubmitted ? (
              <div className="p-8 rounded-2xl bg-neutral-900 border border-amber-400 text-center space-y-3">
                <div className="w-14 h-14 rounded-full bg-amber-400/20 border border-amber-400 mx-auto flex items-center justify-center text-amber-300">
                  <Check className="w-7 h-7" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-amber-200">
                  Thank You, {rsvpName}!
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  Your VIP RSVP response has been confirmed. We look forward to celebrating together across all wedding events!
                </p>
                <button
                  type="button"
                  onClick={() => setRsvpSubmitted(false)}
                  className="text-xs text-amber-400 underline pt-2 cursor-pointer"
                >
                  Edit your response
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-5 text-left">
                {/* NAME */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-white uppercase tracking-wider">
                    {lang === "am" ? "ሙሉ ስም *" : "FULL NAME *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={lang === "am" ? "የእርስዎን ሙሉ ስም ያስገቡ" : "Enter your full name"}
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    className="w-full bg-white text-black px-4 py-3.5 rounded-xl text-sm font-sans placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400 shadow-sm"
                  />
                </div>

                {/* WILL YOU ATTEND? */}
                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-bold text-white uppercase tracking-wider">
                    {lang === "am" ? "በሠርጉ ላይ ይገኛሉ? *" : "WILL YOU ATTEND THE WEDDING EVENTS? *"}
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <label className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                      rsvpAttendance === "Yes"
                        ? "bg-amber-400/20 border-amber-400 text-amber-200"
                        : "bg-neutral-900 border-neutral-800 text-neutral-300"
                    }`}>
                      <input
                        type="radio"
                        name="attendance"
                        value="Yes"
                        checked={rsvpAttendance === "Yes"}
                        onChange={() => setRsvpAttendance("Yes")}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span>Joyfully Attend</span>
                    </label>
                    <label className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                      rsvpAttendance === "No"
                        ? "bg-amber-400/20 border-amber-400 text-amber-200"
                        : "bg-neutral-900 border-neutral-800 text-neutral-300"
                    }`}>
                      <input
                        type="radio"
                        name="attendance"
                        value="No"
                        checked={rsvpAttendance === "No"}
                        onChange={() => setRsvpAttendance("No")}
                        className="w-4 h-4 accent-amber-500"
                      />
                      <span>Regretfully Decline</span>
                    </label>
                  </div>
                </div>

                {/* PLUS-ONE TRACKING */}
                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
                    <span>{lang === "am" ? "የተጨማሪ እንግዳ ብዛት" : "PLUS-ONES (GUEST COUNT)"}</span>
                    <span className="text-[10px] font-serif text-amber-400/80 font-medium">VIP Admittance</span>
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { count: 0, label: lang === "am" ? "እኔ ብቻ" : "Just Me" },
                      { count: 1, label: lang === "am" ? "+1 እንግዳ" : "+1 Guest" },
                      { count: 2, label: lang === "am" ? "+2 እንግዶች" : "+2 Guests" }
                    ].map((opt) => (
                      <button
                        key={opt.count}
                        type="button"
                        onClick={() => setRsvpPlusOnes(opt.count)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center ${
                          rsvpPlusOnes === opt.count
                            ? "bg-amber-400 text-black border-amber-400 shadow-md"
                            : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-amber-400/50"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* MEAL PREFERENCE */}
                <div className="space-y-2 pt-1">
                  <label className="block text-xs font-bold text-white uppercase tracking-wider">
                    {lang === "am" ? "የምግብ ምርጫ" : "MEAL PREFERENCE"}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { id: "Traditional Ethiopian Feast", label: lang === "am" ? "የበዓል ባህላዊ ምግብ" : "Traditional Feast" },
                      { id: "Vegetarian / Fasting Special", label: lang === "am" ? "የጾም / አትክልት ምግብ" : "Vegetarian / Fasting" }
                    ].map((meal) => (
                      <button
                        key={meal.id}
                        type="button"
                        onClick={() => setRsvpMeal(meal.id)}
                        className={`py-2.5 px-3 rounded-xl border text-xs font-medium transition-all cursor-pointer text-left flex items-center justify-between ${
                          rsvpMeal === meal.id
                            ? "bg-amber-400/15 border-amber-400 text-amber-200 font-bold"
                            : "bg-neutral-900/60 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                        }`}
                      >
                        <span>{meal.label}</span>
                        {rsvpMeal === meal.id && <span className="text-amber-400">✓</span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-sm uppercase tracking-wider shadow-xl hover:brightness-110 active:scale-98 transition-all cursor-pointer mt-2 flex items-center justify-center gap-2"
                >
                  <Check className="w-4 h-4 text-black stroke-[3]" />
                  <span>Submit VIP RSVP &amp; Get Entrance Pass</span>
                </button>
              </form>
            )}
          </div>
        </section>

        {/* SECTION 6: VIP WEDDING INVITATION PASS WITH QR CODE & USHER SCANNER */}
        <section id="wedding-pass-section" className="relative w-full bg-black py-12 px-4 sm:px-6 flex flex-col items-center">
          <div className="w-full max-w-md rounded-3xl border-2 border-amber-400/90 p-6 sm:p-8 bg-gradient-to-b from-neutral-950 via-black to-neutral-950 text-center space-y-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-3 left-3 text-amber-400/50 text-xs font-mono">✦</div>
            <div className="absolute top-3 right-3 text-amber-400/50 text-xs font-mono">✦</div>
            <div className="absolute bottom-3 left-3 text-amber-400/50 text-xs font-mono">✦</div>
            <div className="absolute bottom-3 right-3 text-amber-400/50 text-xs font-mono">✦</div>

            {/* Pass View Switcher */}
            {rsvpSubmitted && (
              <div className="flex items-center justify-center gap-1.5 p-1 bg-neutral-900/90 border border-amber-500/30 rounded-full w-max mx-auto text-[11px] shadow-inner">
                <button
                  type="button"
                  onClick={() => setActivePassView("guest")}
                  className={`px-3.5 py-1 rounded-full font-bold transition-all cursor-pointer ${
                    activePassView === "guest" ? "bg-amber-400 text-black shadow-md" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  My VIP Guest Pass
                </button>
                <button
                  type="button"
                  onClick={() => setActivePassView("couple")}
                  className={`px-3.5 py-1 rounded-full font-bold transition-all cursor-pointer ${
                    activePassView === "couple" ? "bg-amber-400 text-black shadow-md" : "text-neutral-400 hover:text-white"
                  }`}
                >
                  Couple Master Pass
                </button>
              </div>
            )}

            {/* Header */}
            <div className="space-y-1.5">
              <span className="text-[10px] tracking-widest font-mono uppercase text-amber-400 font-extrabold flex items-center justify-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                {isUltimate ? "ROYAL DIAMOND VIP ENTRANCE PASS" : "OFFICIAL DIGITAL WEDDING PASS"}
              </span>

              <h2 className="text-xl sm:text-2xl font-serif font-extrabold tracking-widest text-amber-300 uppercase">
                {activePassView === "guest" && rsvpSubmitted ? rsvpName : coupleTitleEnglish}
              </h2>

              {isUltimate && (
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-serif font-bold">
                  <span>Table #1 • Royal Diamond VIP Table</span>
                </div>
              )}

              <p className="text-xs text-neutral-300">
                {activePassView === "guest" && rsvpSubmitted
                  ? `Admit: ${1 + rsvpPlusOnes} Honored Guests • Full Access to All 4 Events`
                  : `${coupleDisplayName} Wedding • Hilton International Grand Ballroom`}
              </p>
            </div>

            {/* QR Code */}
            <div className="relative w-60 h-60 mx-auto bg-white p-3.5 rounded-2xl shadow-2xl border-2 border-amber-400 flex flex-col items-center justify-center group">
              {qrCodeUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={qrCodeUrl}
                  alt={`VIP Pass QR for ${activePassView === "guest" ? rsvpName : coupleTitleEnglish}`}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-neutral-400 gap-2">
                  <QrCode className="w-8 h-8 text-amber-500 animate-spin" />
                  <span className="text-xs">Generating Unique QR...</span>
                </div>
              )}

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-11 h-11 rounded-full bg-black border-2 border-amber-400 text-amber-300 font-serif font-black text-xs flex items-center justify-center shadow-xl">
                  {coupleMonogram}
                </div>
              </div>
            </div>

            {/* Verification Pass ID */}
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/60 border border-amber-400/50 text-amber-300 font-mono font-bold text-xs shadow">
                <span>PASS ID:</span>
                <span className="text-white tracking-widest font-black">
                  {activePassView === "guest" && rsvpSubmitted ? guestTicketCode : (isUltimate ? "VIP-ULTIMATE-001" : couplePassCode)}
                </span>
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed max-w-xs mx-auto">
                Present this VIP QR code to entrance ushers at all 4 venues for instant scanner check-in.
              </p>
            </div>

            {/* Pass Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleDownloadPass}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-extrabold text-xs uppercase tracking-wider shadow-xl hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {downloadSuccess ? "Pass Downloaded!" : "Download VIP Pass"}
              </button>

              <button
                type="button"
                onClick={handleShare}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-neutral-900 border border-neutral-700 hover:border-amber-400 text-amber-300 font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                {copiedLink ? "Link Copied!" : "Share Link"}
              </button>
            </div>

            {/* Live Usher Door Scanner Quick Link (Ultimate VIP Feature) */}
            {isUltimate && (
              <div className="pt-2 border-t border-neutral-900">
                <Link
                  href={`/invitation/${invitation.id || "demo-ultimate"}/scanner`}
                  className="inline-flex items-center gap-2 text-xs text-amber-300 hover:text-amber-200 underline font-sans font-semibold transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                  Open Live Usher Door Scanner Portal (Test Check-In) →
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* SECTION 6.5: DIGITAL WEDDING MEMORY WALL & GUESTBOOK (Ultimate VIP Feature) */}
        {isUltimate && (
          <section className="relative w-full bg-black py-12 px-4 sm:px-6 flex flex-col items-center">
            <div className="w-full max-w-2xl space-y-6">
              <div className="text-center space-y-1">
                <span className="text-[10px] sm:text-xs font-serif uppercase tracking-[0.25em] text-amber-400 font-bold flex items-center justify-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                  {t.memoryWallSubtitle}
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-extrabold tracking-widest bg-gradient-to-r from-[#F7D070] via-[#E2A63B] to-[#C48820] bg-clip-text text-transparent">
                  {t.memoryWallTitle}
                </h2>
              </div>

              {/* Leave a Blessing Form */}
              <form onSubmit={handleAddBlessing} className="rounded-3xl bg-neutral-950 border border-amber-500/30 p-6 shadow-2xl space-y-4">
                <h3 className="font-serif text-base font-bold text-amber-200">
                  {lang === "am" ? "ለጥንዶቹ የበረከት ቃል ይጻፉ" : "Leave a Blessing for the Couple"}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    placeholder={lang === "am" ? "የእርስዎ ስም" : "Your Name"}
                    value={newBlessingName}
                    onChange={(e) => setNewBlessingName(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-400"
                  />
                  <select
                    value={newBlessingRelation}
                    onChange={(e) => setNewBlessingRelation(e.target.value)}
                    className="w-full bg-neutral-900 border border-neutral-800 text-white px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-400"
                  >
                    <option value="Family">Family Member (የቤተሰብ ወገን)</option>
                    <option value="Diaspora Family">Diaspora Guest (ከውጪ ሀገር)</option>
                    <option value="Close Friend">Close Friend (የልብ ወዳጅ)</option>
                    <option value="Colleague">Colleague &amp; Partner</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  required
                  placeholder={lang === "am" ? "ሞቅ ያለ የበረከትና የመልካም ምኞት ቃል ያስቀምጡ..." : "Write your heartfelt blessing & congratulations to Sisay & Rebika..."}
                  value={newBlessingMsg}
                  onChange={(e) => setNewBlessingMsg(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-800 text-white px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:border-amber-400"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 text-black font-serif font-bold text-xs uppercase tracking-wider shadow-lg hover:brightness-110 cursor-pointer"
                >
                  {lang === "am" ? "ምኞቴን በመዝገቡ ላይ አስቀምጥ ✨" : "Post Blessing to Memory Wall ✨"}
                </button>
                {blessingSubmitted && (
                  <p className="text-xs text-emerald-400 text-center font-serif">
                    ✨ Your blessing has been posted to the memory wall!
                  </p>
                )}
              </form>

              {/* Blessings List */}
              <div className="space-y-3 pt-2">
                {blessings.map((b) => (
                  <div key={b.id} className="rounded-2xl bg-neutral-950/80 border border-neutral-800/80 p-4 shadow-md space-y-1.5 hover:border-amber-500/40 transition-colors">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-amber-200">{b.name}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 font-sans">
                          {b.relation}
                        </span>
                      </div>
                      <span className="text-[10px] text-neutral-500">{b.date}</span>
                    </div>
                    <p className="text-xs text-neutral-300 font-serif leading-relaxed italic">
                      “{b.text}”
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* SECTION 7: SEE YOU THERE — GRACIOUS CLOSING */}
        <section className="relative w-full bg-black flex flex-col items-center pb-12 pt-6">
          <div
            onClick={() => setLightboxPhoto({ src: "/weeding-four.jpg", caption: `See You There! — ${coupleDisplayName}` })}
            className="relative w-full max-w-2xl aspect-[4/3] sm:aspect-[16/10] overflow-hidden rounded-3xl border border-amber-500/30 bg-neutral-950 cursor-pointer group shadow-2xl mx-auto"
            title="Click to view full photo"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/weeding-four.jpg"
              alt={`See You There — ${coupleDisplayName}`}
              className="w-full h-full object-cover object-[center_25%] filter brightness-100 contrast-105 group-hover:scale-104 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

            <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-amber-400/30 text-amber-200 text-xs flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline font-serif">Zoom Photo</span>
            </div>
          </div>

          {/* Gracious Closing Card */}
          <div className="w-full max-w-xl mx-auto -mt-10 sm:-mt-14 relative z-10 px-4">
            <div className="rounded-[32px] sm:rounded-[36px] bg-gradient-to-b from-[#18150f] via-[#0d0c09] to-[#12100b] border-2 border-[#D4AF37]/60 shadow-[0_25px_60px_rgba(0,0,0,0.95)] p-6 sm:p-8 text-center space-y-4">
              <div className="w-20 mx-auto text-[#D4AF37] opacity-90 pt-1">
                <svg viewBox="0 0 96 30" aria-hidden="true" className="w-full drop-shadow-md">
                  <path d="M8 15h80" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
                  <g fill="currentColor" opacity=".95">
                    <ellipse cx="34" cy="10" rx="7" ry="2.8" transform="rotate(-22 34 10)" />
                    <ellipse cx="48" cy="8" rx="7" ry="2.8" transform="rotate(-2 48 8)" />
                    <ellipse cx="62" cy="10" rx="7" ry="2.8" transform="rotate(22 62 10)" />
                    <ellipse cx="41" cy="20" rx="7" ry="2.8" transform="rotate(18 41 20)" />
                    <ellipse cx="55" cy="20" rx="7" ry="2.8" transform="rotate(-18 55 20)" />
                  </g>
                </svg>
              </div>

              <div className="space-y-1">
                <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-white tracking-widest uppercase">
                  {t.seeYouTitle}
                </h2>
                <p className="text-base sm:text-lg font-serif text-amber-300 font-bold">
                  በሰርጋችን ላይ በደስታ እንጠብቃችኋለን!
                </p>
                <p className="text-xs sm:text-sm font-serif italic text-neutral-300">
                  {t.seeYouSub}
                </p>
              </div>

              <div className="py-1">
                <p className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide">
                  {coupleDisplayName}
                </p>
                {coupleTitleAmharic && (
                  <p className="text-sm font-serif text-amber-300/90 tracking-wider">
                    {coupleTitleAmharic}
                  </p>
                )}
                <p className="text-[11px] sm:text-xs font-serif uppercase tracking-widest text-amber-400 mt-2">
                  JANUARY 22–26, 2026 • HILTON INTERNATIONAL GRAND BALLROOM
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const rsvpElem = document.getElementById("wedding-rsvp-section");
                    if (rsvpElem) rsvpElem.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-black font-serif font-bold text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 hover:scale-102"
                >
                  <span>SAY YOU&apos;LL BE THERE (RSVP) ↑</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setGateOpen(false);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="w-full sm:w-auto px-5 py-3 rounded-xl bg-neutral-900/90 hover:bg-neutral-800 border border-neutral-700 hover:border-amber-400 text-neutral-200 text-xs font-serif font-semibold tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <span>REPLAY ENVELOPE ↺</span>
                </button>
              </div>

              {/* Social Sharing Pills */}
              <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-center gap-2 text-xs">
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                    `Wedding Invitation: ${coupleDisplayName} are getting married! Join us on January 22–26, 2026 across our celebrations.\n${invitationUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-600 hover:text-white font-medium flex items-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" /> Share on WhatsApp
                </a>
                <a
                  href={`https://t.me/share/url?url=${encodeURIComponent(invitationUrl)}&text=${encodeURIComponent(`Wedding Invitation: ${coupleDisplayName}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-sky-950/40 border border-sky-500/40 text-sky-400 hover:bg-sky-600 hover:text-white font-medium flex items-center gap-1.5 transition-colors"
                >
                  <Send className="w-3.5 h-3.5" /> Share on Telegram
                </a>
                <button
                  type="button"
                  onClick={handleShare}
                  className="px-4 py-2 rounded-xl bg-neutral-900 border border-amber-500/30 text-amber-300 hover:bg-neutral-800 font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" /> {copiedLink ? "Link Copied!" : "Copy Link"}
                </button>
              </div>
            </div>
          </div>

          <div className="w-full pt-8 text-center text-xs text-neutral-500 font-serif">
            Developed by <span className="text-neutral-400 font-semibold">ጥሪ (Tiri)</span>
          </div>
        </section>

        {/* FLOATING SCROLL TO TOP BUTTON */}
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-white text-black shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-transform cursor-pointer border border-neutral-300"
            title="Scroll to Top"
          >
            <ChevronUp className="w-6 h-6 stroke-[2.5]" />
          </button>
        )}

        {/* FULLSCREEN PHOTO LIGHTBOX MODAL */}
        {lightboxPhoto && (
          <div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-4"
            onClick={() => setLightboxPhoto(null)}
          >
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div
              className="relative max-w-2xl w-full max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.caption}
                className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl border border-amber-400/40"
              />
              <p className="text-sm font-serif italic text-amber-200 mt-4 text-center">
                {lightboxPhoto.caption}
              </p>
              <button
                onClick={() => setLightboxPhoto(null)}
                className="mt-3 px-5 py-2 rounded-full bg-white/10 text-xs text-neutral-300 hover:text-white"
              >
                Close Fullscreen
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
