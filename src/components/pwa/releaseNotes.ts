export type Language = 'es' | 'fr' | 'wo'

/** User-facing text. Spanish is mandatory and used as the fallback. */
export type LocalizedText = { es: string } & Partial<Record<Exclude<Language, 'es'>, string>>

export interface ReleaseNote {
  id: number
  date: string
  items: LocalizedText[]
}

export const RELEASE_NOTES_URL = '/release-notes.json'

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const isOptionalString = (value: unknown): boolean =>
  value === undefined || typeof value === 'string'

const isLocalizedText = (value: unknown): value is LocalizedText =>
  isRecord(value) &&
  typeof value.es === 'string' &&
  isOptionalString(value.fr) &&
  isOptionalString(value.wo)

const isReleaseNote = (value: unknown): value is ReleaseNote =>
  isRecord(value) &&
  Number.isInteger(value.id) &&
  typeof value.date === 'string' &&
  Array.isArray(value.items) &&
  value.items.every(isLocalizedText)

export const isReleaseNotes = (value: unknown): value is ReleaseNote[] =>
  Array.isArray(value) && value.every(isReleaseNote)

/** Latest id in a list of notes, or 0 when there are none. */
export const latestReleaseNoteId = (notes: ReleaseNote[]): number =>
  notes.reduce((max, note) => Math.max(max, note.id), 0)

/** Notes newer than `sinceId`, newest first, skipping empty entries. */
export const newerThan = (notes: ReleaseNote[], sinceId: number): ReleaseNote[] =>
  notes.filter((note) => note.id > sinceId && note.items.length > 0).sort((a, b) => b.id - a.id)

/** Text in the requested language, falling back to Spanish. */
export const localize = (text: LocalizedText, language: string): string => {
  const code = language.slice(0, 2)
  if (code === 'fr' || code === 'wo') {
    return text[code] ?? text.es
  }
  return text.es
}

/**
 * Fetches the release notes published with the deployed version and returns
 * the ones this bundle does not know about yet. Never throws: on any failure
 * it returns an empty list, so the update notice keeps working without notes.
 */
export const fetchNewReleaseNotes = async (sinceId: number): Promise<ReleaseNote[]> => {
  try {
    const response = await fetch(RELEASE_NOTES_URL, { cache: 'no-store' })
    if (!response.ok) return []
    const data: unknown = await response.json()
    return isReleaseNotes(data) ? newerThan(data, sinceId) : []
  } catch {
    return []
  }
}
