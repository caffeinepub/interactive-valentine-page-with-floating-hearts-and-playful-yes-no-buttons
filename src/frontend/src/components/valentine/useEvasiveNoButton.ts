import { useRef, useEffect, useState } from 'react';

/**
 * Custom hook that implements evasive behavior for the NO button.
 * Handles hover, click attempts, and touch interactions by repositioning the button
 * to random safe positions within the viewport.
 */
export function useEvasiveNoButton() {
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ top: 0, left: 0 });

  /**
   * Calculate a random safe position within the viewport that keeps the button fully visible.
   * Accounts for button dimensions and safe margins from viewport edges.
   */
  const getRandomPosition = () => {
    if (!noButtonRef.current) return { top: 0, left: 0 };

    const button = noButtonRef.current;
    const buttonRect = button.getBoundingClientRect();
    
    // Safe margins to keep button fully on screen
    const margin = 20;
    const maxX = window.innerWidth - buttonRect.width - margin;
    const maxY = window.innerHeight - buttonRect.height - margin;
    
    // Generate random position within safe bounds
    const newX = Math.max(margin, Math.random() * maxX);
    const newY = Math.max(margin, Math.random() * maxY);
    
    return { left: newX, top: newY };
  };

  /**
   * Reposition the button to evade interaction.
   */
  const evade = () => {
    const newPosition = getRandomPosition();
    setPosition(newPosition);
  };

  useEffect(() => {
    const button = noButtonRef.current;
    if (!button) return;

    // Initialize position after mount (when button dimensions are known)
    const initPosition = getRandomPosition();
    setPosition(initPosition);

    // Desktop: evade on mouse enter (hover)
    const handleMouseEnter = () => {
      evade();
    };

    // Desktop & Mobile: evade on pointer/mouse down (before click completes)
    const handlePointerDown = (e: PointerEvent | MouseEvent) => {
      e.preventDefault();
      evade();
    };

    // Mobile: evade on touch start
    const handleTouchStart = (e: TouchEvent) => {
      e.preventDefault();
      evade();
    };

    // Prevent click from ever completing
    const handleClick = (e: MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
    };

    // Attach all event listeners
    button.addEventListener('mouseenter', handleMouseEnter);
    button.addEventListener('pointerdown', handlePointerDown as EventListener);
    button.addEventListener('mousedown', handlePointerDown as EventListener);
    button.addEventListener('touchstart', handleTouchStart, { passive: false });
    button.addEventListener('click', handleClick);

    // Cleanup
    return () => {
      button.removeEventListener('mouseenter', handleMouseEnter);
      button.removeEventListener('pointerdown', handlePointerDown as EventListener);
      button.removeEventListener('mousedown', handlePointerDown as EventListener);
      button.removeEventListener('touchstart', handleTouchStart);
      button.removeEventListener('click', handleClick);
    };
  }, []);

  return {
    noButtonRef,
    noButtonStyle: {
      position: 'fixed' as const,
      top: `${position.top}px`,
      left: `${position.left}px`,
      transition: 'top 0.3s ease-out, left 0.3s ease-out',
      willChange: 'top, left',
    },
  };
}
