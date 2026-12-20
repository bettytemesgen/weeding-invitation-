"use client";

import { useEffect, useState } from "react";

interface CountdownTimerProps {
  targetDate: string; // ISO date string or YYYY-MM-DD
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTime = () => {
      const destination = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = destination - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-lg mx-auto my-6 text-center">
      <div className="p-3 sm:p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/20 backdrop-blur-md shadow-lg">
        <span className="block font-serif text-2xl sm:text-4xl font-bold text-amber-300">
          {timeLeft.days}
        </span>
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-zinc-400 font-mono">
          Days
        </span>
      </div>

      <div className="p-3 sm:p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/20 backdrop-blur-md shadow-lg">
        <span className="block font-serif text-2xl sm:text-4xl font-bold text-amber-300">
          {timeLeft.hours}
        </span>
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-zinc-400 font-mono">
          Hours
        </span>
      </div>

      <div className="p-3 sm:p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/20 backdrop-blur-md shadow-lg">
        <span className="block font-serif text-2xl sm:text-4xl font-bold text-amber-300">
          {timeLeft.minutes}
        </span>
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-zinc-400 font-mono">
          Mins
        </span>
      </div>

      <div className="p-3 sm:p-4 rounded-2xl bg-zinc-900/80 border border-amber-500/20 backdrop-blur-md shadow-lg">
        <span className="block font-serif text-2xl sm:text-4xl font-bold text-amber-300">
          {timeLeft.seconds}
        </span>
        <span className="text-[10px] sm:text-xs uppercase tracking-widest text-zinc-400 font-mono">
          Secs
        </span>
      </div>
    </div>
  );
}
