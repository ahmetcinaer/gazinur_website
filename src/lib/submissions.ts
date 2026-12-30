import type {
  Locale,
  QuoteSubmissionInput,
  QuoteSubmissionRecord,
  SupplierPackageInput,
  SupplierPackageRecord,
} from "@/types/content";
import { QUOTE_REQUEST_TYPES } from "@/types/content";

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_DIGIT_MIN = 10;

export function validateQuoteInput(
  raw: Partial<QuoteSubmissionInput>,
  locale: Locale = "tr",
): { valid: boolean; errors: FieldErrors<keyof QuoteSubmissionInput>; data?: QuoteSubmissionInput } {
  const errors: FieldErrors<keyof QuoteSubmissionInput> = {};
  const isEn = locale === "en";

  const companyName = (raw.companyName ?? "").trim();
  const contactName = (raw.contactName ?? "").trim();
  const phone = (raw.phone ?? "").trim();
  const email = (raw.email ?? "").trim();
  const requestType = (raw.requestType ?? "").trim();
  const notes = (raw.notes ?? "").trim();
  const kvkkAccepted = Boolean(raw.kvkkAccepted);

  if (companyName.length < 2) {
    errors.companyName = isEn
      ? "Please enter your company name (at least 2 characters)."
      : "Lütfen firma adınızı giriniz (en az 2 karakter).";
  }

  if (contactName.length < 2) {
    errors.contactName = isEn
      ? "Please enter the contact person's full name."
      : "Lütfen yetkili ad ve soyadını giriniz.";
  }

  const digits = phone.replace(/\D/g, "");
  if (digits.length < PHONE_DIGIT_MIN) {
    errors.phone = isEn
      ? "Please enter a valid phone number (e.g. +90 5XX XXX XX XX)."
      : "Lütfen geçerli bir telefon numarası giriniz (ör. 05XX XXX XX XX).";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = isEn
      ? "Please enter a valid corporate email address."
      : "Lütfen geçerli bir kurumsal e-posta adresi giriniz.";
  }

  if (
    !requestType ||
    !QUOTE_REQUEST_TYPES.includes(requestType as (typeof QUOTE_REQUEST_TYPES)[number])
  ) {
    errors.requestType = isEn
      ? "Please select a request type."
      : "Lütfen talep türünü seçiniz.";
  }

  if (notes.length < 10) {
    errors.notes = isEn
      ? "Please briefly describe volume, route, or operational details (min. 10 chars)."
      : "Lütfen tahmini tonaj, rota veya operasyon detayını kısaca belirtiniz (en az 10 karakter).";
  }

  if (!kvkkAccepted) {
    errors.kvkkAccepted = isEn
      ? "Please approve the KVKK Privacy Notice to continue."
      : "Devam etmek için KVKK Aydınlatma Metni'ni onaylamanız gerekmektedir.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: { companyName, contactName, phone, email, requestType, notes, kvkkAccepted },
  };
}

export function validateSupplierPackageInput(
  raw: Partial<SupplierPackageInput>,
  locale: Locale = "tr",
): { valid: boolean; errors: FieldErrors<keyof SupplierPackageInput>; data?: SupplierPackageInput } {
  const errors: FieldErrors<keyof SupplierPackageInput> = {};
  const isEn = locale === "en";

  const companyName = (raw.companyName ?? "").trim();
  const email = (raw.email ?? "").trim();

  if (companyName.length < 2) {
    errors.companyName = isEn
      ? "Please enter your company name."
      : "Lütfen firma adını giriniz.";
  }

  if (!EMAIL_RE.test(email)) {
    errors.email = isEn
      ? "Please enter a valid email address."
      : "Lütfen geçerli bir e-posta adresi giriniz.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, errors: {}, data: { companyName, email } };
}

// Phase 1 in-memory store. Phase 2 backend/admin will replace these functions with database persistence.
const quoteStore: QuoteSubmissionRecord[] = [];
const supplierPackageStore: SupplierPackageRecord[] = [];
let sequenceCounter = 1042;

function nextReferenceCode(prefix: string): string {
  sequenceCounter += 1;
  return `${prefix}-2026-${sequenceCounter}`;
}

export async function createQuoteSubmission(
  input: QuoteSubmissionInput,
): Promise<QuoteSubmissionRecord> {
  const record: QuoteSubmissionRecord = {
    ...input,
    referenceCode: nextReferenceCode("GN"),
    receivedAt: new Date().toISOString(),
    status: "yeni",
  };
  quoteStore.push(record);
  return record;
}

export async function createSupplierPackageRequest(
  input: SupplierPackageInput,
): Promise<SupplierPackageRecord> {
  const record: SupplierPackageRecord = {
    ...input,
    referenceCode: nextReferenceCode("TD"),
    receivedAt: new Date().toISOString(),
  };
  supplierPackageStore.push(record);
  return record;
}

export async function listQuoteSubmissions(): Promise<QuoteSubmissionRecord[]> {
  return [...quoteStore];
}
