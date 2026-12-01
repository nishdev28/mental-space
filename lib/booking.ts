import { generateSlots } from "./data";
import type { BookingDetails, Slot } from "./types";

export async function getSlots(date: string): Promise<Slot[]> {
  await new Promise((resolve) => setTimeout(resolve, 180));
  return generateSlots(date);
}

export async function bookSlot(details: BookingDetails): Promise<{ bookingId: string }> {
  await new Promise((resolve) => setTimeout(resolve, 220));
  return { bookingId: `TP-${details.slotId.slice(-8).replace(/[^A-Za-z0-9]/g, "")}-${Date.now().toString().slice(-4)}` };
}
