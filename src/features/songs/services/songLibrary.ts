import type { Song, SongSort, Workspace, WorkspaceRole } from '../types'

const workspaces: Workspace[] = [
  { id: 'ws-team-01', name: 'Worship Team', type: 'team', role: 'Admin' },
  { id: 'ws-team-02', name: 'Community Worship Team', type: 'team', role: 'Member' },
  { id: 'ws-personal', name: 'Personal library', type: 'personal', role: 'Admin' },
]

const songs: Song[] = [
  { id: 's-01', workspaceId: 'ws-team-01', title: 'Amazing Grace', artist: 'John Newton', key: 'G' },
  { id: 's-02', workspaceId: 'ws-team-01', title: 'Here I Am to Worship', artist: 'Tim Hughes', key: 'E' },
  { id: 's-03', workspaceId: 'ws-team-01', title: 'How Great Thou Art', artist: 'Stuart K. Hine', key: 'G' },
  { id: 's-04', workspaceId: 'ws-team-01', title: 'Blessed Assurance', artist: 'Fanny Crosby', key: 'D' },
  { id: 's-05', workspaceId: 'ws-team-01', title: 'Great Is Thy Faithfulness', artist: 'Thomas Chisholm', key: 'C' },
  { id: 's-06', workspaceId: 'ws-team-01', title: 'Holy, Holy, Holy', artist: 'Reginald Heber', key: 'D' },
  { id: 's-09', workspaceId: 'ws-team-01', title: 'Morning Praise (demo)', key: 'D' },
  { id: 's-10', workspaceId: 'ws-team-01', title: 'Song of Thanks (demo)', key: 'C' },
  { id: 's-07', workspaceId: 'ws-personal', title: 'Amazing Grace', key: 'C' },
  { id: 's-08', workspaceId: 'ws-team-02', title: 'Morning Praise (demo)', key: 'E' },
]

export function getWorkspaces(): Workspace[] {
  return workspaces.map((workspace) => ({ ...workspace }))
}

export function getSongsForWorkspace(workspaceId: string): Song[] {
  return songs
    .filter((song) => song.workspaceId === workspaceId)
    .map((song) => ({ ...song }))
}

export function filterSongs(items: Song[], query: string): Song[] {
  const normalizedQuery = query.trim().toLocaleLowerCase()

  if (!normalizedQuery) {
    return items
  }

  return items.filter((song) =>
    [song.title, song.artist].some((value) => value?.toLocaleLowerCase().includes(normalizedQuery)),
  )
}

export function sortSongs(items: Song[], direction: SongSort): Song[] {
  return [...items].sort((first, second) => {
    const comparison = first.title.localeCompare(second.title, undefined, { sensitivity: 'base' })
    return direction === 'asc' ? comparison : -comparison
  })
}

export function canManageSongs(workspace: Workspace | string, role?: WorkspaceRole): boolean {
  const workspaceType = typeof workspace === 'string'
    ? workspaces.find((item) => item.id === workspace)?.type
    : workspace.type
  const workspaceRole = typeof workspace === 'string'
    ? role ?? workspaces.find((item) => item.id === workspace)?.role
    : workspace.role

  return workspaceType === 'personal' || workspaceRole === 'Admin' || workspaceRole === 'Moderator'
}
