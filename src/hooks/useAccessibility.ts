import { useEffect, useCallback } from 'react';

interface KeyboardShortcuts {
  onRefresh?: () => void;
  onFilter?: () => void;
  onExport?: () => void;
  onSettings?: () => void;
}

export const useKeyboardShortcuts = (shortcuts: KeyboardShortcuts) => {
  const handleKeyPress = useCallback((event: KeyboardEvent) => {
    // Only trigger if Ctrl/Cmd is pressed
    if (!(event.metaKey || event.ctrlKey)) return;

    switch (event.key) {
      case 'r':
        event.preventDefault();
        shortcuts.onRefresh?.();
        break;
      case 'f':
        event.preventDefault();
        shortcuts.onFilter?.();
        break;
      case 'e':
        event.preventDefault();
        shortcuts.onExport?.();
        break;
      case ',':
        event.preventDefault();
        shortcuts.onSettings?.();
        break;
      default:
        break;
    }
  }, [shortcuts]);

  useEffect(() => {
    document.addEventListener('keydown', handleKeyPress);
    return () => {
      document.removeEventListener('keydown', handleKeyPress);
    };
  }, [handleKeyPress]);
};

// Focus management for accessibility
export const useFocusManagement = () => {
  const focusElement = useCallback((selector: string) => {
    const element = document.querySelector(selector) as HTMLElement;
    if (element) {
      element.focus();
    }
  }, []);

  const skipToContent = useCallback(() => {
    focusElement('[data-main-content]');
  }, [focusElement]);

  const skipToNavigation = useCallback(() => {
    focusElement('[data-main-navigation]');
  }, [focusElement]);

  return {
    focusElement,
    skipToContent,
    skipToNavigation
  };
};

// Auto-refresh management
export const useAutoRefresh = (
  refreshFunction: () => void,
  interval: number = 30000,
  enabled: boolean = true
) => {
  useEffect(() => {
    if (!enabled) return;

    const intervalId = setInterval(refreshFunction, interval);
    
    return () => {
      clearInterval(intervalId);
    };
  }, [refreshFunction, interval, enabled]);
};