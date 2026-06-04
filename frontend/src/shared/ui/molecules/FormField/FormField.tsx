'use client';

import { Controller, Control, FieldValues, Path } from 'react-hook-form';
import { Input } from '../../atoms/Input/Input';

interface FormFieldProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  multiline?: boolean;
  rows?: number;
  type?: string;
}

export function FormField<T extends FieldValues>({
  name,
  control,
  label,
  multiline,
  rows,
  type = 'text',
}: FormFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Input
          {...field}
          label={label}
          type={type}
          multiline={multiline}
          rows={rows}
          error={!!fieldState.error}
          helperText={fieldState.error?.message}
        />
      )}
    />
  );
}
