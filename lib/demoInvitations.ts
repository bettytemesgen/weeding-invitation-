import { InvitationData } from "@/types/invitation";

export const DEMO_INVITATIONS: Record<string, InvitationData> = {
  "demo-royal-gold": {
    id: "demo-royal-gold",
    packageId: "basic",
    status: "APPROVED",
    templateId: "royal-gold",
    brideName: "Rebika (ርብቃ)",
    groomName: "Sisay (ሲሳይ)",
    weddingDate: "2026-01-22",
    weddingTime: "11:00 AM",
    venueName: "Hilton International Hotel, Grand Ballroom",
    venueAddress: "Menelik II Avenue, Kirkos, Addis Ababa, Ethiopia",
    googleMapsUrl: "https://maps.google.com/?q=Hilton+Addis+Ababa",
    heroImageUrl: "/weeding.jpg",
    scripture: "“ስለዚህ ሰው አባቱንና እናቱን ይተዋል፥ ከሚስቱም ጋር ይተባበራል፥ ሁለቱም አንድ ሥጋ ይሆናሉ።” (ማቴዎስ 19:5)",
    timeline: [
      { time: "11:00 AM – 1:00 PM", title: "Lunch Program & Reception", titleAmharic: "የምሳ ግብዣ", description: "Grand welcoming of family & honored guests" },
      { time: "1:10 PM – 2:00 PM", title: "Wedding Ceremony", titleAmharic: "የጋብቻ ስነ-ስርዓት", description: "Sacred marriage vows & blessing" },
      { time: "2:10 PM – 3:00 PM", title: "Photo Session", titleAmharic: "የፎቶ ፕሮግራም", description: "Capturing memories with family and friends" },
      { time: "3:10 PM – 5:00 PM", title: "Dancing & Celebration", titleAmharic: "ጭፈራ እና ደስታ", description: "Toast, music, and joyful evening celebration" }
    ],
    loveStory: "From our first coffee in Addis Ababa to our golden engagement, our love has been guided by faith, family, and shared devotion. We are blessed to unite our lives in holy matrimony at Hilton International.",
    customMessage: "Together with their families, Sisay & Rebika joyfully invite you to celebrate their wedding day! Join us as we say 'I do' on January 22th at the Hilton International.",
    dressCode: "Traditional Habesha Tibeb / Formal Evening Attire",
    dressCodeColors: "#D4AF37, #0F172A, #FFFFFF",
    contactEmail: "rebika.sisay@tiri-events.com",
    contactPhone: "+251 911 234 567",
    paymentStatus: "PAID",
    paymentAmount: 16000,
    createdAt: "2026-01-15T00:00:00.000Z",
    updatedAt: "2026-01-15T00:00:00.000Z",
    guests: [
      {
        guestCode: "VIP-001",
        name: "Hon. Yohannes Tadesse",
        status: "ATTENDING",
        plusOnes: 1,
        mealPreference: "Traditional Ethiopian Buffet",
        checkedIn: false
      },
      {
        guestCode: "VIP-002",
        name: "Dr. Helen Bekele",
        status: "ATTENDING",
        plusOnes: 2,
        mealPreference: "Continental Special",
        checkedIn: false
      }
    ]
  },
  "demo-boho-botanical": {
    id: "demo-boho-botanical",
    packageId: "standard",
    status: "APPROVED",
    templateId: "boho-botanical",
    brideName: "Rebika (ርብቃ)",
    groomName: "Sisay (ሲሳይ)",
    weddingDate: "2026-01-22",
    weddingTime: "11:00 AM",
    venueName: "Hilton International Grand Ballroom",
    venueAddress: "Menelik II Avenue, Kirkos, Addis Ababa, Ethiopia",
    googleMapsUrl: "https://maps.google.com/?q=Hilton+Addis+Ababa",
    heroImageUrl: "/weeding.jpg",
    galleryPhotos: [
      "/weeding.jpg",
      "/weeding-three.jpg",
      "/weeding-four.jpg",
      "/engagment.jpg",
      "/engagment-two.jpg"
    ],
    scripture: "“ስለዚህ ሰው አባቱንና እናቱን ይተዋል፥ ከሚስቱም ጋር ይተባበራል፥ ሁለቱም አንድ ሥጋ ይሆናሉ።” (ማቴዎስ 19:5)",
    timeline: [
      { time: "11:00 AM – 1:00 PM", title: "Welcoming & Lunch Reception", titleAmharic: "የእንግዶች አቀባበልና የምሳ ግብዣ", description: "Welcoming family, friends & honored guests at Hilton International" },
      { time: "1:10 PM – 2:00 PM", title: "Holy Matrimony & Sacred Vows", titleAmharic: "የጋብቻ ስነ-ስርዓት", description: "Exchange of sacred wedding rings and ecclesiastical blessing" },
      { time: "2:10 PM – 3:00 PM", title: "Couple & Family Photo Session", titleAmharic: "የፎቶ ፕሮግራም", description: "Capturing everlasting memories with parents and wedding party" },
      { time: "3:10 PM – 5:00 PM", title: "Toast, Cake & Celebration", titleAmharic: "ጭፈራ እና ደስታ", description: "Champagne toast, traditional cutting of cake, and joyful dancing" }
    ],
    loveStory: "Surrounded by blooming flora and serene waters, our journey blossomed naturally. From our first coffee in Addis Ababa to our golden engagement, our love has grown deeper every single day. We are blessed to unite our lives in holy matrimony and celebrate both our Wedding and Traditional Melse with the people we cherish most.",
    customMessage: "Together with their families, Sisay & Rebika joyfully invite you to celebrate their Holy Matrimony & Traditional Melse! ኑ በፍቅርና በደስታ አብረን እናክብር ::",
    dressCode: "Emerald Garden Elegance / Habesha Tibeb (መደበኛ የምሽት ልብስ / ጥበብ)",
    dressCodeColors: "#064E3B, #D4A373, #FEFAE0, #E07A5F",
    contactEmail: "rebika.sisay@tiri-events.com",
    contactPhone: "+251 980 076 100",
    paymentStatus: "PAID",
    paymentAmount: 16000,
    createdAt: "2026-01-15T00:00:00.000Z",
    updatedAt: "2026-01-15T00:00:00.000Z",
    guests: [
      {
        guestCode: "VIP-101",
        name: "Samuel & Meron Kebede",
        status: "ATTENDING",
        plusOnes: 1,
        mealPreference: "Traditional Ethiopian Buffet",
        checkedIn: false
      },
      {
        guestCode: "VIP-102",
        name: "Dr. Bethlehem Tadesse",
        status: "ATTENDING",
        plusOnes: 2,
        mealPreference: "Continental Special",
        checkedIn: false
      },
      {
        guestCode: "VIP-103",
        name: "Ato Dawit Mengistu & Family",
        status: "ATTENDING",
        plusOnes: 3,
        mealPreference: "Traditional Fasting / Vegetarian Special",
        checkedIn: false
      }
    ]
  },
  "demo-modern-minimal": {
    id: "demo-modern-minimal",
    status: "APPROVED",
    templateId: "modern-minimal",
    brideName: "ሀና (Hana)",
    groomName: "ዮሴፍ (Yosef)",
    weddingDate: "2026-11-20",
    weddingTime: "17:30",
    venueName: "Skylight Hotel Sky Lounge",
    venueAddress: "Bole International Airport Area, Addis Ababa, Ethiopia",
    googleMapsUrl: "https://maps.google.com/?q=Skylight+Hotel",
    heroImageUrl: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=1200",
    loveStory: "Two creative souls met in the heart of modern Addis Ababa. High above the glittering city skyline, we pledge our vows surrounded by the people who mean the world to us.",
    customMessage: "የፍቅራችንን ጅማሬ አብረውን እንዲያከብሩ እንጋብዛለን :: Join us for an evening of modern culinary delights, toasts, and dancing under the stars.",
    dressCode: "Black Tie Optional / Architectural Monochrome",
    dressCodeColors: "#09090B, #E4E4E7, #FFFFFF",
    contactEmail: "hana.yosef@tiri-events.com",
    contactPhone: "+251 933 456 789",
    paymentStatus: "PAID",
    paymentAmount: 16000,
    createdAt: "2026-03-05T00:00:00.000Z",
    updatedAt: "2026-03-05T00:00:00.000Z",
    guests: [
      {
        guestCode: "VIP-201",
        name: "Eng. Natnael Girma",
        status: "ATTENDING",
        plusOnes: 1,
        mealPreference: "Chef Tasting Menu",
        checkedIn: false
      }
    ]
  },
  "demo-midnight-starry": {
    id: "demo-midnight-starry",
    status: "APPROVED",
    templateId: "midnight-starry",
    brideName: "ሜሮን (Meron)",
    groomName: "አበበ (Abebe)",
    weddingDate: "2026-12-25",
    weddingTime: "18:00",
    venueName: "Kuriftu Lakefront Amphitheater",
    venueAddress: "Kuriftu Resort & Spa, Bishoftu, Ethiopia",
    googleMapsUrl: "https://maps.google.com/?q=Kuriftu+Resort",
    heroImageUrl: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=1200",
    loveStory: "Written in the constellations. Under the moonlit lake and starry midnight sky, we promise to cherish each other across all seasons. We invite you to an unforgettable night of romance.",
    customMessage: "በከዋክብት ድምቀት ስር የፍቅራችንን ቃል ኪዳን አብረውን ይመስክሩ :: Be our guest for an enchanting midnight celebration of true love and devotion.",
    dressCode: "Midnight Glamour / Sapphire, Gold & Dark Velvet",
    dressCodeColors: "#1E1B4B, #F59E0B, #38BDF8",
    contactEmail: "meron.abebe@tiri-events.com",
    contactPhone: "+251 944 567 890",
    paymentStatus: "PAID",
    paymentAmount: 16000,
    createdAt: "2026-04-12T00:00:00.000Z",
    updatedAt: "2026-04-12T00:00:00.000Z",
    guests: [
      {
        guestCode: "VIP-301",
        name: "Abel & Selamawit Mulugeta",
        status: "ATTENDING",
        plusOnes: 1,
        mealPreference: "Lakeside Gourmet Buffet",
        checkedIn: false
      }
    ]
  },
  "demo-basic": {
    id: "demo-basic",
    packageId: "basic",
    status: "APPROVED",
    templateId: "royal-gold",
    brideName: "Rebika (ርብቃ)",
    groomName: "Sisay (ሲሳይ)",
    weddingDate: "2026-01-22",
    weddingTime: "11:00 AM",
    venueName: "Hilton International Hotel, Grand Ballroom",
    venueAddress: "Menelik II Avenue, Kirkos, Addis Ababa, Ethiopia",
    googleMapsUrl: "https://maps.google.com/?q=Hilton+Addis+Ababa",
    scripture: "“ስለዚህ ሰው አባቱንና እናቱን ይተዋል፥ ከሚስቱም ጋር ይተባበራል፥ ሁለቱም አንድ ሥጋ ይሆናሉ።” (ማቴዎስ 19:5)",
    heroImageUrl: "/weeding.jpg",
    galleryPhotos: [
      "/weeding.jpg",
      "/weeding-three.jpg",
      "/weeding-four.jpg",
      "/engagment.jpg",
      "/engagment-two.jpg"
    ],
    timeline: [
      { time: "11:00 – 1:00", title: "Lunch Program", titleAmharic: "የምሳ ግብዣ", description: "Grand welcoming of family & honored guests" },
      { time: "1:10 – 2:00", title: "Wedding Ceremony", titleAmharic: "የጋብቻ ስነ-ስርዓት", description: "Sacred marriage vows & blessing" },
      { time: "2:10 – 3:00", title: "Photo", titleAmharic: "የፎቶ ፕሮግራም", description: "Capturing memories with family and friends" },
      { time: "3:10 – 5:00", title: "Dancing", titleAmharic: "ጭፈራ እና ደስታ", description: "Toast, music, and joyful evening celebration" }
    ],
    loveStory: "From our first coffee in Addis Ababa to our golden engagement, our love has been guided by faith, family, and shared devotion. We are blessed to unite our lives in holy matrimony at Hilton International.",
    customMessage: "Together with their families, Sisay & Rebika joyfully invite you to celebrate their wedding day! Join us as we say 'I do' on January 29th at the Hilton International.",
    dressCode: "Traditional Habesha Tibeb / Formal Evening Attire (ባህላዊ የሀበሻ ጥበብ / ፎርማል)",
    dressCodeColors: "#D4AF37, #0F172A, #FFFFFF, #B91C1C",
    contactEmail: "rebika.sisay@tiri-events.com",
    contactPhone: "+251 980 076 100",
    paymentStatus: "PAID",
    paymentAmount: 12000,
    createdAt: "2026-01-15T00:00:00.000Z",
    updatedAt: "2026-01-15T00:00:00.000Z",
    guests: [
      {
        guestCode: "GUEST-001",
        name: "Hon. Yohannes Tadesse",
        status: "ATTENDING",
        plusOnes: 1,
        mealPreference: "Traditional Ethiopian Buffet",
        checkedIn: false
      },
      {
        guestCode: "GUEST-002",
        name: "Dr. Helen Bekele",
        status: "ATTENDING",
        plusOnes: 2,
        mealPreference: "Continental Special",
        checkedIn: false
      }
    ]
  },
  "demo-ultimate": {
    id: "demo-ultimate",
    packageId: "ultimate",
    status: "APPROVED",
    templateId: "royal-gold",
    brideName: "Rebika (ርብቃ)",
    groomName: "Sisay (ሲሳይ)",
    weddingDate: "2026-01-22",
    weddingTime: "11:00 AM",
    venueName: "Hilton International Grand Ballroom",
    venueAddress: "Menelik II Avenue, Kirkos, Addis Ababa, Ethiopia",
    googleMapsUrl: "https://maps.google.com/?q=Hilton+Addis+Ababa",
    scripture: "“ስለዚህ ሰው አባቱንና እናቱን ይተዋል፥ ከሚስቱም ጋር ይተባበራል፥ ሁለቱም አንድ ሥጋ ይሆናሉ።” (ማቴዎስ 19:5)",
    heroImageUrl: "/weeding.jpg",
    galleryPhotos: [
      "/weeding.jpg",
      "/weeding-three.jpg",
      "/weeding-four.jpg",
      "/engagment.jpg",
      "/engagment-two.jpg",
      "/venue-hilton.jpg",
      "/venue-skylight.jpg"
    ],
    timeline: [
      { time: "11:00 AM – 1:00 PM", title: "Welcoming & Royal Lunch Feast", titleAmharic: "የእንግዶች አቀባበልና የምሳ ግብዣ", description: "Hilton Grand Ballroom welcoming of honored families" },
      { time: "1:15 PM – 2:15 PM", title: "Holy Matrimony & Sacred Blessing", titleAmharic: "የቅዱስ ጋብቻ ስነ-ስርዓትና ምርቃት", description: "Sacred ecclesiastical vows and exchange of rings" },
      { time: "2:30 PM – 3:30 PM", title: "VIP Photo Session with Couple", titleAmharic: "የፎቶ ፕሮግራም ከጥንዶቹ ጋር", description: "High-resolution portraits with bridal party & families" },
      { time: "3:30 PM – 5:00 PM", title: "Toast, Cake & Royal Celebration", titleAmharic: "ኬክ ቆረሳ፣ ሻምፓኝና ደማቅ ጭፈራ", description: "Toast to the couple, cake cutting, and evening celebration" }
    ],
    loveStory: "From our first coffee in Addis Ababa to our golden engagement, our love has been guided by faith, family, and shared devotion. We are blessed to unite our lives in holy matrimony and celebrate all 4 sacred events with the people who mean the world to us.",
    customMessage: "Together with their families, Sisay & Rebika joyfully invite you to celebrate their Holy Matrimony, Traditional Melse, Kelekel & Morning Blessing across Addis Ababa!",
    dressCode: "Traditional Habesha Tibeb & Royal Black Tie (ባህላዊ የሀበሻ ጥበብ / መደበኛ የምሽት ልብስ)",
    dressCodeColors: "#D4AF37, #0F4C3A, #FAF8F5, #0A0A0A",
    contactEmail: "rebika.sisay@tiri-events.com",
    contactPhone: "+251 980 076 100",
    paymentStatus: "PAID",
    paymentAmount: 28500,
    createdAt: "2026-01-15T00:00:00.000Z",
    updatedAt: "2026-01-15T00:00:00.000Z",
    guests: [
      {
        guestCode: "VIP-ULT-001",
        name: "Hon. Yohannes Tadesse",
        status: "ATTENDING",
        plusOnes: 1,
        mealPreference: "Traditional Ethiopian Buffet",
        checkedIn: false
      },
      {
        guestCode: "VIP-ULT-002",
        name: "Dr. Helen Bekele",
        status: "ATTENDING",
        plusOnes: 2,
        mealPreference: "Continental Special",
        checkedIn: false
      }
    ]
  }
};

export function getDemoInvitation(id: string, packageOverride?: string): InvitationData | null {
  let demo: InvitationData | null = DEMO_INVITATIONS[id] ? { ...DEMO_INVITATIONS[id] } : null;
  if (!demo) {
    const byTemplate = Object.values(DEMO_INVITATIONS).find((inv) => inv.templateId === id);
    demo = byTemplate ? { ...byTemplate } : null;
  }

  if (demo && packageOverride) {
    demo.packageId = packageOverride;
  } else if (demo && id === "demo-ultimate") {
    demo.packageId = "ultimate";
  } else if (demo && (id === "demo-basic" || id === "demo-royal-gold")) {
    demo.packageId = "basic";
  }

  return demo;
}
