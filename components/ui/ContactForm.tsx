"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Loader2,
  Phone,
  RotateCcw,
} from "lucide-react";
import {
  COMPANY,
  buildProductWhatsAppUrl,
  buildWhatsAppUrl,
} from "@/lib/company";
import { CATEGORIES, PRODUCTS, type Product } from "@/data/products";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { EASE_OUT } from "@/components/ui/MotionPrimitives";

const COOLDOWN_SECONDS = 30;
const COOLDOWN_STORAGE_KEY = "veda_enquiry_cooldown_until";

interface ContactFormProps {
  initialProduct?: Product | null;
  compact?: boolean;
  showModalActions?: boolean;
  onSuccess?: () => void;
}

interface FormValues {
  name: string;
  phone: string;
  email: string;
  company: string;
  product: string;
  message: string;
  botcheck: string; // hidden honeypot
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

function normalizeIndianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  const normalizedPhone = normalizeIndianPhone(values.phone);
  if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
    errors.phone =
      "Enter a valid 10-digit Indian mobile number (starting with 6–9).";
  }

  if (values.email.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(values.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
  }

  if (!values.message.trim() || values.message.trim().length < 8) {
    errors.message =
      "Please describe your requirement (at least 8 characters).";
  }

  return errors;
}

export function ContactForm({
  initialProduct = null,
  compact = false,
  showModalActions = false,
  onSuccess,
}: ContactFormProps) {
  const idPrefix = useId();

  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    email: "",
    company: "",
    product: initialProduct ? initialProduct.name : "",
    message: initialProduct
      ? `I would like to enquire about ${initialProduct.name} (${initialProduct.categoryName}). Please share availability and quotation.`
      : "",
    botcheck: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string>("");
  const [cooldownLeft, setCooldownLeft] = useState<number>(0);

 useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const stored = window.sessionStorage.getItem(COOLDOWN_STORAGE_KEY);
        if (!stored) return;
        const remaining = Math.ceil((Number(stored) - Date.now()) / 1000);
        if (remaining > 0) {
          setCooldownLeft(remaining);
        }
      } catch {
        // sessionStorage unavailable
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const isCoolingDown = cooldownLeft > 0;

  // Tick cooldown timer only while active
  useEffect(() => {
    if (!isCoolingDown) return;
    const timer = window.setInterval(() => {
      setCooldownLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isCoolingDown]);

  function startCooldown() {
    const until = Date.now() + COOLDOWN_SECONDS * 1000;
    setCooldownLeft(COOLDOWN_SECONDS);
    try {
      window.sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(until));
    } catch {
      // Ignore storage failures
    }
  }

  function handleChange(field: keyof FormValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === "error") {
      setStatus("idle");
      setServerError("");
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (cooldownLeft > 0 || status === "submitting") return;

    // Honeypot triggered — pretend success without consuming quota
    if (values.botcheck.trim()) {
      setStatus("success");
      startCooldown();
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT?.trim();
    const accessKey = process.env.NEXT_PUBLIC_FORM_ACCESS_KEY?.trim();

    if (
      !endpoint ||
      !accessKey ||
      accessKey === "your_web3forms_access_key_here"
    ) {
      setStatus("error");
      setServerError(
        "The online enquiry form is not configured yet. Please reach us directly below."
      );
      return;
    }

    setStatus("submitting");
    setServerError("");

    try {
      const cleanPhone = normalizeIndianPhone(values.phone);
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: values.product
            ? `Product Enquiry: ${values.product} — ${COMPANY.name}`
            : `Website Enquiry — ${COMPANY.name}`,
          from_name: `${COMPANY.name} Website`,
          name: values.name.trim(),
          phone: `+91 ${cleanPhone}`,
          email: values.email.trim() || "Not provided",
          company: values.company.trim() || "Not provided",
          product_of_interest: values.product || "General Enquiry",
          message: values.message.trim(),
          botcheck: false,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || (data && data.success === false)) {
        throw new Error(
          data?.message || "We could not submit your enquiry right now."
        );
      }

      setStatus("success");
      startCooldown();
      onSuccess?.();
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your enquiry."
      );
    }
  }

  function handleReset() {
    setValues({
      name: "",
      phone: "",
      email: "",
      company: "",
      product: initialProduct ? initialProduct.name : "",
      message: initialProduct
        ? `I would like to enquire about ${initialProduct.name} (${initialProduct.categoryName}). Please share availability and quotation.`
        : "",
      botcheck: "",
    });
    setErrors({});
    setStatus("idle");
    setServerError("");
  }

  const selectedProductObj = PRODUCTS.find((p) => p.name === values.product);
  const whatsappFallbackHref = selectedProductObj
    ? buildProductWhatsAppUrl(
        selectedProductObj.name,
        selectedProductObj.categoryName
      )
    : initialProduct
      ? buildProductWhatsAppUrl(
          initialProduct.name,
          initialProduct.categoryName
        )
      : buildWhatsAppUrl();

  const inputBaseClass =
    "w-full min-h-11 rounded-xl border bg-surface px-3.5 py-2.5 text-sm text-espresso placeholder:text-body/55 transition-all duration-200 focus:border-caramel focus:bg-white focus:shadow-[0_0_0_3px_rgba(154,107,48,0.16)] focus:outline-none disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <AnimatePresence mode="wait">
      {status === "success" ? (
        <motion.div
          key="success-state"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          role="status"
          aria-live="polite"
          className="flex flex-col items-center justify-center rounded-2xl border border-border bg-cream/70 px-6 py-10 text-center"
        >
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-caramel-tint">
            <motion.svg
              viewBox="0 0 52 52"
              className="h-10 w-10 text-caramel"
              fill="none"
              aria-hidden="true"
            >
              <motion.circle
                cx="26"
                cy="26"
                r="22"
                stroke="currentColor"
                strokeWidth="3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, ease: EASE_OUT }}
              />
              <motion.path
                d="M16 26.5L23 33.5L36.5 19.5"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4, delay: 0.25, ease: EASE_OUT }}
              />
            </motion.svg>
          </div>

          <h3 className="font-heading text-xl font-semibold text-espresso">
            Enquiry Sent Successfully
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-body">
            Thank you for contacting {COMPANY.name}. We have received your
            requirement and will get back to you shortly.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappFallbackHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Follow Up on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleReset}
              disabled={cooldownLeft > 0}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-beige disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {cooldownLeft > 0
                ? `Send Another (${cooldownLeft}s)`
                : "Send Another Enquiry"}
            </button>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="enquiry-form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onSubmit={handleSubmit}
          noValidate
          className={compact ? "space-y-3.5" : "space-y-4"}
        >
          {/* Hidden honeypot field */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor={`${idPrefix}-botcheck`}>Leave this empty</label>
            <input
              id={`${idPrefix}-botcheck`}
              type="text"
              name="botcheck"
              tabIndex={-1}
              autoComplete="off"
              value={values.botcheck}
              onChange={(e) => handleChange("botcheck", e.target.value)}
            />
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {/* Name */}
            <div>
              <label
                htmlFor={`${idPrefix}-name`}
                className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
              >
                Name <span className="text-caramel">*</span>
              </label>
              <input
                id={`${idPrefix}-name`}
                name="name"
                type="text"
                required
                autoComplete="name"
                disabled={status === "submitting"}
                value={values.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? `${idPrefix}-name-error` : undefined
                }
                className={`${inputBaseClass} ${
                  errors.name ? "border-red-600/70" : "border-border"
                }`}
              />
              {errors.name && (
                <p
                  id={`${idPrefix}-name-error`}
                  className="mt-1 text-xs font-medium text-red-700"
                >
                  {errors.name}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor={`${idPrefix}-phone`}
                className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
              >
                Mobile Number <span className="text-caramel">*</span>
              </label>
              <input
                id={`${idPrefix}-phone`}
                name="phone"
                type="tel"
                inputMode="tel"
                required
                autoComplete="tel"
                disabled={status === "submitting"}
                value={values.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="10-digit mobile number"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={
                  errors.phone ? `${idPrefix}-phone-error` : undefined
                }
                className={`${inputBaseClass} ${
                  errors.phone ? "border-red-600/70" : "border-border"
                }`}
              />
              {errors.phone && (
                <p
                  id={`${idPrefix}-phone-error`}
                  className="mt-1 text-xs font-medium text-red-700"
                >
                  {errors.phone}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {/* Email */}
            <div>
              <label
                htmlFor={`${idPrefix}-email`}
                className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
              >
                Email <span className="font-normal text-body">(optional)</span>
              </label>
              <input
                id={`${idPrefix}-email`}
                name="email"
                type="email"
                autoComplete="email"
                disabled={status === "submitting"}
                value={values.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? `${idPrefix}-email-error` : undefined
                }
                className={`${inputBaseClass} ${
                  errors.email ? "border-red-600/70" : "border-border"
                }`}
              />
              {errors.email && (
                <p
                  id={`${idPrefix}-email-error`}
                  className="mt-1 text-xs font-medium text-red-700"
                >
                  {errors.email}
                </p>
              )}
            </div>

            {/* Company */}
            <div>
              <label
                htmlFor={`${idPrefix}-company`}
                className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
              >
                Company{" "}
                <span className="font-normal text-body">(optional)</span>
              </label>
              <input
                id={`${idPrefix}-company`}
                name="company"
                type="text"
                autoComplete="organization"
                disabled={status === "submitting"}
                value={values.company}
                onChange={(e) => handleChange("company", e.target.value)}
                placeholder="Company or workshop name"
                className={`${inputBaseClass} border-border`}
              />
            </div>
          </div>

          {/* Product of Interest */}
          <div>
            <label
              htmlFor={`${idPrefix}-product`}
              className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
            >
              Product of Interest{" "}
              <span className="font-normal text-body">(optional)</span>
            </label>
            <select
              id={`${idPrefix}-product`}
              name="product"
              disabled={status === "submitting"}
              value={values.product}
              onChange={(e) => handleChange("product", e.target.value)}
              className={`${inputBaseClass} border-border`}
            >
              <option value="">General / Custom Requirement</option>
              {CATEGORIES.map((category) => (
                <optgroup key={category.slug} label={category.name}>
                  {PRODUCTS.filter((p) => p.categorySlug === category.slug).map(
                    (item) => (
                      <option key={item.id} value={item.name}>
                        {item.name}
                      </option>
                    )
                  )}
                </optgroup>
              ))}
            </select>
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor={`${idPrefix}-message`}
              className="mb-1.5 block text-xs font-semibold tracking-wide text-espresso uppercase"
            >
              Requirement / Message <span className="text-caramel">*</span>
            </label>
            <textarea
              id={`${idPrefix}-message`}
              name="message"
              required
              rows={compact ? 3 : 4}
              disabled={status === "submitting"}
              value={values.message}
              onChange={(e) => handleChange("message", e.target.value)}
              placeholder="Share product names, pin counts, quantities, or custom wire length requirements..."
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? `${idPrefix}-message-error` : undefined
              }
              className={`${inputBaseClass} min-h-24 resize-y ${
                errors.message ? "border-red-600/70" : "border-border"
              }`}
            />
            {errors.message && (
              <p
                id={`${idPrefix}-message-error`}
                className="mt-1 text-xs font-medium text-red-700"
              >
                {errors.message}
              </p>
            )}
          </div>

          {/* Error Banner with WhatsApp / Call Fallback */}
          {status === "error" && (
            <div
              role="alert"
              className="rounded-xl border border-red-300 bg-red-50/90 p-3.5 text-sm text-red-900"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <p className="font-medium">{serverError}</p>
                  <p className="text-xs text-red-800">
                    Or{" "}
                    <a
                      href={whatsappFallbackHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold underline underline-offset-2 hover:text-espresso"
                    >
                      message us on WhatsApp
                    </a>{" "}
                    /{" "}
                    <a
                      href={COMPANY.phoneHref}
                      className="font-semibold underline underline-offset-2 hover:text-espresso"
                    >
                      call {COMPANY.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <button
              type="submit"
              disabled={status === "submitting" || cooldownLeft > 0}
              className="group inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-caramel px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.01] hover:bg-caramel-hover hover:shadow-[0_8px_22px_-6px_rgba(154,107,48,0.55)] disabled:cursor-not-allowed disabled:opacity-65 sm:flex-none"
            >
              {status === "submitting" ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  Sending...
                </>
              ) : cooldownLeft > 0 ? (
                `Please wait ${cooldownLeft}s`
              ) : (
                <>
                  Send Enquiry
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </>
              )}
            </button>

            {showModalActions && (
              <>
                <a
                  href={whatsappFallbackHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:scale-[1.01] hover:bg-whatsapp-hover sm:flex-none"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-espresso transition-colors hover:bg-beige"
                >
                  <Phone
                    className="h-4 w-4 text-caramel"
                    aria-hidden="true"
                  />
                  Call now
                </a>
              </>
            )}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}