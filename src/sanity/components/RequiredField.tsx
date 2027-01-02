"use client";

import type { FieldProps, SchemaType } from "sanity";

interface SanityValidationRuleLike {
  _required?: string;
  _level?: string;
}

function hasRequiredValidation(schemaType: SchemaType): boolean {
  const raw = schemaType.validation;
  const rules = Array.isArray(raw) ? raw : raw ? [raw] : [];
  return rules.some((rule) => {
    if (!rule || typeof rule !== "object") return false;
    const candidate = rule as SanityValidationRuleLike;
    return (
      candidate._required === "required" &&
      candidate._level !== "warning" &&
      candidate._level !== "info"
    );
  });
}

function withRequiredAsterisk(props: FieldProps): FieldProps {
  if (!props.title || props.title.trimEnd().endsWith("*")) {
    return props;
  }
  return { ...props, title: `${props.title} *` };
}

export function RequiredField(props: FieldProps) {
  if (hasRequiredValidation(props.schemaType)) {
    return props.renderDefault(withRequiredAsterisk(props));
  }
  return props.renderDefault(props);
}

export function AlwaysRequiredField(props: FieldProps) {
  return props.renderDefault(withRequiredAsterisk(props));
}
