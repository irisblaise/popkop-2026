"use server";

export type ContactState = { status: "idle" | "ok" | "error"; message?: string; errors?: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Verstuurt het contactformulier naar CONTACT_WEBHOOK_URL (bijvoorbeeld een
 * Make/Zapier-webhook of een eigen API-route die mailt). Zonder die variabele
 * krijgt de bezoeker de vraag om direct te mailen.
 */
export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const name = String(formData.get("naam") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("bericht") ?? "").trim();
  const consent = formData.get("toestemming") === "on";
  const games = formData.getAll("games").map(String);

  const errors: Record<string, string> = {};
  if (!name) errors.naam = "Dit veld is verplicht";
  if (!email) errors.email = "Dit veld is verplicht";
  else if (!EMAIL_RE.test(email)) errors.email = "Het e-mailadres is ongeldig";
  if (!message) errors.bericht = "Dit veld is verplicht";
  if (!consent) errors.toestemming = "Dit veld is verplicht";
  if (Object.keys(errors).length) return { status: "error", errors };

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!webhook) {
    return {
      status: "error",
      message: "Het formulier is nog niet gekoppeld. Mail ons direct op info@popkop.nl.",
    };
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message, games, sentAt: new Date().toISOString() }),
    });
    if (!res.ok) throw new Error(String(res.status));
    return { status: "ok", message: "Bedankt! We nemen zo snel mogelijk contact met je op." };
  } catch {
    return { status: "error", message: "Er is een fout opgetreden bij het verzenden van je bericht. Probeer het opnieuw." };
  }
}
