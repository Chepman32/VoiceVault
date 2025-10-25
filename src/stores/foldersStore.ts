import { create } from 'zustand';
import { Folder, FolderInput } from '../models/Folder';
import { DatabaseService } from '../services/storage/DatabaseService';

interface FoldersStore {
  folders: Folder[];
  isLoading: boolean;

  // Actions
  loadFolders: () => Promise<void>;
  createFolder: (folder: FolderInput) => Promise<Folder>;
  deleteFolder: (id: string) => Promise<void>;
  updateFolder: (id: string, updates: Partial<Folder>) => Promise<void>;
}

export const useFoldersStore = create<FoldersStore>((set, get) => ({
  folders: [],
  isLoading: false,

  loadFolders: async () => {
    set({ isLoading: true });
    try {
      const folders = await DatabaseService.getAllFolders();
      set({ folders, isLoading: false });
    } catch (error) {
      console.error('Error loading folders:', error);
      set({ isLoading: false });
    }
  },

  createFolder: async (folder: FolderInput) => {
    try {
      const newFolder = await DatabaseService.createFolder(folder);
      set(state => ({
        folders: [...state.folders, newFolder],
      }));
      return newFolder;
    } catch (error) {
      console.error('Error creating folder:', error);
      throw error;
    }
  },

  deleteFolder: async (id: string) => {
    try {
      await DatabaseService.deleteFolder(id);
      set(state => ({
        folders: state.folders.filter(f => f.id !== id),
      }));
    } catch (error) {
      console.error('Error deleting folder:', error);
    }
  },

  updateFolder: async (id: string, updates: Partial<Folder>) => {
    set(state => ({
      folders: state.folders.map(f => (f.id === id ? { ...f, ...updates } : f)),
    }));
  },
}));
