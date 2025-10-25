import { create } from 'zustand';
import { Recording } from '../models/Recording';
import { DatabaseService } from '../services/storage/DatabaseService';
import { FileStorageService } from '../services/storage/FileStorageService';

interface RecordingsStore {
  recordings: Recording[];
  isLoading: boolean;
  selectedFolderId: string | null;
  sortBy: 'date-desc' | 'date-asc' | 'duration-desc' | 'duration-asc' | 'title-asc' | 'title-desc';

  // Actions
  loadRecordings: (folderId?: string) => Promise<void>;
  addRecording: (recording: Recording) => void;
  updateRecording: (id: string, updates: Partial<Recording>) => Promise<void>;
  deleteRecording: (id: string, permanent?: boolean) => Promise<void>;
  toggleFavorite: (id: string) => Promise<void>;
  searchRecordings: (query: string) => Promise<Recording[]>;
  setSelectedFolder: (folderId: string | null) => void;
  setSortBy: (sortBy: RecordingsStore['sortBy']) => void;
  refreshRecordings: () => Promise<void>;
}

export const useRecordingsStore = create<RecordingsStore>((set, get) => ({
  recordings: [],
  isLoading: false,
  selectedFolderId: null,
  sortBy: 'date-desc',

  loadRecordings: async (folderId?: string) => {
    set({ isLoading: true });
    try {
      const recordings = await DatabaseService.getAllRecordings({
        folderId: folderId || get().selectedFolderId || undefined,
      });
      set({ recordings, isLoading: false });
    } catch (error) {
      console.error('Error loading recordings:', error);
      set({ isLoading: false });
    }
  },

  addRecording: (recording: Recording) => {
    set(state => ({
      recordings: [recording, ...state.recordings],
    }));
  },

  updateRecording: async (id: string, updates: Partial<Recording>) => {
    try {
      await DatabaseService.updateRecording(id, updates);
      set(state => ({
        recordings: state.recordings.map(r => (r.id === id ? { ...r, ...updates } : r)),
      }));
    } catch (error) {
      console.error('Error updating recording:', error);
    }
  },

  deleteRecording: async (id: string, permanent: boolean = false) => {
    try {
      const recording = get().recordings.find(r => r.id === id);
      if (recording && permanent) {
        await FileStorageService.deleteFile(recording.filename);
      }
      await DatabaseService.deleteRecording(id, permanent);
      set(state => ({
        recordings: state.recordings.filter(r => r.id !== id),
      }));
    } catch (error) {
      console.error('Error deleting recording:', error);
    }
  },

  toggleFavorite: async (id: string) => {
    const recording = get().recordings.find(r => r.id === id);
    if (recording) {
      await get().updateRecording(id, { isFavorite: !recording.isFavorite });
    }
  },

  searchRecordings: async (query: string) => {
    try {
      return await DatabaseService.searchRecordings(query);
    } catch (error) {
      console.error('Error searching recordings:', error);
      return [];
    }
  },

  setSelectedFolder: (folderId: string | null) => {
    set({ selectedFolderId: folderId });
    get().loadRecordings(folderId || undefined);
  },

  setSortBy: (sortBy: RecordingsStore['sortBy']) => {
    set({ sortBy });
    // Re-sort recordings
    const recordings = [...get().recordings];
    recordings.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return b.createdAt.getTime() - a.createdAt.getTime();
        case 'date-asc':
          return a.createdAt.getTime() - b.createdAt.getTime();
        case 'duration-desc':
          return b.duration - a.duration;
        case 'duration-asc':
          return a.duration - b.duration;
        case 'title-asc':
          return a.title.localeCompare(b.title);
        case 'title-desc':
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });
    set({ recordings });
  },

  refreshRecordings: async () => {
    await get().loadRecordings();
  },
}));
