import { useState, useCallback, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const PINNED_STORAGE_KEY = '@riff/pinned_films';

export function usePinnedFilms() {
  const [pinnedIds, setPinnedIds] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  // Load pinned IDs from storage on mount
  useEffect(() => {
    async function loadPinned() {
      try {
        const stored = await AsyncStorage.getItem(PINNED_STORAGE_KEY);
        if (stored) {
          setPinnedIds(new Set(JSON.parse(stored)));
        }
      } catch (error) {
        console.error('Failed to load pinned films:', error);
      } finally {
        setIsLoaded(true);
      }
    }
    loadPinned();
  }, []);

  // Save to storage whenever pinnedIds changes
  useEffect(() => {
    if (isLoaded) {
      AsyncStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify([...pinnedIds])).catch(
        (error) => console.error('Failed to save pinned films:', error)
      );
    }
  }, [pinnedIds, isLoaded]);

  const togglePin = useCallback((id: string) => {
    setPinnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  const isPinned = useCallback((id: string) => pinnedIds.has(id), [pinnedIds]);

  return { pinnedIds, togglePin, isPinned, isLoaded };
}
