export type BookingStatus = "new" | "contacted" | "booked" | "archived";

export interface BookingEnquiry {
  _id: string;
  coupleName: string;
  email: string;
  countryCode: string;
  phone: string;
  eventType: string;
  customEventType?: string;
  venue: string;
  dates: string;
  guestCount: string;
  referralSource: string;
  message: string;
  status: BookingStatus;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface BookingCounts {
  all: number;
  new: number;
  contacted: number;
  booked: number;
  archived: number;
}
