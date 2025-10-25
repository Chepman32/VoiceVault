import SQLite from 'react-native-sqlite-storage';
import { Recording, RecordingInput, RecordingStats } from '../../models/Recording';
import { Folder, FolderInput } from '../../models/Folder';
import uuid from 'react-native-uuid';

SQLite.enablePromise(true);

export class DatabaseService {
  private static db: SQLite.SQLiteDatabase;

  static async initialize() {
    this.db = await SQLite.openDatabase({
      name: 'voicevault.db',
      location: 'default',
    });

    await this.createTables();
    await this.createDefaultFolders();
  }

  private static async createTables() {
    await this.db.executeSql(`
      CREATE TABLE IF NOT EXISTS recordings (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        filename TEXT NOT NULL,
        duration REAL NOT NULL,
        file_size INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL,
        folder_id TEXT,
        is_favorite INTEGER DEFAULT 0,
        quality_preset TEXT NOT NULL,
        sample_rate INTEGER NOT NULL,
        format TEXT NOT NULL,
        waveform_data TEXT,
        playback_position REAL DEFAULT 0,
        play_count INTEGER DEFAULT 0,
        last_played_at INTEGER,
        is_deleted INTEGER DEFAULT 0,
        deleted_at INTEGER,
        FOREIGN KEY (folder_id) REFERENCES folders(id) ON DELETE SET NULL
      );
    `);

    await this.db.executeSql(`
      CREATE TABLE IF NOT EXISTS folders (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        color TEXT NOT NULL,
        icon TEXT NOT NULL,
        sort_order INTEGER NOT NULL,
        created_at INTEGER NOT NULL,
        is_default INTEGER DEFAULT 0
      );
    `);

    await this.db.executeSql(`
      CREATE TABLE IF NOT EXISTS tags (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL UNIQUE,
        color TEXT NOT NULL
      );
    `);

    await this.db.executeSql(`
      CREATE TABLE IF NOT EXISTS recording_tags (
        recording_id TEXT NOT NULL,
        tag_id TEXT NOT NULL,
        PRIMARY KEY (recording_id, tag_id),
        FOREIGN KEY (recording_id) REFERENCES recordings(id) ON DELETE CASCADE,
        FOREIGN KEY (tag_id) REFERENCES tags(id) ON DELETE CASCADE
      );
    `);

    // Indexes for performance
    await this.db.executeSql(`
      CREATE INDEX IF NOT EXISTS idx_recordings_created_at ON recordings(created_at DESC);
    `);
    await this.db.executeSql(`
      CREATE INDEX IF NOT EXISTS idx_recordings_folder ON recordings(folder_id);
    `);
    await this.db.executeSql(`
      CREATE INDEX IF NOT EXISTS idx_recordings_favorite ON recordings(is_favorite);
    `);
    await this.db.executeSql(`
      CREATE INDEX IF NOT EXISTS idx_recordings_deleted ON recordings(is_deleted);
    `);
  }

  private static async createDefaultFolders() {
    const folders = [
      {
        id: 'all-recordings',
        name: 'All Recordings',
        color: '#00D9FF',
        icon: 'mic',
        sort_order: 0,
        is_default: 1,
      },
      {
        id: 'favorites',
        name: 'Favorites',
        color: '#FFB74D',
        icon: 'heart',
        sort_order: 1,
        is_default: 1,
      },
    ];

    for (const folder of folders) {
      await this.db.executeSql(
        `
        INSERT OR IGNORE INTO folders (id, name, color, icon, sort_order, created_at, is_default)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `,
        [
          folder.id,
          folder.name,
          folder.color,
          folder.icon,
          folder.sort_order,
          Date.now(),
          folder.is_default,
        ]
      );
    }
  }

