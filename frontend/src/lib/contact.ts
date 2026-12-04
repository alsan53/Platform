/** Inbox publik YUEVENT — tujuan setiap pesan masukan. */
export const CONTACT_EMAIL = "hello@yuevent.app";

export function feedbackMailto(input: {
  name: string;
  email: string;
  message: string;
}): string {
  const subject = `YUEVENT feedback from ${input.name.trim() || "a visitor"}`;
  const body = [
    input.message.trim(),
    "",
    `— ${input.name.trim()}`,
    input.email.trim(),
  ].join("\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}