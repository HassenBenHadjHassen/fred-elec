"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedCount({ target }: { target: number }) {
  const [value, setValue] = useState(0);
  const element = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    let startTime: number | undefined;

    if (!("IntersectionObserver" in window)) {
      frame = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(frame);
    }

    function animate(timestamp: number) {
      startTime ??= timestamp;
      const progress = Math.min((timestamp - startTime) / 1800, 1);
      setValue(Math.round(target * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          frame = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 },
    );

    if (element.current) observer.observe(element.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={element} data-count={target} data-suffix="">
      {value}
    </span>
  );
}
