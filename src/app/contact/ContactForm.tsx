"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import { CONTACT_EMAIL, contact, inquiryTypes, ui } from "@/content/site";
type Field = keyof typeof contact.errors;
type Errors = Partial<Record<Field, string>>;
export default function ContactForm() {
  const params = useSearchParams();
  const initial = params.get("type") ?? "";
  const selected = inquiryTypes.some((t) => t.value === initial) ? initial : "";
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  if (!endpoint)
    return (
      <div className="border border-line bg-base p-7 md:p-10">
        <p className="mb-6">{contact.mailNote}</p>
        <a className="button button-primary" href={`mailto:${CONTACT_EMAIL}`}>
          {contact.mailto}
          <span aria-hidden="true">↗</span>
        </a>
        <p className="mt-5 break-all text-sm text-muted">{CONTACT_EMAIL}</p>
      </div>
    );
  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    if (!inquiryTypes.some((t) => t.value === data.get("type")))
      next.type = contact.errors.type;
    if (!String(data.get("name") ?? "").trim()) next.name = contact.errors.name;
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(data.get("email") ?? "").trim())
    )
      next.email = contact.errors.email;
    if (!String(data.get("message") ?? "").trim())
      next.message = contact.errors.message;
    if (!data.get("consent")) next.consent = contact.errors.consent;
    setErrors(next);
    setStatus("idle");
    const first = Object.keys(next)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const response = await fetch(endpoint!, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      if (!response.ok) throw new Error();
      form.reset();
      const type = form.elements.namedItem("type") as HTMLSelectElement;
      type.value = "";
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  const attrs = (name: Field) => ({
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });
  const error = (name: Field) =>
    errors[name] ? (
      <p id={`${name}-error`} className="mt-2 text-sm text-[#b42318]">
        {errors[name]}
      </p>
    ) : null;
  return (
    <form ref={formRef} onSubmit={submit} noValidate className="space-y-7">
      <div>
        <label htmlFor="type" className="mb-2 block font-medium">
          {contact.labels.type}
          <span className="ml-3 text-xs text-primary">{ui.required}</span>
        </label>
        <select
          key={selected}
          id="type"
          name="type"
          defaultValue={selected}
          required
          {...attrs("type")}
        >
          <option value="">{contact.select}</option>
          {inquiryTypes.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
        {error("type")}
      </div>
      {(["name", "organization", "email", "message"] as const).map((name) => (
        <div key={name}>
          <label htmlFor={name} className="mb-2 block font-medium">
            {contact.labels[name]}
            {name !== "organization" && (
              <span className="ml-3 text-xs text-primary">{ui.required}</span>
            )}
          </label>
          {name === "message" ? (
            <textarea id={name} name={name} required {...attrs(name)} />
          ) : (
            <input
              id={name}
              name={name}
              type={name === "email" ? "email" : "text"}
              autoComplete={
                name === "name"
                  ? "name"
                  : name === "email"
                    ? "email"
                    : "organization"
              }
              required={name !== "organization"}
              {...(name !== "organization" ? attrs(name) : {})}
            />
          )}{" "}
          {name !== "organization" && error(name)}
        </div>
      ))}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="_gotcha">{contact.labels.honeypot}</label>
        <input
          id="_gotcha"
          name="_gotcha"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>
      <div>
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            value="yes"
            required
            aria-label={contact.labels.consent}
            className="mt-2 size-5 shrink-0 accent-primary"
            {...attrs("consent")}
          />
          <label htmlFor="consent">
            <Link
              href="/privacy"
              className="text-primary underline underline-offset-4"
            >
              {ui.privacy}
            </Link>
            {contact.consentAfter}
            <span className="ml-3 text-xs text-primary">{ui.required}</span>
          </label>
        </div>
        {error("consent")}
      </div>
      {status === "error" && (
        <p role="alert" className="border border-[#b42318] p-4 text-[#b42318]">
          {contact.error}
        </p>
      )}
      <div role="status" aria-live="polite">
        {status === "success" && (
          <p className="border border-primary bg-base p-4 text-primary">
            {contact.success}
          </p>
        )}
        {status === "submitting" && <p>{contact.submitting}</p>}
      </div>
      <button
        type="submit"
        disabled={status === "submitting"}
        className="button button-primary disabled:cursor-wait disabled:opacity-60"
      >
        {status === "submitting" ? contact.submitting : contact.submit}
        <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
