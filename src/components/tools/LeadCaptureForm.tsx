"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { SERVICES } from "@/data/services";
import { useRegion } from "@/components/providers/RegionProvider";
import { submitLeadToCRM, type IntegrationResult } from "@/lib/integrations";

const leadSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a valid phone or WhatsApp number"),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a primary service"),
  timeline: z.string().optional(),
  message: z.string().min(10, "Please share a few details about your goals"),
});

type LeadFormValues = z.infer<typeof leadSchema>;

export function LeadCaptureForm({
  source,
  submitLabel = "Submit Demonstration Enquiry",
}: {
  source: "contact" | "quote" | "consultation";
  submitLabel?: string;
}) {
  const { regionInfo } = useRegion();
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<IntegrationResult | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      service: "digital-marketing",
      timeline: "Within 30 Days",
    },
  });

  const onSubmit = async (values: LeadFormValues) => {
    setSubmitting(true);
    try {
      const res = await submitLeadToCRM({
        ...values,
        region: regionInfo.name,
        source,
      });
      setResult(res);
      reset();
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-8 text-center space-y-4">
        <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold text-[#071b33]">
          Demonstration Submission Confirmed
        </h3>
        <p className="text-sm text-[#475569] max-w-md mx-auto">
          Reference <span className="font-mono font-semibold">{result.referenceId}</span>.{" "}
          {result.note}
        </p>
        <button
          type="button"
          onClick={() => setResult(null)}
          className="rounded-full bg-[#071b33] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0b5cab]"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border border-[#dbeafe] bg-white p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${source}-name`} className="block text-xs font-semibold text-[#071b33] mb-1">
            Full Name *
          </label>
          <input
            id={`${source}-name`}
            {...register("name")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
            placeholder="Your full name"
          />
          {errors.name && <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>}
        </div>

        <div>
          <label htmlFor={`${source}-email`} className="block text-xs font-semibold text-[#071b33] mb-1">
            Work Email *
          </label>
          <input
            id={`${source}-email`}
            type="email"
            {...register("email")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
            placeholder="name@company.com"
          />
          {errors.email && <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>}
        </div>

        <div>
          <label htmlFor={`${source}-phone`} className="block text-xs font-semibold text-[#071b33] mb-1">
            Phone / WhatsApp *
          </label>
          <input
            id={`${source}-phone`}
            {...register("phone")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
            placeholder="+91 / +61 / +971"
          />
          {errors.phone && <p className="mt-1 text-xs text-rose-600">{errors.phone.message}</p>}
        </div>

        <div>
          <label htmlFor={`${source}-company`} className="block text-xs font-semibold text-[#071b33] mb-1">
            Company / Organisation
          </label>
          <input
            id={`${source}-company`}
            {...register("company")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
            placeholder="Optional"
          />
        </div>

        <div>
          <label htmlFor={`${source}-service`} className="block text-xs font-semibold text-[#071b33] mb-1">
            Primary Service *
          </label>
          <select
            id={`${source}-service`}
            {...register("service")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0b5cab]"
          >
            {SERVICES.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={`${source}-timeline`} className="block text-xs font-semibold text-[#071b33] mb-1">
            Target Start
          </label>
          <select
            id={`${source}-timeline`}
            {...register("timeline")}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-[#0b5cab]"
          >
            <option value="Immediately">Immediately</option>
            <option value="Within 30 Days">Within 30 Days</option>
            <option value="Next Quarter">Next Quarter</option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${source}-message`} className="block text-xs font-semibold text-[#071b33] mb-1">
          Project Goals & Context *
        </label>
        <textarea
          id={`${source}-message`}
          rows={4}
          {...register("message")}
          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
          placeholder="Tell us about your website, marketing goals, or regional expansion plans..."
        />
        {errors.message && <p className="mt-1 text-xs text-rose-600">{errors.message.message}</p>}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
        <p className="text-[11px] text-[#475569]">
          Prototype demo form (Region: {regionInfo.name}). No live email or CRM dispatch occurs.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0b5cab] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#071b33] disabled:opacity-60 transition-colors"
        >
          <Send className="w-4 h-4" />
          {submitting ? "Submitting Demo..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
