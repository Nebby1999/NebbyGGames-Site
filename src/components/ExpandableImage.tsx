import { useEffect, useState } from "react";
import useBaseUrl from "@docusaurus/useBaseUrl";
import styles from './ExpandableImage.module.css';

type ExpandableImageProps = {
  src?: string;
  alt?: string;
  description?: string;
  width?: number | string | null;
  height?: number | string | null;
};

export default function ExpandableImage({
  src = "",
  alt = "Image",
  description = "",
  width = null,
  height = null,
}: ExpandableImageProps) {
  const [isOpen, setIsOpen] = useState(false);
  const resolvedSrc = useBaseUrl(src);

  // Use description if provided, otherwise fall back to alt text
  const displayDescription = description || alt;

  // Close with Escape key and prevent background scrolling
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.classList.add(styles.modalOpen);
      document.documentElement.classList.add(styles.modalOpen);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove(styles.modalOpen);
      document.documentElement.classList.remove(styles.modalOpen);
    };
  }, [isOpen]);

  return (
    <>
      {/* Thumbnail + tooltip */}
      <div
        className={styles.container}
      >
        <img
          className={styles.thumbnail}
          src={resolvedSrc}
          alt={alt}
          onClick={() => setIsOpen(true)}
          style={
            width != null || height != null
              ? {
                  width: width ?? undefined,
                  height: height ?? undefined,
                }
              : undefined
          }
        />

        {displayDescription && (
          <div
            className={styles.tooltip}
            role="tooltip"
          >
            {displayDescription}
          </div>
        )}
      </div>

      {/* Fullscreen viewer */}
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={() => setIsOpen(false)}
        >
          {/* Full-size image */}
          <img
            className={styles.fullImage}
            src={resolvedSrc}
            alt={alt}
          />

          {/* Description at bottom */}
          {displayDescription && (
            <div
              className={styles.description}
              onClick={(event) => event.stopPropagation()}
            >
              {displayDescription}
            </div>
          )}

          {/* Close button */}
          <button
            className={styles.closeButton}
            onClick={() => setIsOpen(false)}
            aria-label="Close image"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
}