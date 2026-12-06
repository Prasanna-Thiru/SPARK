"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { FaCheckCircle, FaPaperPlane, FaSpinner } from "react-icons/fa";

const SERVICES_OPTIONS = [
  "Event Management",
  "Digital Marketing",
  "Brand Activation & Promotions",
  "Manpower & Staffing",
  "Creative & Media Production",
  "Lead Generation",
  "Careers / Crew Application",
  "Other",
];

interface FormValues {
  name: string;
  company: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  projectDate: string;
  budget: string;
  message: string;
}

interface SparkContactFormProps {
  briefSelection?: {
    services: string[];
    nonce: number;
  };
}

function matchServiceOption(value: string) {
  return SERVICES_OPTIONS.find(
    (opt) =>
      opt.toLowerCase() === value.toLowerCase() ||
      opt.toLowerCase().includes(value.toLowerCase())
  );
}

export default function SparkContactForm({ briefSelection }: SparkContactFormProps) {
  const searchParams = useSearchParams();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedBriefServices, setSelectedBriefServices] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      company: "",
      phone: "",
      email: "",
      service: "",
      location: "",
      projectDate: "",
      budget: "",
      message: "",
    },
  });

  useEffect(() => {
    const preselectedList = searchParams.get("services");
    const preselected = searchParams.get("service");

    if (preselectedList) {
      const parsed = preselectedList
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean);
      if (parsed.length > 0) {
        setSelectedBriefServices(parsed);
        const match = matchServiceOption(parsed[0]);
        if (match) setValue("service", match);
        return;
      }
    }

    if (!preselected) return;
    const match = matchServiceOption(preselected);
    if (match) {
      setValue("service", match);
    }
  }, [searchParams, setValue]);

  useEffect(() => {
    if (!briefSelection || briefSelection.nonce === 0 || briefSelection.services.length === 0) {
      return;
    }
    setSubmitted(false);
    setSelectedBriefServices(briefSelection.services);
    const match = matchServiceOption(briefSelection.services[0]);
    if (match) {
      setValue("service", match, { shouldDirty: true, shouldValidate: true });
    }
  }, [briefSelection, setValue]);

  const onSubmit = async (data: FormValues) => {
    setSubmitting(true);
    try {
      const payload =
        selectedBriefServices.length > 1
          ? {
              ...data,
              service: selectedBriefServices.join(" + "),
              message: `${data.message}\n\n[Selected Custom Mix: ${selectedBriefServices.join(", ")}]`,
            }
          : data;
      await axios.post("/api/contact", payload);
      toast.success("Enquiry sent! Our team will respond within 24 hours.");
      setSubmitted(true);
      setSelectedBriefServices([]);
      reset();
    } catch {
      toast.error("Could not send enquiry right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="py-10 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary">
          <FaCheckCircle className="text-3xl" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-brand-dark dark:text-white mb-2">
          Thank You! Enquiry Received
        </h3>
        <p className="mx-auto max-w-md text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed">
          We have received your project details. A SPARK coordinator will review your requirements and connect with you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="btn-outline text-sm"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 sm:space-y-5">
      {selectedBriefServices.length > 1 && (
        <div className="rounded-2xl border border-[#F04419]/25 bg-[#FFF7F4] p-3.5 dark:border-[#F04419]/30 dark:bg-[#1E1512]">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F04419]">
              Selected Custom Mix ({selectedBriefServices.length})
            </p>
            <button
              type="button"
              onClick={() => setSelectedBriefServices([])}
              className="text-[11px] font-semibold text-gray-500 hover:text-[#F04419] dark:text-gray-400"
            >
              Clear
            </button>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {selectedBriefServices.map((item) => (
              <span
                key={item}
                className="rounded-full bg-[#F04419] px-2.5 py-1 text-[11px] font-semibold text-white"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label className="label" htmlFor="spark-name">
            Full Name *
          </label>
          <input
            id="spark-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            placeholder="Your full name"
            {...register("name", { required: "Full name is required" })}
            className={`input-field ${errors.name ? "border-red-500 ring-1 ring-red-500/30" : ""}`}
          />
          {errors.name && (
            <p role="alert" className="mt-1 text-xs text-red-500">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="label" htmlFor="spark-company">
            Company / Organisation
          </label>
          <input
            id="spark-company"
            type="text"
            autoComplete="organization"
            placeholder="Your company or organisation"
            {...register("company")}
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label className="label" htmlFor="spark-phone">
            Mobile Number *
          </label>
          <input
            id="spark-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            placeholder="+91 98XXX XXXXX"
            {...register("phone", {
              required: "Mobile number is required",
              minLength: { value: 8, message: "Enter a valid contact number" },
            })}
            className={`input-field ${errors.phone ? "border-red-500 ring-1 ring-red-500/30" : ""}`}
          />
          {errors.phone && (
            <p role="alert" className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
          )}
        </div>
        <div>
          <label className="label" htmlFor="spark-email">
            Email Address *
          </label>
          <input
            id="spark-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            placeholder="your@email.com"
            {...register("email", {
              required: "Email address is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address",
              },
            })}
            className={`input-field ${errors.email ? "border-red-500 ring-1 ring-red-500/30" : ""}`}
          />
          {errors.email && (
            <p role="alert" className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label className="label" htmlFor="spark-service">
            Service Required *
          </label>
          <select
            id="spark-service"
            aria-invalid={Boolean(errors.service)}
            {...register("service", { required: "Please select a service" })}
            className={`input-field ${errors.service ? "border-red-500 ring-1 ring-red-500/30" : ""}`}
          >
            <option value="">Select a service</option>
            {SERVICES_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.service && (
            <p role="alert" className="mt-1 text-xs text-red-500">{errors.service.message}</p>
          )}
        </div>
        <div>
          <label className="label" htmlFor="spark-location">
            Event / Project Location
          </label>
          <input
            id="spark-location"
            type="text"
            placeholder="City or venue"
            {...register("location")}
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
        <div>
          <label className="label" htmlFor="spark-date">
            Expected Project Date
          </label>
          <input
            id="spark-date"
            type="date"
            {...register("projectDate")}
            className="input-field"
          />
        </div>
        <div>
          <label className="label" htmlFor="spark-budget">
            Estimated Budget
          </label>
          <input
            id="spark-budget"
            type="text"
            placeholder="e.g. ₹50,000 – ₹1,00,000"
            {...register("budget")}
            className="input-field"
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="spark-message">
          Project Requirements / Message *
        </label>
        <textarea
          id="spark-message"
          rows={4}
          aria-invalid={Boolean(errors.message)}
          placeholder="Tell us about your event, campaign, expected audience size or staffing requirements..."
          {...register("message", {
            required: "Please share your project requirements",
            minLength: {
              value: 10,
              message: "Please provide at least 10 characters",
            },
          })}
          className={`input-field resize-none sm:min-h-[124px] ${errors.message ? "border-red-500 ring-1 ring-red-500/30" : ""}`}
        />
        {errors.message && (
          <p role="alert" className="mt-1 text-xs text-red-500">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary min-h-[52px] w-full justify-center text-base py-3.5 disabled:opacity-60"
      >
        {submitting ? (
          <>
            <FaSpinner className="animate-spin text-sm" />
            Sending Enquiry...
          </>
        ) : (
          <>
            <FaPaperPlane className="text-sm" />
            Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}
