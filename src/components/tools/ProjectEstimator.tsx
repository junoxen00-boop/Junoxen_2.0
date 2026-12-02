"use client";

import React, { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ArrowRight, ArrowLeft, Calculator } from "lucide-react";
import { useRegion } from "@/components/providers/RegionProvider";
import { formatIndicativePrice } from "@/data/site";
import { submitLeadToCRM, type IntegrationResult } from "@/lib/integrations";

const SERVICE_OPTIONS = [
  { id: "web-dev", label: "Website Development (Next.js / WordPress)", baseInr: 85000 },
  { id: "seo-growth", label: "SEO & Content Growth", baseInr: 40000 },
  { id: "paid-ads", label: "Google Ads & Meta Ads", baseInr: 45000 },
  { id: "app-dev", label: "Mobile App Development", baseInr: 260000 },
  { id: "branding", label: "Branding & Visual Identity", baseInr: 55000 },
  { id: "uae-setup", label: "UAE Company Formation + Launchpad", baseInr: 95000 },
] as const;

const FEATURE_OPTIONS = [
  { id: "crm", label: "Zoho / HubSpot CRM Integration", addInr: 20000 },
  { id: "booking", label: "Online Booking / Appointment Flow", addInr: 18000 },
  { id: "analytics", label: "GA4 + GTM Conversion Tracking", addInr: 12000 },
  { id: "multilingual", label: "Multi-Region / Multi-Currency", addInr: 25000 },
  { id: "virtual-admin", label: "Virtual Admin Support Add-on", addInr: 32000 },
] as const;

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(6, "Please enter a valid contact number"),
  company: z.string().optional(),
});

type ContactValues = z.infer<typeof contactSchema>;

