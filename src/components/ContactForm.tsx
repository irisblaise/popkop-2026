"use client";

import { useActionState } from "react";
import { sendContact, type ContactState } from "@/lib/contact";
import styles from "./ContactForm.module.css";

const initial: ContactState = { status: "idle" };

export function ContactForm({ games }: { games: string[] }) {
  const [state, action, pending] = useActionState(sendContact, initial);
  const err = state.errors ?? {};

  if (state.status === "ok") {
    return (
      <div className={`${styles.form} drop`} role="status">
        <h2 className={styles.title}>Bedankt!</h2>
        <p>{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className={`${styles.form} drop`} noValidate aria-label="Contactformulier">
      <h2 className={styles.title}>Boekingsaanvraag</h2>

      <div className={styles.row}>
        <Field id="naam" label="Naam *" error={err.naam}>
          <input id="naam" name="naam" type="text" autoComplete="name" required aria-invalid={!!err.naam} aria-describedby={err.naam ? "naam-err" : undefined} />
        </Field>
        <Field id="email" label="E-mail *" error={err.email}>
          <input id="email" name="email" type="email" autoComplete="email" required aria-invalid={!!err.email} aria-describedby={err.email ? "email-err" : undefined} />
        </Field>
      </div>

      <fieldset className={styles.fieldset}>
        <legend>Welke games? (optioneel)</legend>
        <div className={styles.pills}>
          {[...games, "Custom game"].map((g) => (
            <label key={g} className={styles.pill}>
              <input type="checkbox" name="games" value={g} />
              {g}
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="bericht" label="Bericht *" error={err.bericht}>
        <textarea id="bericht" name="bericht" rows={6} required placeholder="Datum, locatie, soort evenement, aantal deelnemers…" aria-invalid={!!err.bericht} aria-describedby={err.bericht ? "bericht-err" : undefined} />
      </Field>

      <div className={styles.consent}>
        <input id="toestemming" name="toestemming" type="checkbox" required aria-invalid={!!err.toestemming} />
        <label htmlFor="toestemming">Ik ga ermee akkoord dat deze gegevens worden opgeslagen en gebruikt om contact op te nemen. *</label>
      </div>
      {err.toestemming && <p className={styles.error}>{err.toestemming}</p>}

      {state.status === "error" && state.message && (
        <p className={styles.notice} role="alert">
          {state.message}
        </p>
      )}

      <div className={styles.actions}>
        <button type="submit" className="btn btn--yellow" disabled={pending}>
          {pending ? "Bezig met versturen…" : "Stuur aanvraag"}
        </button>
        <span className={styles.hint}>* Geeft verplichte velden aan</span>
      </div>
    </form>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-err`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}
