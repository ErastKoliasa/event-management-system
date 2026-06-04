'use client';

import Stack from '@mui/material/Stack';
import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useCategories } from '@/shared/hooks/use-categories';
import { useEvents } from '@/shared/hooks/use-events';
import { EventsPagination } from '@/shared/ui/molecules/EventsPagination/EventsPagination';
import { FilterPanel } from '@/shared/ui/molecules/FilterPanel/FilterPanel';
import { SearchBar } from '@/shared/ui/molecules/SearchBar/SearchBar';
import { EventList } from '@/shared/ui/organisms/EventList/EventList';
import type { EventQueryParams } from '@/types/event';
import { EVENTS_PAGE_SIZE } from '@/types/event';

export function EventsTableWidget() {
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [sortBy, setSortBy] = useState<EventQueryParams['sortBy']>('date');
  const [order, setOrder] = useState<EventQueryParams['order']>('asc');
  const [page, setPage] = useState(1);

  const deferredSearch = useDeferredValue(search);

  useEffect(() => {
    setPage(1);
  }, [categoryId, sortBy, order, deferredSearch]);

  const queryParams = useMemo<EventQueryParams>(
    () => ({
      ...(categoryId ? { categoryId } : {}),
      ...(deferredSearch.trim() ? { search: deferredSearch.trim() } : {}),
      sortBy,
      order,
      page,
      limit: EVENTS_PAGE_SIZE,
    }),
    [categoryId, deferredSearch, sortBy, order, page],
  );

  const { data: categories = [] } = useCategories();
  const { data, isLoading, isError, error } = useEvents(queryParams);

  useEffect(() => {
    if (data && data.totalPages > 0 && page > data.totalPages) {
      setPage(data.totalPages);
    }
  }, [data, page]);

  return (
    <Stack spacing={3}>
      <SearchBar value={search} onChange={setSearch} />
      <FilterPanel
        categories={categories}
        categoryId={categoryId}
        sortBy={sortBy ?? 'date'}
        order={order ?? 'asc'}
        onCategoryIdChange={setCategoryId}
        onSortByChange={setSortBy}
        onOrderChange={setOrder}
      />
      <EventList
        events={data?.items}
        isLoading={isLoading}
        isError={isError}
        error={error}
        emptyMessage={
          deferredSearch.trim() || categoryId
            ? 'No events match your filters.'
            : 'No events found. Create your first event!'
        }
        showCreateLink={!deferredSearch.trim() && !categoryId}
      />
      {data && data.totalPages > 1 && (
        <EventsPagination
          page={data.page}
          totalPages={data.totalPages}
          total={data.total}
          limit={data.limit}
          onPageChange={setPage}
        />
      )}
    </Stack>
  );
}
