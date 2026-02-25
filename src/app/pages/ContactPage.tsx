import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, AlertCircle, CheckCircle2 } from "lucide-react";
import { useForm } from "react-hook-form";

interface ContactFormData {
  name: string;
  email: string;
  projectDetails: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_NAME_LENGTH = 100;
const MAX_EMAIL_LENGTH = 255;
const MAX_DETAILS_LENGTH = 2000;

export function ContactPage() {
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    mode: "onBlur",
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      setSubmitStatus("idle");
      
      // Sanitize inputs (basic sanitization - in production, use DOMPurify)
      const sanitizedData = {
        name: data.name.trim().slice(0, MAX_NAME_LENGTH),
        email: data.email.trim().toLowerCase().slice(0, MAX_EMAIL_LENGTH),
        projectDetails: data.projectDetails.trim().slice(0, MAX_DETAILS_LENGTH),
      };

      // TODO: Replace with actual API endpoint
      // For now, simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // In production, uncomment this:
      // const response = await fetch("/api/contact", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify(sanitizedData),
      // });
      // if (!response.ok) throw new Error("Submission failed");

      setSubmitStatus("success");
      reset();
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("Form submission error:", error);
      setSubmitStatus("error");
    }
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-4xl md:text-5xl font-semibold mb-6"
          style={{ fontFamily: "'Clash Display', sans-serif" }}
        >
          Contact{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#8A2BE2]">
            Us
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-white/70 leading-relaxed mb-8"
        >
          Share your files, timelines, and target markets and we will propose a tailored
          localization approach. A dedicated project manager will follow up with clear pricing and
          next steps.
        </motion.p>

        <div
          className="rounded-2xl p-6 md:p-8 space-y-6"
          style={{
            background: "rgba(26, 26, 28, 0.7)",
            backdropFilter: "blur(16px)",
            border: "1px solid rgba(0, 245, 255, 0.12)",
          }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1">
                <label htmlFor="name" className="text-sm text-white/70">
                  Name <span className="text-red-400">*</span>
                </label>
                <input
                  id="name"
                  type="text"
                  {...register("name", {
                    required: "Name is required",
                    maxLength: {
                      value: MAX_NAME_LENGTH,
                      message: `Name must be less than ${MAX_NAME_LENGTH} characters`,
                    },
                    pattern: {
                      value: /^[a-zA-Z\s'-]+$/,
                      message: "Name contains invalid characters",
                    },
                  })}
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00F5FF] disabled:opacity-50"
                  placeholder="Your full name"
                  disabled={isSubmitting}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <p id="name-error" className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label htmlFor="email" className="text-sm text-white/70">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    maxLength: {
                      value: MAX_EMAIL_LENGTH,
                      message: `Email must be less than ${MAX_EMAIL_LENGTH} characters`,
                    },
                    pattern: {
                      value: EMAIL_REGEX,
                      message: "Please enter a valid email address",
                    },
                  })}
                  className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00F5FF] disabled:opacity-50"
                  placeholder="you@company.com"
                  disabled={isSubmitting}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <p id="email-error" className="text-xs text-red-400 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1">
              <label htmlFor="projectDetails" className="text-sm text-white/70">
                Project Details <span className="text-red-400">*</span>
              </label>
              <textarea
                id="projectDetails"
                rows={4}
                {...register("projectDetails", {
                  required: "Project details are required",
                  minLength: {
                    value: 10,
                    message: "Please provide at least 10 characters",
                  },
                  maxLength: {
                    value: MAX_DETAILS_LENGTH,
                    message: `Details must be less than ${MAX_DETAILS_LENGTH} characters`,
                  },
                })}
                className="w-full rounded-xl bg-black/40 border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00F5FF] disabled:opacity-50 resize-none"
                placeholder="Languages, file types, timelines, and any other details you would like to share."
                disabled={isSubmitting}
                aria-invalid={errors.projectDetails ? "true" : "false"}
                aria-describedby={errors.projectDetails ? "details-error" : undefined}
              />
              {errors.projectDetails && (
                <p id="details-error" className="text-xs text-red-400 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.projectDetails.message}
                </p>
              )}
            </div>

            {submitStatus === "success" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-green-400 text-sm"
              >
                <CheckCircle2 size={16} />
                <span>Thank you! We'll get back to you soon.</span>
              </motion.div>
            )}

            {submitStatus === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 text-red-400 text-sm"
              >
                <AlertCircle size={16} />
                <span>Something went wrong. Please try again later.</span>
              </motion.div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto px-6 py-3 rounded-xl font-semibold text-[#0B0B0C] disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
              style={{
                background: "linear-gradient(135deg, #00F5FF 0%, #8A2BE2 100%)",
              }}
            >
              {isSubmitting ? "Submitting..." : "Request Free Quote"}
            </button>
          </form>

          <div className="pt-4 border-t border-white/10 grid gap-4 md:grid-cols-3 text-sm text-white/70">
            <div className="flex items-start gap-2">
              <Mail size={16} className="mt-1 text-[#00F5FF]" />
              <div>
                <div className="font-semibold text-white/80">Email</div>
                <a href="mailto:info@thelocmasters.com" className="hover:text-[#00F5FF]">
                  info@thelocmasters.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Phone size={16} className="mt-1 text-[#00F5FF]" />
              <div>
                <div className="font-semibold text-white/80">Phone</div>
                <a href="tel:+1234567890" className="hover:text-[#00F5FF]">
                  +1 (234) 567‑890
                </a>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 text-[#00F5FF]" />
              <div>
                <div className="font-semibold text-white/80">Offices</div>
                <p>Cairo HQ with partners across EMEA and APAC.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

