'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { useForm, Controller } from 'react-hook-form';
import { eventSchema, EventSchemaValues } from '@/shared/validation/event.schema';
import type { Category } from '@/types/category';
import type { Event } from '@/types/event';
import { isoToDateInput } from '@/shared/utils/format-date';
import { Button } from '../../atoms/Button/Button';
import { Select } from '../../atoms/Select/Select';
import { FormField } from '../../molecules/FormField/FormField';
import { LocationPreview } from '../../molecules/LocationPreview/LocationPreviewDynamic';

interface EventFormProps {
  categories: Category[];
  categoriesError?: string | null;
  defaultValues?: Partial<Event>;
  onSubmit: (data: EventSchemaValues) => void | Promise<void>;
  submitLabel: string;
  isLoading?: boolean;
}

export function EventForm({
  categories,
  categoriesError,
  defaultValues,
  onSubmit,
  submitLabel,
  isLoading,
}: EventFormProps) {
  const { control, handleSubmit, watch } = useForm<EventSchemaValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: defaultValues?.title ?? '',
      description: defaultValues?.description ?? '',
      categoryId: defaultValues?.categoryId ?? '',
      city: defaultValues?.city ?? '',
      country: defaultValues?.country ?? '',
      date: defaultValues?.date ? isoToDateInput(defaultValues.date) : '',
    },
  });

  const city = watch('city');
  const country = watch('country');

  const categoryOptions = categories.map((c) => ({ value: c.id, label: c.name }));

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack spacing={2}>
        {categoriesError && <Alert severity="error">{categoriesError}</Alert>}
        {!categoryOptions.length && !categoriesError && (
          <Alert severity="info">
            No categories yet.{' '}
            <Link href="/categories">Create a category</Link> before adding events.
          </Alert>
        )}
        <FormField name="title" control={control} label="Title" />
        <Controller
          name="categoryId"
          control={control}
          render={({ field, fieldState }) => (
            <Select
              label="Category"
              value={field.value}
              onChange={field.onChange}
              error={!!fieldState.error}
              helperText={fieldState.error?.message}
              options={[
                { value: '', label: 'Select category' },
                ...categoryOptions,
              ]}
            />
          )}
        />
        <Typography variant="subtitle1">Event location</Typography>
        <FormField name="country" control={control} label="Country" />
        <FormField name="city" control={control} label="City" />
        <LocationPreview city={city} country={country} />
        <FormField
          name="description"
          control={control}
          label="Description"
          multiline
          rows={4}
        />
        <FormField name="date" control={control} label="Date" type="date" />
        <Button
          type="submit"
          variant="contained"
          disabled={isLoading || !categoryOptions.length}
        >
          {submitLabel}
        </Button>
      </Stack>
    </form>
  );
}
