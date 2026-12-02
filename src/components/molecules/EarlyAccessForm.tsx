"use client";

import { useId, useState, type FormEvent } from "react";
import { Button, buttonVariants } from "@/components/atoms/Button";
import { Icon } from "@/components/atoms/Icon";
import { Input } from "@/components/atoms/Input";
import { Link } from "@/components/atoms/Link";
import { Select } from "@/components/atoms/Select";
import { Text } from "@/components/atoms/Text";
import { Textarea } from "@/components/atoms/Textarea";
import { siteConfig } from "@/config";
import { earlyAccessFormContent } from "@/constants";
import { cn } from "@/lib/cn";
import {
  buildEarlyAccessMailto,
  validateEarlyAccessRequest,
  type EarlyAccessValidationErrors,
} from "@/lib/forms/early-access";
import type { EarlyAccessFormValues } from "@/types";

export type EarlyAccessFormProps = {
  compact?: boolean;
  className?: string;
};

const initialValues: EarlyAccessFormValues = {
  fullName: "",
  contact: "",
  role: "",
  note: "",
};

export function EarlyAccessForm({
  compact = false,
  className,
}: EarlyAccessFormProps) {
  const formId = useId();
  const [values, setValues] = useState<EarlyAccessFormValues>(initialValues);
  const [errors, setErrors] = useState<EarlyAccessValidationErrors>({});
  const [submittedData, setSubmittedData] =
    useState<EarlyAccessFormValues | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = validateEarlyAccessRequest(values);

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmittedData(result.data);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setSubmittedData(null);
  }

  if (submittedData) {
    const mailtoHref = buildEarlyAccessMailto(
      siteConfig.contactEmail,
      submittedData,
    );

    return (
      <div
        role="status"
        className={cn(
          "flex flex-col gap-5 rounded-lg border border-brand/35 bg-surface p-6 text-start shadow-md sm:p-8",
          className,
        )}
      >
        <div className="flex items-start gap-3">
          <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-brand text-accent">
            <Icon name="check" size={20} />
          </span>
          <div className="flex flex-col gap-1">
            <Text variant="h3">{earlyAccessFormContent.successTitle}</Text>
            <Text variant="muted">
              {earlyAccessFormContent.successDescription}
            </Text>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-[6px] border border-border bg-background-deep/75 p-4 text-xs text-foreground-muted sm:text-sm">
          <div>
            <span className="font-semibold text-foreground">متقاضی: </span>
            <span>{submittedData.fullName}</span>
            <span aria-hidden="true"> · </span>
            <span>{submittedData.role}</span>
          </div>
          <div>
            <span className="font-semibold text-foreground">راه ارتباطی: </span>
            <span dir="ltr" className="inline-block">
              {submittedData.contact}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={mailtoHref}
            className={buttonVariants({ variant: "primary", size: "md" })}
          >
            <Icon name="mail" size={16} />
            <span>{earlyAccessFormContent.mailtoButtonLabel}</span>
          </Link>
          <Button variant="outline" size="md" onClick={handleReset}>
            {earlyAccessFormContent.resetButtonLabel}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn(
        "flex flex-col gap-4 rounded-lg border border-border-strong bg-surface p-5 text-start shadow-md sm:p-7",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <Text variant="h3">{earlyAccessFormContent.title}</Text>
        <Text variant="muted">{earlyAccessFormContent.subtitle}</Text>
      </div>

      <div className={cn("grid gap-4", compact ? "sm:grid-cols-2" : "md:grid-cols-2")}>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-fullName`}
            className="text-xs font-medium text-foreground sm:text-sm"
          >
            {earlyAccessFormContent.fullNameLabel}
          </label>
          <Input
            id={`${formId}-fullName`}
            name="fullName"
            value={values.fullName}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, fullName: e.target.value }));
              if (errors.fullName) {
                setErrors((prev) => ({ ...prev, fullName: undefined }));
              }
            }}
            placeholder={earlyAccessFormContent.fullNamePlaceholder}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName ? (
            <span className="text-xs font-medium text-red-700">{errors.fullName}</span>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-contact`}
            className="text-xs font-medium text-foreground sm:text-sm"
          >
            {earlyAccessFormContent.contactLabel}
          </label>
          <Input
            id={`${formId}-contact`}
            name="contact"
            value={values.contact}
            onChange={(e) => {
              setValues((prev) => ({ ...prev, contact: e.target.value }));
              if (errors.contact) {
                setErrors((prev) => ({ ...prev, contact: undefined }));
              }
            }}
            placeholder={earlyAccessFormContent.contactPlaceholder}
            aria-invalid={Boolean(errors.contact)}
          />
          {errors.contact ? (
            <span className="text-xs font-medium text-red-700">{errors.contact}</span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={`${formId}-role`}
          className="text-xs font-medium text-foreground sm:text-sm"
        >
          {earlyAccessFormContent.roleLabel}
        </label>
        <Select
          id={`${formId}-role`}
          name="role"
          value={values.role}
          onChange={(e) => {
            setValues((prev) => ({ ...prev, role: e.target.value }));
            if (errors.role) {
              setErrors((prev) => ({ ...prev, role: undefined }));
            }
          }}
          aria-invalid={Boolean(errors.role)}
        >
          <option value="">{earlyAccessFormContent.rolePlaceholder}</option>
          {earlyAccessFormContent.roleOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        {errors.role ? (
          <span className="text-xs font-medium text-red-700">{errors.role}</span>
        ) : null}
      </div>

      {!compact ? (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor={`${formId}-note`}
            className="text-xs font-medium text-foreground sm:text-sm"
          >
            {earlyAccessFormContent.noteLabel}
          </label>
          <Textarea
            id={`${formId}-note`}
            name="note"
            value={values.note}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, note: e.target.value }))
            }
            placeholder={earlyAccessFormContent.notePlaceholder}
          />
        </div>
      ) : null}

      <div className="pt-1">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <Icon name="send" size={16} />
          <span>{earlyAccessFormContent.submitLabel}</span>
        </Button>
      </div>
    </form>
  );
}
