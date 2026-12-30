"use client";

import { useRef, useState } from "react";
import type { ImagingVideo } from "@/lib/imaging-content";

/** Shows a still until the visitor presses play; the video is not downloaded before that. */
export default function ImagingVideoPlayer({ video }: { video: ImagingVideo }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    videoRef.current?.focus();
    // If the browser refuses, the native controls are already visible.
    videoRef.current?.play().catch(() => {});
  };

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-black">
      <video ref={videoRef} src={video.src} poster={video.posterSrc} preload="none" playsInline controls={started} tabIndex={started ? 0 : -1} aria-label={video.description} className="h-full w-full object-contain" />
      {!started && (
        <button type="button" onClick={start} aria-label={`Play video: ${video.title}`} className="group absolute inset-0 flex items-center justify-center bg-navy/10 transition-colors hover:bg-navy/20 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#9bd1cc]">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-warm-white text-navy shadow-lg transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
            <svg className="ml-1 h-7 w-7 sm:h-8 sm:w-8" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
