"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Arrow, Icon } from "@helios/ui";
import { Button, ButtonLink } from "@/components/ui/button";

const intents = [
  { value: "general", label: "A project or general inquiry", short: "A project" },
  { value: "rfp", label: "A request for proposal", short: "A proposal" },
  { value: "expert", label: "A conversation with an expert", short: "An expert" },
  { value: "startup", label: "Support for a startup", short: "A start-up" },
  { value: "partnership", label: "A partnership", short: "A partnership" },
];

/**
 * Inquiry form. Without a lead service (MARICI_LEAD_API_URL unset) it prepares an email draft
 * for the visitor to review and send; nothing is submitted. With the service connected it posts
 * to /api/inquiries and moves to the thank-you page.
 */
export function ContactForm({ connected }: { connected: boolean }) {
  const params = useSearchParams();
  const router = useRouter();
  const [intent, setIntent] = useState(
    intents.some((item) => item.value === params.get("intent")) ? params.get("intent")! : "general",
  );
  const [saved, setSaved] = useState<Record<string, string>>({});
  const reviewRef = useRef<HTMLDivElement>(null);
  const [messageLength, setMessageLength] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const booking = process.env.NEXT_PUBLIC_BOOKING_URL;
  const intentLabel = intents.find((item) => item.value === intent)?.label;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const message = String(form.get("message") || "").trim();
    if (message.length < 20) {
      setError("Please add at least 20 characters about your project so we can understand what you need.");
      document.getElementById("message")?.focus();
      return;
    }
    if (!String(form.get("name") || "").trim()) {
      setError("Please enter your name.");
      document.getElementById("name")?.focus();
      return;
    }
    if (!connected) {
      setSaved(
        Object.fromEntries(
          ["name", "email", "company", "message", "budget", "nda"].map((key) => [key, String(form.get(key) || "")]),
        ),
      );
      const attachment = form.get("attachment");
      if (attachment instanceof File && attachment.size > 10 * 1024 * 1024) {
        setError("Please choose a file smaller than 10 MB or share a link in your message.");
        return;
      }
      const subject = `Marici inquiry: ${intentLabel}`;
      const body = [
        `Name: ${form.get("name")}`,
        `Email: ${form.get("email")}`,
        `Company: ${form.get("company") || "Not provided"}`,
        `Request: ${intentLabel}`,
        intent === "rfp" ? `Budget: ${form.get("budget")}\nNDA requested: ${form.get("nda") ? "Yes" : "No"}` : "",
        params.get("model") ? `Engagement: ${params.get("model")}` : "",
        params.get("topic") ? `Topic: ${params.get("topic")}` : "",
        attachment instanceof File && attachment.name ? `Attachment to add before sending: ${attachment.name}` : "",
        "",
        message,
      ]
        .filter(Boolean)
        .join("\n");
      setDraft({ subject, body });
      requestAnimationFrame(() => reviewRef.current?.focus());
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/inquiries", { method: "POST", body: form });
      if (!response.ok) throw new Error("Your inquiry could not be delivered. Please try again or email info@marici.io.");
      router.push("/thank-you-for-your-interest");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again or email info@marici.io.");
    } finally {
      setBusy(false);
    }
  }

  if (draft)
    return (
      <div className="email-review" ref={reviewRef} tabIndex={-1}>
        <span className="email-review__icon">
          <Icon name="mail" size={30} />
        </span>
        <h2>Your email is ready to review.</h2>
        <p>
          Your inquiry has not been sent. Open the draft in your email app, review it, then send it to{" "}
          <strong>info@marici.io</strong>.
        </p>
        <pre>{draft.body}</pre>
        <div className="button-row">
          <ButtonLink
            href={`mailto:info@marici.io?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
          >
            Open email draft
          </ButtonLink>
          <button
            type="button"
            className="text-link"
            onClick={() => {
              setDraft(null);
              requestAnimationFrame(() => document.getElementById("name")?.focus());
            }}
          >
            Edit inquiry
          </button>
        </div>
        <p className="small muted">If you need to share a brief or an NDA, attach it in your email app before sending.</p>
      </div>
    );

  return (
    <form className="contact-form" onSubmit={submit} noValidate={false}>
      <div className="contact-form__head">
        <h2>Tell us what you have in mind.</h2>
        <p className="muted">A few details are all we need to start a useful conversation.</p>
      </div>

      <fieldset>
        <legend>How can we help?</legend>
        <div className="pill-group">
          {intents.map((item) => (
            <label className="pill-toggle" key={item.value}>
              <input
                type="radio"
                name="intent"
                value={item.value}
                checked={intent === item.value}
                onChange={() => setIntent(item.value)}
              />
              {item.short}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-row">
        <label className="field" htmlFor="name">
          <span>
            Your name <span className="field__hint">(required)</span>
          </span>
          <input id="name" name="name" defaultValue={saved.name} autoComplete="name" required maxLength={120} placeholder="First and last name" />
        </label>
        <label className="field" htmlFor="email">
          <span>
            Email <span className="field__hint">(required)</span>
          </span>
          <input
            type="email"
            id="email"
            name="email"
            defaultValue={saved.email}
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@company.com"
          />
        </label>
      </div>
      <label className="field" htmlFor="company">
        <span>
          Company <span className="field__hint">(optional)</span>
        </span>
        <input id="company" name="company" defaultValue={saved.company} autoComplete="organization" maxLength={160} placeholder="Your company or start-up" />
      </label>

      {intent === "rfp" && (
        <div className="conditional-fields">
          <label className="field">
            Approximate budget
            <select name="budget" defaultValue={saved.budget}>
              <option>Prefer to discuss</option>
              <option>Under $25,000</option>
              <option>$25,000–$75,000</option>
              <option>$75,000–$150,000</option>
              <option>$150,000+</option>
            </select>
          </label>
          <label className="checkbox">
            <input type="checkbox" name="nda" defaultChecked={saved.nda === "on"} />
            <span>I’d like to discuss an NDA before sharing details.</span>
          </label>
          {!connected && (
            <div className="field">
              <label htmlFor="attachment">
                Project brief <span className="field__hint">(optional, up to 10 MB)</span>
              </label>
              <input type="file" id="attachment" name="attachment" accept=".pdf,.doc,.docx,.txt" aria-describedby="attachment-help" />
              <p id="attachment-help" className="small muted">
                Choose a file to remember in your draft. Attach it yourself after opening your email app; it is not uploaded here.
              </p>
            </div>
          )}
          <p className="small muted">
            Please send a non-confidential overview here. We can arrange a secure way to share your brief or attachments.
          </p>
        </div>
      )}

      {intent === "expert" && booking && (
        <div className="booking-note">
          <p>Prefer to choose a time?</p>
          <a className="text-link" href={booking}>
            View available appointments
            <Arrow diagonal />
          </a>
        </div>
      )}

      <div className="field">
        <label htmlFor="message">
          What are you working on? <span className="field__hint">(required)</span>
        </label>
        <textarea
          id="message"
          name="message"
          defaultValue={saved.message}
          onChange={(event) => setMessageLength(event.target.value.length)}
          rows={5}
          minLength={20}
          maxLength={5000}
          required
          placeholder={
            intent === "startup"
              ? "Tell us about your idea, current stage and the help you need."
              : "Tell us about your product, team and what you’d like to make happen."
          }
          aria-describedby="message-help"
        />
        <p id="message-help" className="small muted">
          {messageLength > 0 ? `${messageLength} of 5,000 characters. ` : "20 to 5,000 characters. "}
          Please leave out confidential or sensitive information.
        </p>
      </div>

      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="checkbox">
        <input type="checkbox" name="consent" required />
        <span>
          I agree that Marici can use these details to respond to my inquiry. Read the{" "}
          <Link href="/privacy-policy">privacy notice</Link>.
        </span>
      </label>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="form-divider" />
      <Button type="submit" disabled={busy} magnetic>
        {busy ? "Sending inquiry…" : connected ? "Send inquiry" : "Prepare email inquiry"}
      </Button>
      <p className="small muted">
        {connected
          ? "We’ll use these details to respond to your inquiry."
          : "This prepares an email for you to review and send. Nothing is submitted until you send it from your email app."}
      </p>
    </form>
  );
}
