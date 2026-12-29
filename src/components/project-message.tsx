"use client";

import { type MouseEvent, useState } from "react";
import { type ProjectDetails, buildProjectMessage } from "@/lib/project-message";
import { useEarlyInput } from "@/lib/use-early-input";
import { CopyButton } from "./copy-button";
import { Field } from "./field";

const empty: ProjectDetails = {
  service: "",
  business: "",
  problem: "",
  tools: "",
  deadline: "",
  budget: "",
};

/** Some email apps cut off links longer than about 2,000 characters. */
const longLink = 1900;

export function ProjectMessage({
  services,
  to,
  email,
  whatsappHref,
}: {
  services: string[];
  to: string;
  email: string;
  whatsappHref: string;
}) {
  const [details, setDetails] = useState(empty);
  const [checked, setChecked] = useState(false);

  useEarlyInput(
    Object.fromEntries(
      Object.keys(empty).map((name) => [
        `message-${name}`,
        (value) => setDetails((all) => ({ ...all, [name]: value })),
      ]),
    ),
  );

  const message = buildProjectMessage(to, details);
  const errors = {
    service: details.service ? undefined : "Choose a service, or “I’m not sure yet”.",
    problem: details.problem.trim() ? undefined : "Describe the problem in a sentence or two.",
  };
  const emailHref = `mailto:${email}?subject=${encodeURIComponent("Project enquiry")}&body=${encodeURIComponent(message.replaceAll("\n", "\r\n"))}`;

  /** Shows what is missing and moves to the first gap. */
  function isComplete() {
    setChecked(true);
    const missing = errors.service ? "service" : errors.problem ? "problem" : null;
    if (missing) document.getElementById(`message-${missing}`)?.focus();
    return missing === null;
  }

  function guardLink(event: MouseEvent) {
    if (!isComplete()) event.preventDefault();
  }

  const bind = (name: keyof ProjectDetails) => ({
    value: details[name],
    onChange: (event: { target: { value: string } }) =>
      setDetails({ ...details, [name]: event.target.value }),
  });

  return (
    // The fields have no names, so a stray submit can't put them in the address bar.
    <form
      className="fields"
      noValidate
      autoComplete="off"
      aria-label="Project message"
      onSubmit={(event) => event.preventDefault()}
    >
      <p className="notice">
        This form doesn’t save or send anything. It only writes a message for you to send
        yourself. Please don’t include passwords or customer data.
      </p>

      <Field
        id="message-service"
        label="Service (required)"
        error={checked ? errors.service : undefined}
      >
        {(control) => (
          <select {...control} {...bind("service")} required>
            <option value="">Choose one</option>
            {[...services, "I’m not sure yet"].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        )}
      </Field>
      <Field id="message-business" label="What the business does">
        {(control) => <input {...control} {...bind("business")} type="text" />}
      </Field>
      <Field
        id="message-problem"
        label="The problem (required)"
        hint="What you want to fix, how you handle it today and who it affects."
        error={checked ? errors.problem : undefined}
      >
        {(control) => <textarea {...control} {...bind("problem")} rows={4} required />}
      </Field>
      <Field
        id="message-tools"
        label="Tools or data involved"
        hint="Name them only. For example, a website, a spreadsheet or a booking system."
      >
        {(control) => <input {...control} {...bind("tools")} type="text" />}
      </Field>
      <Field id="message-deadline" label="Deadline">
        {(control) => <input {...control} {...bind("deadline")} type="text" />}
      </Field>
      <Field id="message-budget" label="Budget range" hint="Include the currency.">
        {(control) => <input {...control} {...bind("budget")} type="text" />}
      </Field>

      <Field id="message-preview" label="Your message">
        {(control) => <textarea {...control} value={message} rows={8} readOnly />}
      </Field>
      <div className="actions">
        {email && (
          <a className="button" href={emailHref} onClick={guardLink}>
            Open in email
          </a>
        )}
        {whatsappHref && (
          <a
            className="button button-plain"
            href={`${whatsappHref}?text=${encodeURIComponent(message)}`}
            onClick={guardLink}
          >
            Open in WhatsApp
          </a>
        )}
        <CopyButton
          className="button button-plain"
          label="Copy message"
          text={message}
          canCopy={isComplete}
          fallbackId="message-preview"
        />
      </div>
      {email && emailHref.length > longLink && (
        <p className="meta">
          This is a long message, and some email apps cut long ones short. If that happens,
          use “Copy message” and paste it in.
        </p>
      )}
    </form>
  );
}
