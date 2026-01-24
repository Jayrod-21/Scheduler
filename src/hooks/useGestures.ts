/**
 * useGestures Hook
 * Handles touch gestures (tap, long press, swipe) for mobile interactions.
 */

import { useRef, useCallback } from 'react';
import { TOUCH_CONFIG } from '../types/constants';

export interface GestureHandlers {
  onTap?: (e: React.TouchEvent | React.MouseEvent) => void;
  onLongPress?: (e: React.TouchEvent | React.MouseEvent) => void;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
}

export interface GestureBindings {
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseUp: (e: React.MouseEvent) => void;
}

interface TouchState {
  startX: number;
  startY: number;
  startTime: number;
  isLongPress: boolean;
}

/**
 * Hook for handling touch and mouse gestures.
 */
export function useGestures(handlers: GestureHandlers): GestureBindings {
  const touchState = useRef<TouchState | null>(null);
  const longPressTimer = useRef<number | null>(null);

  const clearLongPressTimer = useCallback(() => {
    if (longPressTimer.current !== null) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }, []);

  const handleStart = useCallback(
    (clientX: number, clientY: number, event: React.TouchEvent | React.MouseEvent) => {
      clearLongPressTimer();

      touchState.current = {
        startX: clientX,
        startY: clientY,
        startTime: Date.now(),
        isLongPress: false,
      };

      // Start long press timer
      if (handlers.onLongPress) {
        longPressTimer.current = window.setTimeout(() => {
          if (touchState.current) {
            touchState.current.isLongPress = true;
            handlers.onLongPress?.(event);
          }
        }, TOUCH_CONFIG.LONG_PRESS_DURATION);
      }
    },
    [handlers, clearLongPressTimer]
  );

  const handleEnd = useCallback(
    (clientX: number, clientY: number, event: React.TouchEvent | React.MouseEvent) => {
      clearLongPressTimer();

      if (!touchState.current) return;

      const { startX, startY, startTime, isLongPress } = touchState.current;
      const duration = Date.now() - startTime;
      const deltaX = clientX - startX;
      const deltaY = clientY - startY;
      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      // If it was already handled as a long press, don't fire other handlers
      if (isLongPress) {
        touchState.current = null;
        return;
      }

      // Check for tap
      if (duration < TOUCH_CONFIG.TAP_MAX_DURATION && distance < TOUCH_CONFIG.TAP_MAX_DISTANCE) {
        handlers.onTap?.(event);
      }
      // Check for swipe
      else if (distance >= TOUCH_CONFIG.SWIPE_THRESHOLD) {
        const absX = Math.abs(deltaX);
        const absY = Math.abs(deltaY);

        if (absX > absY) {
          // Horizontal swipe
          if (deltaX > 0) {
            handlers.onSwipeRight?.();
          } else {
            handlers.onSwipeLeft?.();
          }
        } else {
          // Vertical swipe
          if (deltaY > 0) {
            handlers.onSwipeDown?.();
          } else {
            handlers.onSwipeUp?.();
          }
        }
      }

      touchState.current = null;
    },
    [handlers, clearLongPressTimer]
  );

  const handleMove = useCallback(
    (clientX: number, clientY: number) => {
      if (!touchState.current) return;

      const { startX, startY } = touchState.current;
      const distance = Math.sqrt(
        Math.pow(clientX - startX, 2) + Math.pow(clientY - startY, 2)
      );

      // Cancel long press if moved too far
      if (distance > TOUCH_CONFIG.TAP_MAX_DISTANCE) {
        clearLongPressTimer();
      }
    },
    [clearLongPressTimer]
  );

  return {
    onTouchStart: (e: React.TouchEvent) => {
      const touch = e.touches[0];
      handleStart(touch.clientX, touch.clientY, e);
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const touch = e.changedTouches[0];
      handleEnd(touch.clientX, touch.clientY, e);
    },
    onTouchMove: (e: React.TouchEvent) => {
      const touch = e.touches[0];
      handleMove(touch.clientX, touch.clientY);
    },
    onMouseDown: (e: React.MouseEvent) => {
      handleStart(e.clientX, e.clientY, e);
    },
    onMouseUp: (e: React.MouseEvent) => {
      handleEnd(e.clientX, e.clientY, e);
    },
  };
}

export default useGestures;
