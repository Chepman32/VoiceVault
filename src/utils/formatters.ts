import { format, formatDistance, formatDuration, intervalToDuration } from 'date-fns';

/**
 * Format duration in seconds to HH:MM:SS or MM:SS format
 */
export const formatDurationTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  return `${minutes}:${secs.toString().padStart(2, '0')}`;
};

/**
 * Format duration in seconds to human-readable format (e.g., "2m 30s")
 */
export const formatDurationHuman = (seconds: number): string => {
  const duration = intervalToDuration({ start: 0, end: seconds * 1000 });

  const parts: string[] = [];

  if (duration.hours) {
    parts.push(`${duration.hours}h`);
  }
  if (duration.minutes) {
    parts.push(`${duration.minutes}m`);
  }
  if (duration.seconds || parts.length === 0) {
    parts.push(`${duration.seconds || 0}s`);
  }

  return parts.join(' ');
};

/**
 * Format file size in bytes to human-readable format
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';

  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
};

/**
 * Format date to display format
 */
export const formatDate = (date: Date): string => {
  return format(date, 'MMM d, yyyy');
};

/**
 * Format date with time
 */
export const formatDateTime = (date: Date): string => {
  return format(date, 'MMM d, yyyy h:mm a');
};

/**
 * Format date relative to now (e.g., "2 hours ago")
 */
export const formatRelativeDate = (date: Date): string => {
  return formatDistance(date, new Date(), { addSuffix: true });
};

/**
 * Format time only
 */
export const formatTime = (date: Date): string => {
  return format(date, 'h:mm a');
};

/**
 * Format recording title based on pattern
 */
export const formatRecordingTitle = (pattern: string, number: number): string => {
  const now = new Date();
  const datetime = format(now, 'yyyy-MM-dd_HH-mm-ss');

  return pattern
    .replace('{datetime}', datetime)
    .replace('{number}', number.toString().padStart(3, '0'))
    .replace('{date}', format(now, 'yyyy-MM-dd'))
    .replace('{time}', format(now, 'HH-mm-ss'));
};

/**
 * Format sample rate
 */
export const formatSampleRate = (sampleRate: number): string => {
  if (sampleRate >= 1000) {
    return `${(sampleRate / 1000).toFixed(1)} kHz`;
  }
  return `${sampleRate} Hz`;
};

/**
 * Format quality preset name
 */
export const formatQualityName = (quality: string): string => {
  const map: Record<string, string> = {
    low: 'Low Quality',
    standard: 'Standard Quality',
    high: 'High Quality',
    lossless: 'Lossless',
  };
  return map[quality] || quality;
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
};

/**
 * Format percentage
 */
export const formatPercentage = (value: number, total: number): string => {
  if (total === 0) return '0%';
  return `${Math.round((value / total) * 100)}%`;
};
