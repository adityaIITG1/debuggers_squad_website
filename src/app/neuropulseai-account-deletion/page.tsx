import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Clock3,
  Database,
  Mail,
  ShieldCheck,
  Trash2,
} from "lucide-react";

const supportEmail = "debuggerssquad@gmail.com";
const requestSubject = "NeuroPulseAI Account Deletion Request";
const requestHref = `mailto:${supportEmail}?subject=${encodeURIComponent(requestSubject)}`;

export const metadata: Metadata = {
  title: "NeuroPulseAI Account and Data Deletion",
  description:
    "Request deletion of your NeuroPulseAI account and associated personal data from Debuggers Squad Innovations LLP.",
  alternates: {
    canonical: "/neuropulseai-account-deletion",
  },
};

const steps = [
  {
    title: "Email our support team",
    body: `Send an email to ${supportEmail} with the subject \"${requestSubject}.\"`,
  },
  {
    title: "Identify your account",
    body: "Include the email address registered with NeuroPulseAI so we can locate your account.",
  },
  {
    title: "Complete verification",
    body: "We will verify account ownership before deleting the account and associated data.",
  },
] as const;

const deletedData = [
  "Your NeuroPulseAI account and Firebase Authentication account",
  "Registered name and email address",
  "Associated user profile information",
  "Associated fitness records and session history stored in our systems",
] as const;

export default function NeuroPulseAIAccountDeletionPage() {
  return (
    <div className="bg-white text-[#12213a]">
      <section className="border-b border-[#dce6f2] bg-[#f5f9fd]">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.16em] text-[#0b79b7]">
            <ShieldCheck className="size-5" aria-hidden="true" />
            Privacy control
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight sm:text-5xl">
            NeuroPulseAI Account and Data Deletion
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#52647b]">
            NeuroPulseAI respects your privacy and your right to request deletion
            of your account and associated personal data.
          </p>
          <p className="mt-3 text-sm font-semibold text-[#34465d]">
            Developer: Debuggers Squad Innovations LLP
          </p>
        </div>
      </section>

      <main className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <section
          aria-labelledby="request-deletion"
          className="grid gap-8 border-b border-[#dce6f2] pb-12 lg:grid-cols-[1fr_0.7fr] lg:items-start"
        >
          <div>
            <h2 id="request-deletion" className="text-2xl font-black sm:text-3xl">
              How to request account deletion
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-[#52647b]">
              You can submit your request from this page even if you have
              uninstalled NeuroPulseAI or cannot access the app. You do not need
              to reinstall the application.
            </p>

            <ol className="mt-8 space-y-7">
              {steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#0b79b7] text-sm font-black text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="font-bold">{step.title}</h3>
                    <p className="mt-1 leading-7 text-[#52647b]">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-lg border border-[#bed8e9] bg-[#eef8fd] p-6 sm:p-7">
            <Mail className="size-7 text-[#0b79b7]" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-black">Start your request</h2>
            <p className="mt-3 break-words text-sm leading-6 text-[#52647b]">
              Email {supportEmail} using the required subject line. Include your
              registered NeuroPulseAI email address in the message.
            </p>
            <a
              href={requestHref}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-[#0b79b7] px-5 py-3 text-center text-sm font-bold text-white transition-colors hover:bg-[#086493] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b79b7]"
            >
              <Mail className="size-4" aria-hidden="true" />
              Email deletion request
            </a>
            <p className="mt-4 text-xs leading-5 text-[#52647b]">
              Subject: {requestSubject}
            </p>
          </div>
        </section>

        <section className="grid gap-12 border-b border-[#dce6f2] py-12 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <Trash2 className="size-6 text-[#0b79b7]" aria-hidden="true" />
              <h2 className="text-2xl font-black">Data we delete</h2>
            </div>
            <p className="mt-4 leading-7 text-[#52647b]">
              After successful ownership verification, we will permanently
              delete the following data where it is present in our systems:
            </p>
            <ul className="mt-6 space-y-4">
              {deletedData.map((item) => (
                <li key={item} className="flex gap-3 leading-7 text-[#34465d]">
                  <CheckCircle2
                    className="mt-1 size-5 shrink-0 text-[#138a65]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <Clock3 className="size-6 text-[#0b79b7]" aria-hidden="true" />
              <h2 className="text-2xl font-black">Processing and retention</h2>
            </div>
            <p className="mt-4 leading-7 text-[#52647b]">
              We process verified account deletion requests within 30 days after
              ownership verification. We will confirm when the request is
              complete.
            </p>
            <div className="mt-7 flex gap-4 border-l-4 border-[#0b79b7] bg-[#f5f9fd] p-5">
              <Database className="mt-0.5 size-5 shrink-0 text-[#0b79b7]" aria-hidden="true" />
              <p className="text-sm leading-6 text-[#52647b]">
                We may retain limited information only when required for legal,
                security, fraud-prevention, accounting, dispute-resolution, or
                regulatory obligations. If this applies, we will disclose the
                retained data category, reason, and applicable retention period
                in our response. Retained data is deleted when that obligation
                ends.
              </p>
            </div>
          </div>
        </section>

        <section className="py-12" aria-labelledby="contact-us">
          <h2 id="contact-us" className="text-2xl font-black">
            Contact us
          </h2>
          <p className="mt-4 leading-7 text-[#52647b]">
            For account deletion and privacy-related questions, email{" "}
            <a
              href={`mailto:${supportEmail}`}
              className="font-bold text-[#0b79b7] underline underline-offset-4"
            >
              {supportEmail}
            </a>
            . You can also review our{" "}
            <Link
              href="/policies/privacy"
              className="font-bold text-[#0b79b7] underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </main>
    </div>
  );
}
