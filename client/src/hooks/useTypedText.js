import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

// Menampilkan teks huruf demi huruf, sekali jalan (efek mengetik)
export function useTypedText(text, { speed = 35, startDelay = 400 } = {}) {
  const reduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (reduceMotion || count >= text.length) return;
    const timer = setTimeout(() => setCount((current) => current + 1), count === 0 ? startDelay : speed);
    return () => clearTimeout(timer);
  }, [count, text, speed, startDelay, reduceMotion]);

  const typed = reduceMotion ? text : text.slice(0, count);
  return { typed, isDone: typed.length === text.length };
}
