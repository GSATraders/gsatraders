"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent } from "react";

const slides = [
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Argentinian%20Prawn%20Tails-slECOdnHMrRwFaTNYsSfVlwBtoH95T.png",
    alt: "Vacuum-packed wild Argentinian prawn tails, 400 g",
    aspectRatio: 816 / 1304,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Calamari%20Tubes%20and%20Tentacles%20500g-cs0PUWjBjZZC7sNExtzz391AO0T5tn.png",
    alt: "Pack of calamari tubes and tentacles, 500 g",
    aspectRatio: 1152 / 920,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Braai%20Snoek%20700g-SwShTik9cKF2EISzMGvewaiC0bncU5.png",
    alt: "Braai snoek product pack, 700 g",
    aspectRatio: 1212 / 864,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Baby%20Hake%20800-FfLknmfsLZ10UeBiIHufabocXx8HDJ.png",
    alt: "Vacuum-packed baby hake, 800 g",
    aspectRatio: 1,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Calamari%20Tubes%20and%20Tentacles%20Fried.JPG-WUr7Rd96vi0uJGTJPmyewzumARpkE7.jpeg",
    alt: "Cooked calamari tubes and tentacles with herbs and peppers",
    aspectRatio: 5182 / 4016,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Octopus%20Tentacles-NXIP1WZ9dbsMbHmFG8fiZiDHvuFkRH.png",
    alt: "Vacuum-packed octopus tentacles, 1 kg",
    aspectRatio: 896 / 1195,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gurnard%20Fillets%20500g%20VP-cKb2puF4SOJ0FkFjCVz5zJxzOe3ow0.png",
    alt: "Vacuum-packed gurnard fillets, 500 g",
    aspectRatio: 896 / 1195,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Pan%20Fry%20Snoek%20Portions%20400g-jwhEhRaNcywW70WLKAurxX3NUxshEO.png",
    alt: "Pan fry snoek portions product pack, 400 g",
    aspectRatio: 1195 / 896,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/John%20Dory%20Fillets%20500g-nu5DmRRyYIY1YTnq6qw8Riao5RyEtI.png",
    alt: "Vacuum-packed John Dory fillets, 500 g",
    aspectRatio: 896 / 1195,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_qr2akeqr2akeqr2a-AL9dz37fZ80hpmt0haLhAKPStj3g5O.png",
    alt: "Vacuum-packed hake fillets, 500 g",
    aspectRatio: 1,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Tuna%20Steaks%201kg%20VP-tG3hay24R7iiJZlnd3HBg8wXue48RH.png",
    alt: "Vacuum-packed tuna steaks, 1 kg",
    aspectRatio: 1195 / 896,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Soles%20Dressed%20500g-uyhlxUIaT9uvMUP7kHeD1swDHJWVIo.png",
    alt: "Dressed soles with lemon, 500 g",
    aspectRatio: 1,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Snoek%20Portions.JPG-GTU1czEVse3pYzUdxryLjMRud02hUS.jpeg",
    alt: "Fresh snoek portions ready to cook",
    aspectRatio: 6016 / 4016,
  },
  {
    src: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Snoek%20Flecked.JPG-QtU6kplsf6Ix2IqWQohJnOuRhWmnqm.jpeg",
    alt: "Fresh snoek fillet portion on a dark surface",
    aspectRatio: 6016 / 4016,
  },
];

const SCROLL_SPEED_PX_PER_SECOND = 68;
const STOP_EASING_SECONDS = 0.14;
const START_EASING_SECONDS = 0.35;

export default function ProductImageCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const speedRef = useRef(0);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    startOffset: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isPausedByClick, setIsPausedByClick] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  const isPaused = isHovered || isDragging || isPausedByClick || prefersReducedMotion;

  useEffect(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet) return;

    let animationFrame = 0;
    let previousTime = performance.now();

    const animate = (now: number) => {
      const deltaSeconds = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;

      const targetSpeed = isPaused ? 0 : SCROLL_SPEED_PX_PER_SECOND;
      const easingSeconds = isPaused ? STOP_EASING_SECONDS : START_EASING_SECONDS;
      const easing = 1 - Math.exp(-deltaSeconds / easingSeconds);
      speedRef.current += (targetSpeed - speedRef.current) * easing;

      const loopWidth = firstSet.getBoundingClientRect().width;
      if (loopWidth > 0) {
        offsetRef.current = (offsetRef.current + speedRef.current * deltaSeconds) % loopWidth;
        track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      animationFrame = window.requestAnimationFrame(animate);
    };

    animationFrame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [isPaused]);

  const togglePause = () => setIsPausedByClick((paused) => !paused);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: offsetRef.current,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 4) drag.moved = true;
    if (!drag.moved) return;

    const loopWidth = firstSetRef.current?.getBoundingClientRect().width ?? 0;
    if (loopWidth === 0) return;

    offsetRef.current = ((drag.startOffset - distance) % loopWidth + loopWidth) % loopWidth;
    speedRef.current = 0;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    }
  };

  const finishPointerInteraction = (event: PointerEvent<HTMLDivElement>, canceled = false) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    dragRef.current = null;
    setIsDragging(false);
    if (drag.moved && !canceled) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 500);
    }
  };

  const handleClick = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    togglePause();
  };

  return (
    <section
      aria-label="Product photos"
      aria-roledescription="continuous photo carousel"
      className="mx-auto w-full overflow-hidden"
    >
      <div
        className="relative touch-pan-y cursor-grab select-none overflow-hidden py-2 active:cursor-grabbing"
        role="group"
        aria-label={`Continuously scrolling product photos. ${isPaused ? "Paused" : "Playing"}. Hover to pause, drag to scroll, or click or tap to toggle.`}
        tabIndex={0}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(event) => finishPointerInteraction(event)}
        onPointerCancel={(event) => finishPointerInteraction(event, true)}
        onClick={handleClick}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            togglePause();
          }
        }}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              ref={copyIndex === 0 ? firstSetRef : undefined}
              className="flex shrink-0 items-center gap-6 pr-6"
              aria-hidden={copyIndex === 1}
            >
              {slides.map((slide, slideIndex) => (
                <div
                  key={`${copyIndex}-${slide.src}`}
                  className="relative h-44 w-auto shrink-0 sm:h-56"
                  style={{ aspectRatio: slide.aspectRatio }}
                >
                  <Image
                    src={slide.src}
                    alt={copyIndex === 0 ? slide.alt : ""}
                    fill
                    sizes="(min-width: 640px) 288px, 240px"
                    priority={copyIndex === 0 && slideIndex === 0}
                    className="select-none object-contain"
                    draggable={false}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        Photo strip {isPaused ? "paused" : "playing"}. Activate the strip to toggle playback.
      </p>
    </section>
  );
}
