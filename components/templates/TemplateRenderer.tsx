"use client";

import { InvitationData } from "@/types/invitation";
import RoyalGoldTemplate from "./RoyalGoldTemplate";
import BohoBotanicalTemplate from "./BohoBotanicalTemplate";
import ModernMinimalTemplate from "./ModernMinimalTemplate";
import MidnightStarryTemplate from "./MidnightStarryTemplate";
import DraftModeBanner from "@/components/invitation/DraftModeBanner";

export default function TemplateRenderer({ invitation }: { invitation: InvitationData }) {
  const renderTemplate = () => {
    switch (invitation.templateId) {
      case "boho-botanical":
        return <BohoBotanicalTemplate invitation={invitation} />;
      case "modern-minimal":
        return <ModernMinimalTemplate invitation={invitation} />;
      case "midnight-starry":
        return <MidnightStarryTemplate invitation={invitation} />;
      case "royal-gold":
      default:
        return <RoyalGoldTemplate invitation={invitation} />;
    }
  };

  return (
    <div className="relative min-h-screen">
      <DraftModeBanner invitation={invitation} />
      {renderTemplate()}
    </div>
  );
}

