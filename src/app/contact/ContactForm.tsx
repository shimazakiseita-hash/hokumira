"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CONTACT_EMAIL, contact, inquiryTypes, ui } from "@/content/site";
type Field = keyof typeof contact.errors;
type Errors = Partial<Record<Field, string>>;
export default function ContactForm() {
  const params = useSearchParams();
  const initial = params.get("type") ?? "";
  const selected = inquiryTypes.some((t) => t.value === initial) ? initial : "";
  const successRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  if (!endpoint)
    return (
      <div className="space-y-5">
        <p className="mb-6">{contact.mailNote}</p>
        <a className="button button-primary" href={`mailto:${CONTACT_EMAIL}`}>
          {contact.mailto}
        </a>
        <p className="mt-5 break-all text-sm leading-[1.75] text-muted">{CONTACT_EMAIL}</p>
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
      if (first === "type") form.querySelector<HTMLInputElement>('input[name="type"]')?.focus();
      else (form.elements.namedItem(first) as HTMLElement)?.focus();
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
  const badge = (optional = false) => (
    <span className={`ml-3 inline-block rounded-full border px-2 py-0.5 text-[10px] font-medium leading-tight ${optional ? "border-line text-muted" : "border-primary bg-primary text-white"}`}>
      {optional ? ui.optional : ui.required}
    </span>
  );
  return (
    <>
    <div role="status" aria-live="polite">
    {status === "success" && (
      <div ref={successRef} tabIndex={-1} className="py-10 text-center">
        <span className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary text-white" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 12 4 4L19 6" /></svg>
        </span>
        <p className="mb-8 text-lg font-medium text-primary">{contact.success}</p>
        <Link href="/" className="text-link">{contact.backHome}</Link>
      </div>
    )}
    {status === "submitting" && <p>{contact.submitting}</p>}
    </div>
    {status !== "success" && (
    <form onSubmit={submit} noValidate className="space-y-7">
      <fieldset key={selected} {...attrs("type")}>
        <legend className="mb-3 font-medium">{contact.labels.type}{badge()}</legend>
        <div className="flex flex-wrap gap-2">
          {inquiryTypes.map((t) => (
            <label key={t.value} className="relative cursor-pointer">
              <input type="radio" name="type" value={t.value} defaultChecked={selected === t.value} required {...attrs("type")} className="peer sr-only" />
              <span className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium peer-checked:border-primary peer-checked:bg-primary peer-checked:text-white peer-checked:[&_circle]:opacity-0 peer-checked:[&_path]:opacity-100 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-sub">
                <svg aria-hidden="true" className="size-3 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2"><circle className="text-muted/50" cx="8" cy="8" r="6" strokeWidth="1" /><path className="opacity-0" d="m3 8 3 3 7-7" /></svg>
                {t.label}
              </span>
            </label>
          ))}
        </div>
        {error("type")}
      </fieldset>
      {(["name", "organization", "email", "message"] as const).map((name) => (
        <div key={name}>
          <label htmlFor={name} className="mb-2 block font-medium">
            {name === "organization" ? (
              <>{contact.labels[name].slice(0, -4)}<span className="whitespace-nowrap">{contact.labels[name].slice(-4)}{badge(true)}</span></>
            ) : <>{contact.labels[name]}{badge()}</>}
          </label>
          {name === "message" ? (
            <textarea id={name} name={name} placeholder={contact.placeholders[name]} className="placeholder:text-muted/85" required {...attrs(name)} />
          ) : (
            <input
              id={name}
              placeholder={contact.placeholders[name]}
              className="placeholder:text-muted/85"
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
            <span className="whitespace-nowrap">{contact.consentAfter}{badge()}</span>
          </label>
        </div>
        {error("consent")}
      </div>
      {status === "error" && (
        <p role="alert" className="border border-[#b42318] p-4 text-[#b42318]">
          {contact.error}
        </p>
      )}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="button button-primary group w-full gap-4 md:w-auto md:min-w-64 disabled:cursor-wait disabled:opacity-60"
      >
        {status === "submitting" ? contact.submitting : contact.submit}
        <span aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1">→</span>
      </button>
    </form>
    )}
    </>
  );
}
