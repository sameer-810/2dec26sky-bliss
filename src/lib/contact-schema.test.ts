import assert from "node:assert/strict";
import { test } from "node:test";
import { validateEnquiry } from "./contact-schema.ts";

const valid = {
  firstName: "Asha",
  lastName: "Rao",
  email: "asha@example.com",
  company: "",
  preferredContact: "email",
  phone: "+91 81045 55437",
  skype: "",
  subject: "sea-freight",
  message: "Two 40HC containers from Nhava Sheva to Jebel Ali in March.",
};

test("accepts a complete enquiry and trims values", () => {
  const r = validateEnquiry({ ...valid, firstName: "  Asha " });
  assert.equal(r.ok, true);
  if (r.ok) assert.equal(r.data.firstName, "Asha");
});

test("flags missing required fields", () => {
  const r = validateEnquiry({});
  assert.equal(r.ok, false);
  if (!r.ok) {
    assert.equal(r.errors.firstName, "required");
    assert.equal(r.errors.message, "required");
    assert.equal(r.errors.company, undefined);
  }
});

test("rejects bad email, phone, subject and short message", () => {
  const r = validateEnquiry({ ...valid, email: "asha@", phone: "12ab", subject: "spam", message: "hi" });
  assert.equal(r.ok, false);
  if (!r.ok) assert.deepEqual(r.errors, { email: "email", phone: "phone", subject: "required", message: "messageShort" });
});

test("rejects over-long input and non-string values", () => {
  const r = validateEnquiry({ ...valid, message: "x".repeat(3001), firstName: 42 });
  assert.equal(r.ok, false);
  if (!r.ok) assert.deepEqual(r.errors, { message: "tooLong", firstName: "required" });
});
