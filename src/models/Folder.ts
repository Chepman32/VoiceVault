export interface Folder {
  id: string;
  name: string;
  color: string;
  icon: string;
  sortOrder: number;
  createdAt: Date;
  isDefault: boolean;
  recordingCount?: number;
}

export interface FolderInput {
  name: string;
  color: string;
  icon: string;
}
