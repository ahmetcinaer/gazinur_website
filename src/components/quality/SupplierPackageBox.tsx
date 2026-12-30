"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileArchive, Loader2 } from "lucide-react";
import { useLanguage } from "@/components/providers/LanguageProvider";

interface SupplierPackageBoxProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function SupplierPackageBox({
  eyebrow,
  title,
  description,
}: SupplierPackageBoxProps) {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ companyName?: string; email?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    message: string;
  } | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);
    const nextErrors: { companyName?: string; email?: string } = {};

    if (companyName.trim().length < 2) {
      nextErrors.companyName = isEn
        ? "Please enter your company name."
        : "Lütfen firma adını giriniz.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = isEn
        ? "Please enter a valid corporate email."
        : "Lütfen geçerli bir kurumsal e-posta adresi giriniz.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);
    try {
      const response = await fetch("/api/supplier-package", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: companyName.trim(),
          email: email.trim(),
          locale,
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.message ??
            (isEn
              ? "Request could not be submitted. Please try again."
              : "Talep gönderilemedi. Lütfen tekrar deneyiniz."),
        );
        return;
      }

      setConfirmation({
        referenceCode: data.referenceCode,
        message: isEn
          ? "Your Supplier Approval Package request was received. The document dossier will be emailed to you."
          : data.message,
      });
      setCompanyName("");
      setEmail("");
    } catch {
      setServerError(
        isEn
          ? "Connection error. Please try again."
          : "Bağlantı hatası oluştu. Lütfen tekrar deneyiniz.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-col gap-5 rounded-xl border border-white/10 bg-navy p-6 text-white sm:p-8">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-fuel-cta/25 text-fuel-light">
          <FileArchive className="h-6 w-6" aria-hidden="true" />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-light">
            {eyebrow}
          </span>
          <h3 className="font-heading text-xl font-extrabold text-white">
            {title}
          </h3>
          <p className="text-sm leading-relaxed text-slate-200">{description}</p>
        </div>
      </div>

      {confirmation ? (
        <div
          role="status"
          className="flex flex-col gap-2 rounded-lg border border-emerald-400/40 bg-emerald-950/50 p-4 text-sm text-emerald-100"
        >
          <div className="flex items-center gap-2 font-bold text-white">
            <CheckCircle2 className="h-5 w-5 text-emerald-400" aria-hidden="true" />
            <span>{isEn ? "Request Received" : "Talebiniz Alındı"}</span>
          </div>
          <p>{confirmation.message}</p>
          <p className="text-xs text-emerald-200">
            {isEn ? "Reference Code:" : "Referans Kodu:"}{" "}
            <strong className="font-bold text-white tabular-nums">
              {confirmation.referenceCode}
            </strong>
          </p>
          <button
            type="button"
            onClick={() => setConfirmation(null)}
            className="mt-1 self-start text-xs font-semibold text-fuel-light underline hover:text-white"
          >
            {isEn ? "Create new request" : "Yeni talep oluştur"}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="pkg-company" className="text-xs font-semibold text-slate-200">
                {isEn ? "Company Name *" : "Firma Adı *"}
              </label>
              <input
                id="pkg-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder={isEn ? "e.g. Anatolia Energy Inc." : "Örn. Anadolu Enerji A.Ş."}
                className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-fuel focus:outline-none focus:ring-2 focus:ring-fuel/40"
              />
              {errors.companyName && (
                <span className="text-xs text-fuel-light">{errors.companyName}</span>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="pkg-email" className="text-xs font-semibold text-slate-200">
                {isEn ? "Corporate Email *" : "Kurumsal E-posta *"}
              </label>
              <input
                id="pkg-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEn ? "procurement@company.com" : "satinalma@firma.com.tr"}
                className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-fuel focus:outline-none focus:ring-2 focus:ring-fuel/40"
              />
              {errors.email && (
                <span className="text-xs text-fuel-light">{errors.email}</span>
              )}
            </div>
          </div>

          {serverError && (
            <p role="alert" className="text-xs font-medium text-fuel-light">
              {serverError}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-fuel-cta px-6 py-3 font-heading text-sm font-bold text-white transition-colors hover:bg-fuel-cta-hover disabled:cursor-not-allowed disabled:opacity-70"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>{isEn ? "Sending..." : "Gönderiliyor..."}</span>
                </>
              ) : (
                <>
                  <span>{isEn ? "Request Package" : "Dosya Talep Et"}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </>
              )}
            </button>

            <Link
              href="/iletisim?talep=tedarikci-dosyasi#teklif-formu"
              className="text-xs font-semibold text-slate-300 underline transition-colors hover:text-white"
            >
              {isEn ? "Open full quote form" : "Detaylı teklif formuna geç"}
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
