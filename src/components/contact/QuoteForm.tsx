"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  X,
} from "lucide-react";
import {
  QUOTE_REQUEST_TYPES,
  type QuoteSubmissionInput,
} from "@/types/content";
import {
  validateQuoteInput,
  type FieldErrors,
} from "@/lib/submissions";
import { useLanguage } from "@/components/providers/LanguageProvider";

const QUERY_MAP: Record<string, (typeof QUOTE_REQUEST_TYPES)[number]> = {
  "filo-kart": "Filo Kart / İstasyon Anlaşması",
  "tedarikci-dosyasi": "Tedarikçi Onay Dosyası",
  tasimacilik: "ADR Tanker Taşımacılığı",
  tedarik: "Toptan Akaryakıt Tedariki",
  depolama: "Depolama & Dağıtım Yönetimi",
};

const REQUEST_TYPE_EN: Record<(typeof QUOTE_REQUEST_TYPES)[number], string> = {
  "ADR Tanker Taşımacılığı": "ADR Tanker Transport",
  "Toptan Akaryakıt Tedariki": "Wholesale Fuel Supply",
  "Depolama & Dağıtım Yönetimi": "Storage & Distribution Management",
  "Filo Kart / İstasyon Anlaşması": "Fleet Card / Station Agreement",
  "Tedarikçi Onay Dosyası": "Supplier Approval Package",
};

