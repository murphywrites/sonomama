"use client";

import { FormEvent, useState } from "react";
import {
  EmbeddedCheckout,
  EmbeddedCheckoutProvider,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Button from "./Button";
import { STRONG_FUELED_CHALLENGE } from "@/lib/challenge";

const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
const stripePromise = publishableKey ? loadStripe(publishableKey) : null;
const fieldClasses =
  "w-full rounded-lg border border-blush/70 bg-white px-4 py-3 font-inter text-olive outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/20";

export default function ChallengeSignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryDate, setDeliveryDate] = useState("");
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const today = new Date().toISOString().slice(0, 10);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    if (!stripePromise) {
      setError("Checkout is not configured yet.");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          programId: STRONG_FUELED_CHALLENGE.id,
          name,
          email,
          deliveryDate,
        }),
      });
      const result = (await response.json()) as {
        clientSecret?: string;
        error?: string;
      };

      if (!response.ok || !result.clientSecret) {
        throw new Error(result.error ?? "Unable to start checkout");
      }

      setClientSecret(result.clientSecret);
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unable to start checkout. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (clientSecret) {
    return (
      <div className="bg-white">
        <EmbeddedCheckoutProvider
          stripe={stripePromise}
          options={{ clientSecret }}
        >
          <EmbeddedCheckout />
        </EmbeddedCheckoutProvider>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="challenge-name"
          className="mb-2 block font-inter text-sm font-medium text-olive"
        >
          Name
        </label>
        <input
          id="challenge-name"
          type="text"
          autoComplete="name"
          required
          maxLength={120}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className={fieldClasses}
        />
      </div>

      <div>
        <label
          htmlFor="challenge-email"
          className="mb-2 block font-inter text-sm font-medium text-olive"
        >
          Email
        </label>
        <input
          id="challenge-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={fieldClasses}
        />
      </div>

      <div>
        <label
          htmlFor="challenge-delivery-date"
          className="mb-2 block font-inter text-sm font-medium text-olive"
        >
          Date of most recent birth/delivery
        </label>
        <input
          id="challenge-delivery-date"
          type="date"
          required
          max={today}
          value={deliveryDate}
          onChange={(event) => setDeliveryDate(event.target.value)}
          className={fieldClasses}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 px-4 py-3 font-inter text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={submitting}
        className="w-full justify-center"
      >
        {submitting
          ? "Preparing secure checkout…"
          : `Join ${STRONG_FUELED_CHALLENGE.shortName} — ${STRONG_FUELED_CHALLENGE.priceLabel}`}
      </Button>
      <p className="text-center font-inter text-xs text-olive/55">
        Payment is securely processed by Stripe.
      </p>
    </form>
  );
}
