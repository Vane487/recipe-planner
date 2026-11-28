const apiUrl = import.meta.env.VITE_MEAL_API_URL ?? 'https://www.themealdb.com/api/json/v1/1'

export async function getJson<T>(path: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(`${apiUrl}${path}`, { signal })

  if (!response.ok) {
    throw new Error('Не вдалося отримати дані з API.')
  }

  return response.json() as Promise<T>
}
