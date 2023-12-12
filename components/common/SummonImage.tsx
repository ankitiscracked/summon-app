import { useEffect, useState } from "react";

export default function SummonImage({ imageUrl }: { imageUrl: string }) {
  const [isValid, setIsValid] = useState(true);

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

  return (
    <div>
      {isValid ? (
        <picture>
          <source src={imageUrl} />
          <img src={imageUrl} alt="Valid Image" />
        </picture>
      ) : (
        <div className="flex items-center rounded-t-md border p-16">
          <p>Invalid or expired image link</p>
        </div>
      )}
    </div>
  );
}
