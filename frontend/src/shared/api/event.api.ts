import type {
  Event,
  EventFormValues,
  EventQueryParams,
  PaginatedEvents,
  ScoredEvent,
} from '@/types/event';
import { apiClient } from './axios';

export const eventApi = {
  getAll: (params?: EventQueryParams) =>
    apiClient.get<PaginatedEvents>('/events', { params }).then((r) => r.data),

  getById: (id: string) =>
    apiClient.get<Event>(`/events/${id}`).then((r) => r.data),

  create: (data: EventFormValues) =>
    apiClient.post<Event>('/events', data).then((r) => r.data),

  update: (id: string, data: Partial<EventFormValues>) =>
    apiClient.patch<Event>(`/events/${id}`, data).then((r) => r.data),

  delete: (id: string) =>
    apiClient.delete(`/events/${id}`).then((r) => r.data),

  getRecommendations: (id: string) =>
    apiClient
      .get<ScoredEvent[]>(`/events/${id}/recommendations`)
      .then((r) => r.data),
};
