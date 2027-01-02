import { useState, useEffect, useCallback } from 'react';

/**
 * Countdown timer hook for race countdowns and limited-time offers.
 * @param {Date|string|number} targetDate - The target date to count down to
 * @returns {{ days, hours, minutes, seconds, isExpired, isValid, formatted }}
 */
const useCountdown = (targetDate) => {
  const calculateTimeLeft = useCallback(() => {
    if (targetDate === null || targetDate === undefined || targetDate === '') {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true, isValid: false };
    }
    const targetMs = new Date(targetDate).getTime();
    if (!Number.isFinite(targetMs)) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true, isValid: false };
    }
    const diff = targetMs - Date.now();
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, isExpired: true, isValid: true };
    }
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      isExpired: false,
      isValid: true,
    };
  }, [targetDate]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  const pad = (n) => String(n).padStart(2, '0');
  const formatted = timeLeft.isExpired
    ? '00:00:00:00'
    : `${pad(timeLeft.days)}:${pad(timeLeft.hours)}:${pad(timeLeft.minutes)}:${pad(timeLeft.seconds)}`;

  return { ...timeLeft, formatted };
};

export default useCountdown;
