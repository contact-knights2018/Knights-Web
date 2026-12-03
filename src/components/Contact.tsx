"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MapPin,
  Send,
  Shield,
} from "lucide-react";
import { SectionHeader } from "./SectionHeader";

const ENQUIRY_TYPES = [
  "Sponsorship",
  "Technical Partnership",
  "Collaboration",
  "Other",
] as const;

type EnquiryType = (typeof ENQUIRY_TYPES)[number];

interface FormState {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  enquiryType: EnquiryType;
  message: string;
}

const initialFormState: FormState = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  enquiryType: "Sponsorship",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState<string>("");

  useEffect(() => {
    const onSelectEnquiry = (event: Event) => {
      const custom = event as CustomEvent<string>;
      const requested = custom.detail;
      if (requested && ENQUIRY_TYPES.includes(requested as EnquiryType)) {
        setForm((prev) => ({
          ...prev,
          enquiryType: requested as EnquiryType,
        }));
      }
    };
    window.addEventListener("knights:select-enquiry", onSelectEnquiry);
    return () =>
      window.removeEventListener("knights:select-enquiry", onSelectEnquiry);
  }, []);

  const validateClient = (): string | null => {
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      return "Please enter your full name.";
    }
    if (!form.companyName.trim()) {
      return "Please enter your company or organization name.";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      return "Please enter a valid email address.";
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 7) {
      return "Please enter a valid contact phone number.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      return "Please include a brief message (at least 10 characters).";
    }
    return null;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback("");

    const validationError = validateClient();
    if (validationError) {
      setStatus("error");
      setFeedback(validationError);
      return;
    }

    setStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          data.error ||
            "Unable to deliver enquiry right now. Please verify email service configuration or try again.",
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Your sponsorship enquiry has been sent to the KNIGHTS team.",
      );
      setForm(initialFormState);
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your enquiry. Please check your connection and try again.",
      );
    }
  };

  return (
    <section
      id="contact"
      className="bg-tech-grid relative border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              label="SPONSORSHIP & PARTNERSHIPS"
              titleLines={["READY TO", "RACE WITH US?"]}
              highlightSecondLine
              description="We are looking for organizations and partners who share our passion for engineering, innovation, and racing."
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-10 space-y-4"
            >
              <div className="rounded-3xl border border-white/10 bg-[#171717] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF6B00]">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                      TEAM BASE
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1A1]">
                      KNIGHTS
                      <br />
                      Sri Ramakrishna Engineering College (SREC)
                      <br />
                      Coimbatore, Tamil Nadu, India
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-white/10 bg-[#171717] p-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF6B00]/15 text-[#FF6B00]">
                    <Shield className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                      PARTNERSHIP DESK
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1A1]">
                      Submit your corporate sponsorship, technical support, or
                      collaboration enquiry directly through this form.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Column Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-white/10 bg-[#171717] p-6 shadow-2xl sm:p-8 lg:col-span-7 lg:p-10"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4D4D4]"
                  >
                    Full Name <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    placeholder="Your full name"
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#080808] px-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#FF6B00] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="companyName"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4D4D4]"
                  >
                    Company Name <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    id="companyName"
                    name="companyName"
                    type="text"
                    required
                    autoComplete="organization"
                    value={form.companyName}
                    onChange={(e) =>
                      setForm({ ...form, companyName: e.target.value })
                    }
                    placeholder="Organization or brand"
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#080808] px-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#FF6B00] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4D4D4]"
                  >
                    Email <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    placeholder="name@company.com"
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#080808] px-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#FF6B00] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4D4D4]"
                  >
                    Phone <span className="text-[#FF6B00]">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+91 00000 00000"
                    className="h-12 w-full rounded-xl border border-white/15 bg-[#080808] px-4 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#FF6B00] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiryType"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4D4D4]"
                >
                  Enquiry Type <span className="text-[#FF6B00]">*</span>
                </label>
                <select
                  id="enquiryType"
                  name="enquiryType"
                  value={form.enquiryType}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      enquiryType: e.target.value as EnquiryType,
                    })
                  }
                  className="h-12 w-full rounded-xl border border-white/15 bg-[#080808] px-4 text-sm text-white transition-colors focus:border-[#FF6B00] focus:outline-none"
                >
                  {ENQUIRY_TYPES.map((type) => (
                    <option key={type} value={type} className="bg-[#111111]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.18em] text-[#D4D4D4]"
                >
                  Message <span className="text-[#FF6B00]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us about your partnership goals or how you would like to collaborate with KNIGHTS..."
                  className="w-full resize-y rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#FF6B00] focus:outline-none"
                />
              </div>

              {/* Status Feedback */}
              {status === "success" ? (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{feedback}</span>
                </div>
              ) : null}

              {status === "error" ? (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3.5 text-sm text-red-200"
                >
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <span>{feedback}</span>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FF6B00] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#080808] shadow-[0_0_24px_rgba(255,107,0,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FF8C32] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "loading" ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin"
                      aria-hidden="true"
                    />
                    SENDING ENQUIRY...
                  </>
                ) : (
                  <>
                    SEND ENQUIRY
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
