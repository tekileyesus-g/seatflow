type Business = {
  id: string;
  name: string;
  slug: string;
  timezone: string;
  isActive: boolean;
  description?: string;
};

const business: Business = {
  id: "1",
  name: "SeatFlow",
  slug: "seatflow",
  timezone: "Jimma, Ethiopia",
  isActive: true,
  description:
    "SeatFlow is a platform that allows users to book seats for events and activities.",
};

type ReservationStatus =
  | "pending"
  | "confirmed"
  | "rejected"
  | "cancelled"
  | "completed";

function updateReservationStatus(
  currentStatus: ReservationStatus,
): ReservationStatus {
  return currentStatus;
}

function calculateDuration(start: Date, end: Date): number {
  if (end < start) {
    throw new Error("End date cannot be earlier than start date.");
  }
  return (end.getTime() - start.getTime()) / (1000 * 60); 
}
