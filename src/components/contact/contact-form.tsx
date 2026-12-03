"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CircleNotchIcon,
  PaperPlaneTiltIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  contactSchema,
  MESSAGE_MAX_LENGTH,
  type ContactInput,
} from "@/lib/validation";

type Status = "idle" | "success" | "error";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="pf-field-error">
      {message}
    </p>
  );
}

export function ContactForm({ className }: { className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  // The counter is tracked locally rather than through `watch()`, so the whole
  // form does not re-render on every keystroke.
  const [messageLength, setMessageLength] = useState(0);
  const messageField = register("message");

  const onSubmit = handleSubmit(async (values) => {
    setStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok) {
        setErrorMessage(
          payload?.error ??
            "The message did not go through. Try again, or email me directly.",
        );
        setStatus("error");
        return;
      }

      reset();
      setMessageLength(0);
      setStatus("success");
    } catch {
      setErrorMessage(
        "No connection to the server. Check your network and try again.",
      );
      setStatus("error");
    }
  });

  function startOver() {
    setStatus("idle");
    setErrorMessage("");
    setMessageLength(0);
    reset();
  }

  const announcement = isSubmitting
    ? "Sending your message."
    : status === "success"
      ? "Message sent. A reply is on its way."
      : "";

  return (
    <section
      aria-labelledby="contact-form-title"
      className={cn("pf-panel pf-form p-5 sm:p-7", className)}
    >
      <span className="pf-hairline" aria-hidden />

      <p role="status" aria-live="polite" className="sr-only">
        {announcement}
      </p>

      {status === "success" ? (
        <div className="flex flex-col items-start gap-4 py-6">
          <span className="pf-status">
            <span className="pf-dot pf-dot-green" />
            Delivered
          </span>
          <h2 id="contact-form-title" className="pf-h3">
            Message sent
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-neutral-300">
            It landed in my inbox. I read everything that comes through here and
            you&apos;ll get a reply at the address you gave me.
          </p>
          <Button
            type="button"
            variant="secondary"
            size="md"
            className="mt-2"
            onClick={startOver}
          >
            Send another
          </Button>
        </div>
      ) : (
        <>
          <h2 id="contact-form-title" className="pf-form-title">
            Send a message
          </h2>

          <form
            noValidate
            onSubmit={onSubmit}
            className="relative mt-6"
            aria-busy={isSubmitting}
          >
            {/* Honeypot. Off-screen rather than display:none so the input stays
                registered and reachable to the bots that fill every field. */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-[-9999px] top-0 h-px w-px overflow-hidden"
            >
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...register("website")}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="pf-label">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Ada Lovelace"
                  aria-invalid={errors.name ? true : undefined}
                  aria-describedby={
                    errors.name ? "contact-name-error" : undefined
                  }
                  className="pf-input"
                  disabled={isSubmitting}
                  {...register("name")}
                />
                <FieldError
                  id="contact-name-error"
                  message={errors.name?.message}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="pf-label">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-invalid={errors.email ? true : undefined}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className="pf-input"
                  disabled={isSubmitting}
                  {...register("email")}
                />
                <FieldError
                  id="contact-email-error"
                  message={errors.email?.message}
                />
              </div>
            </div>

            <div className="mt-5">
              <label htmlFor="contact-subject" className="pf-label">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                autoComplete="off"
                placeholder="Offline inference for a clinical tool"
                aria-invalid={errors.subject ? true : undefined}
                aria-describedby={
                  errors.subject ? "contact-subject-error" : undefined
                }
                className="pf-input"
                disabled={isSubmitting}
                {...register("subject")}
              />
              <FieldError
                id="contact-subject-error"
                message={errors.subject?.message}
              />
            </div>

            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="contact-message" className="pf-label">
                  Message
                </label>
                <span className="pf-counter" aria-hidden>
                  {messageLength}/{MESSAGE_MAX_LENGTH}
                </span>
              </div>
              <textarea
                id="contact-message"
                rows={6}
                placeholder="What are you building, and where do you need a hand?"
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className="pf-input"
                disabled={isSubmitting}
                {...messageField}
                onChange={(event) => {
                  void messageField.onChange(event);
                  setMessageLength(event.target.value.length);
                }}
              />
              <FieldError
                id="contact-message-error"
                message={errors.message?.message}
              />
            </div>

            {status === "error" && errorMessage && (
              <div role="alert" className="pf-form-alert mt-6">
                <WarningCircleIcon size={16} aria-hidden="true" />
                <p>{errorMessage}</p>
              </div>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-3">
              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <CircleNotchIcon
                      size={16}
                      className="motion-safe:animate-spin"
                      aria-hidden="true"
                    />
                    Sending…
                  </>
                ) : (
                  <>
                    <PaperPlaneTiltIcon size={16} aria-hidden="true" />
                    Send message
                  </>
                )}
              </Button>
              <p className="pf-form-note">
                Goes straight to my inbox. Nothing else is stored.
              </p>
            </div>
          </form>
        </>
      )}
    </section>
  );
}
