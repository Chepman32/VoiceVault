import { useState, useEffect } from 'react';
import {
  requestMicrophonePermission,
  checkMicrophonePermission,
} from '../utils/permissions';

export const usePermissions = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    checkPermission();
  }, []);

  const checkPermission = async () => {
    setIsChecking(true);
    const granted = await checkMicrophonePermission();
    setHasPermission(granted);
    setIsChecking(false);
  };

  const requestPermission = async (): Promise<boolean> => {
    const granted = await requestMicrophonePermission();
    setHasPermission(granted);
    return granted;
  };

  return {
    hasPermission,
    isChecking,
    checkPermission,
    requestPermission,
  };
};
