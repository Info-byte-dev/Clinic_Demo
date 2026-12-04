import type { LocationItem } from "./types";
import { siteConfig } from "@/config/site";

/**
 * Checks whether a clinic location is currently open in India Standard Time (Asia/Kolkata).
 */
export function isLocationOpenNow(location: LocationItem, now = new Date()): {
  isOpen: boolean;
  label: string;
} {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "";
    const hourStr = parts.find((p) => p.type === "hour")?.value ?? "00";
    const minStr = parts.find((p) => p.type === "minute")?.value ?? "00";

    const dayMap: Record<string, number> = {
      Sun: 0,
      Mon: 1,
      Tue: 2,
      Wed: 3,
      Thu: 4,
      Fri: 5,
      Sat: 6,
    };

    const currentDay = dayMap[weekdayStr] ?? now.getDay();
    const currentMinutes = parseInt(hourStr, 10) * 60 + parseInt(minStr, 10);

    const matchingSchedule = location.schedule.find((s) =>
      s.dayIndices.includes(currentDay)
    );

    if (!matchingSchedule || matchingSchedule.isClosed || !matchingSchedule.openTime || !matchingSchedule.closeTime) {
      return { isOpen: false, label: "Closed now" };
    }

    const [openH, openM] = matchingSchedule.openTime.split(":").map(Number);
    const [closeH, closeM] = matchingSchedule.closeTime.split(":").map(Number);
    const openTotal = openH * 60 + openM;
    const closeTotal = closeH * 60 + closeM;

    const isOpen = currentMinutes >= openTotal && currentMinutes < closeTotal;
    return {
      isOpen,
      label: isOpen ? "Open now" : "Closed now",
    };
  } catch {
    return { isOpen: false, label: "Check hours" };
  }
}

export function buildWhatsappUrl(whatsappNumber: string, message?: string): string {
  const cleanNumber = whatsappNumber.replace(/[^\d]/g, "");
  const text = encodeURIComponent(message || siteConfig.defaultWhatsappMessage);
  return `https://wa.me/${cleanNumber}?text=${text}`;
}
