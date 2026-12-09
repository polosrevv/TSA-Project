// Every call to the backend goes through this folder. Screens never call fetch() directly,
// so the API's address, error handling and (later) auth tokens live in one place.

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}${path}`)
  if (!res.ok) {
    throw new Error(`GET ${path} failed: ${res.status}`)
  }
  return (await res.json()) as T
}

// Must match HealthResponse in backend/app/main.py
export type HealthResponse = {
  status: string
  version: string
}

export const getHealth = () => apiGet<HealthResponse>('/health')
