import { useState, useEffect, useCallback } from 'react';
import type { CountdownTime } from '../types';

// Default deadline: May 15, 2026 (adjust as needed)
const DEFAULT_DEADLINE = new Date('2026-05-15T23:59:59');

export function useCountdown(deadline: Date = DEFAULT_DEADLINE): CountdownTime {
  const calculateTimeLeft = useCallback((): CountdownTime => {
    const now = new Date();
    const difference = Math.max(0, deadline.getTime() - now.getTime());
    
    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }
    
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);
    
    return { days, hours, minutes, seconds };
  }, [deadline]);
  
  const [timeLeft, setTimeLeft] = useState<CountdownTime>(calculateTimeLeft);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);
    
    return () => clearInterval(timer);
  }, [calculateTimeLeft]);
  
  return timeLeft;
}

// Helper to pad numbers
export function padNumber(num: number): string {
  return String(Math.floor(num)).padStart(2, '0');
}
