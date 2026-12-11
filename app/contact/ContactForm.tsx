"use client";

import { useEffect, useRef, useState, type CSSProperties, type SubmitEvent } from "react";

type Status = "idle" | "sending" | "showing-success" | "success" | "returning";
const requiredFields = ["name", "email", "phone", "subject", "message"];
const genericError = "Une erreur est survenue lors de l'envoi.";
const connectionError =
  "Impossible d'envoyer le message. Veuillez vérifier votre connexion et réessayer.";

export default function ContactForm({ initialSubject }: { initialSubject: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [invalidFields, setInvalidFields] = useState<string[]>([]);
  const [feedback, setFeedback] = useState("");
  const [name, setName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const request = useRef<AbortController | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      request.current?.abort();
      if (timer.current !== null) clearTimeout(timer.current);
    };
  }, []);

  const busy = status !== "idle";
  const showSuccess = status === "success" || status === "returning";
  const fieldsStyle: CSSProperties | undefined = showSuccess
    ? { display: "none" }
    : status === "showing-success"
      ? { opacity: 0, transform: "translateY(-10px)" }
      : undefined;
  const successStyle: CSSProperties | undefined = showSuccess
    ? status === "returning"
      ? { opacity: 0 }
      : undefined
    : { display: "none" };

  async function submitForm(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || request.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const invalid = requiredFields.filter((field) => {
      const value = String(data.get(field) ?? "").trim();
      return !value || (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
    });
    setInvalidFields(invalid);

    if (invalid.length) {
      setFeedback("Veuillez remplir correctement tous les champs obligatoires.");
      return;
    }

    const controller = new AbortController();
    request.current = controller;
    setFeedback("");
    setStatus("sending");

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
        signal: controller.signal,
      });

      if (!response.ok) {
        const error = await response.json().catch(() => null);
        throw new Error(
          Array.isArray(error?.errors)
            ? error.errors.map(({ message }: { message: string }) => message).join(", ")
            : error?.error || genericError,
        );
      }

      setName(String(data.get("name") ?? "").trim() || "Client");
      setStatus("showing-success");
      timer.current = setTimeout(() => setStatus("success"), 400);
    } catch (error) {
      if (controller.signal.aborted) return;
      setFeedback(
        error instanceof TypeError
          ? connectionError
          : error instanceof Error
            ? error.message
            : genericError,
      );
      setStatus("idle");
    } finally {
      request.current = null;
    }
  }

  function resetForm() {
    setStatus("returning");
    timer.current = setTimeout(() => {
      formRef.current?.reset();
      const subject = formRef.current?.elements.namedItem("subject");
      if (subject instanceof HTMLSelectElement) subject.value = "";
      setFeedback("");
      setInvalidFields([]);
      setStatus("idle");
    }, 300);
  }

  return (
    <>
      <div className="form-fields-container" style={fieldsStyle}>
        <h3 style={{ fontSize: "1.45rem", fontWeight: "700", marginBottom: "2rem" }}>
          Demander une étude ou un devis
        </h3>
        <form
          action="https://formspree.io/f/xjgqkrqy"
          method="POST"
          className="contact-form"
          noValidate
          onSubmit={submitForm}
          ref={formRef}
        >
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" hidden />{" "}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="name">Nom / Entreprise *</label>{" "}
              <input
                type="text"
                id="name"
                name="name"
                className="form-control"
                placeholder="Votre nom"
                required
                disabled={busy}
                style={invalidFields.includes("name") ? { borderColor: "#ef4444" } : undefined}
              />
            </div>{" "}
            <div className="form-group">
              <label htmlFor="email">Adresse email *</label>{" "}
              <input
                type="email"
                id="email"
                name="email"
                className="form-control"
                placeholder="nom@exemple.com"
                required
                disabled={busy}
                style={invalidFields.includes("email") ? { borderColor: "#ef4444" } : undefined}
              />
            </div>
          </div>{" "}
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="phone">Téléphone *</label>{" "}
              <input
                type="tel"
                id="phone"
                name="phone"
                className="form-control"
                placeholder="06 85 27 75 80"
                required
                disabled={busy}
                style={invalidFields.includes("phone") ? { borderColor: "#ef4444" } : undefined}
              />
            </div>{" "}
            <div className="form-group">
              <label htmlFor="subject">Sujet de votre demande *</label>{" "}
              <select
                id="subject"
                name="subject"
                className="form-control"
                required
                disabled={busy}
                defaultValue={initialSubject}
                style={invalidFields.includes("subject") ? { borderColor: "#ef4444" } : undefined}
              >
                <option value="" disabled>
                  Choisir une option
                </option>{" "}
                <option value="Dépannage">Dépannage d&apos;urgence</option>{" "}
                <option value="Installation Neuve">Installation neuve</option>{" "}
                <option value="Rénovation">Rénovation électrique</option>{" "}
                <option value="Mise en conformité">Mise aux normes</option>{" "}
                <option value="Autre">Autre demande</option>
              </select>
            </div>
          </div>{" "}
          <div className="form-group">
            <label htmlFor="message">Votre message *</label>{" "}
            <textarea
              id="message"
              name="message"
              className="form-control"
              placeholder="Décrivez votre projet ou votre problème..."
              required
              disabled={busy}
              style={invalidFields.includes("message") ? { borderColor: "#ef4444" } : undefined}
            ></textarea>
          </div>{" "}
          <div className="form-group no-margin">
            <button
              type="submit"
              style={{ width: "100%", justifyContent: "center" }}
              disabled={busy}
              className={busy ? "btn-primary loading" : "btn-primary"}
            >
              Envoyer ma demande
            </button>
          </div>{" "}
          {feedback && (
            <div className="form-feedback error" role="alert">
              {feedback}
            </div>
          )}
        </form>
      </div>
      <div
        className="form-success-state"
        style={successStyle}
        role={showSuccess ? "status" : undefined}
      >
        <div className="success-icon-wrap">
          <svg className="success-checkmark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52">
            <circle className="success-checkmark-circle" cx="26" cy="26" r="25" fill="none" />
            <path
              className="success-checkmark-check"
              fill="none"
              d="M14.1 27.2l7.1 7.2 16.7-16.8"
            />
          </svg>
        </div>
        <h3 className="success-title">Demande envoyée !</h3>
        <p className="success-message">
          Merci{" "}
          <span id="user-name-span" style={{ color: "var(--accent-blue)", fontWeight: "700" }}>
            {name}
          </span>
          . Votre message a bien été transmis.
          <br /> Fred&apos; ELEC s&apos;engage à vous recontacter sous 24 heures.
        </p>
        <button
          type="button"
          className="btn-outline btn-reset-form"
          style={{ width: "100%", justifyContent: "center" }}
          onClick={resetForm}
        >
          Envoyer un autre message
        </button>
      </div>
    </>
  );
}
