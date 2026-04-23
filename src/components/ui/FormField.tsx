"use client";

import type { ReactElement } from "react";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

type RenderProps = {
  value: unknown;
  onChange: (value: unknown) => void;
  onBlur: () => void;
  error: string | undefined;
  name: string;
};

type Props<TValues extends FieldValues> = {
  control: Control<TValues>;
  name: FieldPath<TValues>;
  render: (props: RenderProps) => ReactElement;
};

export function FormField<TValues extends FieldValues>({
  control,
  name,
  render,
}: Props<TValues>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) =>
        render({
          value: field.value,
          onChange: field.onChange,
          onBlur: field.onBlur,
          error: fieldState.error?.message,
          name: field.name,
        })
      }
    />
  );
}
