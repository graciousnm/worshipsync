import { describe, expect, it } from 'vitest'
import {
  canManageSongs,
  filterSongs,
  getSongsForWorkspace,
  sortSongs,
} from './songLibrary'

describe('song library service', () => {
  it('keeps songs scoped to the selected workspace', () => {
    const teamSongs = getSongsForWorkspace('ws-team-01')
    const personalSongs = getSongsForWorkspace('ws-personal')

    expect(teamSongs.every((song) => song.workspaceId === 'ws-team-01')).toBe(true)
    expect(personalSongs.every((song) => song.workspaceId === 'ws-personal')).toBe(true)
    expect(teamSongs.map((song) => song.id)).not.toEqual(personalSongs.map((song) => song.id))
  })

  it('filters by title or artist without case sensitivity', () => {
    const songs = getSongsForWorkspace('ws-team-01')

    expect(filterSongs(songs, 'newton').map((song) => song.id)).toEqual(['s-01'])
    expect(filterSongs(songs, 'AMAZING').map((song) => song.id)).toEqual(['s-01'])
    expect(filterSongs(songs, 'not found')).toEqual([])
  })

  it('sorts songs alphabetically in either direction', () => {
    const songs = getSongsForWorkspace('ws-team-01')

    expect(sortSongs(songs, 'asc')[0]?.title).toBe('Amazing Grace')
    expect(sortSongs(songs, 'desc')[0]?.title).toBe('Song of Thanks (demo)')
  })

  it('allows song management for personal workspaces and authorized team roles only', () => {
    expect(canManageSongs('ws-personal', 'Member')).toBe(true)
    expect(canManageSongs('ws-team-01', 'Admin')).toBe(true)
    expect(canManageSongs('ws-team-01', 'Moderator')).toBe(true)
    expect(canManageSongs('ws-team-01', 'Member')).toBe(false)
  })
})
