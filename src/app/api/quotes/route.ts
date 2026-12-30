import { NextResponse } from "next/server";
import { createQuoteSubmission, validateQuoteInput } from "@/lib/submissions";
import type { Locale } from "@/types/content";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Geçersiz istek gövdesi gönderildi." },
      { status: 400 },
    );
  }

  if (!payload || typeof payload !== "object") {
    return NextResponse.json(
      { ok: false, message: "Lütfen tüm zorunlu alanları doldurunuz." },
      { status: 400 },
    );
  }

  const recordPayload = payload as Record<string, unknown>;
  const locale: Locale = recordPayload.locale === "en" ? "en" : "tr";
  const isEn = locale === "en";

  const result = validateQuoteInput(recordPayload, locale);
  if (!result.valid || !result.data) {
    return NextResponse.json(
      {
        ok: false,
        message: isEn
          ? "Please review the highlighted fields and try again."
          : "Lütfen işaretli alanları kontrol ederek tekrar deneyiniz.",
        errors: result.errors,
      },
      { status: 400 },
    );
  }

  const record = await createQuoteSubmission(result.data);
  return NextResponse.json(
    {
      ok: true,
      referenceCode: record.referenceCode,
      receivedAt: record.receivedAt,
      message: isEn
        ? "Your quote request has been received. Our operations team will respond the same business day."
        : "Teklif talebiniz başarıyla alınmıştır. Operasyon ekibimiz aynı gün dönüş sağlayacaktır.",
    },
    { status: 201 },
  );
}
