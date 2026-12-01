"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Argentinian%20Prawn%20Tails-slECOdnHMrRwFaTNYsSfVlwBtoH95T.png",
    alt: "Vacuum-packed wild Argentinian prawn tails, 400 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Calamari%20Tubes%20and%20Tentacles%20500g-cs0PUWjBjZZC7sNExtzz391AO0T5tn.png",
    alt: "Pack of calamari tubes and tentacles, 500 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Braai%20Snoek%20700g-SwShTik9cKF2EISzMGvewaiC0bncU5.png",
    alt: "Braai snoek product pack, 700 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Baby%20Hake%20800-FfLknmfsLZ10UeBiIHufabocXx8HDJ.png",
    alt: "Vacuum-packed baby hake, 800 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Calamari%20Tubes%20and%20Tentacles%20Fried.JPG-WUr7Rd96vi0uJGTJPmyewzumARpkE7.jpeg",
    alt: "Cooked calamari tubes and tentacles with herbs and peppers",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Octopus%20Tentacles-NXIP1WZ9dbsMbHmFG8fiZiDHvuFkRH.png",
    alt: "Vacuum-packed octopus tentacles, 1 kg",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gurnard%20Fillets%20500g%20VP-cKb2puF4SOJ0FkFjCVz5zJxzOe3ow0.png",
    alt: "Vacuum-packed gurnard fillets, 500 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pan%20Fry%20Snoek%20Portions%20400g-jwhEhRaNcywW70WLKAurxX3NUxshEO.png",
    alt: "Pan fry snoek portions product pack, 400 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/John%20Dory%20Fillets%20500g-nu5DmRRyYIY1YTnq6qw8Riao5RyEtI.png",
    alt: "Vacuum-packed John Dory fillets, 500 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_qr2akeqr2akeqr2a-AL9dz37fZ80hpmt0haLhAKPStj3g5O.png",
    alt: "Vacuum-packed hake fillets, 500 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tuna%20Steaks%201kg%20VP-tG3hay24R7iiJZlnd3HBg8wXue48RH.png",
    alt: "Vacuum-packed tuna steaks, 1 kg",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Soles%20Dressed%20500g-uyhlxUIaT9uvMUP7kHeD1swDHJWVIo.png",
    alt: "Dressed soles with lemon, 500 g",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Snoek%20Portions.JPG-GTU1czEVse3pYzUdxryLjMRud02hUS.jpeg",
    alt: "Fresh snoek portions ready to cook",
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Snoek%20Flecked.JPG-QtU6kplsf6Ix2IqWQohJnOuRhWmnqm.jpeg",
    alt: "Fresh snoek fillet portion on a dark surface",
  },
];

const AUTOPLAY_INTERVAL_MS = 6000;

export default function ProductImageCarousel() {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideCount = slides.length;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slideCount);
    }, AUTOPLAY_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const goTo = (next: number) => setIndex((next + slideCount) % slideCount);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Product and facility photos"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      className="mx-auto w-full max-w-4xl"
    >
      <div className="relative overflow-hidden rounded-2xl shadow-lg">
        <div
          className="flex transition-transform duration-700 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, slideIndex) => (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} of ${slideCount}`}
              aria-hidden={slideIndex !== index}
              className="relative aspect-[4/3] w-full shrink-0 bg-[#0D1F3C] sm:aspect-[16/8]"
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(min-width: 1024px) 896px, 100vw"
                priority={slideIndex === 0}
                className="object-contain"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => goTo(index - 1)}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#0D1F3C] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2980B9] sm:left-4"
        >
          <ChevronLeft size={20} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => goTo(index + 1)}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[#0D1F3C] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2980B9] sm:right-4"
        >
          <ChevronRight size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((slide, slideIndex) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(slideIndex)}
            aria-label={`Show photo ${slideIndex + 1}`}
            aria-current={slideIndex === index ? "true" : undefined}
            className={`h-2.5 rounded-full bg-[#2980B9] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2980B9] ${
              slideIndex === index ? "w-6" : "w-2.5 opacity-30 hover:opacity-60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
