import Image from "next/image";
import { useEffect, useRef, useState, type TouchEvent } from "react";

export type ProductGalleryImage = {
  src: string;
  alt: string;
};

type ProductImageZoomProps = {
  images: ProductGalleryImage[];
  width: number;
  height: number;
  priority?: boolean;
};

export default function ProductImageZoom({
  images,
  width,
  height,
  priority = false,
}: ProductImageZoomProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const currentImage = images[activeIndex] ?? images[0];
  const hasMultipleImages = images.length > 1;

  useEffect(() => {
    setActiveIndex(0);
  }, [images]);

  useEffect(() => {
    if (!isOpen) return;

    const trigger = triggerRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
      if (event.key === "ArrowRight" && hasMultipleImages) {
        setActiveIndex((index) => (index + 1) % images.length);
      }
      if (event.key === "ArrowLeft" && hasMultipleImages) {
        setActiveIndex((index) => (index - 1 + images.length) % images.length);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      trigger?.focus();
    };
  }, [hasMultipleImages, images.length, isOpen]);

  if (!currentImage) return null;

  function showPrevious() {
    setActiveIndex((index) => (index - 1 + images.length) % images.length);
  }

  function showNext() {
    setActiveIndex((index) => (index + 1) % images.length);
  }

  function updateZoomOrigin(
    element: HTMLDivElement,
    clientX: number,
    clientY: number,
  ) {
    const bounds = element.getBoundingClientRect();
    const x = ((clientX - bounds.left) / bounds.width) * 100;
    const y = ((clientY - bounds.top) / bounds.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const touchEndX = event.changedTouches[0]?.clientX;
    const difference =
      touchEndX === undefined ? 0 : touchStartX.current - touchEndX;
    touchStartX.current = null;
    if (!hasMultipleImages) return;
    if (touchEndX === undefined) return;
    if (Math.abs(difference) > 40) {
      if (difference > 0) showNext();
      else showPrevious();
    }
  }

  return (
    <div className="product-image-zoom">
      <div
        className={`product-image-zoom-stage${isHovering ? " is-zooming" : ""}`}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setIsHovering(true);
        }}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse") {
            updateZoomOrigin(event.currentTarget, event.clientX, event.clientY);
          }
        }}
        onPointerLeave={() => setIsHovering(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="product-image-zoom-stage-image"
          style={{
            transformOrigin: zoomOrigin,
            transform: isHovering ? "scale(2)" : "scale(1)",
          }}
        >
          <Image
            key={currentImage.src}
            className="product-image-zoom-preview"
            src={currentImage.src}
            alt={currentImage.alt}
            width={width}
            height={height}
            priority={priority && activeIndex === 0}
            draggable={false}
          />
        </div>
        {hasMultipleImages && (
          <>
            <button
              className="product-image-zoom-arrow is-previous"
              type="button"
              aria-label="Previous product image"
              onClick={showPrevious}
            >
              ‹
            </button>
            <button
              className="product-image-zoom-arrow is-next"
              type="button"
              aria-label="Next product image"
              onClick={showNext}
            >
              ›
            </button>
          </>
        )}
        <button
          ref={triggerRef}
          className="product-image-zoom-trigger"
          type="button"
          aria-label={`View ${currentImage.alt} in gallery`}
          aria-expanded={isOpen}
          onClick={() => setIsOpen(true)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6m0 6 7-7" />
          </svg>
        </button>
      </div>

      {hasMultipleImages && (
        <div
          className="product-image-zoom-thumbnails"
          aria-label="Product images"
        >
          {images.map((image, index) => (
            <button
              key={image.src}
              className={`product-image-zoom-thumbnail${index === activeIndex ? " is-active" : ""}`}
              type="button"
              aria-label={`Show image ${index + 1}: ${image.alt}`}
              aria-pressed={index === activeIndex}
              onClick={() => setActiveIndex(index)}
            >
              <Image
                src={image.src}
                alt=""
                width={100}
                height={100}
                draggable={false}
              />
            </button>
          ))}
        </div>
      )}

      {isOpen && (
        <div
          className="product-image-zoom-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Product image gallery: ${currentImage.alt}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            ref={closeRef}
            className="product-image-zoom-close"
            type="button"
            aria-label="Close image gallery"
            onClick={() => setIsOpen(false)}
          >
            ×
          </button>
          {hasMultipleImages && (
            <>
              <button
                className="product-image-zoom-arrow is-previous"
                type="button"
                aria-label="Previous product image"
                onClick={showPrevious}
              >
                ‹
              </button>
              <button
                className="product-image-zoom-arrow is-next"
                type="button"
                aria-label="Next product image"
                onClick={showNext}
              >
                ›
              </button>
            </>
          )}
          <Image
            key={`zoom-${currentImage.src}`}
            className="product-image-zoom-full"
            src={currentImage.src}
            alt={currentImage.alt}
            width={width}
            height={height}
            draggable={false}
          />
          {hasMultipleImages && (
            <span className="product-image-zoom-count" aria-live="polite">
              {activeIndex + 1} / {images.length}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
