import { useEffect, useRef, useState } from "react";

export default function SummonImage({
  imageUrl,
  aspectRatio,
  rounded,
}: {
  imageUrl: string;
  aspectRatio?: number;
  rounded?: string;
}) {
  const [isValid, setIsValid] = useState(true);
  const containerRef = useRef(null);

  useEffect(() => {
    const img = new Image();

    img.onload = () => {
      setIsValid(true); // Image is valid
    };

    img.onerror = () => {
      setIsValid(false); // Image is invalid or expired
    };

    img.src = imageUrl;

    // Cleanup the image object on component unmount
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [imageUrl]);

  useEffect(() => {
    const updateAspectRatio = () => {
      const containerWidth = containerRef.current.offsetWidth;
      const containerHeight = containerWidth / aspectRatio;

      // Set styles dynamically
      containerRef.current.style.height = `${containerHeight}px`;
    };

    // Update aspect ratio when the window is resized
    window.addEventListener("resize", updateAspectRatio);

    // Initial update
    updateAspectRatio();

    // Cleanup event listener on component unmount
    return () => {
      window.removeEventListener("resize", updateAspectRatio);
    };
  }, [aspectRatio]);

  return (
    <div
      ref={containerRef}
      style={{ overflow: "hidden" }}
      className={`${rounded}`}
    >
      {isValid ? (
        <picture>
          <source src={imageUrl} />
          <img
            src={imageUrl}
            alt="Valid Image"
            style={{ width: "100%", height: "auto", display: "block" }}
          />
        </picture>
      ) : (
        <div className="flex h-full items-center justify-center rounded-t-md border p-4">
          <span className="text-sm font-normal text-amber-700">
            Invalid or expired image link
          </span>
        </div>
      )}
    </div>
  );
}
