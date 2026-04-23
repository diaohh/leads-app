"use client";

import {
  NumberInput,
  Select,
  Stack,
  TextInput,
  Textarea,
} from "@mantine/core";
import type { Control } from "react-hook-form";
import { FormField } from "@/components/ui/FormField";
import { SOURCE_OPTIONS } from "../../constants";
import type { LeadInput } from "../../types";

type Props = {
  control: Control<LeadInput>;
};

export function LeadFormFields({ control }: Props) {
  return (
    <Stack gap="sm">
      <FormField
        control={control}
        name="name"
        render={({ value, onChange, onBlur, error, name }) => (
          <TextInput
            label="Nombre"
            placeholder="Nombre completo"
            required
            value={(value as string) ?? ""}
            onChange={(event) => onChange(event.currentTarget.value)}
            onBlur={onBlur}
            error={error}
            name={name}
          />
        )}
      />

      <FormField
        control={control}
        name="email"
        render={({ value, onChange, onBlur, error, name }) => (
          <TextInput
            label="Email"
            placeholder="persona@ejemplo.com"
            required
            type="email"
            value={(value as string) ?? ""}
            onChange={(event) => onChange(event.currentTarget.value)}
            onBlur={onBlur}
            error={error}
            name={name}
          />
        )}
      />

      <FormField
        control={control}
        name="phone"
        render={({ value, onChange, onBlur, error, name }) => (
          <TextInput
            label="Teléfono"
            placeholder="+57 300 123 4567"
            value={(value as string) ?? ""}
            onChange={(event) => onChange(event.currentTarget.value)}
            onBlur={onBlur}
            error={error}
            name={name}
          />
        )}
      />

      <FormField
        control={control}
        name="source"
        render={({ value, onChange, onBlur, error, name }) => (
          <Select
            label="Fuente"
            placeholder="Selecciona una fuente"
            required
            data={SOURCE_OPTIONS}
            value={(value as string) ?? null}
            onChange={(next) => onChange(next ?? "")}
            onBlur={onBlur}
            error={error}
            name={name}
            allowDeselect={false}
          />
        )}
      />

      <FormField
        control={control}
        name="productInterest"
        render={({ value, onChange, onBlur, error, name }) => (
          <Textarea
            label="Producto de interés"
            placeholder="¿Qué producto le interesa?"
            autosize
            minRows={2}
            maxRows={4}
            value={(value as string) ?? ""}
            onChange={(event) => onChange(event.currentTarget.value)}
            onBlur={onBlur}
            error={error}
            name={name}
          />
        )}
      />

      <FormField
        control={control}
        name="budget"
        render={({ value, onChange, onBlur, error, name }) => (
          <NumberInput
            label="Presupuesto (USD)"
            placeholder="0"
            min={0}
            prefix="$ "
            thousandSeparator=","
            value={(value as number | undefined) ?? ""}
            onChange={(next) => onChange(next === "" ? undefined : next)}
            onBlur={onBlur}
            error={error}
            name={name}
          />
        )}
      />
    </Stack>
  );
}
