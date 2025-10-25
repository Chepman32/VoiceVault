import RNFS from 'react-native-fs';

export class FileStorageService {
  private static readonly BASE_DIR = `${RNFS.DocumentDirectoryPath}/Recordings`;
  private static readonly WAVEFORM_CACHE_DIR = `${RNFS.CachesDirectoryPath}/Waveforms`;

  static async initialize() {
    // Create base directories
    await this.ensureDirectoryExists(this.BASE_DIR);
    await this.ensureDirectoryExists(this.WAVEFORM_CACHE_DIR);
  }

  static async ensureDirectoryExists(path: string): Promise<void> {
    const exists = await RNFS.exists(path);
    if (!exists) {
      await RNFS.mkdir(path);
    }
  }

  static async getRecordingPath(filename: string): Promise<string> {
    const dateFolder = this.getDateFolder();
    const folderPath = `${this.BASE_DIR}/${dateFolder}`;
    await this.ensureDirectoryExists(folderPath);
    return `${folderPath}/${filename}`;
  }

  static async deleteFile(filePath: string): Promise<void> {
    const exists = await RNFS.exists(filePath);
    if (exists) {
      await RNFS.unlink(filePath);
    }
  }

  static async getFileSize(filePath: string): Promise<number> {
    const stat = await RNFS.stat(filePath);
    return stat.size;
  }

  static async fileExists(filePath: string): Promise<boolean> {
    return await RNFS.exists(filePath);
  }

  static async copyFile(source: string, destination: string): Promise<void> {
    await RNFS.copyFile(source, destination);
  }

  static async moveFile(source: string, destination: string): Promise<void> {
    await RNFS.moveFile(source, destination);
  }

  static async getTotalStorageUsed(): Promise<number> {
    let totalSize = 0;

    const walk = async (dir: string) => {
      const items = await RNFS.readDir(dir);

      for (const item of items) {
        if (item.isDirectory()) {
          await walk(item.path);
        } else {
          totalSize += item.size;
        }
      }
    };

    await walk(this.BASE_DIR);
    return totalSize;
  }

  static async cleanupOldFiles(daysOld: number): Promise<number> {
    let deletedCount = 0;
    const cutoffTime = Date.now() - daysOld * 24 * 60 * 60 * 1000;

    const walk = async (dir: string) => {
      const items = await RNFS.readDir(dir);

      for (const item of items) {
        if (item.isDirectory()) {
          await walk(item.path);
        } else {
          const stat = await RNFS.stat(item.path);
          if (new Date(stat.mtime).getTime() < cutoffTime) {
            await RNFS.unlink(item.path);
            deletedCount++;
          }
        }
      }
    };

    await walk(this.BASE_DIR);
    return deletedCount;
  }

  private static getDateFolder(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    return `${year}-${month}`;
  }

  static async saveWaveformCache(recordingId: string, waveformData: number[]): Promise<void> {
    const filePath = `${this.WAVEFORM_CACHE_DIR}/${recordingId}.json`;
    await RNFS.writeFile(filePath, JSON.stringify(waveformData), 'utf8');
  }

  static async loadWaveformCache(recordingId: string): Promise<number[] | null> {
    try {
      const filePath = `${this.WAVEFORM_CACHE_DIR}/${recordingId}.json`;
      const exists = await RNFS.exists(filePath);
      if (!exists) return null;

      const content = await RNFS.readFile(filePath, 'utf8');
      return JSON.parse(content);
    } catch (error) {
      console.error('Error loading waveform cache:', error);
      return null;
    }
  }

  static async clearWaveformCache(): Promise<void> {
    const items = await RNFS.readDir(this.WAVEFORM_CACHE_DIR);
    for (const item of items) {
      await RNFS.unlink(item.path);
    }
  }
}
