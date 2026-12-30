import type {
  BlueprintRecord,
  BlueprintStatus,
  CatalogResponse,
  CurrencyCode,
  EstimateResult,
  ScopeInput,
} from '../types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers ?? {}),
    },
    ...options,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(body.error ?? `Request failed (${response.status})`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  getHealth: () =>
    request<{
      status: string;
      mongodb: { connected: boolean; database: string | null };
    }>('/api/health'),
  getCatalog: () => request<CatalogResponse>('/api/catalog'),
  calculateEstimate: (scope: ScopeInput) =>
    request<EstimateResult>('/api/estimate', {
      method: 'POST',
      body: JSON.stringify(scope),
    }),
  listBlueprints: () => request<BlueprintRecord[]>('/api/blueprints'),
  submitBlueprint: (payload: {
    currencyPreference: CurrencyCode;
    scope: ScopeInput;
    lead: BlueprintRecord['lead'];
  }) =>
    request<BlueprintRecord>('/api/blueprints', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateBlueprint: (id: string, patch: { status?: BlueprintStatus; internalNote?: string }) =>
    request<BlueprintRecord>(`/api/blueprints/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: JSON.stringify(patch),
    }),
  deleteBlueprint: (id: string) =>
    request<void>(`/api/blueprints/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    }),
  submitContact: (payload: {
    fullName: string;
    email: string;
    company?: string;
    topic: string;
    message: string;
  }) =>
    request<{ id: string; createdAt: string }>('/api/contacts', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  submitApplication: (payload: {
    fullName: string;
    email: string;
    roleTitle: string;
    track: string;
    portfolioUrl?: string;
    note?: string;
  }) =>
    request<{ id: string; createdAt: string }>('/api/applications', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  subscribeNewsletter: (email: string) =>
    request<{ email: string; alreadySubscribed: boolean }>('/api/newsletter', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
};
