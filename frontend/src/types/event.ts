import type { Category } from './category';

export interface Event {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  category: Category;
  city: string;
  country: string;
  location: string;
  latitude: number;
  longitude: number;
  date: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ScoredEvent {
  event: Event;
  score: number;
}

export interface EventFormValues {
  title: string;
  description: string;
  categoryId: string;
  city: string;
  country: string;
  date: string;
}

export interface EventQueryParams {
  categoryId?: string;
  search?: string;
  sortBy?: 'date' | 'title' | 'category';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface PaginatedEvents {
  items: Event[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export const EVENTS_PAGE_SIZE = 9;
export const EVENTS_MAP_FETCH_LIMIT = 500;
