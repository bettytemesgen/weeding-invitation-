import QRCode from "qrcode";

/**
 * QR Code Helper Utilities
 * Provides offline-first, high-resolution QR codes with 'H' error correction
 * for center monogram embedding and unique couple passes.
 */

export function getQrCodeImageUrl(dataString: string, size = 300): string {
  const encoded = encodeURIComponent(dataString);
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encoded}&color=171717&bgcolor=ffffff&margin=10`;
}

export function generateGuestCode(brideName: string, groomName: string): string {
  const b = brideName.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase() || "BRD";
  const g = groomName.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase() || "GRM";
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `WED-${b}-${g}-${rand}`;
}

export function generateCouplePassCode(brideName: string, groomName: string, dateStr?: string): string {
  const b = brideName.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase() || "BRD";
  const g = groomName.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase() || "GRM";
  const year = dateStr ? new Date(dateStr).getFullYear() || "2026" : "2026";
  return `PASS-${g}-${b}-${year}`;
}

export async function generateQrDataUrl(
  payload: string,
  options?: {
    width?: number;
    darkColor?: string;
    lightColor?: string;
  }
): Promise<string> {
  try {
    return await QRCode.toDataURL(payload, {
      width: options?.width || 500,
      margin: 2,
      errorCorrectionLevel: "H", // High error recovery allows luxury center monogram overlay
      color: {
        dark: options?.darkColor || "#0A0A0A",
        light: options?.lightColor || "#FFFFFF"
      }
    });
  } catch (error) {
    console.error("Failed to generate client QR data url:", error);
    return getQrCodeImageUrl(payload, options?.width || 500);
  }
}