  // CRUD Operations
  static async createRecording(recording: RecordingInput): Promise<Recording> {
    const id = uuid.v4() as string;
    const now = Date.now();

    await this.db.executeSql(
      `
      INSERT INTO recordings (
        id, title, filename, duration, file_size, created_at, updated_at,
        folder_id, quality_preset, sample_rate, format
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
      [
        id,
        recording.title,
        recording.filename,
        recording.duration,
        recording.fileSize,
        now,
        now,
        recording.folderId || null,
        recording.qualityPreset,
        recording.sampleRate,
        recording.format,
      ]
    );

    return (await this.getRecording(id))!;
  }

  static async getRecording(id: string): Promise<Recording | null> {
    const [result] = await this.db.executeSql(
      'SELECT * FROM recordings WHERE id = ? AND is_deleted = 0',
      [id]
    );

    if (result.rows.length === 0) return null;
    return this.mapRowToRecording(result.rows.item(0));
  }

  static async getAllRecordings(options?: {
    folderId?: string;
    onlyFavorites?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<Recording[]> {
    let query = 'SELECT * FROM recordings WHERE is_deleted = 0';
    const params: any[] = [];

    if (options?.folderId && options.folderId !== 'all-recordings') {
      if (options.folderId === 'favorites') {
        query += ' AND is_favorite = 1';
      } else {
        query += ' AND folder_id = ?';
        params.push(options.folderId);
      }
    }

    if (options?.onlyFavorites) {
      query += ' AND is_favorite = 1';
    }

    query += ' ORDER BY created_at DESC';

    if (options?.limit) {
      query += ' LIMIT ? OFFSET ?';
      params.push(options.limit, options.offset || 0);
    }

    const [result] = await this.db.executeSql(query, params);
    const recordings: Recording[] = [];

    for (let i = 0; i < result.rows.length; i++) {
      recordings.push(this.mapRowToRecording(result.rows.item(i)));
    }

    return recordings;
  }

  static async updateRecording(id: string, updates: Partial<Recording>): Promise<void> {
    const sets: string[] = [];
    const params: any[] = [];

    Object.entries(updates).forEach(([key, value]) => {
      const snakeKey = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
      sets.push(`${snakeKey} = ?`);
      params.push(value);
    });

    params.push(Date.now()); // updated_at
    params.push(id);

    await this.db.executeSql(
      `
      UPDATE recordings
      SET ${sets.join(', ')}, updated_at = ?
      WHERE id = ?
    `,
      params
    );
  }

  static async deleteRecording(id: string, permanent: boolean = false): Promise<void> {
    if (permanent) {
      await this.db.executeSql('DELETE FROM recordings WHERE id = ?', [id]);
    } else {
      await this.db.executeSql(
        `
        UPDATE recordings
        SET is_deleted = 1, deleted_at = ?
        WHERE id = ?
      `,
        [Date.now(), id]
      );
    }
  }

  static async searchRecordings(query: string): Promise<Recording[]> {
    const [result] = await this.db.executeSql(
      `
      SELECT * FROM recordings
      WHERE is_deleted = 0
      AND (title LIKE ? OR filename LIKE ?)
      ORDER BY created_at DESC
    `,
      [`%${query}%`, `%${query}%`]
    );

    const recordings: Recording[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      recordings.push(this.mapRowToRecording(result.rows.item(i)));
    }

    return recordings;
  }

  // Folder operations
  static async createFolder(folder: FolderInput): Promise<Folder> {
    const id = uuid.v4() as string;
    const maxOrder = await this.getMaxFolderOrder();

    await this.db.executeSql(
      `
      INSERT INTO folders (id, name, color, icon, sort_order, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `,
      [id, folder.name, folder.color, folder.icon, maxOrder + 1, Date.now()]
    );

    return (await this.getFolder(id))!;
  }

  static async getFolder(id: string): Promise<Folder | null> {
    const [result] = await this.db.executeSql('SELECT * FROM folders WHERE id = ?', [id]);

    if (result.rows.length === 0) return null;
    return this.mapRowToFolder(result.rows.item(0));
  }

  static async getAllFolders(): Promise<Folder[]> {
    const [result] = await this.db.executeSql('SELECT * FROM folders ORDER BY sort_order ASC');

    const folders: Folder[] = [];
    for (let i = 0; i < result.rows.length; i++) {
      folders.push(this.mapRowToFolder(result.rows.item(i)));
    }

    return folders;
  }

  static async deleteFolder(id: string): Promise<void> {
    await this.db.executeSql('DELETE FROM folders WHERE id = ? AND is_default = 0', [id]);
  }

  private static async getMaxFolderOrder(): Promise<number> {
    const [result] = await this.db.executeSql('SELECT MAX(sort_order) as max_order FROM folders');
    return result.rows.item(0).max_order || 0;
  }

  // Stats
  static async getRecordingStats(): Promise<RecordingStats> {
    const [countResult] = await this.db.executeSql(
      'SELECT COUNT(*) as count FROM recordings WHERE is_deleted = 0'
    );

    const [durationResult] = await this.db.executeSql(
      'SELECT SUM(duration) as total FROM recordings WHERE is_deleted = 0'
    );

    const [sizeResult] = await this.db.executeSql(
      'SELECT SUM(file_size) as total FROM recordings WHERE is_deleted = 0'
    );

    return {
      totalCount: countResult.rows.item(0).count,
      totalDuration: durationResult.rows.item(0).total || 0,
      totalSize: sizeResult.rows.item(0).total || 0,
    };
  }

  private static mapRowToRecording(row: any): Recording {
    return {
      id: row.id,
      title: row.title,
      filename: row.filename,
      duration: row.duration,
      fileSize: row.file_size,
      createdAt: new Date(row.created_at),
      updatedAt: new Date(row.updated_at),
      folderId: row.folder_id,
      isFavorite: Boolean(row.is_favorite),
      qualityPreset: row.quality_preset,
      sampleRate: row.sample_rate,
      format: row.format,
      waveformData: row.waveform_data ? JSON.parse(row.waveform_data) : null,
      playbackPosition: row.playback_position,
      playCount: row.play_count,
      lastPlayedAt: row.last_played_at ? new Date(row.last_played_at) : null,
    };
  }

  private static mapRowToFolder(row: any): Folder {
    return {
      id: row.id,
      name: row.name,
      color: row.color,
      icon: row.icon,
      sortOrder: row.sort_order,
      createdAt: new Date(row.created_at),
      isDefault: Boolean(row.is_default),
    };
  }
}
