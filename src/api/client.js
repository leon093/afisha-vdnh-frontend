const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');
const REQUEST_TIMEOUT = 10_000;

export class ApiError extends Error {
  constructor(message, status = 0, errors = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.errors = errors;
  }
}

async function request(path, { signal } = {}) {
  let response;
  const timeoutController = new AbortController();
  const timer = setTimeout(() => timeoutController.abort(), REQUEST_TIMEOUT);
  const onAbort = () => timeoutController.abort();

  signal?.addEventListener('abort', onAbort, { once: true });

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      signal: timeoutController.signal,
      headers: { Accept: 'application/json' },
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      if (signal?.aborted) {
        throw error;
      }

      throw new ApiError('Сервер не ответил за 10 секунд. Попробуйте позже.');
    }

    throw new ApiError('Не удалось связаться с сервером. Проверьте подключение и попробуйте ещё раз.');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onAbort);
  }

  let payload = null;

  try {
    payload = await response.json();
  } catch {
    // The API may return an empty body for some errors.
  }

  if (!response.ok) {
    throw new ApiError(
      payload?.message || 'Не удалось загрузить данные афиши.',
      response.status,
      payload?.errors ?? null,
    );
  }

  return payload;
}

export function fetchEvents({
  categories = [],
  dateFrom = '',
  dateTo = '',
  page = 1,
  perPage = 12,
  signal,
} = {}) {
  const params = new URLSearchParams();

  categories.forEach((slug) => params.append('categories[]', slug));

  if (dateFrom) {
    params.set('date_from', dateFrom);
  }

  if (dateTo) {
    params.set('date_to', dateTo);
  }

  params.set('page', String(page));
  params.set('per_page', String(perPage));

  return request(`/events?${params.toString()}`, { signal });
}

export function fetchCategories({ signal } = {}) {
  return request('/categories', { signal });
}

export function fetchEvent(slug, { signal } = {}) {
  return request(`/events/${encodeURIComponent(slug)}`, { signal });
}
