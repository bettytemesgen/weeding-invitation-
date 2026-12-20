export type InvitationStatus = 'PENDING_REVIEW' | 'APPROVED' | 'REJECTED';
export type PaymentStatus = 'PAID' | 'PENDING' | 'PENDING_VERIFICATION';

export interface InvitationData {
  id?: string;
  status?: InvitationStatus;
  templateId: string;
  brideName: string;
  groomName: string;
  weddingDate: string;
  weddingTime: string;
  venueName: string;
  venueAddress: string;
  googleMapsUrl?: string;
  heroImageUrl?: string;
  loveStory?: string;
  customMessage?: string;
  dressCode?: string;
  dressCodeColors?: string;
  contactEmail: string;
  contactPhone: string;
  cardImageUrl?: string;
  paymentStatus?: PaymentStatus;
  paymentAmount?: number;
  paymentScreenshotUrl?: string;
  packageId?: "basic" | "standard" | "ultimate" | string;
  galleryPhotos?: string[];
  scripture?: string;
  timeline?: { time: string; title: string; titleAmharic?: string; description?: string }[];
  createdAt?: Date | string;
  updatedAt?: Date | string;
  guests?: GuestData[];
}

export interface GuestData {
  id?: string;
  invitationId?: string;
  guestCode: string;
  name: string;
  email?: string;
  phone?: string;
  status: 'ATTENDING' | 'DECLINED' | 'PENDING';
  plusOnes: number;
  mealPreference?: string;
  dietaryNotes?: string;
  songRequest?: string;
  message?: string;
  checkedIn: boolean;
  checkedInAt?: Date | string;
}

export interface EmailLogData {
  id: string;
  invitationId: string;
  recipientEmail: string;
  subject: string;
  bodyHtml: string;
  sentAt: Date | string;
}

export interface TemplateInfo {
  id: string;
  name: string;
  sampleCoupleAmharic: string;
  sampleCoupleEnglish: string;
  tagline: string;
  description: string;
  themeColor: string;
  accentColor: string;
  badge: string;
  bgGradient: string;
  fontClass: string;
  thumbnail: string;
}
