"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Props = {
    images: string[];
    intervalMs?: number;
};

export default function HeroSlider({ images, intervalMs = 5000 }: Props) {
    const [idx, setIdx] = useState(0);
    const timer = useRef<ReturnType<typeof setInterval> | null>(null);

    useEffect(() => {
        if (!images.length) return;
        timer.current = setInterval(() => {
            setIdx((i) => (i + 1) % images.length);
        }, intervalMs);
        return () => {
            if (timer.current) clearInterval(timer.current);
        };
    }, [images, intervalMs]);

    const goTo = (i: number) => setIdx(i);
    const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
    const next = () => setIdx((i) => (i + 1) % images.length);

    return (
        <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-200">
            {/* Slides */}
            <div
    className="flex transition-transform duration-500 ease-out"
    style={{ transform: `translateX(-${idx * 100}%)` }}
>
    {images.map((src, i) => (
        <div key={i} className="relative h-64 w-full shrink-0 md:h-[420px]">
    <Image
        src={src}
        alt={`Slide ${i + 1}`}
        fill
        priority={i === 0}
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 600px"
            />
            </div>
    ))}
    </div>

    {/* Arrows */}
    <button
        onClick={prev}
    aria-label="Previous"
    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-zinc-300 bg-white/90 px-2 py-1 text-zinc-700 hover:bg-white"
        >
        ‹
      </button>
      <button
    onClick={next}
    aria-label="Next"
    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-zinc-300 bg-white/90 px-2 py-1 text-zinc-700 hover:bg-white"
        >
        ›
      </button>

    {/* Dots */}
    <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
        {images.map((_, i) => (
                <button
                    key={i}
            aria-label={`Go to slide ${i + 1}`}
    onClick={() => goTo(i)}
    className={`h-2 w-2 rounded-full border border-zinc-300 ${
        i === idx ? "bg-zinc-900" : "bg-white"
    }`}
    />
))}
    </div>
    </div>
);
}
