function messageFromValue(value: unknown): string | null {
  if (typeof value === 'string' && value.trim()) return value;
  if (Array.isArray(value)) {
    const parts = value.filter((item): item is string => typeof item === 'string');
    return parts.length ? parts.join('. ') : null;
  }
  if (value && typeof value === 'object' && 'message' in value) {
    return messageFromValue((value as { message: unknown }).message);
  }
  return null;
}

/** Extracts a user-facing message from an API error response body. */
export function extractApiErrorMessage(data: unknown): string {
  if (typeof data === 'string' && data.trim()) return data;

  if (data && typeof data === 'object') {
    const body = data as Record<string, unknown>;
    const fromMessage = messageFromValue(body.message);
    if (fromMessage) return fromMessage;

    if (typeof body.error === 'string' && body.error.trim()) {
      return body.error;
    }
  }

  return 'An unexpected error occurred';
}

export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'string') return error;
  return 'An unexpected error occurred';
}
