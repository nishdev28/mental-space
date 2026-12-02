export type Slot = {
  start: string;
  end: string;
  available: boolean;
};

export type BookingDetails = {
  whoFor: "myself" | "someone-else" | "";
  concern: string;
  otherConcern: string;
  gender: "Male" | "Female" | "Non-binary" | "Prefer not to say" | "";
  name: string;
  email: string;
  phone: string;
  slotId: string;
  assessmentAnswers?: Record<string, string | string[]>;
};

export type BookingState = {
  step: 1 | 2 | 3 | 4 | 5 | 6;
  details: BookingDetails;
};
