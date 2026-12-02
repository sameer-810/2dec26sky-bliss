import { serviceSlugs } from "../content/company.ts";

export const subjects = ["general", "quote", ...serviceSlugs] as const;
export type Subject = (typeof subjects)[number];
export type ErrorCode = "required" | "email" | "phone" | "tooLong" | "messageShort";

export type Enquiry = {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  preferredContact: "email" | "phone";
  phone: string;
  skype: string;
  subject: Subject;
  message: string;
};
export type EnquiryField = keyof Enquiry;

const limits: Record<EnquiryField, number> = {
  firstName: 60,
  lastName: 60,
  email: 120,
  company: 120,
  preferredContact: 10,
  phone: 25,
  skype: 60,
  subject: 40,
  message: 3000,
};
const required: EnquiryField[] = ["firstName", "lastName", "email", "preferredContact", "phone", "subject", "message"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9][0-9\s\-().]{5,22}$/;

export type ValidationResult = { ok: true; data: Enquiry } | { ok: false; errors: Partial<Record<EnquiryField, ErrorCode>> };

/** Shared by the form (instant feedback) and the API route (the trust boundary). */
export function validateEnquiry(input: Record<string, unknown>): ValidationResult {
  const value = (k: EnquiryField) => (typeof input[k] === "string" ? (input[k] as string).trim() : "");
  const errors: Partial<Record<EnquiryField, ErrorCode>> = {};

  for (const field of Object.keys(limits) as EnquiryField[]) {
    const v = value(field);
    if (!v && required.includes(field)) errors[field] = "required";
    else if (v.length > limits[field]) errors[field] = "tooLong";
  }

  const email = value("email");
  if (!errors.email && !EMAIL.test(email)) errors.email = "email";

  const phone = value("phone");
  const digits = phone.replace(/\D/g, "").length;
  if (!errors.phone && (!PHONE.test(phone) || digits < 7 || digits > 15)) errors.phone = "phone";

  const preferred = value("preferredContact");
  if (!errors.preferredContact && preferred !== "email" && preferred !== "phone") errors.preferredContact = "required";

  const subject = value("subject");
  if (!errors.subject && !subjects.includes(subject as Subject)) errors.subject = "required";

  if (!errors.message && value("message").length < 10) errors.message = "messageShort";

  if (Object.keys(errors).length) return { ok: false, errors };
  return {
    ok: true,
    data: {
      firstName: value("firstName"),
      lastName: value("lastName"),
      email,
      company: value("company"),
      preferredContact: preferred as Enquiry["preferredContact"],
      phone,
      skype: value("skype"),
      subject: subject as Subject,
      message: value("message"),
    },
  };
}
