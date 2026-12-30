import { NextResponse } from "next/server";
import {
  createSupplierPackageRequest,
  validateSupplierPackageInput,
} from "@/lib/submissions";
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
      { ok: false, message: "Lütfen firma adı ve e-posta adresinizi giriniz." },
      { status: 400 },
    );
  }

  const recordPayload = payload as Record<string, unknown>;
  const locale: Locale = recordPayload.locale === "en" ? "en" : "tr";
  const isEn = locale === "en";

  const result = validateSupplierPackageInput(recordPayload, locale);
  if (!result.valid || !result.data) {
    return NextResponse.json(
      {
        ok: false,
        message: isEn
          ? "Please enter your company name and a valid corporate email."
          : "Lütfen firma adı ve geçerli bir e-posta adresi giriniz.",
        errors: result.errors,
      },
      { status: 400 },
    );
  }

  const record = await createSupplierPackageRequest(result.data);
  return NextResponse.json(
    {
      ok: true,
      referenceCode: record.referenceCode,
      receivedAt: record.receivedAt,
      message: isEn
        ? "Your Supplier Approval Package request was received. The document dossier will be emailed to you."
        : "Tedarikçi Onay Dosyası talebiniz alındı. Güncel belge paketi e-posta adresinize iletilecektir.",
    },
    { status: 201 },
  );
}
