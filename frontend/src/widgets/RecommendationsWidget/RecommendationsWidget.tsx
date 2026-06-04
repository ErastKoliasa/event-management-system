'use client';

import { useRecommendations } from '@/shared/hooks/use-events';
import { RecommendationList } from '@/shared/ui/organisms/RecommendationList/RecommendationList';

interface RecommendationsWidgetProps {
  eventId: string;
}

export function RecommendationsWidget({ eventId }: RecommendationsWidgetProps) {
  const { data, isLoading, isError, error } = useRecommendations(eventId);
  return (
    <RecommendationList
      recommendations={data}
      isLoading={isLoading}
      isError={isError}
      errorMessage={error?.message}
    />
  );
}
