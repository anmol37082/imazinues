"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./DeferredVideo.module.css";

export default function DeferredVideo({
  src,
  sources = [],
  autoPlay = true,
  preload = "metadata",
  rootMargin = "250px",
  onLoadedData,
  onError,
  ...videoProps
}) {
  const videoRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (!("IntersectionObserver" in window)) {
      const fallbackFrame = window.requestAnimationFrame(() => {
        setIsNearViewport(true);
      });
      return () => window.cancelAnimationFrame(fallbackFrame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsNearViewport(true);
        observer.disconnect();
      },
      { rootMargin }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [rootMargin]);

  const showLoader = isNearViewport && !hasLoaded && !hasError;

  const handleLoadedData = (event) => {
    setHasLoaded(true);
    onLoadedData?.(event);
  };

  const handleError = (event) => {
    setHasError(true);
    onError?.(event);
  };

  return (
    <span className={styles.container} aria-busy={showLoader}>
      <video
        {...videoProps}
        ref={videoRef}
        src={isNearViewport ? src : undefined}
        autoPlay={autoPlay && isNearViewport}
        preload={isNearViewport ? preload : "none"}
        onLoadedData={handleLoadedData}
        onError={handleError}
      >
        {isNearViewport
          ? sources.map((source) => (
              <source
                key={source.src}
                src={source.src}
                type={source.type}
              />
            ))
          : null}
      </video>
      {showLoader && <span className={styles.loader} aria-hidden="true" />}
    </span>
  );
}