export function ProjectEstimator() {
  const { region, regionInfo } = useRegion();
  const [step, setStep] = useState(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(["web-dev"]);
  const [businessType, setBusinessType] = useState("SMB / Growing Brand");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["analytics"]);
  const [timeline, setTimeline] = useState("4–8 Weeks");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<IntegrationResult | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
  });

  const estimateInr = useMemo(() => {
    const svcTotal = SERVICE_OPTIONS.filter((s) =>
      selectedServices.includes(s.id)
    ).reduce((acc, s) => acc + s.baseInr, 0);

    const featTotal = FEATURE_OPTIONS.filter((f) =>
      selectedFeatures.includes(f.id)
    ).reduce((acc, f) => acc + f.addInr, 0);

    const scaleMultiplier =
      businessType === "Enterprise" ? 1.35 : businessType === "Startup / MVP" ? 0.9 : 1;

    const min = Math.round((svcTotal + featTotal) * scaleMultiplier);
    const max = Math.round(min * 1.3);
    return { min, max };
  }, [selectedServices, selectedFeatures, businessType]);

  const toggleItem = (
    id: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  };

  const onSubmit = async (values: ContactValues) => {
    setSubmitting(true);
    try {
      const res = await submitLeadToCRM({
        ...values,
        region: regionInfo.name,
        service: selectedServices.join(", "),
        budget: `${formatIndicativePrice(estimateInr.min, region)} – ${formatIndicativePrice(estimateInr.max, region)}`,
        timeline,
        message: `Business: ${businessType} | Features: ${selectedFeatures.join(", ")}`,
        source: "estimator",
      });
      setResult(res);
      setStep(4);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-[#dbeafe] bg-white shadow-xl overflow-hidden">
      {/* Top Progress Bar */}
      <div className="bg-[#071b33] text-white px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Calculator className="w-5 h-5 text-[#38bdf8]" />
          <div>
            <div className="text-sm font-bold">Interactive Project Estimator</div>
            <div className="text-[11px] text-slate-300">
              Non-binding indicative estimate ({regionInfo.currency})
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs font-mono">
          {[1, 2, 3, 4].map((s) => (
            <span
              key={s}
              className={`px-2.5 py-1 rounded-full ${
                step === s
                  ? "bg-[#38bdf8] text-[#071b33] font-bold"
                  : step > s
                  ? "bg-[#0b5cab] text-white"
                  : "bg-white/10 text-slate-400"
              }`}
            >
              0{s}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6 sm:p-8">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#071b33] mb-1">
                1. Select Services & Business Stage
              </h3>
              <p className="text-sm text-[#475569]">
                Choose one or more capabilities you want to include.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {SERVICE_OPTIONS.map((svc) => {
                const active = selectedServices.includes(svc.id);
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => toggleItem(svc.id, selectedServices, setSelectedServices)}
                    className={`text-left rounded-2xl border p-4 transition-all ${
                      active
                        ? "border-[#0b5cab] bg-[#eef7ff] text-[#071b33]"
                        : "border-slate-200 hover:border-[#0b5cab]/50"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{svc.label}</span>
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                          active ? "bg-[#0b5cab] border-[#0b5cab] text-white" : "border-slate-300"
                        }`}
                      >
                        {active && <CheckCircle2 className="w-3 h-3" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                Organisation Size
              </p>
              <div className="flex flex-wrap gap-2">
                {["Startup / MVP", "SMB / Growing Brand", "Enterprise"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setBusinessType(type)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors ${
                      businessType === type
                        ? "bg-[#071b33] text-white border-[#071b33]"
                        : "bg-white text-[#475569] border-slate-200"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                disabled={selectedServices.length === 0}
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0b5cab] px-6 py-3 text-sm font-semibold text-white hover:bg-[#071b33] disabled:opacity-50 transition-colors"
              >
                Next: Scope & Timeline
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-[#071b33] mb-1">
                2. Required Functionality & Timeline
              </h3>
              <p className="text-sm text-[#475569]">
                Add integrations or operational support modules.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {FEATURE_OPTIONS.map((feat) => {
                const active = selectedFeatures.includes(feat.id);
                return (
                  <button
                    key={feat.id}
                    type="button"
                    onClick={() => toggleItem(feat.id, selectedFeatures, setSelectedFeatures)}
                    className={`text-left rounded-2xl border p-4 transition-all ${
                      active
                        ? "border-[#0b5cab] bg-[#eef7ff] text-[#071b33]"
                        : "border-slate-200 hover:border-[#0b5cab]/50"
                    }`}
                  >
                    <div className="text-sm font-semibold">{feat.label}</div>
                  </button>
                );
              })}
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#475569] mb-2">
                Expected Timeline
              </p>
              <div className="flex flex-wrap gap-2">
                {["Urgent (2–4 Weeks)", "4–8 Weeks", "8–12+ Weeks"].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTimeline(t)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold border transition-colors ${
                      timeline === t
                        ? "bg-[#071b33] text-white border-[#071b33]"
                        : "bg-white text-[#475569] border-slate-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#f8fbff] border border-[#dbeafe] p-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-xs text-[#475569]">Indicative Prototype Range</div>
                <div className="text-2xl font-display font-bold text-[#071b33]">
                  {formatIndicativePrice(estimateInr.min, region)} –{" "}
                  {formatIndicativePrice(estimateInr.max, region)}
                </div>
              </div>
              <span className="text-[11px] text-[#475569]">
                Non-binding local calculation
              </span>
            </div>

            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#071b33]"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                onClick={() => setStep(3)}
                className="inline-flex items-center gap-2 rounded-full bg-[#0b5cab] px-6 py-3 text-sm font-semibold text-white hover:bg-[#071b33]"
              >
                Review & Request Summary
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div className="rounded-2xl bg-[#eef7ff] border border-[#dbeafe] p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0b5cab]">
                Indicative Estimate Summary ({regionInfo.name})
              </div>
              <div className="mt-1 text-2xl font-display font-bold text-[#071b33]">
                {formatIndicativePrice(estimateInr.min, region)} –{" "}
                {formatIndicativePrice(estimateInr.max, region)}
              </div>
              <div className="mt-1 text-xs text-[#475569]">
                {businessType} • Timeline: {timeline} • {selectedServices.length} service(s)
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#071b33] mb-1">
                  Full Name *
                </label>
                <input
                  {...register("name")}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
                  placeholder="Your name"
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-rose-600">{errors.name.message}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#071b33] mb-1">
                  Work Email *
                </label>
                <input
                  {...register("email")}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
                  placeholder="you@company.com"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-rose-600">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#071b33] mb-1">
                  Phone / WhatsApp *
                </label>
                <input
                  {...register("phone")}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
                  placeholder="+91 / +61 / +971"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-rose-600">{errors.phone.message}</p>
                )}
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#071b33] mb-1">
                  Company / Brand
                </label>
                <input
                  {...register("company")}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0b5cab]"
                  placeholder="Optional"
                />
              </div>
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#071b33]"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-[#0b5cab] px-7 py-3 text-sm font-semibold text-white hover:bg-[#071b33] disabled:opacity-60"
              >
                {submitting ? "Generating Demo..." : "Confirm Demo Estimate"}
              </button>
            </div>
          </form>
        )}

        {step === 4 && result && (
          <div className="text-center py-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-[#071b33]">
              Demonstration Estimate Recorded
            </h3>
            <p className="text-sm text-[#475569] max-w-md mx-auto">
              Reference <span className="font-mono font-semibold">{result.referenceId}</span>.{" "}
              {result.note}
            </p>
            <button
              type="button"
              onClick={() => {
                setResult(null);
                setStep(1);
              }}
              className="rounded-full border border-[#0b5cab] px-5 py-2 text-xs font-semibold text-[#0b5cab] hover:bg-[#0b5cab] hover:text-white transition-colors"
            >
              Start Another Estimate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
