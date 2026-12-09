"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { MediaImage } from "@/components/media/MediaImage";
import { mediaSrc } from "@/lib/cloudinary/url";
import type { MediaAsset } from "@/lib/types/cms";
import { cn } from "@/lib/utils/cn";

type Props = {
  video?: MediaAsset | null;
  poster?: MediaAsset | null;
  fallback?: MediaAsset | null;
  className?: string;
  priority?: boolean;
};

/**
 * Performance-minded hero/film background:
 * poster first → idle/lazy video load → muted autoplay loop.
 * Skips video when reduced-motion or Save-Data / slow connection.
 */
export function SmartBackgroundMedia({
  video,
  poster,
  fallback,
  className,
  priority,
}: Props) {
  const reduceMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [allowVideo, setAllowVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const videoUrl = useMemo(() => {
    if (!video || video.resourceType !== "video") return null;
    const src = mediaSrc(video, { quality: "auto", format: "auto" });
    if (!src || src.startsWith("data:")) return null;
    return src;
  }, [video]);

  const still = poster ?? fallback ?? null;

  useEffect(() => {
    if (reduceMotion || !videoUrl) return;

    const connection = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (connection?.saveData) return;
    if (
      connection?.effectiveType === "slow-2g" ||
      connection?.effectiveType === "2g"
    ) {
      return;
    }

    let cancelled = false;
    const enable = () => {
      if (!cancelled) setAllowVideo(true);
    };

    const ric = (
      window as Window & {
        requestIdleCallback?: (
          cb: () => void,
          opts?: { timeout: number },
        ) => number;
        cancelIdleCallback?: (id: number) => void;
      }
    ).requestIdleCallback;

    let idleId: number | undefined;
    let timeoutId: number | undefined;

    if (typeof ric === "function") {
      idleId = ric(enable, { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(enable, 700);
    }

    return () => {
      cancelled = true;
      if (idleId != null) {
        (
          window as Window & { cancelIdleCallback?: (id: number) => void }
        ).cancelIdleCallback?.(idleId);
      }
      if (timeoutId != null) window.clearTimeout(timeoutId);
    };
  }, [reduceMotion, videoUrl]);

  useEffect(() => {
    if (!allowVideo || videoFailed) return;
    const node = videoRef.current;
    if (!node) return;
    const play = node.play();
    if (play && typeof play.catch === "function") {
      play.catch(() => setVideoFailed(true));
    }
  }, [allowVideo, videoFailed]);

  const showVideo = Boolean(allowVideo && videoUrl && !videoFailed);

  return (
    <div
      className={cn(
        "absolute inset-0 overflow-hidden bg-charcoal",
        className,
      )}
    >
      {still ? (
        <div className="absolute inset-0">
          <MediaImage
            asset={still}
            alt=""
            fill
            priority={priority}
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-700",
              showVideo ? "opacity-0" : "opacity-100",
            )}
          />
        </div>
      ) : null}

      {showVideo ? (
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src={videoUrl ?? undefined}
          poster={
            still
              ? mediaSrc(still, { width: 1920, height: 1080, crop: "fill" }) ??
                undefined
              : undefined
          }
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-hidden
          onError={() => setVideoFailed(true)}
        />
      ) : null}

      {!still && !showVideo ? (
        <div
          className="absolute inset-0 bg-gradient-to-br from-charcoal via-[#3a3832] to-olive/40"
          aria-hidden
        />
      ) : null}
    </div>
  );
}
