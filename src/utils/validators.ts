/**
 * Validate recording title
 */
export const isValidRecordingTitle = (title: string): boolean => {
  if (!title || title.trim().length === 0) {
    return false;
  }

  if (title.length > 100) {
    return false;
  }

  // Check for invalid characters
  const invalidChars = /[<>:"/\\|?*]/;
  return !invalidChars.test(title);
};

/**
 * Validate folder name
 */
export const isValidFolderName = (name: string): boolean => {
  if (!name || name.trim().length === 0) {
    return false;
  }

  if (name.length > 50) {
    return false;
  }

  const invalidChars = /[<>:"/\\|?*]/;
  return !invalidChars.test(name);
};

/**
 * Validate email
 */
export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Sanitize filename
 */
export const sanitizeFilename = (filename: string): string => {
  return filename.replace(/[<>:"/\\|?*]/g, '_');
};

/**
 * Validate duration range
 */
export const isValidDurationRange = (min: number | null, max: number | null): boolean => {
  if (min === null && max === null) {
    return true;
  }

  if (min !== null && min < 0) {
    return false;
  }

  if (max !== null && max < 0) {
    return false;
  }

  if (min !== null && max !== null && min > max) {
    return false;
  }

  return true;
};
