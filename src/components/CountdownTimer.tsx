import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

interface CountdownTimerProps {
  targetDate: string;
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    finished: false
  });

  useEffect(() => {
    const calculateTime = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, finished: true });
        return;
      }
      setTimeLeft({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        finished: false
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (timeLeft.finished) {
    return (
      <span className="text-zinc-500 font-mono text-[10px] uppercase tracking-wider flex items-center space-x-1 justify-center md:justify-start">
        <span className="w-1.5 h-1.5 rounded-full bg-zinc-500 mr-1.5 inline-block" />
        Session Completed
      </span>
    );
  }

  return (
    <div className="flex items-center space-x-2.5 font-mono text-zinc-300 justify-center md:justify-start">
      <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
      <span className="text-amber-500 text-[10px] uppercase font-bold tracking-widest mr-1">Starts in:</span>
      <div className="flex space-x-1 text-xs font-semibold">
        <span>{String(timeLeft.days).padStart(2, '0')}d</span>
        <span className="text-zinc-500">:</span>
        <span>{String(timeLeft.hours).padStart(2, '0')}h</span>
        <span className="text-zinc-500">:</span>
        <span>{String(timeLeft.minutes).padStart(2, '0')}m</span>
        <span className="text-zinc-500">:</span>
        <span className="text-amber-400 font-mono">{String(timeLeft.seconds).padStart(2, '0')}s</span>
      </div>
    </div>
  );
}
