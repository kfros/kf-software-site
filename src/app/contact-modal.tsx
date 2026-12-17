"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type FormState = "idle" | "submitting" | "success" | "error";
const endpoint = "https://api.web3forms.com/submit";

export function ContactModal() {
  const [isOpen, setOpen] = useState(false);
  const [state, setState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const sync = () => setOpen(window.location.hash === "#contact");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!isOpen || !dialog) return;
    const previousFocus = document.activeElement;
    const previousScroll = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previousScroll;
      if (previousFocus instanceof HTMLElement && previousFocus.isConnected)
        previousFocus.focus({ preventScroll: true });
    };
  }, [isOpen]);

  function close() {
    setOpen(false);
    if (window.location.hash === "#contact") {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    setErrorMessage("");
    if (!accessKey) {
      setErrorMessage("The form is unavailable. Please use the email link above.");
      setState("error");
      return;
    }
    const data = new FormData(event.currentTarget);
    data.set("access_key", accessKey);
    data.set("subject", "New KF Software contact request");
    data.set("from_name", "KF Software landing page");
    setState("submitting");
    try {
      const response = await fetch(endpoint, { method: "POST", body: data });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) throw new Error("Delivery failed");
      setState("success");
    } catch {
      setState("error");
      setErrorMessage("Your message could not be sent. Please use the email link above.");
    }
  }

  return (
    <dialog
      ref={ref}
      aria-labelledby="contact-title"
      className="contact-dialog"
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="contact-sheet">
        <div className="contact-heading">
          <h2 id="contact-title">{state === "success" ? "Message sent" : "Contact KF Software"}</h2>
          <button type="button" className="dialog-close" aria-label="Close contact form" onClick={close}>
            Close
          </button>
        </div>
        {state === "success" ? (
          <p>Thank you. I’ll reply to the email address you entered.</p>
        ) : (
          <>
            <p>
              Describe what you need below or email{" "}
              <a href="mailto:contact@kf-software.com">contact@kf-software.com</a>.
            </p>
            <form onSubmit={submit} data-clarity-mask="true">
              <label>
                Email
                <input
                  autoComplete="email"
                  name="email"
                  type="email"
                  required
                  disabled={state === "submitting"}
                />
              </label>
              <label>
                Message
                <textarea name="message" rows={4} required disabled={state === "submitting"} />
              </label>
              {errorMessage && <p role="alert">{errorMessage}</p>}
              <button type="submit" className="action" disabled={state === "submitting"}>
                {state === "submitting" ? "Sending…" : "Send message"}
              </button>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
