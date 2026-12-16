"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { Arrow, Icon } from "@helios/ui";
const intents = [
  { value: "general", label: "A project or general inquiry" },
  { value: "rfp", label: "A request for proposal" },
  { value: "expert", label: "A conversation with an expert" },
  { value: "startup", label: "Support for a startup" },
  { value: "partnership", label: "A partnership" },
];
export function ContactForm({ connected }: { connected: boolean }) {
  const params = useSearchParams();
  const router = useRouter();
  const [intent, setIntent] = useState(
    intents.some((i) => i.value === params.get("intent"))
      ? params.get("intent")!
      : "general",
  );
  const [saved, setSaved] = useState<Record<string, string>>({});
  const reviewRef = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(
    null,
  );
  const booking = process.env.NEXT_PUBLIC_BOOKING_URL;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const message = String(form.get("message") || "").trim();
    if (message.length < 20) {
      setError(
        "Please add at least 20 characters about your project so we can understand what you need.",
      );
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
          ["name", "email", "company", "message", "budget", "nda"].map(
            (key) => [key, String(form.get(key) || "")],
          ),
        ),
      );
      const attachment = form.get("attachment");
      if (attachment instanceof File && attachment.size > 10 * 1024 * 1024) {
        setError(
          "Please choose a file smaller than 10 MB or share a link in your message.",
        );
        return;
      }
      const subject = `Marici inquiry: ${intents.find((i) => i.value === intent)?.label}`;
      const body = [
        `Name: ${form.get("name")}`,
        `Email: ${form.get("email")}`,
        `Company: ${form.get("company") || "Not provided"}`,
        `Request: ${intents.find((i) => i.value === intent)?.label}`,
        intent === "rfp"
          ? `Budget: ${form.get("budget")}\nNDA requested: ${form.get("nda") ? "Yes" : "No"}`
          : "",
        params.get("model") ? `Engagement: ${params.get("model")}` : "",
        params.get("topic") ? `Topic: ${params.get("topic")}` : "",
        attachment instanceof File && attachment.name
          ? `Attachment to add before sending: ${attachment.name}`
          : "",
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
      const response = await fetch("/api/inquiries", {
        method: "POST",
        body: form,
      });
      if (!response.ok)
        throw new Error(
          "Your inquiry could not be delivered. Please try again or email info@marici.io.",
        );
      router.push("/thank-you-for-your-interest");
    } catch (e) {
      setError(
        e instanceof Error
          ? e.message
          : "Please try again or email info@marici.io.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (draft)
    return (
      <div className="email-review" ref={reviewRef} tabIndex={-1}>
        <Icon name="mail" size={36} />
        <h2>Your email is ready to review.</h2>
        <p>
          Your inquiry has not been sent. Open the draft in your email app,
          review it, then send it to <strong>info@marici.io</strong>.
        </p>
        <pre>{draft.body}</pre>
        <div className="hero-actions">
          <a
            className="button"
            href={`mailto:info@marici.io?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}
          >
            Open email draft
            <Arrow />
          </a>
          <button
            className="text-link"
            onClick={() => {
              setDraft(null);
              requestAnimationFrame(() =>
                document.getElementById("name")?.focus(),
              );
            }}
          >
            Edit inquiry
          </button>
        </div>
        <p className="small muted">
          If you need to share a brief or an NDA, attach it in your email app
          before sending.
        </p>
      </div>
    );
  return (
    <form className="contact-form" onSubmit={submit}>
      <label className="field full">
        How can we help?
        <select
          name="intent"
          value={intent}
          onChange={(e) => setIntent(e.target.value)}
        >
          {intents.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </label>
      <div className="form-row">
        <label className="field" htmlFor="name">
          Your name <span>(required)</span>
          <input
            id="name"
            name="name"
            defaultValue={saved.name}
            autoComplete="name"
            required
            maxLength={120}
            placeholder="First and last name"
          />
        </label>
        <label className="field" htmlFor="email">
          Email <span>(required)</span>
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
        Company <span>(optional)</span>
        <input
          id="company"
          name="company"
          defaultValue={saved.company}
          autoComplete="organization"
          maxLength={160}
          placeholder="Your company or startup"
        />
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
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="nda"
              defaultChecked={saved.nda === "on"}
            />
            I’d like to discuss an NDA before sharing details.
          </label>
          {!connected && (
            <div>
              <label className="field" htmlFor="attachment">
                Project brief <span>(optional, up to 10 MB)</span>
                <input
                  type="file"
                  id="attachment"
                  name="attachment"
                  accept=".pdf,.doc,.docx,.txt"
                  aria-describedby="attachment-help"
                />
              </label>
              <p id="attachment-help" className="small muted">
                Choose a file to remember in your draft. Attach it yourself
                after opening your email app; it is not uploaded here.
              </p>
            </div>
          )}
          <p className="small muted">
            Please send a non-confidential overview here. We can arrange a
            secure way to share your brief or attachments.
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
      <label className="field" htmlFor="message">
        What are you working on? <span>(required)</span>
        <textarea
          id="message"
          name="message"
          defaultValue={saved.message}
          rows={5}
          minLength={20}
          maxLength={5000}
          required
          placeholder={
            intent === "startup"
              ? "Tell us about your idea, current stage, and the help you need."
              : "Tell us about your product, team, and what you’d like to make happen."
          }
          aria-describedby="message-help"
        />
      </label>
      <p id="message-help" className="small muted field-help">
        20–5,000 characters. Please leave out confidential or sensitive
        information.
      </p>
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="checkbox-label">
        <input type="checkbox" name="consent" required />{" "}
        <span>
          I agree that Marici can use these details to respond to my inquiry.
          Read the <Link href="/privacy-policy">privacy notice</Link>.
        </span>
      </label>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button" type="submit" disabled={busy}>
        {busy
          ? "Sending inquiry…"
          : connected
            ? "Send inquiry"
            : "Prepare email inquiry"}
        <Arrow />
      </button>
      <p className="small muted">
        {connected
          ? "Your inquiry is sent to Marici through the configured lead service."
          : "This prepares an email for you to review and send. Nothing is submitted until you send it from your email app."}
      </p>
    </form>
  );
}
