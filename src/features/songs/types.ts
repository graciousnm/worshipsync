export type WorkspaceRole = 'Admin' | 'Moderator' | 'Member'

export type WorkspaceType = 'personal' | 'team'

export interface Workspace {
  id: string
  name: string
  type: WorkspaceType
  role: WorkspaceRole
}

export interface Song {
  id: string
  workspaceId: string
  title: string
  artist?: string
  key: string
}

export type SongSort = 'asc' | 'desc'