export function QuoteForm() {
  const { locale } = useLanguage();
  const isEn = locale === "en";

  const searchParams = useSearchParams();
  const initialParam = searchParams.get("talep") ?? "";
  const initialNoteParam = searchParams.get("not") ?? "";
  const defaultRequestType = QUERY_MAP[initialParam] ?? QUOTE_REQUEST_TYPES[0];

  const [form, setForm] = useState<QuoteSubmissionInput>({
    companyName: "",
    contactName: "",
    phone: "",
    email: "",
    requestType: defaultRequestType,
    notes: initialNoteParam,
    kvkkAccepted: false,
  });

  const [errors, setErrors] = useState<FieldErrors<keyof QuoteSubmissionInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    referenceCode: string;
    message: string;
  } | null>(null);
  const [toastOpen, setToastOpen] = useState(false);

  function updateField<K extends keyof QuoteSubmissionInput>(
    field: K,
    value: QuoteSubmissionInput[K],
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError(null);

    const validation = validateQuoteInput(form, locale);
    if (!validation.valid || !validation.data) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.data, locale }),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(
          data.message ??
            (isEn
              ? "An error occurred while submitting your request. Please try again."
              : "Talebiniz gönderilirken bir hata oluştu. Lütfen tekrar deneyiniz."),
        );
        return;
      }

      setConfirmation({
        referenceCode: data.referenceCode,
        message: isEn
          ? "Your quote request has been received. Our operations team will respond the same business day."
          : data.message,
      });
      setToastOpen(true);
      setForm({
        companyName: "",
        contactName: "",
        phone: "",
        email: "",
        requestType: defaultRequestType,
        notes: "",
        kvkkAccepted: false,
      });
    } catch {
      setServerError(
        isEn
          ? "Could not reach the server. Please check your connection and try again."
          : "Sunucuya bağlanılamadı. Lütfen internet bağlantınızı kontrol edip tekrar deneyiniz.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      id="teklif-formu"
      className="scroll-mt-24 rounded-xl border border-border-soft bg-surface p-6 shadow-xs sm:p-8 lg:p-10"
    >
      {/* Floating Success Toast positioned above FloatingOpsWidget */}
      {toastOpen && confirmation && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-20 z-50 flex max-w-md items-start gap-3 rounded-xl border border-emerald-600/30 bg-navy p-4 text-white shadow-2xl sm:right-6"
        >
          <CheckCircle2
            className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
            aria-hidden="true"
          />
          <div className="flex flex-col gap-1 text-sm">
            <strong className="font-heading font-bold">
              {isEn ? "Quote request received" : "Teklif talebiniz alındı"}
            </strong>
            <span className="text-slate-200">
              {isEn ? "Reference:" : "Referans numaranız:"}{" "}
              <strong className="text-fuel-light tabular-nums">
                {confirmation.referenceCode}
              </strong>
            </span>
          </div>
          <button
            type="button"
            aria-label={isEn ? "Close notification" : "Bildirimi kapat"}
            onClick={() => setToastOpen(false)}
            className="ml-auto rounded p-1 text-slate-300 hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      <div className="mb-8 flex flex-col gap-2">
        <span className="font-heading text-xs font-bold uppercase tracking-widest text-fuel-cta dark:text-fuel-light">
          {isEn ? "B2B QUOTE & DISPATCH FORM" : "B2B TEKLİF & OPERASYON FORMU"}
        </span>
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          {isEn ? "Request a Corporate Quote" : "Kurumsal Teklif Talebi Oluşturun"}
        </h2>
        <p className="text-sm leading-relaxed text-ink-body">
          {isEn
            ? "Fill out the form below; our fleet planning and sales desk will respond with custom pricing the same business day."
            : "Aşağıdaki formu doldurun; filo planlama ve satış ekibimiz aynı iş günü içinde size özel fiyatlandırma ile dönüş sağlasın."}
        </p>
      </div>

      {confirmation && (
        <div
          role="status"
          className="mb-8 flex flex-col gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-950/60 dark:text-emerald-100"
        >
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
            <h3 className="font-heading text-lg font-extrabold text-emerald-950 dark:text-emerald-100">
              {isEn
                ? "Quote Request Submitted Successfully"
                : "Teklif Talebiniz Başarıyla İletildi"}
            </h3>
          </div>
          <p className="text-sm leading-relaxed text-emerald-900 dark:text-emerald-100">
            {confirmation.message}
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <span className="inline-flex items-center rounded-md border border-emerald-300 bg-white px-3.5 py-1.5 text-xs font-bold text-emerald-900 dark:border-emerald-500/40 dark:bg-emerald-900/60 dark:text-emerald-100 tabular-nums">
              {isEn ? "Reference Code:" : "Referans Kodu:"} {confirmation.referenceCode}
            </span>
            <button
              type="button"
              onClick={() => setConfirmation(null)}
              className="text-xs font-bold text-ink underline hover:text-fuel-cta dark:hover:text-fuel-light"
            >
              {isEn ? "Submit a new request" : "Yeni bir talep oluştur"}
            </button>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-500/40 dark:bg-red-950/50 dark:text-red-200"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="companyName" className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
              {isEn ? "Company Name *" : "Firma Adı *"}
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              required
              value={form.companyName}
              onChange={(e) => updateField("companyName", e.target.value)}
              aria-invalid={Boolean(errors.companyName)}
              placeholder={isEn ? "e.g. Southeast Logistics Inc." : "Örn. Güneydoğu Lojistik A.Ş."}
              className={`rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.companyName
                  ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                  : "border-border-soft focus:border-navy dark:border-slate-300 dark:focus:border-fuel-light focus:ring-navy/15"
              }`}
            />
            {errors.companyName && (
              <span className="text-xs font-medium text-red-700 dark:text-red-400">{errors.companyName}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contactName" className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
              {isEn ? "Contact Full Name *" : "Yetkili Ad Soyad *"}
            </label>
            <input
              id="contactName"
              name="contactName"
              type="text"
              required
              value={form.contactName}
              onChange={(e) => updateField("contactName", e.target.value)}
              aria-invalid={Boolean(errors.contactName)}
              placeholder={isEn ? "Full Name" : "Ad Soyad"}
              className={`rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.contactName
                  ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                  : "border-border-soft focus:border-navy dark:border-slate-300 dark:focus:border-fuel-light focus:ring-navy/15"
              }`}
            />
            {errors.contactName && (
              <span className="text-xs font-medium text-red-700 dark:text-red-400">{errors.contactName}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="phone" className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
              {isEn ? "Phone *" : "Telefon *"}
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              placeholder="+90 (5XX) XXX XX XX"
              className={`rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder:text-slate-400 tabular-nums focus:outline-none focus:ring-2 ${
                errors.phone
                  ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                  : "border-border-soft focus:border-navy dark:border-slate-300 dark:focus:border-fuel-light focus:ring-navy/15"
              }`}
            />
            {errors.phone && (
              <span className="text-xs font-medium text-red-700 dark:text-red-400">{errors.phone}</span>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
              {isEn ? "Corporate Email *" : "Kurumsal E-posta *"}
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              placeholder={isEn ? "name@company.com" : "ornek@firma.com.tr"}
              className={`rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.email
                  ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                  : "border-border-soft focus:border-navy dark:border-slate-300 dark:focus:border-fuel-light focus:ring-navy/15"
              }`}
            />
            {errors.email && (
              <span className="text-xs font-medium text-red-700 dark:text-red-400">{errors.email}</span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="requestType" className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
            {isEn ? "Request Type *" : "Talep Türü *"}
          </label>
          <select
            id="requestType"
            name="requestType"
            value={form.requestType}
            onChange={(e) => updateField("requestType", e.target.value)}
            aria-invalid={Boolean(errors.requestType)}
            className={`rounded-lg border bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 ${
              errors.requestType
                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                : "border-border-soft focus:border-navy dark:border-slate-300 dark:focus:border-fuel-light focus:ring-navy/15"
            }`}
          >
            {QUOTE_REQUEST_TYPES.map((type) => (
              <option key={type} value={type}>
                {isEn ? REQUEST_TYPE_EN[type] : type}
              </option>
            ))}
          </select>
          {errors.requestType && (
            <span className="text-xs font-medium text-red-700 dark:text-red-400">{errors.requestType}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="notes" className="font-heading text-xs font-bold uppercase tracking-wider text-ink">
            {isEn ? "Tonnage / Route & Operations Note *" : "Tonaj / Rota ve Operasyon Notu *"}
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={4}
            required
            value={form.notes}
            onChange={(e) => updateField("notes", e.target.value)}
            aria-invalid={Boolean(errors.notes)}
            placeholder={
              isEn
                ? "Estimated volume (L or m³), origin-destination cities, and any site access notes..."
                : "Tahmini aylık/seferlik hacim (lt veya m³), çıkış-teslimat illeri ve varsa özel saha koşullarınızı yazınız..."
            }
            className={`rounded-lg border bg-surface px-4 py-3 text-sm text-ink placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
              errors.notes
                ? "border-red-500 focus:border-red-500 focus:ring-red-200"
                : "border-border-soft focus:border-navy dark:border-slate-300 dark:focus:border-fuel-light focus:ring-navy/15"
            }`}
          />
          {errors.notes && (
            <span className="text-xs font-medium text-red-700 dark:text-red-400">{errors.notes}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5 pt-1">
          <label
            htmlFor="kvkkAccepted"
            className="flex cursor-pointer items-start gap-3 text-sm text-ink-body"
          >
            <input
              id="kvkkAccepted"
              name="kvkkAccepted"
              type="checkbox"
              checked={form.kvkkAccepted}
              onChange={(e) => updateField("kvkkAccepted", e.target.checked)}
              aria-invalid={Boolean(errors.kvkkAccepted)}
              className="mt-0.5 h-4 w-4 rounded border-border-soft text-fuel-cta dark:text-fuel-light focus:ring-fuel"
            />
            <span>
              {isEn ? (
                <>
                  I have read and approve the{" "}
                  <Link href="/yasal/kvkk" className="font-semibold text-ink underline hover:text-fuel-cta dark:hover:text-fuel-light">
                    KVKK Privacy Notice
                  </Link>{" "}
                  regarding the processing of my contact details for this quote request. *
                </>
              ) : (
                <>
                  Paylaştığım iletişim bilgilerinin teklif değerlendirme sürecinde
                  işlenmesine ilişkin{" "}
                  <Link href="/yasal/kvkk" className="font-semibold text-ink underline hover:text-fuel-cta dark:hover:text-fuel-light">
                    KVKK Aydınlatma Metni
                  </Link>
                  &apos;ni okudum ve onaylıyorum. *
                </>
              )}
            </span>
          </label>
          {errors.kvkkAccepted && (
            <span className="text-xs font-medium text-red-700 dark:text-red-400">{errors.kvkkAccepted}</span>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-fuel-cta px-8 py-4 font-heading text-sm font-bold text-white transition-colors hover:bg-fuel-cta-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>{isEn ? "Submitting Request..." : "Talebiniz Gönderiliyor..."}</span>
              </>
            ) : (
              <>
                <span>{isEn ? "Submit Quote Request" : "Teklif Talebini Gönder"}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
