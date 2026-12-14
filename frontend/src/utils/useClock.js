import { useEffect, useState } from "react";

export default function useClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return now;
}

export function clockTime(now) {
  const hours = now.getHours();
  const mins = String(now.getMinutes()).padStart(2, "0");
  return `${hours % 12 || 12}:${mins} ${hours < 12 ? "AM" : "PM"}`;
}

export function greeting(now) {
  const hour = now.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}
