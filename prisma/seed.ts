import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding initial wedding invitation demo data...");

  // Clear existing
  await prisma.guest.deleteMany();
  await prisma.emailLog.deleteMany();
  await prisma.invitation.deleteMany();

  // Create sample approved invitation
  const demoInvitation = await prisma.invitation.create({
    data: {
      status: "APPROVED",
      templateId: "royal-gold",
      brideName: "Sophia",
      groomName: "Alexander",
      weddingDate: "2026-09-18",
      weddingTime: "16:00",
      venueName: "The Grand Pavilion & Gardens",
      venueAddress: "742 Evergreen Terrace, Beverly Hills, CA 90210",
      googleMapsUrl: "https://maps.google.com/?q=Beverly+Hills",
      heroImageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1200",
      loveStory: "We met on a crisp autumn evening in 2021. Five years later, under a canopy of starlight, we said yes to forever. We cannot wait to celebrate our love with you!",
      customMessage: "Join us for an evening of joy, dining, and dancing as we celebrate our wedding day.",
      dressCode: "Black Tie Optional / Elegant Formal",
      dressCodeColors: "#0F172A,#B45309,#F8FAFC,#D97706",
      contactEmail: "sophia.alexander.wedding@example.com",
      contactPhone: "+1 (555) 234-5678",
      paymentStatus: "PAID",
      paymentAmount: 29.00,
      guests: {
        create: [
          {
            guestCode: "WED-SOPH-ALEX-101",
            name: "Eleanor Vance",
            email: "eleanor@example.com",
            phone: "+1 (555) 019-2831",
            status: "ATTENDING",
            plusOnes: 2,
            mealPreference: "Beef Filet Mignon",
            dietaryNotes: "Gluten Free",
            songRequest: "At Last - Etta James",
            message: "So thrilled for you both! Can't wait for the big day!",
            checkedIn: true,
            checkedInAt: new Date(),
          },
          {
            guestCode: "WED-SOPH-ALEX-102",
            name: "Marcus Aurelius",
            email: "marcus@example.com",
            phone: "+1 (555) 012-9843",
            status: "ATTENDING",
            plusOnes: 1,
            mealPreference: "Wild Mushroom Risotto (Vegetarian)",
            dietaryNotes: "Vegetarian",
            songRequest: "Can't Take My Eyes Off You - Frankie Valli",
            message: "Wishing you a lifetime of happiness together.",
            checkedIn: false,
          },
          {
            guestCode: "WED-SOPH-ALEX-103",
            name: "Chloe Bennett",
            email: "chloe@example.com",
            phone: "+1 (555) 093-1122",
            status: "DECLINED",
            plusOnes: 1,
            message: "Sending all my love from overseas!",
            checkedIn: false,
          }
        ]
      }
    }
  });

  // Create pending review invitation
  await prisma.invitation.create({
    data: {
      status: "PENDING_REVIEW",
      templateId: "boho-botanical",
      brideName: "Isabella",
      groomName: "Liam",
      weddingDate: "2026-10-24",
      weddingTime: "15:30",
      venueName: "Rosewood Botanical Sanctuary",
      venueAddress: "1200 Forest Drive, Napa Valley, CA 94558",
      googleMapsUrl: "https://maps.google.com/?q=Napa+Valley",
      heroImageUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=1200",
      loveStory: "A high school romance that grew into a lifelong adventure.",
      customMessage: "Please join us in the heart of Napa Valley as we celebrate our new beginning!",
      dressCode: "Garden Party Formal / Earth Tones",
      dressCodeColors: "#2D5A27,#D4A373,#FEFAE0,#FAEDCD",
      contactEmail: "isabella.liam@example.com",
      contactPhone: "+1 (555) 888-9900",
      paymentStatus: "PAID",
      paymentAmount: 29.00
    }
  });

  console.log("Seeding complete. Created demo invitation ID:", demoInvitation.id);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
