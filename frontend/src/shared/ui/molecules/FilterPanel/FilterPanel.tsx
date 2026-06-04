'use client';

import Grid from '@mui/material/Grid2';
import type { Category } from '@/types/category';
import { Select } from '../../atoms/Select/Select';

interface FilterPanelProps {
  categories: Category[];
  categoryId: string;
  sortBy: 'date' | 'title' | 'category';
  order: 'asc' | 'desc';
  onCategoryIdChange: (value: string) => void;
  onSortByChange: (value: 'date' | 'title' | 'category') => void;
  onOrderChange: (value: 'asc' | 'desc') => void;
}

export function FilterPanel({
  categories,
  categoryId,
  sortBy,
  order,
  onCategoryIdChange,
  onSortByChange,
  onOrderChange,
}: FilterPanelProps) {
  return (
    <Grid container spacing={2}>
      <Grid size={{ xs: 12, sm: 4 }}>
        <Select
          label="Category"
          value={categoryId}
          onChange={onCategoryIdChange}
          options={[
            { value: '', label: 'All categories' },
            ...categories.map((c) => ({ value: c.id, label: c.name })),
          ]}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 4 }}>
        <Select
          label="Sort by"
          value={sortBy}
          onChange={(v) => onSortByChange(v as 'date' | 'title' | 'category')}
          options={[
            { value: 'date', label: 'Date' },
            { value: 'title', label: 'Title' },
            { value: 'category', label: 'Category' },
          ]}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 4 }}>
        <Select
          label="Order"
          value={order}
          onChange={(v) => onOrderChange(v as 'asc' | 'desc')}
          options={[
            { value: 'asc', label: 'Ascending' },
            { value: 'desc', label: 'Descending' },
          ]}
        />
      </Grid>
    </Grid>
  );
}
