"use client";

import { useState, useRef, useEffect } from "react";
import Image, { ImageProps } from "next/image";
import styles from "./LoadingImage.module.css";

interface LoadingImageProps extends Omit<ImageProps, "onLoad" | "onError"> {
  variant?: "card" | "avatar";
  loaderLabel?: string;
}

export default function LoadingImage({
  variant = "card",
  loaderLabel = "Loading image...",
  className = "",
  alt,
  ...props
}: LoadingImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete && img.naturalWidth > 0) {
      const id = window.requestAnimationFrame(() => setStatus("loaded"));
      return () => window.cancelAnimationFrame(id);
    }
  }, [props.src]);

  const isLoading = status === "loading";

  return (
    <div
      className={`${styles.wrap} ${
        variant === "avatar" ? styles.wrapAvatar : ""
      }`}
    >
      {isLoading && (
        <div
          className={`${styles.skeleton} ${
            variant === "avatar" ? styles.skeletonAvatar : ""
          }`}
          role="status"
          aria-label={loaderLabel}
        >
          <div className={styles.shimmer} aria-hidden="true" />
          {variant === "card" && (
            <div className={styles.centerBadge} aria-hidden="true">
              <span className={styles.spinner} />
              <span className={styles.label}>{loaderLabel}</span>
            </div>
          )}
        </div>
      )}

      <Image
        {...props}
        ref={imgRef}
        alt={alt}
        className={`${className} ${styles.img} ${
          status === "loaded" ? styles.imgLoaded : styles.imgHidden
        }`}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
      />
    </div>
  );
}
