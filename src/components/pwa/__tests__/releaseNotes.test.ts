import { describe, expect, it } from 'vitest'
import { isReleaseNotes, latestReleaseNoteId, localize, newerThan, type ReleaseNote } from '../releaseNotes'

const note = (id: number, es = `note ${id}`): ReleaseNote => ({
  id,
  date: '2026-12-08',
  items: [{ es, fr: `fr ${id}` }],
})

describe('releaseNotes', () => {
  it('accepts well-formed notes and rejects malformed ones', () => {
    expect(isReleaseNotes([note(1)])).toBe(true)
    expect(isReleaseNotes([{ id: '1', date: 'x', items: [] }])).toBe(false)
    expect(isReleaseNotes([{ id: 1, date: 'x', items: [{ fr: 'no es' }] }])).toBe(false)
    expect(isReleaseNotes({})).toBe(false)
  })

  it('returns only newer, non-empty notes, newest first', () => {
    const notes = [note(1), note(3), { ...note(4), items: [] }, note(2)]
    expect(newerThan(notes, 1).map((n) => n.id)).toEqual([3, 2])
    expect(newerThan(notes, 3)).toEqual([])
  })

  it('computes the latest id', () => {
    expect(latestReleaseNoteId([note(2), note(5)])).toBe(5)
    expect(latestReleaseNoteId([])).toBe(0)
  })

  it('localizes with Spanish as fallback', () => {
    const text = { es: 'hola', fr: 'bonjour' }
    expect(localize(text, 'fr-FR')).toBe('bonjour')
    expect(localize(text, 'wo')).toBe('hola')
    expect(localize(text, 'en')).toBe('hola')
  })
})
