"use client";

import Image from "next/image";
import { useState } from "react";

export default function PropertyCarousel({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [active, setActive] = useState(0);

  const previous = () => {
    setActive((current) =>
      current === 0 ? images.length - 1 : current - 1
    );
  };

  const next = () => {
    setActive((current) =>
      current === images.length - 1 ? 0 : current + 1
    );
  };

  return (
    <div>
      <div className="relative h-[420px] overflow-hidden rounded-3xl md:h-[600px]">
        <Image
          src={images[active]}
          alt={title}
          fill
          priority
          className="object-cover"
        />

        <button
          onClick={previous}
          className="absolute left-5 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl shadow"
        >
          ←
        </button>

        <button
          onClick={next}
          className="absolute right-5 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-xl shadow"
        >
          →
        </button>

        <div className="absolute bottom-5 right-5 rounded-full bg-black/60 px-4 py-2 text-sm text-white">
          {active + 1} / {images.length}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
        {images.map((image, index) => (
          <button
            key={image}
            onClick={() => setActive(index)}
            className={`relative h-20 overflow-hidden rounded-xl ${
              active === index ? "ring-2 ring-emerald-500" : ""
            }`}
          >
            <Image
              src={image}
              alt={`${title} ${index + 1}`}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}