import type { Metadata } from "next";
import Image from "next/image";
import Button from "@/components/Button";
import ChallengeSignupForm from "@/components/ChallengeSignupForm";
import ContactForm from "@/components/ContactForm";
import SectionFade from "@/components/SectionFade";
import { STRONG_FUELED_CHALLENGE } from "@/lib/challenge";

export const metadata: Metadata = {
  title: "The Strong and Fueled Method | Erin Murphy, DPT",
  description:
    "An 8-week postpartum nutrition coaching and strength group program beginning January 18, 2027. Created by a Registered Dietitian and Doctor of Physical Therapy.",
};

const benefits = [
  {
    title: "Connection",
    timing: "After 2 weeks",
    description:
      "You will learn to reconnect to your core, pelvic floor, and breathing and feel confident in understanding foods to replenish nutrients and rebuild strength.",
  },
  {
    title: "Confidence",
    timing: "After 4 weeks",
    description:
      "You will notice more confidence in your movement, more stable energy, and less friction to maintaining your exercise and nutrition habits.",
  },
  {
    title: "Consistency",
    timing: "After 8 weeks",
    description:
      "You will have laid the foundation for long-term strength and sustainable eating habits to help you reach your functional fitness and body recomposition goals.",
  },
];

const included = [
  "Structured strength programming and education on training in the postpartum timeframe",
  "Weekly meal plan and postpartum nutrition education",
  "Weekly live calls (plus recording available) with additional education and support from Heather and Erin",
  "Direct access and support to a Doctor of Physical Therapy and Registered Dietitian for 10 weeks (8 weeks of program plus 2 weeks following the conclusion of program)",
];

export default function ChallengePage({
  searchParams,
}: {
  searchParams?: { checkout?: string };
}) {
  return (
    <>
      <section className="relative overflow-hidden bg-cream pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="max-w-3xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <p className="font-inter text-terracotta font-medium text-sm tracking-wide uppercase mb-3">
            Upcoming Challenge
          </p>
          <h1 className="font-cormorant text-hero-mobile md:text-5xl font-semibold text-olive mb-4">
            {STRONG_FUELED_CHALLENGE.name}
          </h1>
          <p className="mb-5 inline-block rounded-full bg-terracotta px-3 py-1 font-inter text-xs font-medium uppercase tracking-wide text-white">
            Begins {STRONG_FUELED_CHALLENGE.startDateLabel}
          </p>
          <p className="font-inter text-base text-olive/70 mb-4">
            Created by a Registered Dietitian &amp; Doctor of Physical Therapy
          </p>
          <p className="font-inter text-lg text-olive/80">
            Designed for postpartum moms. An 8-week nutrition coaching and
            strength group program to help you nourish yourself while you rebuild
            strength and confidence postpartum.
          </p>
          <div className="mt-8">
            <Button href="#signup" variant="primary">
              Sign up for the program
            </Button>
          </div>
        </div>
        <SectionFade to="white" />
      </section>

      {searchParams?.checkout === "success" && (
        <div
          role="status"
          className="bg-sage/20 px-6 py-4 text-center font-inter text-sm text-olive"
        >
          Thank you! Your payment was submitted successfully. Erin and Heather
          will follow up by email.
        </div>
      )}

      <section className="relative overflow-hidden bg-white pb-24 md:pb-32">
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="relative w-full aspect-[819/483] overflow-hidden rounded-2xl bg-[#586961] shadow-card">
              <Image
                src="/assets/photos/strong-fueled.jpg"
                alt="Heather and Erin with their babies, representing the Strong and Fueled Method"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
            <div>
              <h2 className="font-cormorant text-section-mobile md:text-3xl font-semibold text-olive mb-4">
                Nourish yourself while you rebuild
              </h2>
              <p className="font-inter text-olive/80 leading-relaxed mb-4">
                This group program pairs postpartum strength training with
                nutrition coaching so you can rebuild strength and confidence
                with structured support.
              </p>
              <p className="font-inter text-olive/80 leading-relaxed">
                Structured support and expert guidance help you build a lasting
                routine moving forward.
              </p>
            </div>
          </div>
        </div>
        <SectionFade to="blush" />
      </section>

      <section className="relative overflow-hidden bg-blush pb-24 md:pb-32">
        <div className="max-w-5xl mx-auto px-6 md:px-12 lg:px-24">
          <h2 className="font-cormorant text-section-mobile md:text-4xl font-semibold text-olive mb-10 text-center">
            How will I benefit from the Strong &amp; Fueled Method?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-2xl bg-cream px-6 py-7 shadow-sm"
              >
                <p className="font-inter text-xs font-medium uppercase tracking-wide text-terracotta mb-2">
                  {benefit.timing}
                </p>
                <h3 className="font-cormorant text-2xl font-semibold text-olive mb-3">
                  {benefit.title}
                </h3>
                <p className="font-inter text-olive/80 leading-relaxed">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
        </div>
        <SectionFade to="white" />
      </section>

      <section className="relative overflow-hidden bg-white pb-24 md:pb-32">
        <div className="max-w-3xl mx-auto px-6 md:px-12 lg:px-24">
          <h2 className="font-cormorant text-section-mobile md:text-4xl font-semibold text-olive mb-8 text-center">
            What&apos;s included
          </h2>
          <ul className="space-y-4">
            {included.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl bg-cream px-5 py-4 font-inter text-olive/80"
              >
                <span
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <SectionFade to="cream" />
      </section>

      <section
        id="signup"
        className="relative overflow-hidden bg-cream pb-24 md:pb-32 scroll-mt-24"
      >
        <div className="max-w-xl mx-auto px-6 md:px-12">
          <div className="rounded-2xl border border-blush/60 bg-white px-6 py-8 md:px-10 md:py-10 shadow-card">
            <p className="font-inter text-sm font-medium uppercase tracking-wide text-terracotta mb-3 text-center">
              Sign up
            </p>
            <h2 className="font-cormorant text-section-mobile md:text-3xl font-semibold text-olive mb-3 text-center">
              Join the {STRONG_FUELED_CHALLENGE.startDateLabel} cohort
            </h2>
            <div className="mb-6 text-center">
              <div className="flex items-baseline justify-center gap-1">
                <span className="font-cormorant text-3xl font-semibold text-olive">
                  {STRONG_FUELED_CHALLENGE.priceLabel}
                </span>
                <span className="font-inter text-sm text-olive/50">
                  {STRONG_FUELED_CHALLENGE.priceNote}
                </span>
              </div>
              <p className="mt-2 font-inter text-sm text-olive/70">
                Full access to the 8-week program, plus 2 additional weeks of
                support from Erin and Heather.
              </p>
            </div>
            <ChallengeSignupForm />
          </div>
        </div>
        <SectionFade to="cream" />
      </section>

      <ContactForm
        title="Questions about the Strong & Fueled Method?"
        description="Send a note and Erin will reply by email."
        defaultService="strong-fueled"
      />
    </>
  );
}
