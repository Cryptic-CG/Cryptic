export const services = ["Website", "Website redesign", "AI chatbot", "Custom AI solution", "Website and AI", "Not sure yet"];

export type Field = "name" | "email" | "business" | "service" | "message";

export type ContactState = {
  status: "idle" | "invalid" | "sent" | "unavailable" | "limited" | "failed";
  errors?: Partial<Record<Field, string>>;
  values?: Record<Field, string>;
};
