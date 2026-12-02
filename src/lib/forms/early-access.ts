import type { EarlyAccessFormValues } from "@/types";

export type EarlyAccessValidationErrors = Partial<
  Record<keyof EarlyAccessFormValues, string>
>;

export type EarlyAccessValidationResult =
  | { valid: true; data: EarlyAccessFormValues }
  | { valid: false; errors: EarlyAccessValidationErrors };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^(?:\+98|0098|0)?9\d{9}$/;

function normalizePersianDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) =>
      String.fromCharCode(digit.charCodeAt(0) - 1728),
    )
    .replace(/[٠-٩]/g, (digit) =>
      String.fromCharCode(digit.charCodeAt(0) - 1584),
    );
}

export function isValidContact(raw: string): boolean {
  const normalized = normalizePersianDigits(raw.trim()).replace(/[\s-]/g, "");
  return EMAIL_PATTERN.test(normalized) || PHONE_PATTERN.test(normalized);
}

export function validateEarlyAccessRequest(
  input: EarlyAccessFormValues,
): EarlyAccessValidationResult {
  const cleaned: EarlyAccessFormValues = {
    fullName: input.fullName.trim(),
    contact: input.contact.trim(),
    role: input.role.trim(),
    note: input.note.trim(),
  };

  const errors: EarlyAccessValidationErrors = {};

  if (cleaned.fullName.length < 2) {
    errors.fullName = "لطفاً نام و نام خانوادگی خود را وارد کنید.";
  }

  if (!cleaned.contact) {
    errors.contact = "لطفاً ایمیل یا شماره موبایل معتبر وارد کنید.";
  } else if (!isValidContact(cleaned.contact)) {
    errors.contact =
      "فرمت ایمیل یا شماره موبایل (مانند 0912...) معتبر نیست.";
  }

  if (!cleaned.role) {
    errors.role = "لطفاً جایگاه حرفه‌ای خود را انتخاب کنید.";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, data: cleaned };
}

export function buildEarlyAccessMailto(
  email: string,
  data: EarlyAccessFormValues,
): string {
  const subject = encodeURIComponent("درخواست دسترسی زودهنگام راتونا");
  const lines = [
    `نام و نام خانوادگی: ${data.fullName}`,
    `راه ارتباطی: ${data.contact}`,
    `جایگاه حرفه‌ای: ${data.role}`,
    data.note ? `توضیحات: ${data.note}` : "",
  ].filter(Boolean);

  const body = encodeURIComponent(lines.join("\n"));
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
